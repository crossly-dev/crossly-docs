<!-- Synced from https://crossly.net/docs/api-templates.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Description templates

> Read this page on crossly.net: **[crossly.net/docs/api-templates](https://crossly.net/docs/api-templates)**, the always-current version.

Description templates are reusable text blocks with `{variable}` placeholders that fill from inventory item fields at apply time. `/v1/me/templates/*` is the CRUD surface — list, create, update, delete — plus render, share and import. Pair with [Listing templates](https://crossly.net/guides/listing-templates) for the substitution language reference and common patterns.

Required scope: `inventory:read` for list, get, suggest and render; `inventory:write` for create / update / delete, share and import.

## Template resource

| Field | Type | Notes |
| --- | --- | --- |
| `id` | UUID | Server-assigned. |
| `userId` | UUID | Read-only. |
| `name` | string (1–120) | Display label. |
| `body` | string (1–8000) | The template text, including `{placeholders}`. |
| `category` | string \| null | Free-form group label (`"sneakers"`, `"vintage"`, etc.). |
| `sortOrder` | integer | Display order in the dashboard's template picker. Lower comes first. Defaults to `0`. |
| `createdAt`, `updatedAt` | ISO 8601 |  |

## List templates

```
GET /api/v1/me/templates
```

Returns every template the user owns, newest first. No pagination — users rarely have more than a few dozen.

```bash
curl -sS https://crossly.net/api/v1/me/templates \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "templates": [
    {
      "id": "fa1b2c3d-4e5f-6789-0abc-def012345678",
      "name": "Vintage tee",
      "body": "{brand} {size} tee — {year}. Single-stitch hem.\n\nMeasurements (laying flat):\n- Pit to pit: 5 in in\n- Length: 20 in in\n\nCondition: {condition}. Bundle for a discount.",
      "category": "vintage",
      "sortOrder": 0,
      "createdAt": "2026-03-15T14:22:11.001Z",
      "updatedAt": "2026-04-02T09:18:33.412Z"
    }
  ]
}
```

## Create

```
POST /api/v1/me/templates
Content-Type: application/json
Idempotency-Key: <uuid>
```

Body:

| Field | Required | Notes |
| --- | --- | --- |
| `name` | yes | 1–120 chars. |
| `body` | yes | 1–8000 chars. |
| `category` | no | Free-form, ≤80 chars. |
| `sortOrder` | no | Integer. Default `0`. |

```bash
curl -X POST https://crossly.net/api/v1/me/templates \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 88aabbcc-ddee-ff00-1122-334455667788" \
  -d '{
    "name": "Sneakers",
    "body": "{brand} {item_name} — Mens {size} US.\nColor: {color}.\n\nCondition: {condition}. Original box: Yes.\n\nShips double-boxed via UPS.",
    "category": "sneakers",
    "sortOrder": 10
  }'
```

`201 Created`:

```json
{
  "id": "fb2c3d4e-5f60-7890-1234-567890abcdef",
  "userId": "b2c4e6a8-1d3f-4567-89ab-cdef01234567",
  "name": "Sneakers",
  "body": "{brand} {item_name} — Mens {size} US.\nColor: {color}.\n\nCondition: {condition}. Original box: Yes.\n\nShips double-boxed via UPS.",
  "category": "sneakers",
  "sortOrder": 10,
  "createdAt": "2026-05-25T15:18:01.998Z",
  "updatedAt": "2026-05-25T15:18:01.998Z"
}
```

## Update

```
PATCH /api/v1/me/templates/{id}
Content-Type: application/json
Idempotency-Key: <uuid>
```

Partial — only the fields you send change. Send an empty object and the server returns `400 no_changes`.

```bash
curl -X PATCH https://crossly.net/api/v1/me/templates/fb2c3d4e-5f60-7890-1234-567890abcdef \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -d '{ "sortOrder": 5 }'
```

```json
{
  "id": "fb2c3d4e-5f60-7890-1234-567890abcdef",
  "name": "Sneakers",
  "sortOrder": 5,
  "updatedAt": "2026-05-25T15:21:09.222Z"
}
```

`404 not_found` if the ID doesn't exist or isn't yours.

## Delete

```
DELETE /api/v1/me/templates/{id}
Idempotency-Key: <uuid>
```

Hard-delete — no soft-delete column. Listings that reference the template by name aren't affected; the substituted body is already baked into the listing description at apply time.

```bash
curl -X DELETE https://crossly.net/api/v1/me/templates/fb2c3d4e-5f60-7890-1234-567890abcdef \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{ "ok": true }
```

## Substitution syntax

Templates support `{token}` placeholders — **single** braces, not double.

Rendering is a separate, read-only call: `POST /api/v1/me/templates/:id/render` with a `context` object. It returns the rendered title and description plus the tokens that had no value, so a form can warn _before_ applying rather than after a title reads oddly.

### Tokens

| Token | Filled from |
| --- | --- |
| `{item_name}` | The item's title |
| `{brand}` | `brand` |
| `{model}` | `model` |
| `{category}` | The listing's category |
| `{condition}` | `condition` |
| `{color}` | `color` |
| `{size}` | `size` |
| `{material}` | `material` |
| `{style}` | `style` |
| `{price}` | Price, formatted as money — whole dollars drop the `.00`, because "$42 Nike Tee" is what you'd have typed |
| `{sku}` | `sku` |
| `{year}` | Passed in the context |
| `{month}` / `{date}` | Today, zero-padded |

Anything else in braces is **left alone**, on purpose. `{50% off}` is a promotion you typed, not a token we failed to fill — silently deleting it would eat your copy and give you no way to find out why.

A token with no value renders empty, and the surrounding text is tidied so you don't get a double space or a dangling comma where it was.

Titles are capped at **80 characters** — eBay's ceiling is the tightest of the platforms we publish to, and a title rejected at publish costs the whole listing.

### A/B variants

`titleVariants[]` and `descriptionVariants[]` hold alternate phrasings. Pass `variantIndex` to render one: `0` is the base title, `1` is the first stashed variant, and so on. An index past the end falls back to the base rather than rendering empty — a missing variant should never blank your title.

## SDK

```ts
import { createClient } from '@crossly/sdk';
const crossly = createClient({ pat: process.env.CROSSLY_PAT! });

// Fetch.
const { templates } = await crossly.templates.list() as {
  templates: Array<{ id: string; name: string; body: string }>;
};

// Create a new template.
const created = await crossly.templates.create(
  { name: 'Designer bag', body: '{brand} {item_name}, color {color}.\n\nMeasurements:\n- Width: 10 in in\n- Height: 8 in in\n\nCondition: {condition}.' },
  { idempotencyKey: crypto.randomUUID() },
);

// Reorder all templates by category.
for (const [i, t] of templates.entries()) {
  await crossly.templates.update(t.id, { sortOrder: i });
}
```

## More template endpoints

| Endpoint | What it does |
| --- | --- |
| `GET /v1/me/templates/{id}` | One template in full. |
| `GET /v1/me/templates/suggest?category=…` | The seller's default template for a category. |
| `POST /v1/me/templates/{id}/share`, `DELETE …/share` | Mint (or return) a share link for a template; revoke it. |
| `POST /v1/me/templates/import` | Create templates in bulk from an exported payload. |

## Related

- [Listing templates](https://crossly.net/guides/listing-templates) — product overview, substitution catalog, common patterns
- [Inventory](https://crossly.net/docs/api-inventory) — the source of every auto-filled placeholder
- [Auto-reply and templates](https://crossly.net/guides/auto-reply-and-templates) — separate template type used for message replies, not listings

---

<sub>Source: [https://crossly.net/docs/api-templates](https://crossly.net/docs/api-templates). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
