<!-- Synced from https://crossly.net/docs/api-pagination.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Pagination

> Read this page on crossly.net: **[crossly.net/docs/api-pagination](https://crossly.net/docs/api-pagination)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

Every list endpoint in the v1 API uses **page-based pagination** with `page` and `limit` query parameters. This is deliberately boring — no cursors to bookkeep, no opaque tokens to URL-encode, easy to resume from a saved offset.

## Defaults and caps

| Parameter | Default | Min | Max |
| --- | --- | --- | --- |
| `page` | `1` | `1` | (none) |
| `limit` | `25` | `1` | `100` |

Pass either or both. If you ask for `limit=500`, the server silently clamps to `100`. If you ask for `page=0` you'll get a 400 — pages are 1-indexed.

The `/v1/mileage` endpoint is the one outlier: its `limit` defaults to `100` and caps at `200`, because mileage entries are tiny and tax exports want everything.

## Response shape

Every paginated endpoint returns:

```json
{
  "data": [ /* ...up to `limit` items... */ ],
  "pagination": {
    "page": 1,
    "limit": 25,
    "total": 142,
    "pages": 6
  }
}
```

| Field | Meaning |
| --- | --- |
| `data` | The array of items for this page. |
| `pagination.page` | Which page you asked for (echo). |
| `pagination.limit` | Effective limit (after clamping). |
| `pagination.total` | Total matching rows across all pages. |
| `pagination.pages` | Total pages: `ceil(total / limit)`. |

A small subset of list endpoints — `/v1/listings`, `/v1/orders`, `/v1/sales`, `/v1/inbox`, `/v1/customers`, `/v1/mileage`, `/v1/returns` — omit `total` and `pages` for performance. You'll still see `page` and `limit`, and you can detect the end of the collection by checking whether `data.length < limit`.

## Walking the full collection

The most common pattern — pull every active inventory item:

```bash
PAGE=1
while :; do
  RES=$(curl -sS "https://crossly.net/api/v1/inventory?page=$PAGE&limit=100&status=active" \
    -H "Authorization: Bearer $CROSSLY_PAT")
  COUNT=$(echo "$RES" | jq '.data | length')
  echo "$RES" | jq -c '.data[]'
  if [ "$COUNT" -lt 100 ]; then break; fi
  PAGE=$((PAGE + 1))
done
```

The TypeScript SDK uses the same shape, so you can wrap it in an async generator:

```ts
import { createClient } from '@crossly/sdk';

const crossly = createClient({ pat: process.env.CROSSLY_PAT! });

async function* allInventory(status: 'active' | 'sold' | 'archived' = 'active') {
  let page = 1;
  while (true) {
    const res = await crossly.inventory.list({ page, limit: 100, status }) as {
      data: Array<{ id: string; defaultTitle: string }>;
      pagination: { page: number; limit: number; total?: number };
    };
    for (const item of res.data) yield item;
    if (res.data.length < 100) return;
    page += 1;
  }
}

let counted = 0;
for await (const item of allInventory()) {
  console.log(item.id, item.defaultTitle);
  counted++;
}
console.log(`Walked ${counted} items`);
```

## Filters

Most list endpoints accept domain-specific filter params alongside `page` and `limit`. The common ones:

| Endpoint | Useful filters |
| --- | --- |
| `/v1/inventory` | `search`, `status` (`active` / `sold` / `archived`) |
| `/v1/listings` | `platform`, `status` |
| `/v1/orders` | `status`, `platform` |
| `/v1/returns` | `status` (also accepts `open` / `closed` as bucket aliases) |
| `/v1/customers` | `search` |
| `/v1/mileage` | `year` |

Filter params combine with `AND` semantics. `?status=active&platform=ebay` returns inventory items that are active **and** crossposted to eBay (where applicable).

## Sort order

List endpoints sort newest-first by default — `created_at DESC` for inventory / listings / orders / templates / imports / rules, `detected_at DESC` for sales, `last_message_at DESC` for inbox, `requested_at DESC` for returns. Sort order is not user-configurable at this layer — if you need oldest-first, walk to the last page and iterate backwards, or pull all results and sort client-side for small collections.

## Stable pagination caveat

Because rows are sorted by timestamp, a page may shift if new rows are inserted between requests. If you're enumerating a high-write collection (`/v1/sales` during a heavy Black Friday), prefer filtering by `since` (where available) or pulling everything in one big page rather than walking. Otherwise you might skip a row that moved from page 2 → page 1 between your reads.

For exact at-rest snapshots, set a `since` upper bound:

```bash
curl "$BASE/v1/analytics/timeseries?days=30" \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

The aggregate-style endpoints (`/v1/analytics/*`) return the whole window in one response — no pagination needed.

## Counting without fetching

There's no dedicated count endpoint. If you only need a count, hit `page=1&limit=1` and read `pagination.total`:

```bash
curl -sS "$BASE/v1/inventory?status=active&limit=1" \
  -H "Authorization: Bearer $CROSSLY_PAT" \
| jq '.pagination.total'
```

That's still one request against your rate limit — but a cheap one.

## Related

- [Rate limits](https://crossly.net/docs/api-rate-limits) — `limit=100` is your friend
- [Inventory](https://crossly.net/docs/api-inventory)
- [Errors](https://crossly.net/docs/api-errors)

---

<sub>Source: [https://crossly.net/docs/api-pagination](https://crossly.net/docs/api-pagination). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
