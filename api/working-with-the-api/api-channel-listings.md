<!-- Synced from https://crossly.net/docs/api-channel-listings.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Creating listings as a channel app

> Read this page on crossly.net: **[crossly.net/docs/api-channel-listings](https://crossly.net/docs/api-channel-listings)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

Crossly can be a **sales channel** for your tool, the way eBay or Shopify is. A seller connects their Crossly account to your app over OAuth, and your app pushes products, prices and stock. Crossly then crossposts each listing to the marketplaces the seller picks.

This page walks through the listing side: categories, item specifics, condition, brand, per-marketplace overrides, shipping and return policies, and bulk create.

## Scopes

| Scope | What it covers here |
| --- | --- |
| `listings:read` | `GET /v1/categories/search`, `GET /v1/categories/:id`, `GET /v1/categories/:id/aspects` |
| `listings:write` | `POST /v1/listings`, `POST /v1/listings/bulk`, `PATCH /v1/listings/:id` |
| `policy-presets:read` | `GET /v1/policies` |

Ask for these in your OAuth authorize request (see [Authentication](https://crossly.net/docs/api-authentication) and [Scopes](https://crossly.net/docs/api-scopes)). A listing your app's token creates is attributed to your app.

## 1. Pick a category

Crossly keeps one **canonical** category tree, and each node is already mapped to a category on every marketplace. Send that node's id as `categoryId` and Crossly fills in each marketplace's category for you.

Search by text:

```bash
curl "https://crossly.net/api/v1/categories/search?q=denim%20jacket" \
  -H "Authorization: Bearer $TOKEN"
```

```json
{
  "data": [
    { "id": "1489372", "path": "Clothing & Shoes > Men > Coats & Jackets > Denim Jackets", "label": "Denim Jackets",
      "breadcrumb": ["Clothing & Shoes", "Men", "Coats & Jackets", "Denim Jackets"] }
  ],
  "meta": { "branches": null }
}
```

Or browse. Without `q`, `meta.branches` lists the next level under `path` (the root when you leave `path` out), so you can walk down to a leaf:

```bash
curl "https://crossly.net/api/v1/categories/search?path=Clothing%20%26%20Shoes%20%3E%20Men" -H "Authorization: Bearer $TOKEN"
```

To see where a category lands on each marketplace, call `GET /v1/categories/:id`. `marketplaces.<platform>` gives the `categoryId` there, its `path`, and how the mapping was decided (`method`, `confidence`).

## 2. Read the item specifics

```bash
curl "https://crossly.net/api/v1/categories/{categoryId}/aspects?valuesLimit=20" -H "Authorization: Bearer $TOKEN"
```

```json
{
  "data": [
    { "name": "Brand", "key": "brand", "required": true, "cardinality": "SINGLE", "freeText": true,
      "values": [], "valuesTruncated": false,
      "marketplaces": { "ebay": { "attribute": "Brand" }, "depop": { "attribute": "brand" } } },
    { "name": "Size", "key": "size", "required": true, "cardinality": "SINGLE", "freeText": false,
      "values": ["L", "M", "S", "XL"], "valuesTruncated": true,
      "marketplaces": { "ebay": { "attribute": "Size" }, "whatnot": { "attribute": "fashion.size" } } }
  ],
  "meta": { "categoryId": "1489372", "path": "Clothing & Shoes > Men > Coats & Jackets > Denim Jackets", "ebayCategoryId": "57988" }
}
```

- `required` and `cardinality` come from the eBay category the node maps to. `SINGLE` means one value.
- `freeText: true` means any text is accepted. Otherwise `values` are the known values, up to `valuesLimit`.
- `marketplaces` shows the attribute name each marketplace uses. You always send the aspect `name`; Crossly translates it.

## 3. Create the listing

Put the listing content in `data` and the structured fields at the top level:

```bash
curl -X POST https://crossly.net/api/v1/listings \
  -H "Authorization: Bearer $TOKEN" \
  -H "Idempotency-Key: 6f1c2a0e-push-sku-1042" \
  -H "Content-Type: application/json" \
  -d '{
    "clientReferenceId": "sku-1042",
    "platforms": ["ebay", "poshmark", "mercari", "crossly"],
    "createInventoryItem": true,
    "data": {
      "title": "Levi'\''s Type III Trucker Denim Jacket, Men'\''s L",
      "description": "Classic medium-wash trucker jacket.",
      "price": 64.00,
      "quantity": 3,
      "images": ["https://cdn.example.com/1042-front.jpg"]
    },
    "categoryId": "1489372",
    "condition": "like_new",
    "brand": "Levi'\''s",
    "itemSpecifics": { "Brand": "Levi'\''s", "Size": "L", "Color": "Blue" },
    "overrides": { "poshmark": { "price": 70 }, "ebay": { "conditionId": "3000" } },
    "policies": { "shippingPresetId": "8d2f0c5e-…", "returnPresetId": "0b6a91d4-…" }
  }'
```

The reply is `201` with the `listing`, one `jobs[]` entry per marketplace (publishing is asynchronous; see [Listings](https://crossly.net/docs/api-listings) for polling), `skipped[]` for marketplaces that were not dispatched (`{ platform, reason, code, details }`: the category is not allowed there, the marketplace forbids dropshipping, or a missing package weight its shipping policy needs, `details.code` `weight_required`), and `warnings[]` (`{ code, message, field?, aspect? }`) when there were soft problems. The listing itself is created either way. With `createInventoryItem: true` past the seller's monthly new-item allowance the answer is `402 plan_limit_reached` and nothing is written ([Plan limits](https://crossly.net/docs/api-errors#plan-limits)).

How each field is applied. It is the same as the seller's own listing form:

| Field | Effect |
| --- | --- |
| `categoryId` | Sets the master category and each marketplace's mapped category. |
| `condition` | One of `new`, `like_new`, `good`, `fair`, `poor`, `refurbished`. Mapped to each marketplace's own condition value. |
| `brand` | The master brand. |
| `itemSpecifics` | Checked against the category's aspects, then saved and sent to every marketplace that uses item specifics. |
| `overrides` | `{ <platform>: { <key>: value } }`. A key here replaces the master value on that marketplace only. |
| `policies` | Preset ids from `GET /v1/policies`. See step 4. |
| `clientReferenceId` | Your id for the product. See step 5. |

**Overrides always win.** Anything Crossly derives (a mapped category, a mapped condition) only fills keys you left blank. A blank override means "use the master value", not "missing".

**Item specifics validation.** These are refused with `422 item_specifics_invalid`, with one entry per problem in `error.details.problems`:

- a body that is not a map of name to a string or an array of strings,
- several values on a `SINGLE` aspect,
- a name over 65 characters or a value over 200.

A missing required aspect, or a name the category does not know, is only a warning. Send `"strictItemSpecifics": true` to have a missing required aspect refused too. An unknown `categoryId` is `422 category_not_found`.

To edit later, send the same fields to `PATCH /v1/listings/:id` alongside `changes`. They are folded into the stored listing and pushed to the live marketplace copies.

## 4. Shipping and return policies

```bash
curl https://crossly.net/api/v1/policies -H "Authorization: Bearer $TOKEN"
```

```json
{
  "shipping": { "defaultPresetId": "8d2f0c5e-…", "presets": [ { "id": "8d2f0c5e-…", "name": "Flat $4.95, 2-day handling", "summary": "…", "isDefault": true } ] },
  "return":   { "defaultPresetId": "0b6a91d4-…", "presets": [ … ] },
  "payment":  { "defaultPresetId": null, "presets": [] }
}
```

Pass ids as `policies.shippingPresetId`, `policies.returnPresetId` and `policies.paymentPresetId`. Crossly applies a pick the way the listing form does:

- The pick is stored for the marketplaces that have their own policy objects (eBay business policies, Etsy shipping profiles, Grailed and Depop shipping, Crossly's own shop).
- The return and shipping terms (handling time, shipping cost or free shipping, returns window, local pickup) are filled into the listing for every other marketplace.
- `null` means "use each marketplace's own default".
- A kind you leave out uses the seller's default preset.

An id that is not one of the seller's presets of that kind is refused with `422 policy_preset_not_found`. Sellers manage presets in Settings → Policies, or through `/v1/policy-presets`.

**Weight.** A package weight is needed only where the listing's shipping policy prices a label from the package (calculated shipping on Crossly and eBay; always on Whatnot and Vinted; Mercari and Depop prepaid labels). Flat-rate and free-shipping policies need none. The table is in [Listings → Package weight](https://crossly.net/docs/api-listings#package-weight).

**Already speak eBay?** Send eBay's shipping shapes (`ShippingDetails`, `DispatchTimeMax`, `packageWeightAndSize`, `listingPolicies`) as they are: Crossly turns inline shipping into a policy preset, and reports every eBay field it mapped or ignored in `warnings`. See [Listings → Coming from eBay](https://crossly.net/docs/api-listings#coming-from-ebay).

## 5. Push in bulk, without duplicates

`POST /v1/listings/bulk` takes up to 50 items. Each item is a `POST /v1/listings` body, and `clientReferenceId` is required on every item:

```json
{
  "items": [
    { "clientReferenceId": "sku-1042", "platforms": ["ebay", "mercari"], "createInventoryItem": true,
      "data": { "title": "…", "price": 64, "images": ["…"] }, "categoryId": "1489372", "condition": "like_new" },
    { "clientReferenceId": "sku-1043", "platforms": ["ebay"], "createInventoryItem": true,
      "data": { "title": "…", "price": 18 }, "categoryId": "999999" }
  ]
}
```

```json
{
  "data": [
    { "index": 0, "clientReferenceId": "sku-1042", "status": "created", "httpStatus": 201, "listingId": "4c1e…", "jobs": [ … ], "skipped": [] },
    { "index": 1, "clientReferenceId": "sku-1043", "status": "error", "httpStatus": 422,
      "error": { "code": "category_not_found", "message": "Unknown categoryId \"999999\". …" } }
  ],
  "meta": { "created": 1, "existing": 0, "failed": 1 }
}
```

- Items run in order and independently, so one bad item never blocks the rest.
- `"status": "created"` means the listing exists, even when some marketplaces are in its `skipped[]` (e.g. a missing weight); `"status": "error"` always means no listing was made for that item.
- **Idempotent per item.** A `clientReferenceId` your app has already used for this seller comes back as `"status": "existing"` with that listing's id, and nothing new is created. A batch that timed out or half-failed can be resent as-is: only the missing items are created. The same reference twice in one batch is refused for the second item (`duplicate_reference`).
- References are scoped to your app, so two apps never collide.
- `POST /v1/listings` accepts `clientReferenceId` too. A repeat returns `200` with `"existing": true`.
- The `Idempotency-Key` header still works on both routes, and replays an identical request byte for byte.

## SDK and MCP

```ts
import { createClient } from '@crossly/sdk';
// An OAuth access token from your app's connect flow goes in `pat` (it is sent as the Bearer token).
const crossly = createClient({ pat: process.env.CROSSLY_TOKEN! });

const { data: [category] } = await crossly.taxonomy.canonical.search({ q: 'denim jacket' });
const aspects = await crossly.taxonomy.canonical.aspects(category.id);
const policies = await crossly.policyPresets.grouped();

const result = await crossly.listings.bulkCreate([
  {
    clientReferenceId: 'sku-1042',
    platforms: ['ebay', 'mercari'],
    createInventoryItem: true,
    data: { title: "Levi's Type III Trucker", price: 64, images: ['https://cdn.example.com/1042.jpg'] },
    categoryId: category.id,
    condition: 'like_new',
    itemSpecifics: { Brand: "Levi's", Size: 'L' },
    policies: { shippingPresetId: policies.shipping.defaultPresetId },
  },
]);
```

MCP tools: `search_crossly_categories`, `get_crossly_category`, `get_crossly_category_aspects`, `list_policies`, `crosspost_listing` and `update_listing` (both take the fields above), and `bulk_create_listings`.

The OpenAPI document at `https://crossly.net/openapi/seller.json` lists every route and field on this page. It is regenerated by CI from the routes, so it may lag a fresh deploy by one release.

## Related

- [Listings](https://crossly.net/docs/api-listings): polling jobs, delisting, per-site prices
- [Reference data](https://crossly.net/docs/api-reference-data): brands and the per-marketplace taxonomy walk (`/v1/taxonomy/:platform/*`)
- [Webhooks](https://crossly.net/docs/api-webhooks): hear about sales and price changes

---

<sub>Source: [https://crossly.net/docs/api-channel-listings](https://crossly.net/docs/api-channel-listings). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
