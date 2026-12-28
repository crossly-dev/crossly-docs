<!-- Synced from https://crossly.net/docs/api-inventory.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Inventory

> Read this page on crossly.net: **[crossly.net/docs/api-inventory](https://crossly.net/docs/api-inventory)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

`inventory_items` are the canonical record of _what you own_. They're platform-agnostic: one row per physical SKU, with default title / price / description / images that flow into every platform-specific listing. When you crosspost (see [Listings](https://crossly.net/docs/api-listings)) the listing inherits these defaults and you can override per platform.

Required scope: `inventory:read` for reads, `inventory:write` for mutations.

## Resource shape

A single inventory item has the following fields. Defaults are applied server-side on create:

| Field | Type | Notes |
| --- | --- | --- |
| `id` | UUID | Server-assigned. |
| `userId` | UUID | Always your user — read-only. |
| `defaultTitle` | string (1–140) | **Required on create.** The headline shown in lists and used as the listing title fallback. |
| `originalPrice` | decimal string \| null | MSRP / "compare at" — used as a strike-through anchor on platforms that show it. |
| `brand` | string (≤80) \| null | Free text. Use canonical names where possible — see `GET /v1/brands`. |
| `size` | string (≤40) \| null | Platform-mappable. `"M"`, `"32x32"`, `"US 9.5"`, etc. |
| `condition` | string (≤40) \| null | Crossly's canonical conditions: `new_with_tags`, `new_without_tags`, `like_new`, `good_used`, `fair`. Platform mappers translate. |
| `color` | string[] | Multi-value. `["black", "navy"]` for two-tone items. |
| `category` | `{ main, sub, sub2 }` \| null | Crossly category tuple. See `GET /v1/categories` for the canonical tree. |
| `tags` | string[] | Free-text search tags. Used by automation rules (`listing.has_tags`). |
| `labels` | string[] | Internal labels for your own organization. Not crossposted. |
| `sku` | string (≤80) \| null | Your local SKU. Surfaces in Shopify and eBay listings as an external reference. |
| `quantity` | integer | Total ever-stocked. Defaults to `1`. |
| `quantityAvailable` | integer | Current sellable count. Decremented on sale. |
| `images` | string[] | HTTPS URLs. Order matters — index 0 is the primary. |
| `notes` | string (≤8000) \| null | Private notes for you. Never crossposted. |
| `customLabel` | string \| null | Free-text "shelf B / bin 3" style. |
| `warehouseLocation` | string \| null | Physical-location hint. |
| `invoices` | jsonb \| null | Receipt / cost-of-goods records, used by the bookkeeping export. |
| `includeTaxInLanded` | boolean | Whether the invoice tax is rolled into the landed-cost calculation. |
| `status` | string | `active` \| `sold` \| `archived`. |
| `source` | string | `manual` \| `import:<platform>` \| `ai`. Set by the import / AI pipelines; do not send on create. |
| `createdAt`, `updatedAt` | ISO 8601 | Server-managed. |

## List inventory

```
GET /api/v1/inventory
```

Query parameters:

| Param | Type | Default | Notes |
| --- | --- | --- | --- |
| `page` | integer ≥ 1 | `1` |  |
| `limit` | integer 1–100 | `25` |  |
| `search` | string | – | Server currently ignores this — pass it for forward compat; client-side filter for now. |
| `status` | string | – | Exact-match filter (`active`, `sold`, `archived`). |

```bash
curl -sS "https://crossly.net/api/v1/inventory?status=active&limit=100" \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

Response:

```json
{
  "data": [
    {
      "id": "3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d",
      "userId": "b2c4e6a8-1d3f-4567-89ab-cdef01234567",
      "defaultTitle": "Vintage Levi's 501 Selvedge — 32x32",
      "originalPrice": "120.00",
      "brand": "Levi's",
      "size": "32x32",
      "condition": "good_used",
      "color": ["indigo"],
      "category": { "main": "Men", "sub": "Jeans", "sub2": "Straight" },
      "tags": ["denim", "vintage", "made-in-usa"],
      "labels": ["B-grade-photos"],
      "sku": "LV-501-32",
      "quantity": 1,
      "quantityAvailable": 1,
      "images": [
        "https://cdn.crossly.app/u/9c3e/levis-501-front.jpg",
        "https://cdn.crossly.app/u/9c3e/levis-501-back.jpg"
      ],
      "notes": null,
      "status": "active",
      "source": "manual",
      "createdAt": "2026-04-21T14:18:33.412Z",
      "updatedAt": "2026-05-22T09:02:11.998Z"
    }
  ],
  "pagination": { "page": 1, "limit": 100, "total": 142, "pages": 2 }
}
```

See [Pagination](https://crossly.net/docs/api-pagination) for the response envelope details.

## Sync cursors and SKU lookup

`?updatedSince=<ISO 8601>` returns only rows created or changed at or after that time, **oldest change first** (by `updatedAt`, then `id`), so paging through a sync never skips a row that changed mid-way. Poll with the `updatedAt` of the last row you processed. `?sku=<sku>` is an exact match; on `/v1/listings` it also finds variant (chain child) listings, which carry their own SKU. A malformed `updatedSince` is `400 validation_error`. The SDK's `list()` and the MCP list tools take both.

## Supplier source and unit cost

An app that sells the item through Crossly (a dropshipping tool, treating Crossly as a channel the way it treats eBay) records where the item comes from on create or update:

```json
{
  "costBasisCents": 1899,
  "supplier": {
    "name": "walmart",
    "kind": "retailer",
    "productUrl": "https://www.walmart.com/ip/123456789",
    "productId": "123456789",
    "sku": "WM-123456789",
    "handlingTimeDays": 3,
    "shipFromRegion": "US-TX"
  }
}
```

`costBasisCents` is what one unit costs you and feeds net profit. `supplier` reads back on every item. Crossly never orders from the supplier: your app does, on its own side, then pushes tracking to `POST /v1/orders/{id}/tracking`. The source decides two things. First, which marketplaces the item may be listed on: `kind` is `retailer` (a shop that sells to consumers) or `wholesale` (a distributor or manufacturer), and an undeclared kind counts as `retailer`. Second, the listing's handling time, when the listing sets none. Send `"supplier": null` to clear it.

## Get one item

```
GET /api/v1/inventory/{id}
```

Returns the same shape as the list, plus a `platformListings` array — one row per platform where this item is (or was) listed:

```bash
curl -sS https://crossly.net/api/v1/inventory/3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "id": "3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d",
  "defaultTitle": "Vintage Levi's 501 Selvedge — 32x32",
  "/* ...all fields above... */": null,
  "platformListings": [
    {
      "id": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
      "platform": "poshmark",
      "platformListingId": "646fa9b73c1e2f4d5a8b9c0d",
      "platformListingUrl": "https://poshmark.com/listing/646fa9b73c1e2f4d5a8b9c0d",
      "status": "active",
      "listedAt": "2026-04-21T15:01:02.110Z",
      "views": 312,
      "favorites": 47
    },
    {
      "id": "b2c3d4e5-f6a7-8901-2345-67890abcdef0",
      "platform": "ebay",
      "platformListingId": "385029174812",
      "platformListingUrl": "https://www.ebay.com/itm/385029174812",
      "status": "active",
      "views": 89,
      "favorites": 4
    }
  ]
}
```

Returns `404 not_found` if the item doesn't exist or belongs to a different user.

## Create

```
POST /api/v1/inventory
Content-Type: application/json
Idempotency-Key: <uuid>   # recommended
```

Price and description are not inventory fields: they are listing facts (one item can sell at different prices on different marketplaces), set in `data` on `POST /v1/listings` and `PATCH /v1/listings/:id`. `defaultPrice` and `defaultDescription` were removed from inventory items and are ignored if sent.

`defaultTitle` is the only strictly required field. Everything else is optional — the server fills sensible defaults (quantity `1`, status `active`, empty arrays for `color` / `tags` / `labels` / `images`).

```bash
curl -X POST https://crossly.net/api/v1/inventory \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 7c2f5a8b-9d1e-4f3a-b6c2-8e9d0f1a2b3c" \
  -d '{
    "defaultTitle": "Acne Studios Wool Crewneck — M",
    "originalPrice": 380,
    "brand": "Acne Studios",
    "size": "M",
    "condition": "like_new",
    "color": ["charcoal"],
    "category": { "main": "Men", "sub": "Sweaters", "sub2": "Crew Neck" },
    "tags": ["wool", "designer", "minimalist"],
    "sku": "AS-CREW-M",
    "quantity": 1,
    "images": [
      "https://cdn.crossly.app/u/9c3e/acne-crew-front.jpg",
      "https://cdn.crossly.app/u/9c3e/acne-crew-back.jpg"
    ]
  }'
