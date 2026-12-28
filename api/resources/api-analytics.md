<!-- Synced from https://crossly.net/docs/api-analytics.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Analytics

> Read this page on crossly.net: **[crossly.net/docs/api-analytics](https://crossly.net/docs/api-analytics)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

`/v1/analytics/*`, `/v1/mileage*` and `/v1/tax/*` are the aggregate endpoints. They read the same numbers as the dashboard's analytics overview (completed sales; cancelled and deleted sales don't count) and return summaries you can drop straight into a dashboard or a tax export.

The analytics reads require `analytics:read`; goals, experiments and benchmark sharing are written with `analytics:write`. The mileage and tax reads accept `tax:read` (or `analytics:read`, kept for older tokens), and writing mileage entries and saved places needs `tax:write`.

## Headline summary

```
GET /api/v1/analytics/summary?days=30&tz=America/New_York
```

| Param | Default | Notes |
| --- | --- | --- |
| `days` | `30` | Calendar days back, today included. Min `1`; larger values are clamped to `365`. |
| `tz` | `UTC` | IANA time zone for day boundaries. An unknown zone is a `400`. |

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
  "fees": 521.18,
  "pendingDetailsCount": 2,
  "unitsSold": 45,
  "netSalesCents": 328450,
  "feesCents": 52118,
  "netProfitCents": 171204
}
```

| Field | Meaning |
| --- | --- |
| `days` | Echo of the window. |
| `sales` | Units sold plus sales whose details are still pending (the pending ones carry no money yet). |
| `revenue` | Net sales (gross minus refunds), in dollars. |
| `fees` | Marketplace fees on the completed sales, in dollars. A fully refunded period still reports its fees. |
| `pendingDetailsCount` | Sales still waiting on their details. |
| `unitsSold` | Completed units sold. |
| `netSalesCents` / `feesCents` | The same two numbers in integer cents. |
| `netProfitCents` | Net profit in integer cents (`null` when it can't be computed). |

Use it for the "last 30 days" tile on your homepage.

## By-platform breakdown

```
GET /api/v1/analytics/by-platform?days=30
```

Same `days` and `tz` semantics. Returns one row per platform with sales in the window:

```bash
curl -sS "https://crossly.net/api/v1/analytics/by-platform?days=90" \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "days": 90,
  "breakdown": [
    {
      "platform": "poshmark",
      "sales": 84,
      "revenue": 5410.20,
      "fees": 1082.04,
      "netProfit": 2914.51,
      "pendingDetailsCount": 0,
      "netSalesCents": 541020,
      "feesCents": 108204,
      "netProfitCents": 291451,
      "share": 0.41
    }
  ]
}
```

| Field | Meaning |
| --- | --- |
| `platform` | Platform ID. |
| `sales` | Units sold on that platform in the window. |
| `revenue` | Net sales, in dollars. |
| `fees` | Marketplace fees, in dollars. |
| `netProfit` | Net profit, in dollars. |
| `pendingDetailsCount` | That platform's sales still waiting on details. |
| `netSalesCents` / `feesCents` / `netProfitCents` | The same numbers in integer cents. |
| `share` | The platform's fraction (0–1) of the window's net sales. |

## Daily time series

```
GET /api/v1/analytics/timeseries?days=30
```

Returns one row per calendar day (in `tz`) in the window, ordered ascending:

```bash
curl -sS "https://crossly.net/api/v1/analytics/timeseries?days=14" \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "days": 14,
  "granularity": "day",
  "series": [
    { "day": "2026-05-12", "sales": 2, "revenue": 142.50, "netSalesCents": 14250, "netProfitCents": 8130 },
    { "day": "2026-05-13", "sales": 0, "revenue":   0.00, "netSalesCents":     0, "netProfitCents":    0 },
    { "day": "2026-05-14", "sales": 5, "revenue": 398.20, "netSalesCents": 39820, "netProfitCents": 21544 }
  ]
}
```

**Days with zero sales are included** as zero rows, so your chart axis stays continuous without client-side gap-filling. The grain is always `day`, however long the window. Pass `tz` to put the day boundaries in your store's time zone.

## Analytics in depth

The dashboard's analytics pages are each one read. They share one query grammar:

| Param | Notes |
| --- | --- |
| `range` | `7d`, `30d` (default), `90d`, `1y`, `ytd`, `all` or `custom` (with `from` / `to`, `YYYY-MM-DD` inclusive). |
| `compare` | Window for deltas: `prev`, `yoy`, `none` or `custom` (with `cmpFrom` / `cmpTo`). |
| `labels`, `platforms` | Comma-separated inventory labels / platform ids. |
| `category`, `brand` | Canonical main-category key; brand name. |
| `tz` | IANA time zone. Default `UTC`. |

Each answers `{ "data": … }`.

| Endpoint | What it returns |
| --- | --- |
| `GET /v1/analytics/overview` | KPIs with deltas (net sales, net profit, units, ASP, margin, sell-through, median days to sell, active listings, take rate), the trend series, by-marketplace split, top categories, brands and items, sell-through cohort, data health and insights. Optional `stores` (comma-separated store ids). |
| `GET /v1/analytics/performance` | Per-listing performance, paged and sortable: channels, views, favorites, offers, units sold, net sales and profit, margin, days to sell and a 0–100 health score. `status` (`all`, `active`, `sold`, `unsold`, `ended`), `q`, `sort`, `dir`, `page`, `size` (`25`, `50`, `100`), `minDays`. |
| `GET /v1/analytics/items/{listingId}` | One listing in depth: channels, timeline, engagement series, price history, comps, money waterfall, offers, messages, experiments and suggestions. `by=listing` or `by=inventory`. |
| `GET /v1/analytics/compare?ids=…` | Compare 2–4 listings (the first is arm A): price, quality, channels, engagement curves and the fields that differ. `align` (`age` or `calendar`), `platform`. |
| `GET /v1/analytics/marketplaces` | Every marketplace side by side; `vs` (2–3 platform ids) adds a head-to-head over listings live on all of them. `sort`, `dir`. |
| `GET /v1/analytics/marketplaces/{platform}` | One marketplace in depth: money series, fee breakdown, days-to-sell and price-realization histograms, top items, at-risk listings, a day-by-hour heatmap and offer stats. |
| `GET /v1/analytics/segments?dim=…` | Niches along one dimension, with sell-through, days to sell, net sales and profit, margin and ROI; rows under `minN` are flagged `lowSample`. `sort`, `dir`, `q`. |
| `GET /v1/analytics/segments/{dim}/{key}` | One niche in depth, including the 10 oldest unsold listings in it. |
| `GET /v1/analytics/inventory` | Unsold stock: aging buckets with cost, listed and market value, the 20 listings most in need of attention, shelf value over time and cohort sell-through. |
| `GET /v1/analytics/offers` | Offers received and sent, accept rate, average offer vs ask, conversion to a sale and the discount given, split by marketplace, by who answered and by discount band. Optional `platform`. |
| `GET /v1/insights/by-platform` | Platform velocity and margin over 90 days: units, net sales, median days to sell, ASP and net after real fees. |
| `GET /v1/analytics/dashboard` | The dashboard in one call: KPIs, breakdowns and recent activity. |
| `GET /v1/analytics/today` | Today's checklist and a 14-day activity streak. |
| `GET /v1/analytics/items` | Per-item profit and loss for sold inventory. |
| `GET /v1/analytics/bookkeeping` | Monthly profit and loss with a per-platform breakdown for a calendar year (`year`). |
| `GET /v1/analytics/automation` | What each workflow earned over `days` (7, 30, 90 or 365; default 30): runs, touches, attributed orders, revenue and net profit in cents, offers accepted and ad spend. |
| `GET /v1/analytics/automation/{workflowId}` | One workflow's automation impact plus a zero-filled daily series. |
| `GET /v1/analytics/programs/{program}` | One Hub program's report over a date range (default the last 30 days, at most 366): KPIs, a daily trend and a breakdown table. Money in integer cents. |

**Automation attribution.** A completed sale counts for one workflow: the one whose share, relist, bump, price change, offer, crosspost or boost touched the sale's listing last in the 7 days before it sold. An offer the workflow accepted in that span wins over any later touch and counts as `directOrders`. Only live runs record touches; test and dry runs never do.

### Goals

```
GET    /api/v1/analytics/goals            # your store's goals
GET    /api/v1/analytics/goals/progress   # each active goal this period: actual, expected by now, projection, status
POST   /api/v1/analytics/goals            # analytics:write
PATCH  /api/v1/analytics/goals/{id}       # change target or start date, pause (active: false) or resume
DELETE /api/v1/analytics/goals/{id}
```

A goal is a `metric` (`profit`, `revenue`, `units_sold`, `listings_created`, `sell_through`), a `period` (`week`, `month`, `quarter`, `year`) and a `targetValue` in the metric's unit: integer cents for money, a count, or a fraction 0–1 for `sell_through`. Progress reports `ahead`, `on_pace`, `behind` or `achieved`.

### Listing experiments

```
GET    /api/v1/analytics/experiments?status=all     # all, running, concluded, draft
GET    /api/v1/analytics/experiments/{id}           # arms, exposure, tests per arm, guardrails, daily series
POST   /api/v1/analytics/experiments                # analytics:write
PATCH  /api/v1/analytics/experiments/{id}           # rename, hypothesis, notes, planned end
DELETE /api/v1/analytics/experiments/{id}           # the listings are untouched
POST   /api/v1/analytics/experiments/{id}/stop      # no more data is counted after now
POST   /api/v1/analytics/experiments/{id}/declare   # record a winning arm, no difference, or inconclusive
```

A `split` experiment observes 2–4 live platform listings over the same window; a `sequential` one compares one platform listing before and after `changeAt` (optionally applying a new price).

### Benchmarks

```
GET /api/v1/analytics/benchmarks           # your sell-through, days to sell, take rate and offer discount vs similar sellers
GET /api/v1/analytics/benchmarks/sharing   # whether your numbers are shared (default on)
PUT /api/v1/analytics/benchmarks/sharing   # { "sharing": false } (analytics:write)
```

Cohorts are the same marketplace, top-level category and size band; you get p25 / p50 / p75 and the share of the cohort you beat. A cohort under 20 sellers is hidden. Turning sharing off removes your numbers from every cohort and you see no benchmarks.

## Mileage (Tax)

For sellers who claim the IRS mileage deduction (sourcing trips, post-office runs).

### List entries

```
GET /api/v1/mileage?year=2025&page=1&limit=100
```

| Param | Default | Notes |
| --- | --- | --- |
| `year` | – | Optional — only trips dated in this calendar year. |
| `from` / `to` | – | Optional `YYYY-MM-DD`, inclusive. Combine with `year`. |
| `limit` | `100` | Clamped to `500`. |
| `page` | `1` |  |

Newest trip first:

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
      "miles": "29.60",
      "purpose": "Sourcing — Goodwill bins",
      "startLocation": "Brooklyn, NY",
      "endLocation": "Long Island City, NY",
      "notes": null,
      "roundTrip": true,
      "fromPlaceId": null,
      "toPlaceId": null,
      "sourcingLogRef": null,
      "seriesId": null,
      "createdAt": "2025-04-12T22:11:18.110Z"
    }
  ],
  "pagination": { "page": 1, "limit": 100, "total": 142, "totalPages": 2 }
}
```

