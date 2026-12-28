<!-- Synced from https://crossly.net/docs/api-listings.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Listings

> Read this page on crossly.net: **[crossly.net/docs/api-listings](https://crossly.net/docs/api-listings)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

A `listing` is the public-facing record of an inventory item on one or more marketplaces. It's the bridge between your platform-agnostic `inventory_items` and the platform-specific `platform_listings` rows that hold each marketplace's listing ID.

The crosspost flow is asynchronous: you `POST /v1/listings`, the API enqueues a job per platform, and the actual publish happens in a worker on Crossly's servers: through the marketplace's API, or with the seller's connected session for marketplaces without one (no browser needs to be open). The response gives you per-platform job IDs to track.

Required scope: `listings:read` for reads, `listings:write` for crosspost / edit / delist.

## Lifecycle

```
draft  ─►  active (per-platform: pending → live)  ─►  ended (sold | delisted | expired)
```

- `listings.status` is the cross-platform summary (`draft` / `active` / `ended`)
- `platform_listings.status` is per-marketplace (`pending` / `active` / `sold` / `delisted` / `ended` / `failed`)

When you create a listing via `POST /v1/listings`, the listing row is inserted immediately and each platform target gets a job queued. The per-platform rows are inserted by the worker once the platform returns a listing ID.

## Listing resource

| Field | Type | Notes |
| --- | --- | --- |
| `id` | UUID | Server-assigned. |
| `inventoryItemId` | UUID \| null | The inventory item this listing represents. Null for ad-hoc one-offs. |
| `userId` | UUID | Read-only. |
| `name` | string \| null | Internal label. Defaults to inventory title. |
| `title` | string | The listing title. Falls back to inventory `defaultTitle`. |
| `description` | string | Long-form description. |
| `price` | decimal string | Listing price. |
| `images` | string[] | Photos shown on every platform unless overridden. |
| `platformOverrides` | jsonb | Per-platform overrides — see below. |
| `status` | string | `draft` / `active` / `ended`. |
| `condition`, `brand`, `size`, `color`, `category`, `tags`, `sku` | various | Inherit from the inventory item on create; override at the listing level. |
| `quantity`, `quantityAvailable` | integer | Mirrored from inventory at create time. |
| `clientReferenceId` | string \| null | **Your** id for this listing, as you set it on create or update. `null` when you gave none. Each app sees only its own; another app's id, or the offline-draft id the Crossly desktop and mobile apps use, is never shown. See [Your own item id](#your-own-item-id-clientreferenceid). |
| `dashboardUrl` | string | The listing's page in the seller's Crossly dashboard: `https://crossly.net/listings/{id}/edit`. On every listing response: `GET /v1/listings`, `GET /v1/listings/{id}`, `POST /v1/listings/by-ids` and the `listing` of a create. See [Linking to a listing](#linking-to-a-listing). |
| `createdAt`, `updatedAt` | ISO 8601 |  |

### `platformOverrides`

A free-form jsonb where each key is a platform ID and the value is an object of fields to swap. Useful when one marketplace needs a different title or price:

```json
{
  "poshmark": { "title": "Vintage Levi's — 32x32 (Bundle Friendly)", "price": 88 },
  "ebay": { "categoryId": "11483" }
}
```

The worker merges `platformOverrides[platform]` on top of the base listing fields before sending to that platform.

### `platformListings` (sub-resource)

Returned by `GET /v1/listings/:id`. One row per marketplace this listing is on:

| Field | Notes |
| --- | --- |
| `id` | Crossly's UUID for the join row. |
| `platform` | Platform ID (e.g. `poshmark`). |
| `platformListingId` | The marketplace's native ID. |
| `platformListingUrl` | Direct buyer-facing URL. |
| `status` | `pending` / `active` / `sold` / `delisted` / `ended` / `failed`. |
| `listedAt` | When publish succeeded. |
| `delistedAt` | When delist succeeded. |
| `views`, `favorites` | Last-synced platform stats. |
| `lastStatsSyncedAt` | When stats were last fetched. |
| `errorMessage` | Populated on `failed`. |
| `rawPlatformData` | Platform-specific blob (eBay `offerId` + `sku`, Shopify `variantId`, etc.). |

## List

```
GET /api/v1/listings?platform=poshmark&status=active&page=1&limit=50
```

| Param | Notes |
| --- | --- |
| `platform` | Filter to one platform. |
| `status` | Filter on `listings.status`. |
| `clientReferenceId` | Exact match on **your** id for a listing (it reaches variant listings too). |
| `page`, `limit` | See [Pagination](https://crossly.net/docs/api-pagination). |

```bash
curl -sS "https://crossly.net/api/v1/listings?status=active&limit=50" \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "data": [
    {
      "id": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f",
      "inventoryItemId": "3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d",
      "title": "Vintage Levi's 501 Selvedge — 32x32",
      "price": "84.00",
      "status": "active",
      "createdAt": "2026-04-21T14:55:09.222Z"
    }
  ],
  "pagination": { "page": 1, "limit": 50 }
}
```

## Sync cursors and SKU lookup

`?updatedSince=<ISO 8601>` returns only rows created or changed at or after that time, **oldest change first** (by `updatedAt`, then `id`), so paging through a sync never skips a row that changed mid-way. Poll with the `updatedAt` of the last row you processed. `?sku=<sku>` is an exact match; on `/v1/listings` it also finds variant (chain child) listings, which carry their own SKU. A malformed `updatedSince` is `400 validation_error`. The SDK's `list()` and the MCP list tools take both.

## Get one

```
GET /api/v1/listings/{id}
```

Returns the listing plus every `platformListings` row:

```bash
curl -sS https://crossly.net/api/v1/listings/8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "id": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f",
  "title": "Vintage Levi's 501 Selvedge — 32x32",
  "price": "84.00",
  "status": "active",
  "duplicateOfListingId": null,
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
      "status": "active",
      "listedAt": "2026-04-21T15:01:14.337Z",
      "views": 89,
      "favorites": 4,
      "rawPlatformData": { "offerId": "12345678901", "sku": "LV-501-32" }
    }
  ]
}
```

`404 not_found` if it doesn't exist or isn't yours.

**`duplicateOfListingId`**. Import sometimes finds the same physical item relisted more than once on one marketplace — a seller mistake on the platform itself, not something Crossly created. Each copy still gets its own real, independently listable/delistable Crossly listing (import fills one listing with as many _different_ platforms as it can, then starts another for a straggler it couldn't fit) — `duplicateOfListingId` just points a spilled-over listing back at the one it's probably duplicating, so you can review and consolidate/delist it. `null` on every ordinarily-created listing.

## Create (crosspost)

```
POST /api/v1/listings
Content-Type: application/json
Idempotency-Key: <uuid>   # strongly recommended
```

Body schema:

| Field | Required | Type | Notes |
| --- | --- | --- | --- |
| `inventoryItemId` | recommended | UUID | If set, the listing inherits inventory defaults and the sale cascade can find this listing on sale. Omitting it creates a "loose" listing not tied to inventory. |
| `platforms` | no | string[] (0–15) | Platform IDs to crosspost to. See [supported platforms](https://crossly.net/guides/platform-overview). Empty or omitted saves a draft and dispatches nothing. |
| `data` | yes | object | Listing fields — `title`, `description`, `price`, `images`, `category`, `weightLb` / `weightOz`, etc. Merged on top of inventory defaults. May include `platformOverrides`. |
| `createInventoryItem` | no | boolean | With no `inventoryItemId`, also create the inventory item from `data`. Counts towards the plan's monthly new items. |
| `clientReferenceId` | no | string (≤100) | Your own id for this listing (SKU, product id). A repeat with the same reference answers `200` with the listing already made and `existing: true`. Scoped to your app. See [Your own item id](#your-own-item-id-clientreferenceid). |
| `storefrontId` | no | UUID | `crossly` only: the store to publish into (default store when omitted). |
| `policies`, `categoryId`, `itemSpecifics`, `supplier`, eBay shipping fields | no | — | See [Package weight](#package-weight), [Coming from eBay](#coming-from-ebay), [Dropship policy](#dropship-policy) and [Selling through Crossly as a channel](https://crossly.net/docs/api-channel-listings). |

```bash
curl -X POST https://crossly.net/api/v1/listings \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 4d5e6f7a-8b9c-0d1e-2f3a-4b5c6d7e8f90" \
  -d '{
    "inventoryItemId": "3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d",
    "platforms": ["poshmark", "mercari", "depop", "ebay"],
    "data": {
      "title": "Vintage Levi'\''s 501 Selvedge — 32x32",
      "description": "1990s Big E redline, hemmed to 32. Honest fades.",
      "price": 84,
      "category": { "main": "Men", "sub": "Jeans", "sub2": "Straight" },
      "tags": ["denim", "vintage"],
      "platformOverrides": {
        "ebay": { "categoryId": "11483", "listingDuration": "GTC" }
      }
    }
  }'
```

Response (`201 Created`):

```json
{
  "listing": {
    "id": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f",
    "inventoryItemId": "3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d",
    "title": "Vintage Levi's 501 Selvedge — 32x32",
    "price": "84.00",
    "status": "draft",
    "createdAt": "2026-05-25T16:42:01.998Z"
  },
  "jobs": [
    { "platform": "poshmark", "jobId": "poshmark-publish-8b1d2e3f-1748189321" },
    { "platform": "mercari",  "jobId": "mercari-publish-8b1d2e3f-1748189321"  },
    { "platform": "depop",    "jobId": "depop-publish-8b1d2e3f-1748189321"    },
    { "platform": "ebay",     "jobId": "ebay-publish-8b1d2e3f-1748189321"     }
  ]
}
```

### Polling job status

Job IDs are dispatcher-issued. There is no `/v1/jobs/:id` endpoint — the contract is that you poll the listing for the resulting `platformListings`:

```ts
async function waitForLiveOnAll(listingId: string, platforms: string[], timeoutMs = 120_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const listing = await crossly.listings.get(listingId) as {
      platformListings: { platform: string; status: string; errorMessage?: string | null }[];
    };
    const byPlatform = new Map(listing.platformListings.map((p) => [p.platform, p]));

    const remaining = platforms.filter((p) => {
      const row = byPlatform.get(p);
      return !row || (row.status !== 'active' && row.status !== 'failed');
    });
    if (remaining.length === 0) return listing;

    await new Promise((r) => setTimeout(r, 3000));
  }
  throw new Error('Timed out waiting for crosspost to settle');
}
```

API platforms (eBay / Etsy / Shopify) typically settle in 5–15s. Marketplaces without a seller API (Poshmark, Mercari, etc.) are published from Crossly's servers with the seller's connected session, so no browser tab needs to be open; they usually settle within a minute, longer when the marketplace is pacing requests.

If a platform job fails (rate-limited, missing fields, account disconnected), the corresponding `platformListings` row lands with `status: 'failed'` and `errorMessage` populated. The other platforms still run independently.

If a platform is refused before its job is queued (no weight where its shipping policy needs one, a currency it cannot publish, the Crossly store not set up), the listing is still created (`201`, a draft) and that platform comes back in `skipped` as `{ "platform", "reason", "code", "details" }`, for example `{ "platform": "crossly", "code": "validation_error", "reason": "Add a weight before listing. …", "details": { "code": "weight_required", … } }`. Fix it (`PATCH` the listing) and crosspost again. In `POST /v1/listings/bulk` such an item is `status: "created"` with its `listingId`; `status: "error"` always means no listing exists for that item.

If the item's plan quota is used up (`createInventoryItem: true` on a free plan past 25 new items this month), the create answers `402 plan_limit_reached` with `details` `{ limitKey, limit, used, plan, resetsAt, upgradeTier, upgradeUrl }` and a `Retry-After` (seconds until `resetsAt`), before anything is written. See [Plan limits](https://crossly.net/docs/api-errors#plan-limits).

### Package weight

A weight (`weightLb` / `weightOz` in `data`, or on the inventory item) is required **only** when a shipping label will be priced or bought from the package. It is decided per listing and per platform, from that listing's effective shipping policy: its `platformOverrides[platform].shippingPolicyPresetId`, else your default shipping preset, else your store's shipping policy.

| Platform | Needs a weight | Why |
| --- | --- | --- |
| `crossly` | on a **calculated** policy | The buyer is quoted, and Crossly buys, the label from the package. Flat-rate and free-shipping policies need none; after a sale, the label flow asks for the weight. |
| `ebay` | on a **calculated** policy | eBay rates calculated shipping from the package. Flat and free policies, and your own eBay business policy (`fulfillmentPolicyId`), need none. |
| `whatnot` | always | Every listing ships on a Whatnot label from a weight-tiered shipping profile. A `shippingProfileId` override also works. |
| `vinted` | always | Vinted's prepaid label is priced by package size. A `packageSizeId` override also works. |
| `mercari` | for Mercari's prepaid label | `shippingClass: "soyo"` (Ship on your own) or a picked shipping class needs none. |
| `depop` | for Depop shipping | A `parcelSize` override, or your own `shippingMethods`, needs none. |
| everyone else | never | Their listing APIs take no weight; it is still sent when the listing has one. |

When a weight is required and missing, that platform is refused with `400 validation_error`, a message that says why from the policy, and `details`:

```json
{
  "code": "weight_required",
  "platform": "crossly",
  "policyId": "8d2b1c1e-4f7a-4a52-9d55-0d6c3f1c2a10",
  "shippingMode": "calculated",
  "requires": "when_calculated",
  "field": "weightLb",
  "platforms": ["crossly"]
}
```

On `POST /v1/listings` and `POST /v1/listings/bulk` the listing is still saved as a draft and the platform comes back in `skipped[]` with these `details`. Add the weight, or move the listing to a flat-rate or free-shipping policy, then crosspost again.

### Coming from eBay

A tool built for eBay can send what it sends eBay. `POST /v1/listings`, each `POST /v1/listings/bulk` item and `PATCH /v1/listings/{id}` accept eBay's shipping shapes as an alias, at the top of the body or inside `data` / `changes`, camelCase or PascalCase. Crossly's own fields stay canonical and win when both are sent.

| eBay sends | Crossly uses it as |
| --- | --- |
| `ShippingDetails` with `ShippingType: "Flat"` and a first-priority `ShippingServiceCost` > 0 (`ShippingServiceAdditionalCost` optional) | A flat-rate shipping policy with that charge. No weight needed. |
| `ShippingType: "Free"`, or a service with `FreeShipping: true` or a cost of 0 | A free-shipping policy. No weight needed. |
| `ShippingType: "Calculated"` (or `CalculatedDomesticFlatInternational`) | Crossly's buyer-pays calculated policy. It needs the package weight and dimensions, as eBay does. |
| `ShippingService` (e.g. `USPSPriority`, `UPSGround`) | The policy's carrier (USPS, UPS or FedEx). |
| `DispatchTimeMax` (1–30) | The policy's handling time in business days. |
| `packageWeightAndSize` `{ weight: { value, unit }, dimensions: { length, width, height, unit } }` (Inventory API), or Trading `ShippingPackageDetails` | `weightLb` / `weightOz` and the package dimensions, converted from POUND, OUNCE, KILOGRAM, GRAM, INCH or CENTIMETER. |
| `listingPolicies.fulfillmentPolicyId` / `paymentPolicyId` / `returnPolicyId` | eBay's own business policies: used for `ebay` when it is a target, ignored for Crossly and every other marketplace. |

Inline shipping becomes a policy preset in your account named after its terms, e.g. `From API (eBay-style): Free shipping, 1-day handling`, and the listing uses it as `policies.shippingPresetId`: checkout charges it, the weight rule above reads it, and every other marketplace gets its terms. Listings with the same terms share one preset; see and edit it under Settings → Policies or `GET /v1/policies`. An explicit `policies.shippingPresetId` wins over inline shipping.

### Warnings

Nothing eBay-shaped fails a create. Each field Crossly mapped or ignored comes back in `warnings`, and so do soft item-specifics problems. Every entry (on create, on each bulk item and on `PATCH`) has one shape, `{ code, message, field?, aspect? }`:

```json
{ "code": "ebay_field_ignored", "field": "listingPolicies.fulfillmentPolicyId",
  "message": "listingPolicies.fulfillmentPolicyId 6213456000 is an eBay business policy, so crossly ignored it. Send the shipping terms (ShippingDetails) or policies.shippingPresetId (GET /v1/policies) instead." }
```

| `code` | Means | Set |
| --- | --- | --- |
| `ebay_field_mapped` | An eBay field was accepted and folded into Crossly's model (e.g. `DispatchTimeMax` became the policy's handling time). | `field` |
| `ebay_field_ignored` | An eBay field was accepted but not used for this listing (e.g. an eBay business policy id when eBay is not a target). | `field` |
| `item_specifics_invalid`, `aspect_cardinality`, `aspect_required_missing`, `aspect_unknown`, `aspect_value_too_long` | A soft item-specifics problem, reported instead of refused because `strictItemSpecifics` is off. | `aspect` (when it concerns one) |

A warning never blocks the write. Treat an unknown `code` as informational: new kinds are added without a version bump.

### Dropship policy

When the listing's inventory item has a supplier source (sent as `supplier` on this call, or already on the item, see [Inventory](https://crossly.net/docs/api-inventory#supplier-source-and-unit-cost)), each marketplace's dropshipping policy applies. A target that forbids it is not published and comes back in `skipped` as `{ "platform", "code": "dropship_not_allowed_on_platform", "reason" }`:

| Policy | Marketplaces | Retail supplier | Wholesale supplier |
| --- | --- | --- | --- |
| allowed | Crossly, Shopify, your own storefronts (WooCommerce, BigCommerce, Wix, Squarespace, Square, GoDaddy, Lightspeed), Google Shopping | listed | listed |
| wholesale only | eBay | skipped | listed |
| prohibited | Poshmark, Mercari, Depop, Etsy, Grailed, Facebook, Amazon, Walmart, and every marketplace not reviewed yet | skipped | skipped |

Every later crosspost (bulk, dashboard, relist) checks the same rule. A crosspost where every target is refused is `422 dropship_not_allowed_on_platform`. The supplier's `handlingTimeDays` becomes the listing's handling time unless `data.handlingTimeDays` sets one.

## Update

```
PATCH /api/v1/listings/{id}
Idempotency-Key: <uuid>
```

Body:

| Field | Required | Notes |
| --- | --- | --- |
| `changes` | yes | Object of fields to apply on each platform (`price`, `title`, `description`, etc.). |
| `data` | — | Alias of `changes` (the name create and bulk create use). Send one or the other; both is a `400`. |
| `platforms` | no | Restrict to a subset. Omit to update on every platform where this listing is live. |
| `clientReferenceId` | no | Set or change **your** id for this listing (string, 1–100), or `null` to clear it. A body with only this field needs no `changes` and touches no marketplace. `409 client_reference_in_use` when another of the seller's listings already carries it (`details.listingId` names it), or when the listing carries an offline-draft id from the Crossly desktop or mobile app or another app's id (`details.reason`), which are never overwritten. |

```bash
curl -X PATCH https://crossly.net/api/v1/listings/8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -d '{
    "changes": { "price": 78 },
    "platforms": ["poshmark", "mercari"]
  }'
```

```json
{
  "jobs": [
    { "platform": "poshmark", "jobId": "poshmark-update-8b1d2e3f-1748189902" },
    { "platform": "mercari",  "jobId": "mercari-update-8b1d2e3f-1748189902"  }
  ]
}
```

Same polling pattern as create. The `platformListings.status` stays `active` throughout — only the data drifts to match.

## Your own item id (`clientReferenceId`)

`clientReferenceId` is your app's own id for an item: your SKU, product or row id. Use it to tie Crossly's listings, orders and sales back to your records without matching on SKU (SKUs get edited, reused and shared by variants; your id does not).

- **Set it** on `POST /v1/listings` (and every item of `POST /v1/listings/bulk`), or later with `PATCH /v1/listings/{id}` (`null` clears it).
- **It dedupes creates.** A create with a reference you already used answers `200` with that listing and `existing: true`; nothing new is made, even if two requests race.
- **It comes back everywhere:** on every listing (`GET /v1/listings`, `GET /v1/listings/{id}`, create and update responses), on every order and each of its `lineItems`, on every sale, and in `order.*`, `sale.*` and `listing.*` webhook payloads delivered to your app.
- **Look items up by it:** `?clientReferenceId=` on `GET /v1/listings`, `GET /v1/orders` and `GET /v1/sales`.
- **It is yours alone.** References are namespaced per OAuth app (your personal access tokens share one namespace). Another app never sees yours, and you never see theirs: on a listing that carries none of yours it reads `null`.

**How it relates to `Idempotency-Key`.** The reference is the durable dedupe for _creating an item_: it holds for as long as the listing exists, across retries, restarts and days. `Idempotency-Key` covers _any_ write for 24 hours: a retried request with the same key replays the first answer instead of running again, and while the first is still running the retry gets `409 idempotency_in_progress` with `Retry-After: 2`. Send both on creates.

## Linking to a listing

To send a seller to one listing in their Crossly dashboard (from your app's UI, an email, a notification), link to its page. Every listing response carries the URL as `dashboardUrl`, so you never build it yourself:

```json
{ "id": "3f2a9c1e-8b7d-4e6f-9a0b-1c2d3e4f5a6b", "dashboardUrl": "https://crossly.net/listings/3f2a9c1e-8b7d-4e6f-9a0b-1c2d3e4f5a6b/edit" }
```

Both URL forms open the listing:

| URL | What it does |
| --- | --- |
| `https://crossly.net/listings/{id}/edit` | The listing's editor. This is `dashboardUrl`. |
| `https://crossly.net/listings/{id}` | Redirects to `/listings/{id}/edit`, keeping the query string (for example your `utm_*` parameters). |

The seller must be signed in to the account (or store) that owns the listing; signed out, Crossly asks them to sign in first and then opens it. Orders carry the same link for each sold listing as `dashboardUrl` on every entry of `lineItems`, and sales carry it as `listingDashboardUrl` (`null` for a sale with no listing behind it).

## Drafts-only apps (`listings:draft`)

`listings:draft` is the scope for an app that prepares listings for the seller to review: an AI lister, a sourcing tool, a photo app. It can never publish, crosspost, relist, delist, delete, or change a live listing. It includes `listings:read`. A token with `listings:write` can do everything below too.

| Call | With `listings:draft` |
| --- | --- |
| `POST /v1/listings`, `POST /v1/listings/bulk` | Allowed when nothing would be dispatched: no `platforms` (absent or `[]`, so no Crossly store publish either), no schedule (`publishAt` / `scheduledPlatforms`) and `data.status` absent or `draft`. The listing is created as a `draft`. |
| `PATCH /v1/listings/{id}` | Allowed while the listing is a draft: status `draft`, no schedule armed, and not live, sold or scheduled on any marketplace. A body that only sets `clientReferenceId` is allowed on any listing, because it changes nothing on a marketplace. |
| `POST /v1/listings/{id}/magic-fill`, `PUT /v1/listings/{id}/custom-fields`, `POST /v1/listings/{id}/revisions/{revisionId}/restore` | Allowed while the listing is a draft. |
| Reads (`GET /v1/listings…`, `POST /v1/listings/by-ids`, check-duplicates) | Allowed (it includes `listings:read`). |
| Everything else that needs `listings:write` (crosspost, relist, delist, delete, schedule, duplicate, bulk edits, tags, photo cleanup, discrepancy resolve, …) | `403 insufficient_scope`. |

A refusal is `403 insufficient_scope` with `required: "listings:write"` and a message saying why (which platform it would publish to, or what makes the listing not a draft). Ask the seller to publish from Crossly, or for `listings:write` if your app really needs to publish.

## Delist

```
DELETE /api/v1/listings/{id}
DELETE /api/v1/listings/{id}?platforms=poshmark,depop
Idempotency-Key: <uuid>
```

Pass `?platforms=` (comma-separated) to delist from a subset; omit to delist everywhere this listing is live.

```bash
curl -X DELETE "https://crossly.net/api/v1/listings/8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f?platforms=poshmark,mercari" \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "jobs": [
    { "platform": "poshmark", "jobId": "poshmark-delist-8b1d2e3f-1748190455" },
    { "platform": "mercari",  "jobId": "mercari-delist-8b1d2e3f-1748190455"  }
  ]
}
```

The corresponding `platformListings` rows move to `status: 'delisted'` and have `delistedAt` populated once the platform confirms.

**Note**: this is a _manual_ delist (reason `manual`). The delist that happens automatically when an item sells on another platform is the [sale cascade](https://crossly.net/guides/sale-detection) — it runs the same job under reason `sold_elsewhere`. You don't need to call this endpoint after a sale; the cascade fires on its own.

## Customs and shipping countries

```
PUT /api/v1/listings/{id}/customs
Idempotency-Key: <uuid>
```

Sets the listing's HS code (6–10 digits), country of origin (ISO alpha-2) and `restrictedCountries` — countries this one item must not ship to on Crossly. Omitted fields are left alone; `null` (or `[]`) clears. `restrictedCountries` needs the listing to be on Crossly already (409 `not_on_crossly`). Response: `{ "data": { "listingId", "hsCode", "countryOfOrigin", "restrictedCountries" } }`.

Which countries the whole storefront ships to, and where it ships from, live on `GET` / `PUT /api/v1/storefront/shipping`: `shippingPolicy.international` is `enabled: false` (domestic only), `shipsTo: ["GB", "CA"]` (selected countries) or `shipsTo: "worldwide"` plus `excludes` (worldwide except); `shipFrom` is your default ship-from address in any country (422 for a sanctioned origin). SDK: `crossly.storefrontShipping.get()`, `.update()`, `.setListingCustoms()`.

## SDK

```ts
import { createClient } from '@crossly/sdk';
const crossly = createClient({ pat: process.env.CROSSLY_PAT! });

const { listing, jobs } = await crossly.listings.create(
  {
    inventoryItemId: '3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d',
    platforms: ['poshmark', 'mercari', 'ebay'],
    data: { title: "Vintage Levi's 501 — 32x32", price: 84 },
  },
  { idempotencyKey: crypto.randomUUID() },
) as { listing: { id: string }; jobs: { platform: string; jobId: string }[] };

console.log(`Listing ${listing.id} dispatched to ${jobs.length} platforms`);

// Drop the price on Poshmark only
await crossly.listings.update(listing.id, {
  changes: { price: 78 },
  platforms: ['poshmark'],
});

// Delist from everywhere
await crossly.listings.delist(listing.id);
```

## Behavior notes

- **Platform availability**. You can only crosspost to platforms you've connected (`/v1/accounts` for cookie platforms, `/v1/connections` for OAuth platforms). Crossposting to a disconnected platform fails the per-platform job with a clear error message
- **Image limits per platform** are enforced platform-side. Poshmark allows 16, Depop 4, eBay up to 24. The worker truncates from the end and warns if you exceeded the cap
- **`status: 'draft'`** on the listing row immediately after create is correct — it flips to `active` once at least one platform job succeeds. If every job fails, status stays at `draft`
- **Don't bypass the pipeline.** Every crosspost / update / delist goes through one server-side pipeline, which calls the platform's API (API platforms) or uses your connected marketplace session (cookie platforms). Hitting per-platform endpoints directly isn't supported and breaks the sale cascade

## Related

- [Inventory](https://crossly.net/docs/api-inventory) — the source of listing defaults
- [Orders](https://crossly.net/docs/api-orders) — what happens when a listing sells
- [Sales](https://crossly.net/docs/api-sales) — the sale + fee record
- [Automation](https://crossly.net/docs/api-automation) — triggers like `listing.created`, `listing.sold`
- [Connecting platforms](https://crossly.net/guides/platform-overview)

---

<sub>Source: [https://crossly.net/docs/api-listings](https://crossly.net/docs/api-listings). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
