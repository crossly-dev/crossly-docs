<!-- Synced from https://crossly.net/docs/api-orders.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Orders

> Read this page on crossly.net: **[crossly.net/docs/api-orders](https://crossly.net/docs/api-orders)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

An `order` is the fulfillment-side record of something that sold. It has the buyer, the address (when available), the tracking, the carrier status, and the dollar accounting (sale price, platform fee, label cost, COGS, net profit). Every successful sale produces one `orders` row and one corresponding `sales` row.

Required scope: `orders:read` for reads, `orders:write` for tracking + refunds.

## Resource shape

| Field | Type | Notes |
| --- | --- | --- |
| `id` | UUID | Server-assigned. |
| `inventoryItemId` | UUID \| null | The inventory item that sold. Null on rare orders without a linked item. |
| `listingId` | UUID \| null | The crossposted listing this order came from. |
| `clientReferenceId` | string \| null | **Your** id for that listing ([`clientReferenceId`](https://crossly.net/docs/api-listings#your-own-item-id-clientreferenceid), set on create or update). `null` when you gave none. Each line item carries its own `clientReferenceId` too. Match sales to your items by it rather than by SKU. |
| `platformListingId` | UUID \| null | The specific platform-listing row this order came from. |
| `platform` | string | `poshmark`, `mercari`, `ebay`, `etsy`, etc. |
| `platformOrderId` | string \| null | Marketplace-native order ID. Used for idempotency on sale detection. |
| `buyerUsername` | string \| null | The marketplace handle of the buyer. |
| `buyerAddress` | jsonb \| null | `{ fullName, street1, street2, city, state, zip, country, phone }` once available. Cookie-platform orders may have this null until the address fetch job completes. |
| `status` | string | See lifecycle below. |
| `packagePresetId` | UUID \| null | Which package preset (dimensions / weight) you've assigned. |
| `carrier`, `service` | string \| null | Carrier (`usps`, `ups`, `fedex`) and service (`Priority`, `First Class`, etc.). |
| `trackingNumber` | string \| null | The shipper's tracking number. |
| `easypostShipmentId`, `easypostTrackerId`, `easypostRateId` | string \| null | References for a label bought through Crossly Shipping. The names are legacy (an earlier shipping provider): `easypostShipmentId` is the shipment, `easypostRateId` the rate you bought, `easypostTrackerId` the purchased label. |
| `shippingLabelUrl` | string \| null | URL to the PDF / PNG label. |
| `labelPurchasedAt`, `shippedAt`, `deliveredAt` | timestamp | Lifecycle markers. |
| `estimatedDelivery` | date | Carrier's estimate. |
| `carrierStatus`, `carrierStatusDetail` | string | The carrier's most recent status. |
| `trackingSubmittedAt`, `trackingSubmitStatus` | timestamp / string | When tracking was pushed back to the marketplace and whether it succeeded. |
| `salePrice` | number \| null | Dollars for the line, tax excluded. Same value and type as the `order.created` webhook. Null while `detailsPending`. |
| `platformFee` | number \| null | Dollars: the marketplace's cut (`feeSource` says whether it is the charged fee or an estimate). |
| `taxCollected`, `shippingCharged` | number \| null | Dollars: tax the marketplace remitted (never income) and the buyer-paid shipping part of the price. |
| `feeSource` | string \| null | `exact` (the marketplace reported the fee) or `estimated`. |
| `detailsPending` | boolean | The sale was recorded before its price and buyer loaded: money is null and `lineItems` is empty, never a $0 sale. |
| `sku` | string \| null | The listing's SKU. |
| `quantity` | integer | Units on this order. |
| `lineItems` | array | Exactly the webhook's `lineItems`: one entry `{ lineKey, listingId, inventoryItemId, platformListingId, sku, variantId, quantity, unitPrice, total }`. `platformListingId` here is the marketplace's listing id, `sku` the variant SKU else the listing's, `unitPrice`/`total` dollars. A multi-item marketplace order is one order per line, sharing `platformOrderId`, each with its own `lineKey`. Empty when there is no priced sale or no listing behind it. |
| `labelCost` | decimal string | What you paid for shipping (if known). |
| `costOfGoods` | decimal string | Pulled from the inventory item's invoice records. |
| `isDisputed`, `disputeReason`, `disputePlatformCaseId`, `disputeResolvedAt` | various | Dispute tracking. |
| `refundAmount`, `refundReason`, `refundPlatformId`, `refundedAt` | various | Populated by the refund flow. |
| `notes` | string \| null | Private notes. |
| `createdAt`, `updatedAt` | ISO 8601 |  |

### Status lifecycle

```
needs_fulfillment ─► label_purchased ─► shipped ─► in_transit ─► delivered ─► (closed)
                  └► refunded (partial or full)
                  └► disputed ─► resolved
```

`status` is the high-level signal; the carrier's own status is in `carrierStatus` once the parcel is moving. An order becomes `shipped` when you mark it shipped (or add a tracking number) or at the carrier's first in-network scan (`TRANSIT`), whichever comes first. A `PRE_TRANSIT` scan only means a label exists and leaves the order at `label_purchased`. Later `TRANSIT` scans move it to `in_transit`, and `DELIVERED` to `delivered`. `order.shipped` and `order.delivered` fire once each, however the order got there.

## List orders

```
GET /api/v1/orders?status=needs_fulfillment&platform=poshmark&page=1&limit=50
```

| Param | Notes |
| --- | --- |
| `status` | Exact-match. Common values: `needs_fulfillment`, `shipped`, `delivered`, `refunded`, `disputed`. |
| `platform` | Filter to one marketplace. |
| `clientReferenceId` | Only orders for the listing carrying **your** id. |
| `page`, `limit` | See [Pagination](https://crossly.net/docs/api-pagination). |

```bash
curl -sS "https://crossly.net/api/v1/orders?status=needs_fulfillment&limit=50" \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "data": [
    {
      "id": "0a1b2c3d-4e5f-6789-abcd-ef0123456789",
      "inventoryItemId": "3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d",
      "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f",
      "platform": "poshmark",
      "platformOrderId": "6655aa1b2c3d4e5f6789abc",
      "buyerUsername": "denimhead_kc",
      "buyerAddress": {
        "fullName": "Sam Carter",
        "street1": "1842 Walnut St",
        "city": "Kansas City",
        "state": "MO",
        "zip": "64108",
        "country": "US"
      },
      "status": "needs_fulfillment",
      "salePrice": 84,
      "platformFee": 16.79,
      "taxCollected": null,
      "shippingCharged": null,
      "feeSource": "exact",
      "detailsPending": false,
      "sku": "DNM-501-32",
      "quantity": 1,
      "lineItems": [
        {
          "lineKey": null,
          "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f",
          "inventoryItemId": "3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d",
          "platformListingId": "6655a0f1e2d3c4b5a6978877",
          "sku": "DNM-501-32",
          "variantId": null,
          "quantity": 1,
          "unitPrice": 84,
          "total": 84
        }
      ],
      "appShare": null,
      "createdAt": "2026-05-22T19:08:42.110Z"
    }
  ],
  "pagination": { "page": 1, "limit": 50 }
}
```

## Get one

```
GET /api/v1/orders/{id}
```

Returns the full order. `404 not_found` if it's not yours.

```bash
curl -sS https://crossly.net/api/v1/orders/0a1b2c3d-4e5f-6789-abcd-ef0123456789 \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

## Submit tracking

```
POST /api/v1/orders/{id}/tracking
Content-Type: application/json
Idempotency-Key: <uuid>
```

Pushes the tracking number back to the originating marketplace via the appropriate dispatcher. Required body:

```json
{
  "trackingNumber": "9405511899561234567890",
  "carrier": "usps"
}
```

```bash
curl -X POST https://crossly.net/api/v1/orders/0a1b2c3d-4e5f-6789-abcd-ef0123456789/tracking \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 2f3a4b5c-6d7e-8f9a-0b1c-2d3e4f5a6b7c" \
  -d '{ "trackingNumber": "9405511899561234567890", "carrier": "usps" }'
```

Response:

```json
{ "jobId": "submit-tracking-0a1b2c3d-1748190771" }
```

The actual platform-side submit is asynchronous. The order's `trackingNumber` and `carrier` fields update immediately; `trackingSubmittedAt` and `trackingSubmitStatus` populate once the dispatcher confirms.

If you've already bought a label through Crossly, the tracking is submitted automatically as soon as the label is purchased. You don't need to call this endpoint in that flow — it's for sellers who buy labels outside Crossly.

## Void a label

```
POST /v1/orders/:id/label/void
```

Scope: `orders:write`. Voids the order's unused Crossly Shipping label and refunds it: the whole wallet charge comes back, the 5% markup included, and an order that was waiting on the label goes back to `needs_fulfillment` with its label fields cleared. No body.

You can void a label until the carrier scans the parcel, for up to 30 days after you bought it. The voided label stays in the order's parcel history marked voided, and its postage stops counting against the sale. Repeating the call is safe: it returns the same result with `alreadyVoided: true` and refunds nothing again.

```json
{
  "orderId": "0a1b2c3d-4e5f-6789-abcd-ef0123456789",
  "alreadyVoided": false,
  "refundedCents": 882,
  "status": "needs_fulfillment",
  "voidedTrackingNumber": "9400111899561234567890",
  "tracking": {
    "platform": "ebay",
    "platformName": "eBay",
    "outcome": "update_manually",
    "message": "eBay still shows the voided tracking, and Crossly can't change it there. Update the tracking on eBay.",
    "platformOrderUrl": "https://www.ebay.com/mesh/ord/details?orderid=12-34567-89012"
  }
}
```

`tracking.outcome` tells you what happens to tracking Crossly already sent to the marketplace:

| `outcome` | Meaning |
| --- | --- |
| `not_submitted` | The tracking never reached the marketplace. Nothing to change. |
| `removal_queued` | Crossly is removing it (Shopify: the fulfillment is cancelled), so the order reads as unshipped there again. |
| `replace_on_next_label` | The marketplace can overwrite it (BigCommerce, BrickLink, Mana Pool, POIZON). The next label you buy for the order, or the next tracking number you submit, replaces the old number. |
| `update_manually` | The marketplace has no way for Crossly to change it (eBay, Etsy and most others). Update it there; `platformOrderUrl` links to the order. |

The order's `trackingSubmitStatus` records the same thing afterwards: `removal_pending` then `removed`, `replace_pending` until the replacement goes out, or `stale_on_platform`.

| Error code | Status | When |
| --- | --- | --- |
| `no_label` | 409 | The order has no label bought through Crossly Shipping (a marketplace's prepaid label is voided on the marketplace). |
| `label_already_scanned` | 409 | The carrier has scanned the parcel, or the order is already marked shipped. |
| `void_window_passed` | 409 | The label is more than 30 days old. |
| `label_void_failed` | 502 | The carrier refused the void. The label is still valid and nothing was refunded. |

## Issue a refund

**Use `POST /v1/orders/{id}/refunds`** (scope `orders:refund`): full or partial, with a reason and line items, never past what the buyer paid, and each request refunded once. It is documented in [Managing orders as a channel app](https://crossly.net/docs/api-channel-orders#refund), and `GET /v1/orders/{id}/refunds` lists every refund on the order.

### Deprecated: `POST /v1/orders/{id}/refund`

The older single-refund route still works and keeps its response (`{ "refundId", "amount" }`, now with `id`, `totalRefunded`, `remaining`, `replayed`), and it now runs through the same refund path as `/refunds`:

- The same request twice refunds once: the `Idempotency-Key` header, or the body when there is none, identifies it. Two deliberately identical partial refunds need two keys.
- It never refunds past the order: `422 refund_exceeds_remaining` (with `remaining`), `409 already_refunded`.
- A platform with no refund wire is `422 not_supported_on_platform`; a refund the marketplace refuses is still `400 refund_failed`.
- A partial refund keeps the order's status; the refund that empties it flips it to `refunded`.
- `order.refunded` and `refund.issued` fire.

Responses carry `Deprecation: true`. It accepts `orders:write` for existing integrations; new integrations should hold `orders:refund` and call `/refunds`.

## Orders vs sales

These two records are siblings — both created in the same transaction when a sale is detected:

- **`orders`** is the fulfillment view. Address, tracking, shipping, dispute state. You'll PATCH this row as shipping progresses
- **`sales`** is the accounting view. Sale price, fee, COGS, net profit. Read-only — it's a fact about what happened at the moment of sale

Every order has at most one sale. Every sale has exactly one order (the `orderId` foreign key). See [Sales](https://crossly.net/docs/api-sales) for the read-only sales reference, and the [sale detection cascade](https://crossly.net/guides/sale-detection) doc for the end-to-end flow.

## SDK

```ts
import { createClient } from '@crossly/sdk';
const crossly = createClient({ pat: process.env.CROSSLY_PAT! });

// List unfulfilled
const { data: pending } = await crossly.orders.list({
  status: 'needs_fulfillment',
  limit: 50,
}) as { data: Array<{ id: string; platform: string; buyerUsername: string }> };

// Submit tracking
await crossly.orders.submitTracking(
  pending[0].id,
  { trackingNumber: '9405511899561234567890', carrier: 'usps' },
  { idempotencyKey: crypto.randomUUID() },
);

// Void an unused label (refunded to the shipping wallet in full)
const voided = await crossly.orders.voidLabel(pending[0].id, { idempotencyKey: crypto.randomUUID() });
if (voided.tracking.outcome === 'update_manually') console.log(voided.tracking.message);

// Refund
await crossly.orders.refund(
  pending[0].id,
  { amount: 12.5, reason: 'Buyer reported missing care label.' },
  { idempotencyKey: crypto.randomUUID() },
);
```

## Behavior notes

- **Cookie-platform buyer addresses arrive late.** Poshmark, Mercari, Depop, Vinted etc. don't include the buyer address in their sale notification — Crossly's servers fetch it asynchronously with a follow-up job. Expect `buyerAddress` to populate within a few minutes
- **Disputes** are surfaced as `isDisputed: true` with `disputeReason` and `disputePlatformCaseId` set. You can flag one with `POST /v1/orders/{id}/dispute` (or many with `POST /v1/orders/bulk-mark-disputed`); resolution still happens in the marketplace's dispute UI
- **Carrier tracking sync** updates `carrierStatus`, `carrierStatusDetail`, `shippedAt`, `deliveredAt` and the order `status` (`shipped`, `in_transit`, `delivered`) as the carrier reports scans, with a 30-minute re-check as a safety net. You don't need to poll the carrier yourself. A tracking-driven change fires the same `order.shipped` / `order.delivered` webhooks as an order update, once per transition
- The full sale-detection mechanics — idempotency on `(platform, platformOrderId)`, delist cascade to other platforms, etc. — live in [Sale detection](https://crossly.net/guides/sale-detection)

## More order endpoints

| Endpoint | What it does |
| --- | --- |
| `PATCH /v1/orders/{id}` | Update status, notes or tracking. |
| `GET /v1/orders/counts` | Badge counts by status. |
| `GET /v1/orders/{id}/cancel-eligibility`, `POST /v1/orders/{id}/cancel` | Whether an order can be cancelled and with which reasons; cancel it before it ships. |
| `POST /v1/orders/{id}/refunds`, `GET …/refunds`, `POST …/refunds/{refundId}/resolve` | Refund in full or in part, list refunds, settle one Crossly could not confirm. |
| `POST /v1/orders/{id}/message` | Message the buyer on the marketplace. |
| `POST /v1/orders/{id}/rates`, `POST …/label`, `POST …/label/void`, `GET …/label/print`, `POST …/pickup-label` | Crossly Shipping: quote, buy, void and print a label; a label for a pickup-point order. |
| `GET /v1/orders/{id}/shipping-protection` | Insurance, signature and customs starting values: the store's rules applied to the order total, and the order lines as customs items when the label crosses a border. Send `insurance` (`{ amountCents }`, `null` = none), `signature` (`none` \| `standard` \| `adult`) and `customs` (`{ contentsType, items[], eelPfc? }`) on `POST …/rates`: every quoted rate includes their cost. |
| `POST /v1/orders/{id}/platform-label/pull` (also `…/pull-platform-label`) | Fetch the marketplace's prepaid label into Crossly. |
| `GET /v1/orders/{id}/platform-label/state`, `GET …/options`, `GET …/url`, `POST …/quote`, `POST …/purchase`, `POST …/package/quote`, `POST …/package`, `GET …/packing-slip` | Marketplace-issued labels, one set of routes for every platform: the platform's shipment, purchase options and quote, buying (or generating) the label, the package it is priced from, and the platform's own packing slip. Each platform supports what its label capability declares; any other order gets a 400. |
| `GET /v1/orders/{id}/whatnot/shipment`, `POST …/whatnot/package/quote`, `POST …/whatnot/package`, `POST …/whatnot/label`, `GET …/whatnot/packing-slip` | Kept aliases of the platform-label routes for Whatnot orders. |
| `GET /v1/orders/pickup-ready`, `POST`/`GET /v1/orders/pickups`, `POST`/`GET /v1/orders/scan-forms`, `GET …/scan-forms/{id}` | Carrier pickups and SCAN forms for labelled orders. |
| `GET /v1/orders/{id}/packing-slip`, `POST /v1/orders/bulk-packing-slips`, `GET …/proof-of-delivery` | Packing slips (PDF) and proof of delivery. |
| `GET /v1/orders/{id}/shipments`, `…/units`, `…/evidence` | Parcels, identified units shipped, and packing and arrival evidence. |
| `POST /v1/orders/{id}/link-listing` | Link an unmatched sale to one of your listings (marks it sold, delists it elsewhere). |
| `POST /v1/orders/import` | Re-pull connected marketplaces' order history for a window of days. |
| `POST /v1/orders/bulk-mark-shipped`, `…/bulk-delete`, `…/bulk-export` | Bulk ship, delete, or export as CSV. |
| `POST /v1/orders/bulk-message`, `…/bulk-mark-delivered`, `…/bulk-mark-completed` | Message the buyers of up to 100 orders (a body or saved reply, `{buyer}` `{item}` `{price}` `{tracking}` filled per order), or mark a selection delivered or completed. Per-order results. |
| `POST /v1/orders/bulk-reprint-labels`, `…/bulk-cancel` | One PDF of the labels the orders already have, in one paper size; cancel in two steps (without `confirm` it only checks, listing the ineligible orders and why; `confirm: true` cancels the eligible ones). |

Request and response schemas are in the [Seller API reference](https://crossly.net/docs/ref-crossly-seller-api).

## Related

- [Sales](https://crossly.net/docs/api-sales)
- [Returns](https://crossly.net/docs/api-returns)
- [Managing orders as a channel app](https://crossly.net/docs/api-channel-orders) — cancel, refunds (`orders:refund`) and buyer messages for connected seller tools
- [Webhooks](https://crossly.net/docs/api-webhooks) — `order.created`, `order.shipped`, `order.delivered`, `refund.issued`
- [Errors](https://crossly.net/docs/api-errors) — `refund_failed`, idempotency rules

---

<sub>Source: [https://crossly.net/docs/api-orders](https://crossly.net/docs/api-orders). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