`miles` is a decimal string and the stored total: on a round trip it is both legs.

### Write entries

```
POST   /api/v1/mileage        # tax:write
PATCH  /api/v1/mileage/{id}
DELETE /api/v1/mileage/{id}
```

The body takes `date` (`YYYY-MM-DD`), `miles`, `purpose`, and optionally `startLocation`, `endLocation`, `notes`, `roundTrip` (then `miles` is one way and the stored total doubles it), `fromPlaceId` / `toPlaceId` (saved places; `miles` may be left out when that pair was driven before), `repeatWeeklyUntil` (one trip per week up to that date, not past today) and `sourcingLogRef` (ties the trip to a sourcing receipt — one trip per receipt, else `409`).

### Saved places

```
GET    /api/v1/mileage/places                                     # home first
GET    /api/v1/mileage/places/{id}
GET    /api/v1/mileage/places/route?fromPlaceId=…&toPlaceId=…     # one-way miles of the newest trip between them; legMiles null when never driven
POST   /api/v1/mileage/places                                     # name, address, optional lat/lng; isHome makes it the one home
PATCH  /api/v1/mileage/places/{id}
DELETE /api/v1/mileage/places/{id}
POST   /api/v1/mileage/from-sourcing                              # suggested round trips for sourcing receipts; writes nothing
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
  "rates": [{ "from": "2025-01-01", "ratePerMile": 0.70 }],
  "totalMiles": 1284.4,
  "deduction": 899.08,
  "deductionCents": 89908,
  "entryCount": 142
}
```

