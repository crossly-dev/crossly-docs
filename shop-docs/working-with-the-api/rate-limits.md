<!-- Synced from https://crossly.net/shop/docs/rate-limits.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Rate limits

> Read this page on crossly.net: **[crossly.net/shop/docs/rate-limits](https://crossly.net/shop/docs/rate-limits)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

Buyer API quotas are counted **per token**, in fixed 60-second windows. For an OAuth app, "token" means your app's grant on one shopper's account: each person who connects your app gets their own bucket, and one busy user cannot starve the others.

## The quotas

| Bucket | Limit per minute |
| --- | --- |
| Reads (`GET`) | 1,200 |
| Writes (`POST`, `PUT`, `PATCH`, `DELETE`) | by the account's Crossly plan: Free 15 · Starter 60 · Pro 240 · Business 1,000 · Scale 2,000 |

Most shoppers are on the free plan, so plan for **15 writes a minute per connected shopper**. That is plenty for a person's own shopping — adding to a cart, making an offer, creating a monitor — and it is the limit to design batch jobs around.

## Headers on every response

| Header | Meaning |
| --- | --- |
| `X-Quota-Limit` | The ceiling of the tightest bucket this request touched. |
| `X-Quota-Remaining` | Requests left in that bucket this window. |
| `X-Quota-Reset` | Seconds until the window rolls over. |
| `Retry-After` | On `429` only: seconds to wait. |

Read them. If `X-Quota-Remaining` is getting low, slow down before you are refused rather than after.

## When you get a 429

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 12
X-Quota-Limit: 15
X-Quota-Remaining: 0
X-Quota-Reset: 12
```

The body is the usual [error envelope](https://crossly.net/shop/docs/errors). Wait at least `Retry-After` seconds, then retry. For a write, retry with the **same** `Idempotency-Key` so a request that actually landed is not done twice.

The SDK does not retry for you; a silent retry hides a rate-limit bug until it becomes an outage. Decide in your code what a 429 means for your user.

## Spend fewer requests

- **Use monitors instead of polling.** A [monitor](https://crossly.net/shop/docs/monitors) runs on Crossly's timer and tells you when a search matches, a price drops or something comes back in stock. One monitor replaces a polling loop for every user who would otherwise run one.
- **Send `If-None-Match`.** Catalog search answers `304 Not Modified` when a page has not changed.
- **Use `limit=100`** on catalog search when you need many rows; page 500 costs the same as page 1.
- **Cache public data.** Listings, facets and FX rates do not change every second.

---

<sub>Source: [https://crossly.net/shop/docs/rate-limits](https://crossly.net/shop/docs/rate-limits). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