```

Returns `201 Created` with the inserted row. The `id` is what you'll pass to crosspost.

Each new item counts towards the seller's monthly new-item allowance (Free 25, Starter 150, Pro 500, Business 10,000, Scale 100,000; the 1st of the month, UTC). Past it, the create answers `402 plan_limit_reached` with `details` `{ limitKey: "itemsPerMonth", limit, used, plan, resetsAt, upgradeTier, upgradeUrl }` and a `Retry-After`, and nothing is written. Retrying before `resetsAt` gets the same answer. See [Plan limits](https://crossly.net/docs/api-errors#plan-limits).

## Update

```
PATCH /api/v1/inventory/{id}
```

Partial update — send only the fields you want to change. Empty body returns `400 no_changes`.

```bash
curl -X PATCH https://crossly.net/api/v1/inventory/3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -d '{ "quantity": 2, "tags": ["denim", "vintage", "made-in-usa"] }'
```

**Updating the inventory item does not push the change to platform listings.** Use `PATCH /v1/listings/:id` to propagate edits to active listings. See [Listings](https://crossly.net/docs/api-listings).

## Archive (soft-delete)

```
DELETE /api/v1/inventory/{id}
```

Sets `status = 'archived'` and `updatedAt = now()`. The row is preserved for analytics and historical orders — only inventory listings stop returning it from `?status=active`. There is no hard-delete endpoint.

```bash
curl -X DELETE https://crossly.net/api/v1/inventory/3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