Each trip is priced at the IRS standard mileage rate in effect on its own date, so a year with a mid-year change (2026 has two rates) is still exact. `rates` lists every rate that applied in the year; `ratePerMile` is the January rate. `deduction` is dollars, `deductionCents` the exact sum in cents.

`year` defaults to the current calendar year if omitted.

## Schedule C

```
GET /api/v1/tax/schedule-c?year=2025
```

Returns a JSON object pre-populated for IRS Form 1040 Schedule C, from the same profit and loss as `GET /v1/books` and the web Books page: line 1 gross receipts before refunds, line 2 refunds, cost of goods sold in Part III, completed sales only.

```bash
curl -sS "https://crossly.net/api/v1/tax/schedule-c?year=2025" \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  | jq
```

Top-level keys: `year`, `businessName`, `ein`, `address`, `accountingMethod`, `grossReceipts`, `returnsAndAllowances`, `netSales`, `otherIncome`, `expenses` (`platformFees`, `shippingExpenses`, `costOfGoodsSold`, `carAndTruckMileage`, `carAndTruckMiles`, `otherExpenses`), `totalExpenses`, `netProfit`, `partII` (other expense lines), `partIII` (inventory lines 35–42), `cents` (the main lines in integer cents) and `counts` (`sales`, `refunds`, `mileageEntries`). Amounts outside `cents` are dollars.

