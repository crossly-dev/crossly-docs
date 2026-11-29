<!-- Synced from https://crossly.net/docs/api-analytics.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Analytics

> Read this page on crossly.net: **[crossly.net/docs/api-analytics](https://crossly.net/docs/api-analytics)**, the always-current version.

`/v1/analytics/*` and `/v1/tax/*` are the aggregate endpoints. They take the raw `sales` and `orders` data and return summaries you can drop straight into a dashboard or a tax export.

The reads require `analytics:read`; the mileage and tax reads also accept the narrower `tax:read`, and writing mileage entries needs `tax:write`.

## Headline summary

```
GET /api/v1/analytics/summary?days=30
```

| Param | Default | Min | Max |
| --- | --- | --- | --- |
| `days` | `30` | `1` | `365` |

Returns a single row aggregating the window:

```bash
curl -sS "https://crossly.net/api/v1/analytics/summary?days=30" \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "days": 30,
  "sales": 47,
  "revenue": 3284.50,
  "fees": 521.18
}
```

| Field | Meaning |
| --- | --- |
| `days` | Echo of the window. |
| `sales` | Count of `sales` rows with `detected_at >= now() - days`. |
| `revenue` | Sum of `sale_price`. |
| `fees` | Sum of `platform_fee`. |

Use it for the "last 30 days" tile on your homepage.

## By-platform breakdown

```
GET /api/v1/analytics/by-platform?days=30
```

Same `days` semantics. Returns one row per platform with `count > 0` in the window:

```bash
curl -sS "https://crossly.net/api/v1/analytics/by-platform?days=90" \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "days": 90,
  "breakdown": [
    { "platform": "poshmark", "sales": 84, "revenue": 5410.20, "fees": 1082.04, "netProfit": 2914.51 },
    { "platform": "mercari",  "sales": 42, "revenue": 2189.00, "fees":  281.34, "netProfit": 1418.66 },
    { "platform": "ebay",     "sales": 31, "revenue": 4892.75, "fees":  631.17, "netProfit": 3210.18 },
    { "platform": "depop",    "sales":  9, "revenue":  548.50, "fees":   60.85, "netProfit":  321.04 }
  ]
}
```

| Field | Meaning |
| --- | --- |
| `platform` | Platform ID. |
| `sales` | Count of sales on that platform in the window. |
| `revenue` | Sum of `sale_price`. |
| `fees` | Sum of `platform_fee`. |
| `netProfit` | Sum of `net_profit` (`salePrice − fees − labelCost − costOfGoods`). |

Sort it yourself client-side — the server returns it in arbitrary order.

## Daily time series

```
GET /api/v1/analytics/timeseries?days=30
```

Returns one row per UTC calendar day in the window, ordered ascending:

```bash
curl -sS "https://crossly.net/api/v1/analytics/timeseries?days=14" \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "days": 14,
  "series": [
    { "day": "2026-05-12", "sales": 2, "revenue":  142.50 },
    { "day": "2026-05-13", "sales": 0, "revenue":    0.00 },
    { "day": "2026-05-14", "sales": 5, "revenue":  398.20 },
    { "day": "2026-05-15", "sales": 1, "revenue":   58.00 },
    { "day": "2026-05-16", "sales": 3, "revenue":  221.10 },
    { "day": "2026-05-17", "sales": 4, "revenue":  287.45 },
    { "day": "2026-05-18", "sales": 1, "revenue":   62.50 },
    { "day": "2026-05-19", "sales": 0, "revenue":    0.00 },
    { "day": "2026-05-20", "sales": 2, "revenue":  168.00 },
    { "day": "2026-05-21", "sales": 6, "revenue":  482.34 },
    { "day": "2026-05-22", "sales": 3, "revenue":  204.50 },
    { "day": "2026-05-23", "sales": 1, "revenue":   84.00 },
    { "day": "2026-05-24", "sales": 4, "revenue":  315.20 },
    { "day": "2026-05-25", "sales": 2, "revenue":  149.00 }
  ]
}
```

**Days with zero sales are included** as `{ sales: 0, revenue: 0 }`. That's intentional — your chart axis stays continuous without client-side gap-filling.

The grouping is by UTC calendar day (`AT TIME ZONE 'UTC'`). If your store operates in a different timezone, shift the days client-side or use the smaller windows where the boundary error is negligible.

## Mileage (Tax)

For sellers who claim the IRS mileage deduction (sourcing trips, post-office runs).

### List entries

```
GET /api/v1/mileage?year=2025&page=1&limit=100
```

| Param | Default | Notes |
| --- | --- | --- |
| `year` | – | Optional filter — omitted = all years. |
| `limit` | `100` | Caps at `200`. |
| `page` | `1` |  |

```bash
curl -sS "https://crossly.net/api/v1/mileage?year=2025" \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "data": [
    {
      "id": "e1f2a3b4-c5d6-7890-1234-567890abcdef",
      "date": "2025-04-12",
      "miles": "14.8",
      "purpose": "Sourcing — Goodwill bins",
      "fromCity": "Brooklyn, NY",
      "toCity": "Long Island City, NY",
      "createdAt": "2025-04-12T22:11:18.110Z"
    }
  ]
}
```

### Annual summary

```
GET /api/v1/mileage/summary?year=2025
```

```bash
curl -sS "https://crossly.net/api/v1/mileage/summary?year=2025" \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "year": 2025,
  "ratePerMile": 0.70,
  "totalMiles": 1284.4,
  "deduction": 899.08,
  "entryCount": 142
}
```

`ratePerMile` is the published IRS standard mileage rate for that tax year. `deduction` is `round(totalMiles * ratePerMile, 2)`.

`year` defaults to the current calendar year if omitted.

## Schedule C

```
GET /api/v1/tax/schedule-c?year=2025
```

Returns a JSON object pre-populated for IRS Form 1040 Schedule C — gross receipts, returns and allowances, cost of goods sold, expenses, net profit. The shape mirrors the line items on the form so you can pipe it straight into bookkeeping software.

```bash
curl -sS "https://crossly.net/api/v1/tax/schedule-c?year=2025" \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  | jq
```

The exact response shape depends on which tax-year-specific lines apply — call the endpoint and inspect. Common top-level keys: `grossReceipts`, `returnsAndAllowances`, `costOfGoodsSold`, `expenses.*`, `netProfit`.

`year` defaults to **last year** (so calling without a year in March 2026 gets you 2025). This is what you usually want during tax season.

The export is opinionated — Crossly assumes single-member LLC / sole proprietor. If you operate under a different entity, treat it as a worksheet, not a finished return.

## Sales tax on Crossly marketplace sales

Crossly collects sales tax as the marketplace facilitator only where it holds a tax registration. These reads say where that is today and which of your Crossly sales it did not collect on (see [Sales tax on Crossly sales](https://crossly.net/guides/crossly-sales-tax)). They accept `tax:read` or `orders:read`, and cover Crossly's own marketplace only.

```
GET /api/v1/tax/crossly-collects                         # where Crossly collects now: { data: [registration], meta: { jurisdictions, refreshedAt } }
GET /api/v1/tax/sales-tax?from=2026-01-01&to=2026-12-31  # not-collected sales by jurisdiction, totals, where Crossly collects
GET /api/v1/tax/sales-tax/not-collected?from=&to=&page=1&limit=100   # the sales themselves, newest first
GET /api/v1/orders/{id}/sales-tax                        # one order: collectedBy, reason, jurisdiction, taxCents, notice
```

`collectedBy` is `crossly` or `not_collected`. A not-collected sale carries a `reason` (`not_registered`, `unavailable`, `exempt`, `not_taxable`, `cross_border`) and `mayOwe: true` when the seller may owe the tax themselves (`not_registered`, `unavailable`, or a sale recorded before reasons existed). `from` / `to` are `YYYY-MM-DD`, inclusive, defaulting to this calendar year. These are disclosures, not tax calculations.

## SDK

```ts
import { createClient } from '@crossly/sdk';
const crossly = createClient({ pat: process.env.CROSSLY_PAT! });

const summary    = await crossly.analytics.summary({ days: 30 });
const byPlatform = await crossly.analytics.byPlatform({ days: 90 });
const timeseries = await crossly.analytics.timeseries({ days: 14 });

const mileage = await crossly.tax.mileage({ year: 2025 });
const mileageSummary = await crossly.tax.mileageSummary({ year: 2025 });
const scheduleC = await crossly.tax.scheduleC({ year: 2025 });

const collects  = await crossly.tax.crosslyCollects();
const salesTax  = await crossly.tax.salesTax({ from: '2026-01-01' });
const notTaxed  = await crossly.tax.salesTaxNotCollected({ page: 1, limit: 100 });
const orderTax  = await crossly.tax.orderSalesTax(orderId);
```

## More analytics endpoints

| Endpoint | What it returns |
| --- | --- |
| `GET /v1/analytics/dashboard` | The dashboard in one call: KPIs, breakdowns and recent activity. |
| `GET /v1/analytics/today` | Today's checklist and a 14-day activity streak. |
| `GET /v1/analytics/items` | Per-item profit and loss for sold inventory. |
| `GET /v1/analytics/bookkeeping` | Monthly profit and loss with a per-platform breakdown for a calendar year. |

Mileage entries can also be corrected or removed with `PATCH` / `DELETE /v1/mileage/{id}` (scope `tax:write`).

## Behavior notes

- **No filter on `days` granularity finer than 1 day.** For hourly / minutely analysis, walk `/v1/sales` and aggregate client-side
- **All sums skip `NULL`.** A sale without a `cost_of_goods` doesn't drag down `netProfit` — it's simply excluded. Surface this caveat in your UI if precision matters
- **Numbers are JSON numbers**, not strings. Note the difference from the `/v1/sales` endpoint, which returns decimal strings (`"84.00"`) to preserve precision. The aggregate endpoints convert via `::float` for Postgres-native sums, which means you can hit 2^53 precision concerns for very high-revenue accounts (over ~$90M in a single rollup). Practically not an issue
- **Sub-second freshness.** Aggregates query `sales` live — there's no caching layer. A sale detected one second ago shows up here one second later

## Related

- [Sales](https://crossly.net/docs/api-sales) — the underlying immutable log
- [Orders](https://crossly.net/docs/api-orders)
- [Webhooks](https://crossly.net/docs/api-webhooks) — push notifications instead of polling

---

<sub>Source: [https://crossly.net/docs/api-analytics](https://crossly.net/docs/api-analytics). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