Returns `200 { "ok": true }`.

## Activity log

Every state change to an item lands in `inventory_events`. Surface them via:

```
GET /api/v1/inventory/{id}/activity?limit=50
```

`limit` defaults to `50` and caps at `100`. Events come back newest-first:

```json
{
  "data": [
    {
      "id": "e1d2c3b4-a5f6-7890-1234-567890fedcba",
      "type": "sale",
      "delta": -1,
      "quantityBefore": 1,
      "quantityAfter": 0,
      "saleId": "f9e8d7c6-b5a4-3210-9876-543210fedcba",
      "orderId": "0a1b2c3d-4e5f-6789-abcd-ef0123456789",
      "platform": "poshmark",
      "createdAt": "2026-05-18T22:14:09.501Z"
    },
    {
      "id": "d4c3b2a1-f6e5-0987-4321-09876fedcba0",
      "type": "listed",
      "platform": "poshmark",
      "createdAt": "2026-04-21T15:01:02.110Z"
    },
    {
      "id": "c3b2a1f6-e5d4-7654-3210-fedcba098765",
      "type": "created",
      "quantityAfter": 1,
      "createdAt": "2026-04-21T14:18:33.412Z"
    }
  ]
}
```

Typical `type` values: `created`, `edited`, `listed`, `delisted`, `sale`, `restocked`, `quantity_changed`, `archived`. The `metadata` field (omitted in the example) carries event-specific extras.

## SDK

