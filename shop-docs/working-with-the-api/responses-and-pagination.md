<!-- Synced from https://crossly.net/shop/docs/responses-and-pagination.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Responses and pagination

> Read this page on crossly.net: **[crossly.net/shop/docs/responses-and-pagination](https://crossly.net/shop/docs/responses-and-pagination)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

Every Buyer API response uses the same envelope, so one accessor works everywhere.

## Single objects

```json
{ "data": { "id": "…", "email": "you@example.com", "bucksBalanceCents": 1250 } }
```

Some endpoints add a `meta` object beside `data` for things that are not the resource itself — a cart quote's `meta.checkoutUrl`, for example.

## Lists

```json
{
  "data": [ { "…": "…" }, { "…": "…" } ],
  "pagination": { "page": 1, "limit": 20, "total": 134, "totalPages": 7 },
  "meta": { "pendingCents": 420 }
}
```

- The array is **always** under `data`, never under a noun like `orders` or `items`.
- `pagination` is present only when the endpoint pages. When an endpoint returns everything, `pagination` is **absent**, not `null`.
- `meta` holds endpoint-specific extras that are not pagination. It is omitted when empty.

## Page-based pagination

Endpoints like `GET /v1/buyer/orders` take `page` (1-indexed) and `limit`:

```bash
curl "https://crossly.net/api/v1/buyer/orders?page=2&limit=50" \
  -H "Authorization: Bearer $CROSSLY_BUYER_TOKEN"
```

`total` and `totalPages` appear when the endpoint counts rows. Keep requesting until `page` reaches `totalPages`.

Several history lists are bounded rather than paged and say so in the reference: offers and auctions return your last 100, saved-for-later your last 200, a listing's sold history its last 50. The order CSV export covers up to 5,000 orders.

## Cursor pagination (catalog search)

The catalog changes constantly, so `GET /v1/buyer/catalog/search` is keyset-paginated. Each response carries `meta.nextCursor`; pass it back as `cursor` to get the next page. Page 500 costs the same as page 1.

```ts
let cursor: string | undefined;
do {
  const res = await crossly.http.get('/v1/buyer/catalog/search', {
    query: { q: 'pokemon base set', sort: 'newest', limit: 100, cursor },
  });
  handle(res.data);
  cursor = res.meta?.nextCursor ?? undefined;
} while (cursor);
```

- Cursors are opaque. Don't parse or build them.
- `sort=popular` is not offered on search, because a cursor into a list that keeps reordering silently skips rows. Use `newest`, `price_low` or `price_high`.
- `limit` is 1–100, default 24.

## Conditional requests

Search responses carry an `ETag`. Send it back as `If-None-Match`; if the page has not changed you get `304 Not Modified` with no body, which does not count as a fresh read of the catalogue. Pollers should always do this.

## Money

Every amount is an **integer number of cents** in fields ending in `Cents`: `priceCents`, `totalCents`, `amountCents`, `bucksBalanceCents`. There are no float dollars anywhere in the API. Divide by 100 at the edge of your app, never in the middle.

Prices are in USD. `GET /v1/buyer/catalog/fx` returns display-only exchange rates (units per 1 USD) for showing a converted price; the charge itself is in USD unless an endpoint explicitly offers `payInCurrency`.

## Timestamps and ids

Timestamps are ISO 8601 strings in UTC. Ids are opaque strings. Listings are addressed by **slug**, the same slug that appears in a shop URL.

---

<sub>Source: [https://crossly.net/shop/docs/responses-and-pagination](https://crossly.net/shop/docs/responses-and-pagination). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
