<!-- Synced from https://crossly.net/docs/api-app-sandbox.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Testing your app in the sandbox

> Read this page on crossly.net: **[crossly.net/docs/api-app-sandbox](https://crossly.net/docs/api-app-sandbox)**, the always-current version.

Every app you register gets a sandbox twin, the way Stripe gives every account test keys. You build and test against **sandbox sellers** whose marketplaces are **simulated**, and Crossly runs its real pipeline for them: sale detection, stock, cross-channel updates and webhooks, signed and retried exactly as in production. A sandbox token never touches a real seller, never calls a real marketplace and never moves money.

|  | Live | Sandbox |
| --- | --- | --- |
| Credentials | your app's client id and secret | a second client: its own id, secret and redirect URIs |
| Acts on | the sellers who install your app | sandbox sellers you create |
| Marketplaces | real (eBay, Poshmark, Shopify, Crossly's shop, ...) | simulated: realistic latency, optional failures |
| Money | real sales, fees, payouts | none: no charges, payouts, labels or CBX |
| Base URL | `https://crossly.net/api` | the same |
| Response header | `Crossly-Environment: production` | `Crossly-Environment: sandbox` |

## 1. Create sandbox credentials

**Settings → API & webhooks → your app → Sandbox tab → Create sandbox credentials.** You get a second OAuth client on Crossly sign-in, with its own client id and secret (shown once) and redirect URIs (leave them empty to reuse your live ones, or point them at `http://localhost`). Its scopes follow your live app.

## 2. Create a sandbox seller

On the same screen, **Create sandbox seller**. It is seeded with a small, believable store:

- own stock with SKUs (`SBX-LEVI-501-3230`, `SBX-NIKE-AM90-10`) live on simulated eBay, Poshmark, Mercari and Crossly's shop;
- a variation group: a tee in S, M and L, one SKU and stock count per size, on Crossly's shop and Shopify;
- dropship items, each with a supplier source on the inventory item (`supplier`: name, kind, product URL and id, SKU, handling time, ship-from) and its unit cost (`costBasisCents`): three retail-sourced (Walmart, Amazon) on Crossly's shop and Shopify, and one wholesale-sourced also on eBay;
- orders: a Crossly-shop dropship order and an eBay order waiting to ship, both with full buyer addresses, and a delivered past sale.

A sandbox seller cannot sign in, never receives email and never appears anywhere public. You can hold up to ten; one left idle for 30 days is deleted.

## 3. Authorize your app as the sandbox seller

Run your normal OAuth flow with the **sandbox client id**. You sign in as yourself; the consent screen shows a **Sandbox** banner and asks which of your sandbox sellers the app acts on. The access token you get acts on that sandbox seller only. Choosing another seller later moves the grant.

```bash
curl -s https://crossly.net/api/v1/sandbox -H "Authorization: Bearer $SANDBOX_TOKEN"
# { "environment": "sandbox", "seller": { "id": "…", "label": "Test store", … },
#   "channels": ["crossly", "ebay", "etsy", "shopify", …], "simulate": { "header": "Crossly-Sandbox-Simulate", … } }
```

From here, call the API exactly as you will in production: `GET /api/v1/inventory`, `POST /api/v1/listings`, `PATCH /api/v1/listings/:id`, `POST /api/v1/orders/:id/tracking`, `POST /api/v1/webhooks`. `GET /api/v1/connections` lists every simulated channel as connected.

## 4. Simulate events

Each simulation runs the same code a real event runs, so your webhooks receive real payloads.

| Call | What happens | Webhooks |
| --- | --- | --- |
| `POST /api/v1/sandbox/simulate/order` | a sale on a channel, one line or several | `order.created`, `sale.detected`, stock and cross-channel updates |
| `POST /api/v1/sandbox/simulate/order.cancelled` | the buyer or marketplace cancels; stock returns | `order.cancelled` (`source: "recorded"` where the marketplace reports the cancellation: eBay, Poshmark, Mercari, Grailed, Whatnot; `"seller"` elsewhere) |
| `POST /api/v1/sandbox/simulate/refund` | a full or partial refund | `refund.issued` |
| `POST /api/v1/sandbox/simulate/order.delivered` | the carrier delivers a shipped order | `order.delivered` |
| `POST /api/v1/sandbox/simulate/order.address` | a delayed buyer address arrives | `order.address_available` |
| `POST /api/v1/sandbox/simulate/listing.sold_out` | sold out on a marketplace with no order | stock moves, other channels delist (`listing.delisted`) |
| `POST /api/v1/sandbox/simulate/inventory` | stock set, increased or decreased | quantity pushed to every channel |
| `POST /api/v1/sandbox/reset` | back to the seed; your grant and webhook subscriptions are kept |  |
| `GET /api/v1/sandbox/events` | the simulated marketplaces' call log |  |

Every webhook delivery is in the delivery log, the same one `GET /api/v1/webhooks/:id/deliveries` reads. On the app's **Sandbox** tab each delivery shows its status, attempts, HTTP status and payload, with **Redeliver** (same event id, new delivery id and signature).

A sale from Crossly's shop with the address arriving later (the async case Poshmark and Mercari orders have):

```bash
curl -s https://crossly.net/api/v1/sandbox/simulate/order \
  -H "Authorization: Bearer $SANDBOX_TOKEN" -H "Content-Type: application/json" \
  -d '{ "lines": [{ "sku": "SBX-DS-NINJA-BL610", "quantity": 1 }], "platform": "crossly", "address": "delayed" }'
# 201 { "platform": "crossly", "platformOrderId": "SBX-CROSSLY-ORD-…", "orderIds": ["…"], "addressPending": true }
```

`order.created` arrives with `addressPending: true`; a few seconds later `order.address_available` follows with the buyer's name, phone and address, exactly as for a Poshmark or Crossly-shop order in production (or send `simulate/order.address` to have it now). Pushing tracking with `POST /api/v1/orders/:id/tracking` marks the order shipped (`order.shipped`), and the simulated carrier delivers it about 15 seconds later (`order.delivered`), completing the order.

## Marketplace behaviour

- **Latency.** Every simulated marketplace call takes 150 to 900 ms, and publishing, delisting and quantity pushes complete in the background, as real jobs do: `POST /api/v1/listings` answers with job ids and `listing.created` follows.
- **Failure injection.** Send `Crossly-Sandbox-Simulate: rate_limited` or `Crossly-Sandbox-Simulate: platform_error` on any sandbox call, and every marketplace call that request causes fails that way (429-shaped or 502-shaped, as the real workers report them). The header does nothing on a live token.
- **Dropship policy.** The production rules apply unchanged: a supplier-sourced item is refused with `dropship_not_allowed_on_platform` on a marketplace that bans it (Poshmark, Mercari and others ban any supplier; eBay takes wholesale suppliers only). Crossly's shop and Shopify accept it. Crosspost a seeded retail item to eBay, or the wholesale one to Poshmark, to see the refusal.
- **No real reach.** No call reaches a real marketplace, a seller's cookies or proxy, Stripe, a shipping-label provider, a tracking provider or CBX.

## Isolation rules

- A sandbox token acts only on a sandbox seller **you** own, and only through the API routes a seller app uses (inventory, listings, orders, sales, returns, webhooks, variation groups, channel inventory, reference data, and `/api/v1/sandbox`). Anything else, including buyer checkout, billing, payouts, label purchases and AI generation, is `403 sandbox_not_supported`.
- A live token never acts on a sandbox seller, and a sandbox token never on a live one: either mismatch is `401 sandbox_environment_mismatch`.
- `/api/v1/sandbox/*` refuses a live token with `403 sandbox_only`.

The SDK has `crossly.sandbox` (`simulateOrder`, `simulateCancellation`, `simulateRefund`, `simulateDelivery`, `addressArrived`, `simulateSoldOut`, `simulateInventory`, `reset`, `events`), each taking `{ simulate }` for failure injection; the MCP server has the matching `sandbox_*` tools.

---

<sub>Source: [https://crossly.net/docs/api-app-sandbox](https://crossly.net/docs/api-app-sandbox). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
