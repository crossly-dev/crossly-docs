<!-- Synced from https://crossly.net/docs/api-ai.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# AI helpers

> Read this page on crossly.net: **[crossly.net/docs/api-ai](https://crossly.net/docs/api-ai)**, the always-current version.

`/v1/ai/*` exposes the AI helpers the dashboard uses: listing rewrites, listing generation from photos, receipt reading and categorization. They run on Crossly's AI by default, or on the seller's own provider key when one is saved (see [Your own AI key](#your-own-ai-key)).

Required scope: `listings:write` for the helpers below, `listings:read` for `GET /v1/ai/status`, and `accounts:write` to manage a key.

| Endpoint | Returns |
| --- | --- |
| `POST /v1/ai/enhance-listing` | `{ title, description, tags[] }` |
| `POST /v1/ai/enhance-title`, `POST /v1/ai/enhance-description` | A rewritten title, or description, alone. |
| `POST /v1/ai/generate-listing` (image URLs), `POST /v1/ai/magic-listing` (base64 images) | A full listing drafted from several photos. |
| `POST /v1/ai/extract-receipt` | `{ items[], total?, storeName?, date? }` |
| `POST /v1/ai/categorize` (image URL), `POST /v1/ai/categorize-from-image` (base64) | `{ category, brand, suggestedTitle }` |
| `POST /v1/ai/help` | An answer to a how-do-I question, grounded in Crossly's docs. |

**Plan limit.** Each successful `enhance-*`, `generate-listing` or `magic-listing` call is one AI listing assist: Free 5, Starter 50, Pro 200, Business 10,000, Scale 100,000 a month. Past it, the call answers `402 plan_limit_reached` with `details.limitKey: "aiEnhancements"` before any model runs; a failed call does not spend one. See [Plan limits](https://crossly.net/docs/api-errors#plan-limits).

## enhanceListing

```
POST /api/v1/ai/enhance-listing
Content-Type: application/json
```

Takes a draft title + description (and optional metadata) and returns SEO-rewritten copy plus 8–12 search tags. Useful when you've extracted item details from another source (an old listing, a thrift-store tag) and want polished marketplace copy without writing it yourself.

Body:

| Field | Required | Notes |
| --- | --- | --- |
| `title` | yes | 1–400 chars. The current title (rough or terse is fine). |
| `description` | yes | 1–8000 chars. The current description. |
| `category` | no | ≤120 chars. Provides extra context to the model. |
| `brand` | no | ≤80 chars. |
| `condition` | no | ≤40 chars. |
| `imageBase64` | no | Inline image data. Pure base64 or a `data:image/jpeg;base64,...` URL; both work. JPEG and PNG verified, WEBP and GIF accepted. |

```bash
curl -X POST https://crossly.net/api/v1/ai/enhance-listing \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "vintage levis jeans",
    "description": "size 32. dark wash. good condition.",
    "brand": "Levi'\''s",
    "condition": "good_used"
  }'
```

```json
{
  "title": "Vintage Levi's 501 Dark Wash Jeans — Men's 32x32",
  "description": "• Classic Levi's 501 silhouette in a deep, even dark wash\n• Size: 32W x 32L (waist 32 inches, inseam 32 inches)\n• Condition: Good pre-owned — minor fading at high-wear points, no holes or stains\n• 100% cotton denim, button-fly construction\n• Brand authenticity guaranteed — retains original Levi's red tab and patch\n\nShips next business day in protective packaging.",
  "tags": [
    "levis",
    "501",
    "vintage levis",
    "denim",
    "mens jeans",
    "dark wash",
    "32x32",
    "button fly",
    "americana",
    "workwear"
  ]
}
```

The model is instructed to return only the JSON object — if it doesn't, `extractJson()` digs the JSON out of any preamble. A `400 ai_failed` lands when parsing fails or the upstream model errors.

Token budget: `max_tokens: 1024`. Typical responses use 400–700 output tokens.

## extractReceipt

```
POST /api/v1/ai/extract-receipt
Content-Type: application/json
```

Photograph a sourcing receipt (thrift, estate sale, wholesale) and get back the line items with unit prices. Caller bulk-creates inventory items setting `originalPrice = unit price` so the cost of goods is tracked from the moment the inventory is created — backs [Schedule C tax](https://crossly.net/guides/schedule-c-tax) and per-item profit math.

Body:

| Field | Required | Notes |
| --- | --- | --- |
| `imageBase64` | yes | Photo of the receipt as base64 or data URL. |

The route reads only `imageBase64`: send the bytes, not a URL. (`imageUrl` is accepted by the SDK's types but ignored here.)

```bash
# Encode the receipt photo first
IMG=$(base64 -i sourcing-receipt.jpg)

curl -X POST https://crossly.net/api/v1/ai/extract-receipt \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -d "{ \"imageBase64\": \"$IMG\" }"
```

```json
{
  "items": [
    { "name": "Vintage Levi's 501 jeans", "price": 8.99, "quantity": 1 },
    { "name": "Patagonia fleece pullover", "price": 12.50, "quantity": 1 },
    { "name": "Nike Air Max sneakers", "price": 15.00, "quantity": 1 },
    { "name": "Coach leather handbag", "price": 22.00, "quantity": 1 }
  ],
  "total": 58.49,
  "storeName": "Goodwill of Greater Washington",
  "date": "2026-05-22"
}
```

The model is instructed to divide line subtotals by quantity to produce a unit price (so a "3 @ $15.00" receipt line lands as `{ price: 5.00, quantity: 3 }`), and to drop tax / discount / fee / payment rows. Illegible lines are skipped silently — they show up missing from the `items` array.

After extraction, validate the parsed items and `POST /v1/inventory` per item, passing `originalPrice: item.price`. The receipt OCR doesn't write to the database on its own.

Token budget: `max_tokens: 2048`. Receipts with 30+ lines occasionally hit the cap — split or re-shoot in two halves.

## categorizeFromImage

```
POST /api/v1/ai/categorize-from-image
Content-Type: application/json
```

Take a single product photo and get back a suggested category, brand, and title. Useful when the seller takes a photo first and hasn't typed anything yet — call this to populate the listing form draft.

Body:

| Field | Required | Notes |
| --- | --- | --- |
| `imageBase64` | yes | Photo as base64 or data URL. |

Send `imageBase64`; for a photo that is already online, use `POST /v1/ai/categorize` with its URL instead.

```bash
IMG=$(base64 -i product.jpg)

curl -X POST https://crossly.net/api/v1/ai/categorize-from-image \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -d "{ \"imageBase64\": \"$IMG\" }"
```

```json
{
  "category": "Women's Handbags",
  "brand": "Coach",
  "suggestedTitle": "Coach Tabby 26 Pebble Leather Shoulder Bag — Black"
}
```

When the brand isn't identifiable, the model returns `"brand": "Unknown"` rather than guessing. Category names are free-form — they're a hint, not a key into the [reference taxonomy](https://crossly.net/docs/api-reference-data). Run them through your own normalization if you need a controlled value.

Image identification uses a larger vision model than the text helpers, so expect it to take a few seconds.

## SDK

```ts
import { createClient } from '@crossly/sdk';
import { readFileSync } from 'node:fs';
const crossly = createClient({ pat: process.env.CROSSLY_PAT! });

// Enhance.
const enhanced = await crossly.ai.enhanceListing(
  {
    title: 'vintage levis jeans',
    description: 'size 32. dark wash. good condition.',
    brand: "Levi's",
    condition: 'good_used',
  },
  { idempotencyKey: crypto.randomUUID() },
) as { title: string; description: string; tags: string[] };

// Receipt: send the bytes as imageBase64.
const receiptB64 = readFileSync('./receipt.jpg').toString('base64');
const receipt = await crossly.ai.extractReceipt(
  { imageBase64: receiptB64 },
  { idempotencyKey: crypto.randomUUID() },
) as { items: Array<{ name: string; price: number; quantity: number }>; total?: number };

// Bulk-create inventory at cost.
for (const item of receipt.items) {
  await crossly.inventory.create(
    { defaultTitle: item.name, originalPrice: item.price, quantity: item.quantity },
    { idempotencyKey: `${receiptB64.slice(0, 16)}-${item.name}` },
  );
}
```

## Error handling

All three endpoints share the same envelope on failure:

```json
{ "error": { "code": "ai_failed", "message": "<upstream error>" } }
```

Common causes:

- The model provider is unavailable or rate-limited (on the seller's own key, that provider's limit), surfaced as `ai_failed`
- Image too large — keep each image under 5 MB; downscale on the client
- Image format not supported — JPEG, PNG, WEBP, GIF are accepted; anything else fails

Our own refusals keep their code: an AI listing assist past the plan's allowance is `402 plan_limit_reached`, not `ai_failed`. Each call is also bounded by the API's [rate limits](https://crossly.net/docs/api-rate-limits).

## Behavior notes

- **Idempotency replay** — like every `/v1` write, the AI routes honour `Idempotency-Key`: a retry with the same key gets the first answer back instead of running the model (and spending an assist) again. Send a new key for a fresh generation
- **No persistence**. None of the AI endpoints write to the database. The caller is responsible for taking the response and pushing it into `/v1/inventory`, `/v1/listings`, etc.
- **Stable shapes**. Which model answers can change on the server (or follows the seller's own key); the response shapes on this page do not

## Your own AI key

A seller can run the helpers on their own provider account. `GET /v1/ai/providers` lists the supported providers (OpenAI, Anthropic, Google, xAI, OpenRouter, Groq, Together and a custom OpenAI-compatible endpoint), `POST /v1/ai/test-key` checks a key without saving it, `PUT /v1/ai/key` saves one encrypted and makes it active, `DELETE /v1/ai/key` removes it, and `GET /v1/ai/status` says which provider is in use. `PUT /v1/ai/image-config` picks the image model. The key is never returned by the API.

## Related

- [Inventory](https://crossly.net/docs/api-inventory) — where to push extracted receipts and categorized photos
- [Inventory photos](https://crossly.net/guides/inventory-photos) — uploading photos at scale
- [Schedule C tax](https://crossly.net/guides/schedule-c-tax) — why tracking original price per item matters
- [Listing templates](https://crossly.net/guides/listing-templates) — for deterministic, rule-based rewrites

---

<sub>Source: [https://crossly.net/docs/api-ai](https://crossly.net/docs/api-ai). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