`year` defaults to the **current** calendar year. During tax season, pass last year explicitly.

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
const timeseries = await crossly.analytics.timeseries({ days: 14, tz: 'America/New_York' });

const overview   = await crossly.analytics.overview({ range: '90d', compare: 'prev' });
const perf       = await crossly.analytics.performance({ status: 'unsold', minDays: 60 });
const item       = await crossly.analytics.item(listingId);
const markets    = await crossly.analytics.marketplaces();
const aging      = await crossly.analytics.inventory();
const offers     = await crossly.analytics.offers();
const impact     = await crossly.analytics.automationImpact({ days: 30 });

const progress   = await crossly.analytics.goals.progress();
const tests      = await crossly.analytics.experiments.list({ status: 'running' });
const bench      = await crossly.analytics.benchmarks.get();

const mileage = await crossly.tax.mileage({ year: 2025 });
const mileageSummary = await crossly.tax.mileageSummary({ year: 2025 });
const places = await crossly.tax.mileagePlaces();
const scheduleC = await crossly.tax.scheduleC({ year: 2025 });

const collects  = await crossly.tax.crosslyCollects();
const salesTax  = await crossly.tax.salesTax({ from: '2026-01-01' });
const notTaxed  = await crossly.tax.salesTaxNotCollected({ page: 1, limit: 100 });
const orderTax  = await crossly.tax.orderSalesTax(orderId);
```

Mileage writes are `crossly.tax.createMileage`, `updateMileage` and `deleteMileage`; saved places `createMileagePlace`, `updateMileagePlace`, `deleteMileagePlace` and `mileageRoute`.

## Behavior notes

- **One source of numbers.** Summary, by-platform and timeseries read the same overview the dashboard does, so the API and the web app agree for the same seller and window
- **Dollars and cents.** `revenue`, `fees`, `netProfit` and `deduction` are dollars as JSON numbers; every `*Cents` field is integer cents. Note the difference from the `/v1/sales` endpoint, which returns decimal strings (`"84.00"`)
- **No granularity finer than 1 day.** For hourly analysis, walk `/v1/sales` and aggregate client-side, or use the day-by-hour heatmap on `/v1/analytics/marketplaces/{platform}`
- **Sales still waiting on details** count in `sales` and `pendingDetailsCount` but carry no money until their details arrive

## Related

- [Sales](https://crossly.net/docs/api-sales) — the underlying immutable log
- [Orders](https://crossly.net/docs/api-orders)
- [Webhooks](https://crossly.net/docs/api-webhooks) — push notifications instead of polling

---

<sub>Source: [https://crossly.net/docs/api-analytics](https://crossly.net/docs/api-analytics). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
