<!-- Synced from https://crossly.net/docs/api-ai.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# AI helpers

> Read this page on crossly.net: **[crossly.net/docs/api-ai](https://crossly.net/docs/api-ai)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

`/v1/ai/*` exposes the AI helpers the dashboard uses: listing rewrites, listing generation from photos, receipt reading, categorization, store copy and help. They run on Crossly's AI by default, or on the seller's own provider key when one is saved (see [Your own AI key](#your-own-ai-key)). The title, description and generate helpers follow the store's writing style from Settings › Listing defaults.

Required scope: `listings:write` for the helpers below, `listings:read` for `GET /v1/ai/status`, and `integrations:read` / `integrations:write` for the keys (see [Your own AI key](#your-own-ai-key)). `GET /v1/ai/providers` is reference data and needs no scope.

| Endpoint | Returns |
| --- | --- |
| `POST /v1/ai/enhance-listing` | `{ title, description, tags[] }` |
| `POST /v1/ai/enhance-title` | `{ enhancedTitle }`. Body: `title` (1–200 chars), optional `brand`, `category`, `templateId`. |
| `POST /v1/ai/enhance-description` | `{ enhancedDescription }`. Body: `title`, optional `description`, `brand`, `condition`, `category`, `platformStyle`, `templateId`. |
| `POST /v1/ai/generate-listing` | A full listing drafted from 1–4 `imageUrls`, with optional `brand`, `category`, `condition`, `notes` (≤500 chars), `templateId`. |
| `POST /v1/ai/magic-listing` | The same, from 1–8 base64 `imagesBase64`, with optional `brandHint`, `conditionHint`. |
| `POST /v1/ai/extract-receipt` | `{ merchant, purchaseDate, subtotalCents, taxCents, totalCents, items[] }` |
| `POST /v1/ai/categorize` (`imageUrl`), `POST /v1/ai/categorize-from-image` (`imageBase64`) | Field guesses with a confidence each (see [categorizeFromImage](#categorizefromimage)). |
| `POST /v1/ai/copy` | `{ variants[], dropped }`: store copy drafts (see [Store copy](#store-copy)). |
| `POST /v1/ai/help` | `{ answer, sourceSlugs[] }`: an answer to a how-do-I question, grounded only in the doc excerpts you send. |
| `GET /v1/ai/status` | Which provider is in use for each helper right now. |
| `GET /v1/ai/providers` | `{ providers[] }`: each provider's `id`, `label`, default text / vision / image models and whether it supports vision, JSON mode and images. |

`templateId` picks one of the store's Listing defaults prompt templates; an unknown id is ignored. Listing photos are generated with `POST /v1/listings/ai-image` (on the seller's own image-provider key; the result is marked AI-generated), and `POST /v1/listings/ai-image/prompt` builds the prompt without generating anything.

**Plan limit.** Each successful `enhance-*`, `generate-listing` or `magic-listing` call is one AI listing assist: Free 5, Starter 50, Pro 200, Business 10,000, Scale 100,000 a month. Past it, the call answers `402 plan_limit_reached` with `details.limitKey: "aiEnhancements"` before any model runs; a failed call does not spend one. Receipts, categorization, copy and help don't count. See [Plan limits](https://crossly.net/docs/api-errors#plan-limits).

## enhanceListing

```
POST /api/v1/ai/enhance-listing
Content-Type: application/json
```

Takes a draft title + description (and optional metadata) and returns SEO-rewritten copy plus search tags. Useful when you've extracted item details from another source (an old listing, a thrift-store tag) and want polished marketplace copy without writing it yourself.

Body:

| Field | Required | Notes |
| --- | --- | --- |
| `title` | yes | 1–400 chars. The current title (rough or terse is fine). |
| `description` | yes | 1–8000 chars. The current description. |
| `category` | no | ≤120 chars. Provides extra context to the model. |
| `brand` | no | ≤80 chars. |
| `condition` | no | ≤40 chars. |
| `imageBase64` | no | Inline image data. Pure base64 or a `data:image/jpeg;base64,...` URL; both work. With an image, a vision model answers. |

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

The result is always complete: a field the model leaves out falls back to the one you sent (`tags` to `[]`). A reply that isn't a JSON object answers `400 ai_failed`; a refusal from the provider answers its own code (see [Error handling](#error-handling)).

## extractReceipt

```
POST /api/v1/ai/extract-receipt
Content-Type: application/json
```

Photograph a sourcing receipt (thrift, estate sale, wholesale) and get back the merchant, totals and line items. Use it to create inventory with its cost of goods tracked from the start — backs [Schedule C tax](https://crossly.net/guides/schedule-c-tax) and per-item profit math.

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
  "merchant": "Goodwill of Greater Washington",
  "purchaseDate": "2026-05-22",
  "subtotalCents": 5849,
  "taxCents": 351,
  "totalCents": 6200,
  "items": [
    { "description": "Vintage Levi's 501 jeans", "priceCents": 899 },
    { "description": "Patagonia fleece pullover", "priceCents": 1250 },
    { "description": "Nike Air Max sneakers", "priceCents": 1500 },
    { "description": "Coach leather handbag", "priceCents": 2200 }
  ]
}
```

Every amount is integer cents. A field the model can't read confidently comes back `null` rather than a guess, and a reply with no readable JSON answers `{}`. The object is the model's reading as given — validate it before you use it.

The receipt reader doesn't write to the database on its own. After checking the items, `POST /v1/inventory` per item with `originalPrice: item.priceCents / 100` (dollars).

## categorizeFromImage

```
POST /api/v1/ai/categorize-from-image
Content-Type: application/json
```

Take a single product photo and get back suggested listing fields, each with a confidence from 0 to 1. Useful when the seller takes a photo first and hasn't typed anything yet — call this to populate the listing form draft.

Body:

| Field | Required | Notes |
| --- | --- | --- |
| `imageBase64` | yes | Photo as base64 or data URL. |

Send `imageBase64`; for a photo that is already online, use `POST /v1/ai/categorize` with `imageUrl` instead.

```bash
IMG=$(base64 -i product.jpg)

curl -X POST https://crossly.net/api/v1/ai/categorize-from-image \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -d "{ \"imageBase64\": \"$IMG\" }"
```

```json
{
  "category": { "value": "Bags", "confidence": 0.95 },
  "subCategory": { "value": "Shoulder Bags", "confidence": 0.8 },
  "brand": { "value": "Coach", "confidence": 0.9 },
  "condition": { "value": "good", "confidence": 0.6 },
  "colors": { "value": ["black"], "confidence": 0.95 },
  "suggestedTitle": { "value": "Coach Tabby 26 Pebble Leather Shoulder Bag — Black", "confidence": 0.75 }
}
```

Every field is `{ value, confidence }` and only the ones the model could determine are present: `category`, `subCategory`, `brand` (`"Unbranded"` when truly unknown), `condition` (`new`, `like_new`, `good`, `fair`, `poor`), `colors[]`, `size`, `tags[]`, `suggestedTitle`, `material`, `style`, `pattern`, `department`, `gender`, `itemType`, `sizeSystem`. Category names are free-form — they're a hint, not a key into the [reference taxonomy](https://crossly.net/docs/api-reference-data). Dim or skip low-confidence fields in your UI.

`generate-listing` and `magic-listing` answer the same shape plus `description`, `suggestedPrice` and `priceRange` (`{ low, high }`), each with a confidence.

Image identification uses a vision model, so expect it to take a few seconds.

## Store copy

```
POST /api/v1/ai/copy
```

Drafts store copy from the facts you give, in the store's brand voice. Body: `action` (`ads-copy`, `branding-copy`, `policy-wording`, `lookbook-copy`, `email-copy`), `kind` (what the copy is for, ≤60 chars), `facts` (a string map), optional `current` (text to rewrite), `tone` (`friendly`, `professional`, `playful`, `minimal`), `variants` (1–3) and `maxChars` (20–4000). Returns drafts only: `{ variants: string[], dropped }`. Nothing is saved.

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
) as { items?: Array<{ description: string; priceCents: number | null }> };

// Create inventory at cost (originalPrice is dollars).
for (const item of receipt.items ?? []) {
  await crossly.inventory.create(
    { defaultTitle: item.description, originalPrice: (item.priceCents ?? 0) / 100 },
    { idempotencyKey: `${receiptB64.slice(0, 16)}-${item.description}` },
  );
}
```

The other helpers are `crossly.ai.enhanceTitle`, `enhanceDescription`, `generateListing`, `magicListing`, `categorize`, `categorizeFromImage`, `copy`, `help`, `status` and `providers`. In MCP: `ai_enhance_listing`, `enhance_title`, `enhance_description`, `generate_listing`, `magic_listing`, `ai_extract_receipt`, `categorize_with_ai`, `ai_categorize_from_image`, `ai_copy`, `ai_help`, `get_ai_status` and `get_ai_providers`.

## Error handling

The helpers share one envelope on failure:

```json
{ "error": { "code": "ai_model_not_found", "message": "Your AI provider doesn't offer the model this feature uses. Pick another model or provider in Settings › Integrations.", "retryable": false, "docsUrl": "https://crossly.net/docs/api-errors#ai_model_not_found" } }
```

| Code | Status | When |
| --- | --- | --- |
| `ai_failed` | 400 | The model's reply couldn't be used, or the call failed for a reason the provider didn't name. The provider's own error text is logged, not returned. |
| `invalid_api_key` | 400 | The seller's saved provider key was rejected. |
| `rate_limited` | 429 | The provider rate-limited the request (on the seller's own key, that provider's limit). Retryable; `retryAfterSeconds` when the provider sent one. |
| `insufficient_quota` | 402 | The seller's provider account is out of credits (checked before `rate_limited`: OpenAI sends it as a 429). |
| `ai_model_not_found` | 422 | The provider doesn't offer the model the feature runs (retired, or not on the seller's plan). |
| `ai_request_rejected` | 422 | The provider refused the request as sent (an image it can't read, too large). |
| `ai_provider_unavailable` | 502 | The provider is down or unreachable. Retryable with backoff. |
| `ai_provider_timeout` | 504 | The provider didn't answer in time. Retryable with backoff. |
| `no_key` / `no_capability` | 400 / 422 | No usable key, or the chosen provider can't do this (for example, no vision model for a photo helper). |

Keep each image under 5 MB (downscale on the client); JPEG, PNG, WEBP and GIF are accepted.

Our own refusals keep their code: an AI listing assist past the plan's allowance is `402 plan_limit_reached`, not `ai_failed`. Each call is also bounded by the API's [rate limits](https://crossly.net/docs/api-rate-limits).

## Behavior notes

- **Idempotency replay** — like every `/v1` write, the AI routes honour `Idempotency-Key`: a retry with the same key gets the first answer back instead of running the model (and spending an assist) again. Send a new key for a fresh generation
- **No persistence**. The text helpers don't write listings or inventory. The caller takes the response and pushes it into `/v1/inventory`, `/v1/listings`, etc.
- **Stable shapes**. Which model answers can change on the server (or follows the seller's own key); the response shapes on this page do not

## Your own AI key

A store can run the helpers on its own provider accounts, with one or more keys and a say in which key serves which feature. Everything here is per store: send `X-Storefront-Id` to pick one (without it, the account's default store), or `?owner=personal` for your own keys rather than the store's. Required scope: `integrations:read` to read, `integrations:write` to change anything. A key is never returned by the API.

| Endpoint | Does |
| --- | --- |
| `GET /v1/ai/providers` | The supported providers: OpenAI, Anthropic, Google, xAI, OpenRouter, Groq, Together and a custom OpenAI-compatible endpoint. |
| `POST /v1/ai/keys/test` | Tests a key without saving it: `{ ok, message }`. |
| `POST /v1/ai/keys` | Connects a key: `{ provider, apiKey, label?, customConfig?, grants?, test? }`. With no `grants` it serves every feature ("All", scope `*`) behind the keys already there. `test: true` refuses a key that fails its test. |
| `GET /v1/ai/keys` | The store's keys, each with its grants (scope, priority, model). |
| `PATCH /v1/ai/keys/{id}` | Replaces the key, renames it, or changes its grants. |
| `DELETE /v1/ai/keys/{id}` | Disconnects it. |
| `POST /v1/ai/keys/{id}/test` | Re-tests a saved key. |
| `GET /v1/ai/routing` | Which key serves each feature, in order, and whether the feature is on. |
| `PUT /v1/ai/routing/{scope}` | One feature's chain: `{ chain?: [{ keyId, model? }], enabled?, model? }`. The scope is an AI action id, or `image-generate` for listing images. |
| `GET /v1/ai/keys/resolution` | Which key runs each feature right now: `source` is `store` (the store provider its routing picks), `personal` (your own key, for personal tools such as the Studio assistant), `crossly` (Crossly's credits, with the key that takes over as `fallback`), `off` or `none`; with `provider`, `model` and `calls30d`, the calls it made in the last 30 days. |
| `GET /v1/ai/status` | Which provider is in use for each helper right now. |

A grant is `{ scope, priority, model? }`: `scope` is an AI action id, `image-generate` or `*`; `priority` 1 is the primary, 2 the first fallback, and so on. When the primary fails, the next key in the chain answers.

In the SDK these are `crossly.aiIntegrations` (`listKeys`, `testNewKey`, `addKey`, `editKey`, `removeKey`, `testKey`, `routing`, `setRouting`, `resolution`); in MCP, `list_ai_keys`, `test_new_ai_key`, `add_ai_key`, `update_ai_key`, `remove_ai_key`, `retest_ai_key`, `get_ai_routing`, `get_ai_key_resolution` and `set_ai_routing`.

```ts
const { key } = await crossly.aiIntegrations.addKey(
  { provider: 'anthropic', apiKey: process.env.ANTHROPIC_KEY!, test: true },
  { idempotencyKey: crypto.randomUUID() },
);
// Listing images on their own key, everything else on the default chain.
await crossly.aiIntegrations.setRouting('image-generate', { chain: [{ keyId: key!.id }] });
```

**Deprecated.** The single-key routes from before per-store keys still work until **1 March 2027** and answer with `Deprecation`, `Sunset` and `Link: <successor>; rel="successor-version"` headers: `PUT /v1/ai/key` and `DELETE /v1/ai/key` (use `POST /v1/ai/keys` and `DELETE /v1/ai/keys/{id}`), `POST /v1/ai/test-key` (use `POST /v1/ai/keys/test`) and `PUT /v1/ai/image-config` (use `PUT /v1/ai/routing/image-generate`). Move to the routes above before then.

## Related

- [Inventory](https://crossly.net/docs/api-inventory) — where to push extracted receipts and categorized photos
- [Inventory photos](https://crossly.net/guides/inventory-photos) — uploading photos at scale
- [Schedule C tax](https://crossly.net/guides/schedule-c-tax) — why tracking original price per item matters
- [Listing templates](https://crossly.net/guides/listing-templates) — for deterministic, rule-based rewrites

---

<sub>Source: [https://crossly.net/docs/api-ai](https://crossly.net/docs/api-ai). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
