<!-- Synced from https://crossly.net/docs/api-templates.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Description templates

> Read this page on crossly.net: **[crossly.net/docs/api-templates](https://crossly.net/docs/api-templates)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

Templates are reusable listing presets with `{variable}` placeholders that fill from item fields at apply time. One table holds both kinds: a **description** template (`scope: "description"`) is a reusable text block, and a **listing** template (`scope: "listing"`) presets a whole listing (title, description, brand, condition, size, weight, dimensions, tags, per-platform overrides…). `/v1/me/templates/*` is the CRUD surface — list, get, create, update, delete — plus suggest, render, bulk apply, share and import. Pair with [Listing templates](https://crossly.net/guides/listing-templates) for the substitution language reference and common patterns.

Required scope: `inventory:read` for list, get, suggest and render; `inventory:write` for create / update / delete, apply-bulk, share and import. A seller can hold up to 200 templates.

## Template resource

| Field | Type | Notes |
| --- | --- | --- |
| `id` | UUID | Server-assigned. |
| `userId` | UUID | Read-only. |
| `scope` | `listing` \| `description` | Required on create. |
| `name` | string (1–120) | Display label. Required on create. |
| `notes` | string \| null | ≤1000 chars. For you, never published. |
| `title` | string \| null | ≤200 chars, may contain `{placeholders}`. |
| `titleVariants` | string[] \| null | Up to 5 alternate titles (A/B). |
| `description` | string \| null | The template text, including `{placeholders}`. |
| `descriptionVariants` | string[] \| null | Up to 5 alternate descriptions. |
| `brand`, `color`, `material`, `size`, `sizeSystem`, `department`, `gender`, `style`, `pattern`, `itemType` | string \| null | Item fields the template presets. |
| `condition` | string \| null | `new`, `like_new`, `good`, `fair` or `poor`. |
| `weightOz` | integer \| null | Weight in ounces. |
| `dimensions` | object \| null | `{ lengthIn, widthIn, heightIn }`. |
| `categoryPath` | object \| null | `{ main, sub, sub2 }`. |
| `tags` | string[] \| null |  |
| `platformOverrides` | object \| null | Per-platform field values: `{ "<platform>": { "<field>": "<value>" } }`. |
| `defaultForCategory` | string \| null | The category this template is suggested for. |
| `isDefault` | boolean | The default for `defaultForCategory`; one per category — setting it clears the previous one. |
| `defaultForAll` | boolean | Applied to the empty fields of every new listing; one per seller, listing templates only. |
| `shareToken` | string \| null | Set once the template is shared. |
| `extras` | object \| null | Free-form bag. |
| `sortOrder` | integer | Display order in the template picker. Lower comes first. Defaults to `0`. |
| `createdAt`, `updatedAt` | ISO 8601 |  |

## List templates

```
GET /api/v1/me/templates?scope=description&category=sneakers
```

Returns every template the user owns, most recently updated first. `scope` (`listing` or `description`) and `category` (matches `defaultForCategory`) are optional filters. No pagination — a seller holds at most 200.

```bash
curl -sS https://crossly.net/api/v1/me/templates \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "data": [
    {
      "id": "fa1b2c3d-4e5f-6789-0abc-def012345678",
      "userId": "b2c4e6a8-1d3f-4567-89ab-cdef01234567",
      "scope": "description",
      "name": "Vintage tee",
      "title": null,
      "description": "{brand} {size} tee — {year}. Single-stitch hem.\n\nMeasurements (laying flat):\n- Pit to pit: 21 in\n- Length: 28 in\n\nCondition: {condition}. Bundle for a discount.",
      "defaultForCategory": "vintage",
      "isDefault": false,
      "defaultForAll": false,
      "sortOrder": 0,
      "createdAt": "2026-03-15T14:22:11.001Z",
      "updatedAt": "2026-04-02T09:18:33.412Z"
    }
  ]
}
```

(Rows carry every field in the table above; nulls trimmed here.)

## Get one, or the default for a category

```
GET /api/v1/me/templates/{id}
GET /api/v1/me/templates/suggest?category=sneakers
```

`GET /{id}` returns one template in full, or `404 not_found`. `suggest` returns `{ "template": … }` — the seller's default (`isDefault`) for that category, or with no `category` the "default for all new listings" template. It answers `{ "template": null }` rather than a 404 when there is none.

## Create

```
POST /api/v1/me/templates
Content-Type: application/json
Idempotency-Key: <uuid>
```

`scope` and `name` are required; every other field in the [resource](#template-resource) is optional. A missing one answers `400 scope_required` / `400 name_required`; a 201st template answers `429 template_limit_reached`.

```bash
curl -X POST https://crossly.net/api/v1/me/templates \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 88aabbcc-ddee-ff00-1122-334455667788" \
  -d '{
    "scope": "listing",
    "name": "Sneakers",
    "title": "{brand} {item_name} Mens {size}",
    "description": "{brand} {item_name} — Mens {size} US.\nColor: {color}.\n\nCondition: {condition}. Original box: Yes.\n\nShips double-boxed via UPS.",
    "weightOz": 48,
    "defaultForCategory": "sneakers",
    "isDefault": true
  }'
```

`201 Created` with the full template row.

## Update

```
PATCH /api/v1/me/templates/{id}
Content-Type: application/json
Idempotency-Key: <uuid>
```

Partial — only the fields you send change, and the response is the full updated row. Setting `isDefault` or `defaultForAll` clears the previous holder. `404 not_found` if the ID doesn't exist or isn't yours.

```bash
curl -X PATCH https://crossly.net/api/v1/me/templates/fb2c3d4e-5f60-7890-1234-567890abcdef \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -d '{ "sortOrder": 5 }'
```

## Delete

```
DELETE /api/v1/me/templates/{id}
Idempotency-Key: <uuid>
```

Hard-delete — no soft-delete column. Listings the template was applied to aren't affected; the substituted values are already on the listing.

```bash
curl -X DELETE https://crossly.net/api/v1/me/templates/fb2c3d4e-5f60-7890-1234-567890abcdef \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{ "ok": true }
```

## Apply to many listings

```
POST /api/v1/me/templates/{id}/apply-bulk
Content-Type: application/json
Idempotency-Key: <uuid>
```

Body: `ids` (1–500 of your listing ids) and `mode` — `fill_empty` (the default) fills only the fields a listing has no value for; `overwrite` replaces every field the template fills. Title and description render against each listing and are pushed to the marketplaces it is live on through a bulk job; the other fields land on the listing and go out with its next publish or sync.

```json
{ "matched": 42, "updated": 39, "unchanged": 3, "bulkJobId": "…" }
```

## Share and import

| Endpoint | What it does |
| --- | --- |
| `POST /v1/me/templates/{id}/share` | Mint (or return the existing) share token: `{ token }`. |
| `DELETE /v1/me/templates/{id}/share` | Revoke it: the public link stops resolving. Sharing again mints a new token. |
| `GET /v1/public/templates/{token}` | The shared template, `{ template }`. Public — no auth. |
| `POST /v1/me/templates/import` | Create templates from one exported template object or an array of them. Entries that fail validation are skipped; imports never become a default. Returns `{ imported, skipped, ids }`. |

## Substitution syntax

Templates support `{token}` placeholders — **single** braces, not double.

Rendering is a separate, read-only call: `POST /api/v1/me/templates/{id}/render` with a `context` object (and an optional `variantIndex`). It returns `{ title, description, tokensUsed, missingTokens }`: the rendered title and description plus the tokens that had no value, so a form can warn _before_ applying rather than after a title reads oddly.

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
| `{price}` | Price in dollars, formatted as money — whole dollars drop the `.00`, because "$42 Nike Tee" is what you'd have typed |
| `{sku}` | `sku` |
| `{year}` | Passed in the context |
| `{month}` / `{date}` | Today: the zero-padded month, and `YYYY-MM-DD` |

Anything else in braces is **left alone**, on purpose. `{50% off}` is a promotion you typed, not a token we failed to fill — silently deleting it would eat your copy and give you no way to find out why.

A token with no value renders empty, and the surrounding text is tidied so you don't get a double space or a dangling comma where it was.

Titles are capped at **80 characters** — eBay's ceiling is the tightest of the platforms we publish to, and a title rejected at publish costs the whole listing.

### A/B variants

`titleVariants[]` and `descriptionVariants[]` hold up to 5 alternate phrasings. Pass `variantIndex` (0–5) to render one: `0` is the base title, `1` is the first stashed variant, and so on. An index past the end falls back to the base rather than rendering empty — a missing variant should never blank your title.

## SDK

```ts
import { createClient } from '@crossly/sdk';
const crossly = createClient({ pat: process.env.CROSSLY_PAT! });

// Fetch.
const { data: templates } = await crossly.templates.list({ scope: 'description' }) as {
  data: Array<{ id: string; name: string; description: string | null }>;
};

// Create a new template.
const created = await crossly.templates.create(
  {
    scope: 'description',
    name: 'Designer bag',
    description: '{brand} {item_name}, color {color}.\n\nMeasurements:\n- Width: 10 in\n- Height: 8 in\n\nCondition: {condition}.',
  },
  { idempotencyKey: crypto.randomUUID() },
);

// Reorder all templates.
for (const [i, t] of templates.entries()) {
  await crossly.templates.patch(t.id, { sortOrder: i });
}

// Preview, then apply to listings.
const preview = await crossly.templates.render(created.id as string, { context: { brand: 'Coach', item_name: 'Tabby 26' } });
await crossly.templates.applyBulk(created.id as string, { ids: listingIds, mode: 'fill_empty' });
```

The rest are `get`, `suggest`, `remove`, `share`, `revokeShare`, `importJson` and `fetchShared(token)`. In MCP: `list_templates`, `get_template`, `suggest_template`, `create_template`, `update_template`, `delete_template`, `render_template`, `apply_template_bulk`, `share_template`, `revoke_template_share` and `import_templates`.

## Related

- [Listing templates](https://crossly.net/guides/listing-templates) — product overview, substitution catalog, common patterns
- [Inventory](https://crossly.net/docs/api-inventory) — the source of every auto-filled placeholder
- [Auto-reply and templates](https://crossly.net/guides/auto-reply-and-templates) — separate template type used for message replies, not listings

---

<sub>Source: [https://crossly.net/docs/api-templates](https://crossly.net/docs/api-templates). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
