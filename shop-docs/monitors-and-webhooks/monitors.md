<!-- Synced from https://crossly.net/shop/docs/monitors.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Monitors

> Read this page on crossly.net: **[crossly.net/shop/docs/monitors](https://crossly.net/shop/docs/monitors)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

A monitor is a saved question — "tell me when this happens" — that Crossly answers on its own timer. Instead of asking the catalog every few seconds whether anything new listed, you create a monitor once and Crossly tells you when it matches.

Creating one takes a single request. There is no review step or approval queue; it works immediately.

## Kinds

| Kind | Fires when |
| --- | --- |
| `new_listing` | A listing matching the query goes live. |
| `price_drop` | A matching listing's price goes down. The event includes the previous price. |
| `back_in_stock` | One specific listing becomes available again. Requires `query.slug`. |

`back_in_stock` must name a listing. Across a whole query it would fire on most of the catalogue every time anything restocked.

## Creating a monitor

Needs `buyer:monitors:write`.

```bash
curl -X POST https://crossly.net/api/v1/buyer/monitors \
  -H "Authorization: Bearer $CROSSLY_BUYER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Levi 501s under $60",
    "kind": "new_listing",
    "query": { "q": "levis 501", "maxPriceCents": 6000, "condition": "used" },
    "delivery": "webhook",
    "webhookUrl": "https://yourapp.example/hooks/crossly"
  }'
```

The `query` accepts `slug`, `q`, `brand`, `category`, `condition`, `seller`, `minPriceCents` and `maxPriceCents`. Unknown fields are refused.

The response includes `webhookSecret`. **It is returned once, here, and never again.** Store it now; you need it to [verify signatures](https://crossly.net/shop/docs/webhook-signatures).

### The first sweep seeds

The first check after you create a monitor records what already exists and fires nothing. A new-listing monitor would otherwise deliver the whole back catalogue, and a restock alert created while the item is already in stock has not seen a restock.

## Delivery: webhook or poll

**`webhook`** (the default) POSTs each match to your `webhookUrl`. The URL must be publicly reachable over `http` or `https`; private, loopback and link-local addresses are refused, both when you create the monitor and when Crossly delivers.

**`poll`** is for integrations that cannot accept inbound requests — behind NAT, on a laptop, inside CI. Matches accumulate and you read them with:

```bash
curl https://crossly.net/api/v1/buyer/monitors/$MONITOR_ID/matches \
  -H "Authorization: Bearer $CROSSLY_BUYER_TOKEN"
```

A poll monitor still costs one sweep on Crossly's side, so it is far cheaper than running your own search loop.

## The event

```json
{
  "id": "…",
  "type": "buyer.monitor.price_drop",
  "created": "2026-10-21T14:03:11.000Z",
  "data": {
    "monitorId": "…",
    "kind": "price_drop",
    "triggerPriceCents": 4800,
    "previousPriceCents": 5600,
    "listing": { "slug": "vintage-levis-501", "…": "…" }
  }
}
```

The envelope (`id`, `type`, `created`, `data`) is the same shape as seller webhooks, so one handler can serve both. Headers sent with every delivery:

| Header | Value |
| --- | --- |
| `Crossly-Signature` | `t=<unix seconds>,v1=<hex HMAC-SHA256>` |
| `Crossly-Event` | e.g. `buyer.monitor.new_listing` |
| `Crossly-Delivery-Id` | Stable per delivery. Use it to deduplicate. |
| `User-Agent` | `Crossly-Monitors/1.0` |

Respond with any `2xx` within 10 seconds. Do slow work after you respond.

## When your endpoint fails

Each failed delivery (a non-`2xx`, a timeout, a network error) adds to the monitor's failure streak, and a success resets it. After **10 consecutive failures** — about an hour of a dead endpoint — the monitor is **paused**, not deleted, and `pausedReason` says why. Fix the endpoint, then switch the monitor back on.

## Managing monitors

| Request | Does |
| --- | --- |
| `GET /v1/buyer/monitors` | Lists your monitors with `active`, `pausedReason`, `matchCount`, `lastCheckedAt`, `lastMatchAt`. |
| `PATCH /v1/buyer/monitors/{id}` | `{ "active": false }` to pause, `true` to resume; `name` to rename. |
| `DELETE /v1/buyer/monitors/{id}` | Deletes it. |
| `GET /v1/buyer/monitors/{id}/matches` | What it has matched (the poll feed). |

Each account can hold up to **200 monitors**.

## Monitors and saved searches

Shoppers have saved searches in the shop at **/shop/saved-searches**, with instant or daily alerts by email and push. Monitors are the developer-facing version: the same idea, delivered to your code.

---

<sub>Source: [https://crossly.net/shop/docs/monitors](https://crossly.net/shop/docs/monitors). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
