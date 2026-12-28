<!-- Synced from https://crossly.net/docs/api-sales.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Sales

> Read this page on crossly.net: **[crossly.net/docs/api-sales](https://crossly.net/docs/api-sales)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

A `sale` is the moment-of-sale snapshot: the price, the platform fee, the cost-of-goods, the net profit, and how Crossly detected it. Unlike orders, sales are **read-only** — they're an append-only log used by analytics, the Schedule C export, and the [sale cascade](https://crossly.net/guides/sale-detection).

One sale ↔ one order ↔ one decrement of `inventoryItems.quantityAvailable`. The DB transaction that inserts a sale also creates the matching order and updates inventory atomically — see [sale detection](https://crossly.net/guides/sale-detection) for the full cascade.

Required scope: `sales:read`.

## Resource shape

| Field | Type | Notes |
| --- | --- | --- |
| `id` | UUID | Server-assigned. |
| `userId` | UUID | Read-only. |
| `inventoryItemId` | UUID \| null | The inventory row that sold. |
| `listingId` | UUID \| null | The listing this sale originated from. |
| `clientReferenceId` | string \| null | **Your** id for that listing ([`clientReferenceId`](https://crossly.net/docs/api-listings#your-own-item-id-clientreferenceid)). `null` when you gave none. |
| `platformListingId` | UUID \| null | The specific platform-listing row. |
| `orderId` | UUID \| null | The matching `orders` row (populated in 99% of cases — null only if a `sales` row exists without a corresponding order, which is rare and usually a sync artifact). |
| `platform` | string | `poshmark`, `mercari`, `ebay`, `etsy`, etc. |
| `platformOrderId` | string \| null | The marketplace's native order ID. Used as the idempotency key on detection: `(platform, platformOrderId)` is unique. |
| `salePrice` | decimal string | What the buyer paid, before any platform-side adjustments. |
| `platformFee` | decimal string | Marketplace cut. Computed from the marketplace's published fee schedule. |
| `shippingCost` | decimal string | What you paid for shipping, if Crossly knows. |
| `costOfGoods` | decimal string | Pulled from `inventoryItems.invoices` (COGS allocation). |
| `netProfit` | decimal string | `salePrice − platformFee − shippingCost − costOfGoods`. |
| `detectedBy` | string | How we found out about this sale: `webhook` (API marketplaces, pushed or polled), `extension_poll` (marketplaces without a seller API), `email_fallback`, `health_sweep`, `manual`, `initial_ledger` or `onchain`. See [Detection sources](#detection-sources-detectedby). |
| `detectedAt` | ISO 8601 | When Crossly first recorded the sale. **This is not necessarily when the buyer paid** — for IMAP and polling detection it may lag by minutes. |
| `documents` | `{ url, name }[]` \| null | Attached documents (e.g. invoices, receipts). |

## List sales

```
GET /api/v1/sales?page=1&limit=50
```

| Param | Notes |
| --- | --- |
| `clientReferenceId` | Only sales of the listing carrying **your** id. |
| `page`, `limit` | See [Pagination](https://crossly.net/docs/api-pagination). Server doesn't yet filter by platform or date at this endpoint — use the analytics endpoints for aggregates, or filter client-side. |

```bash
curl -sS "https://crossly.net/api/v1/sales?limit=100" \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "data": [
    {
      "id": "f9e8d7c6-b5a4-3210-9876-543210fedcba",
      "userId": "b2c4e6a8-1d3f-4567-89ab-cdef01234567",
      "inventoryItemId": "3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d",
      "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f",
      "platformListingId": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
      "orderId": "0a1b2c3d-4e5f-6789-abcd-ef0123456789",
      "platform": "poshmark",
      "platformOrderId": "6655aa1b2c3d4e5f6789abc",
      "salePrice": "84.00",
      "platformFee": "16.79",
      "shippingCost": "7.97",
      "costOfGoods": "12.00",
      "netProfit": "47.24",
      "detectedBy": "extension_poll",
      "detectedAt": "2026-05-22T19:08:42.110Z",
      "documents": null
    }
  ],
  "pagination": { "page": 1, "limit": 100 }
}
```

Sorted newest-first by `detectedAt`. The endpoint omits `total` and `pages` for performance — walk to the end by checking `data.length < limit`.

## Get one

There is **no** `GET /v1/sales/{id}` endpoint. Sales are read via the list endpoint or via the linked `orders` row:

```ts
const order = await crossly.orders.get(orderId) as { id: string };
// The sale data is partially mirrored on the order (salePrice, platformFee).
// To get the sale row itself, paginate /v1/sales and filter client-side.
```

This was a deliberate decision — sales are an aggregate stream, not a primary key surface. Most callers want either the analytics rollups (below) or the order detail.

## Fee breakdown

`platformFee` is computed from each marketplace's fee schedule, the same calculation the dashboard uses. Examples (as of 2026-Q2):

| Platform | Fee structure (approximate) |
| --- | --- |
| Poshmark | 20% over $15; flat $2.95 under $15 |
| Mercari | 10% selling fee + 2.9% + $0.50 payment fee |
| Depop | 10% selling fee + payment processing |
| eBay | Final value fee per category (~12.9%) + per-order $0.30 + payment processing |
| Etsy | 6.5% transaction + 3% + $0.25 payment + $0.20 listing |
| Whatnot, Vestiaire, Grailed, Vinted, OfferUp | Per-platform; see source |
| Shopify | 2.9% + $0.30 (your processor — Shopify Payments) |

Cross-check against the marketplace's payout statement when reconciling — platforms occasionally adjust fee structures and Crossly keeps up via the shared constants.

`netProfit = salePrice − platformFee − shippingCost − costOfGoods`. If your inventory item doesn't have invoice data yet, `costOfGoods` will be `null` and `netProfit` will overstate. Backfill via the dashboard's invoice editor or via PATCH on the inventory item.

## Detection sources (`detectedBy`)

| Value | Where the sale came from |
| --- | --- |
| `webhook` | An API marketplace reported the order: a signed webhook (Shopify, eBay) or one of Crossly's order pollers (Etsy, WooCommerce, StockX and the other API marketplaces, every few minutes). The most reliable. |
| `extension_poll` | Crossly's servers found it on a marketplace without a seller API (Poshmark, Mercari, Depop…), using the session the seller connected. Checked about every 30 minutes. The name is historical: the browser extension itself never detects sales. |
| `email_fallback` | The email scanner matched a sale-notification email to a listing. Last-resort fallback. |
| `health_sweep` | A listing check found the marketplace reports the listing sold (e.g. sold out) with no order to read. No real order id. |
| `manual` | You recorded it yourself (**Mark sold elsewhere**). |
| `initial_ledger` | A past sale imported once when an account was first connected. Already completed: not an order to fulfil. |
| `onchain` | An NFT sale read off the chain. |

For details on how Crossly avoids double-counting a sale that arrives by both webhook and IMAP, see [Sale detection](https://crossly.net/guides/sale-detection) — the short version is idempotency on `(platform, platformOrderId)`.

## Analytics, not raw sales

For dashboards and reports, hit the aggregate endpoints rather than walking `/v1/sales`:

- `GET /v1/analytics/summary?days=30` — headline KPIs
- `GET /v1/analytics/by-platform?days=30` — per-platform breakdown
- `GET /v1/analytics/timeseries?days=90` — daily series
- `GET /v1/tax/schedule-c?year=2025` — annual Schedule C JSON

See [Analytics](https://crossly.net/docs/api-analytics).

## SDK

```ts
import { createClient } from '@crossly/sdk';
const crossly = createClient({ pat: process.env.CROSSLY_PAT! });

// Latest 100 sales
const { data: sales } = await crossly.sales.list({ limit: 100 }) as {
  data: Array<{ id: string; platform: string; salePrice: string; netProfit: string }>;
};

const total = sales.reduce((sum, s) => sum + Number(s.salePrice), 0);
console.log(`Recent 100 sales: $${total.toFixed(2)} GMV`);
```

## Behavior notes

- **Immutable.** There is no PATCH or DELETE on sales. If a sale was recorded wrong (e.g. wrong inventory item linked), correct it via the dashboard's "Edit sale" flow — that writes corrections via the same internal service that handles cascades
- **Sale events fire a `sale.detected` webhook** with the full sale + order payload. Subscribe to that rather than polling. See [Webhooks](https://crossly.net/docs/api-webhooks)
- **No date filter on the list endpoint yet.** Use `/v1/analytics/timeseries` for time-bounded queries, or pull all sales and filter client-side

## Related

- [Orders](https://crossly.net/docs/api-orders) — the fulfillment-side sibling
- [Sale detection](https://crossly.net/guides/sale-detection) — the cascade that creates sales
- [Analytics](https://crossly.net/docs/api-analytics)
- [Webhooks](https://crossly.net/docs/api-webhooks) — `sale.detected`

---

<sub>Source: [https://crossly.net/docs/api-sales](https://crossly.net/docs/api-sales). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