```ts
import { createClient } from '@crossly/sdk';
const crossly = createClient({ pat: process.env.CROSSLY_PAT! });

// List
const { data, pagination } = await crossly.inventory.list({ status: 'active', limit: 100 });

// Get with platform listings
const item = await crossly.inventory.get('3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d');

// Create
const created = await crossly.inventory.create(
  {
    defaultTitle: "Acne Studios Wool Crewneck — M",
    brand: 'Acne Studios',
    condition: 'like_new',
    images: ['https://cdn.crossly.app/u/9c3e/acne-crew-front.jpg'],
  },
  { idempotencyKey: crypto.randomUUID() },
);

// Update
await crossly.inventory.update(created.id as string, { quantity: 2 });

// Activity
const events = await crossly.inventory.getActivity(created.id as string, { limit: 25 });

// Archive
await crossly.inventory.archive(created.id as string);
```

## Restore archived items

```
POST /api/v1/inventory/bulk-restore
{ "ids": ["3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d"] }
```

The undo of archiving. Each archived item returns to `active` when it has units available, or `sold_out` when it has none. Ids that are not archived (or not yours) are skipped; the response is `{ success, restored, restoredIds }`. Restoring does not relist anything on a marketplace. SDK: `crossly.inventory.bulkRestore(ids)`; MCP: `inventory_bulk_restore`. In the dashboard: Inventory → Archived tab → select → Restore.

## More inventory endpoints

| Endpoint | What it does |
| --- | --- |
| `POST /v1/inventory/bulk-quantity` | Set, add or subtract stock across many items in one write, or set a different stock on each (`{"mode":"set","items":[{"id","quantity"}]}`, up to 5,000, each id once); live listings follow. |
| `POST /v1/inventory/bulk-archive`, `…/bulk-delete` | Archive (soft) or delete many items; delete unlinks their listings. |
| `POST /v1/inventory/merge` | Merge items that are the same physical item into one (stock is not summed). |
| `POST /v1/inventory/csv/import`, `…/csv/export` | CSV round trip. Rows whose `sku` matches an existing item update it; `dryRun` previews. |
| `GET /v1/inventory/labels`, `…/labels/stats`, `POST …/bulk-labels`, `POST …/labels/rename` | Labels: list, counts, add/remove in bulk, rename everywhere. |
| `GET /v1/inventory/facets`, `GET /v1/inventory/ids`, `GET /v1/inventory/sku-exists` | Distinct brands and categories; the ids matching a filter; whether a SKU is taken. |
| `GET /v1/inventory/{id}/units`, `POST …/{id}/units/identifiers`, `POST /v1/inventory/units/lookup` | Individually identified units (serial, IMEI, licence key) and lookup by identifier. |
| `GET /v1/inventory/{id}/catalog-matches`, `POST …/catalog-matches/refresh` | The item's catalog binding and match suggestions; run matching now. |
| `GET /v1/inventory/aging`, `…/sell-through`, `…/value-history` | Unsold stock by age, cohort sell-through, and the value of unsold stock over time. |

Every one is in the [Seller API reference](https://crossly.net/docs/ref-crossly-seller-api), with its request and response schema.

## Behavior notes

- **Quantity vs quantityAvailable**. `quantity` is the total you ever stocked; `quantityAvailable` is what's still sellable. Sales decrement `quantityAvailable`. Returns marked `restocked` increment it back. Don't write to either via PATCH for sale tracking — let the sale and return flows do it
- **Status transitions**. `active → sold` happens automatically when the last unit sells. `* → archived` only happens via this DELETE endpoint, bulk-archive or the dashboard; `archived → active | sold_out` only via bulk-restore. `sold → active` can happen on a return restock
- **Image storage**. The `images` array is HTTPS URLs. Upload originals to your own S3-compatible bucket (or use the dashboard's upload helper). Crossly serves photos from `cdn.crossly.app` for user-uploaded media

## Related

- [Listings](https://crossly.net/docs/api-listings) — crosspost an inventory item
- [Sales](https://crossly.net/docs/api-sales) — how a sale decrements `quantityAvailable`
- [Returns](https://crossly.net/docs/api-returns) — restocking back into inventory
- [Errors](https://crossly.net/docs/api-errors)

---

<sub>Source: [https://crossly.net/docs/api-inventory](https://crossly.net/docs/api-inventory). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
