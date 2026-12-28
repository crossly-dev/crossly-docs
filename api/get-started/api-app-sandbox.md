<!-- Synced from https://crossly.net/docs/api-app-sandbox.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Sandbox

> Read this page on crossly.net: **[crossly.net/docs/api-app-sandbox](https://crossly.net/docs/api-app-sandbox)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

The sandbox is part of Crossly itself, the way Stripe gives every account test keys. You build and test against **sandbox sellers**: seeded test stores you create, whose marketplaces are **simulated**. Crossly runs its real pipeline for them (sale detection, stock, cross-channel updates and webhooks, signed and retried exactly as in production), on the same base URL as production. A test credential never touches a real seller, buyer, marketplace or card.

|  | Live | Sandbox |
| --- | --- | --- |
| Base URL | `https://crossly.net/api` | the same |
| Credentials | `crossly_*_live_…`, your app's client | `crossly_*_test_…`, your app's sandbox client |
| Acts on | your store, the sellers who install your app | sandbox sellers you create |
| Marketplaces | real (eBay, Poshmark, Shopify, Crossly's shop, ...) | simulated: realistic latency, optional failures |
| Money | real sales, fees, payouts | none: no charges, payouts, labels or CBX |
| Response header | `Crossly-Environment: production` | `Crossly-Environment: sandbox` |

There are two ways in. A **test token** is the quickest: a script, the CLI, an SDK or an MCP agent acting as one sandbox seller. **Sandbox app credentials** test a third-party app's OAuth flow end to end. Both reach the same sandbox sellers.

## 1. Create a sandbox seller

**Settings → API & developers → your app → Sandbox tab → Create sandbox seller** (any app of yours will do; register one first if you have none). It is seeded with a small, believable store:

- own stock with SKUs (`SBX-LEVI-501-3230`, `SBX-NIKE-AM90-10`) live on simulated eBay, Poshmark, Mercari and Crossly's shop;
- a variation group: a tee in S, M and L, one SKU and stock count per size, on Crossly's shop and Shopify;
- dropship items, each with a supplier source on the inventory item (`supplier`: name, kind, product URL and id, SKU, handling time, ship-from) and its unit cost (`costBasisCents`): three retail-sourced (Walmart, Amazon) on Crossly's shop and Shopify, and one wholesale-sourced also on eBay;
- a catalogue in three shapes: sneakers by size (`SBX-SNKR-…`), raw trading cards by condition (`SBX-CARD-…`) and graded slabs by grade (`SBX-SLAB-…`, a PSA 10 is a different item from a PSA 9);
- orders: a Crossly-shop dropship order, eBay and Crossly-shop orders waiting to ship (full buyer addresses), and delivered past sales.

A sandbox seller cannot sign in, never receives email and never appears anywhere public: not in the shop, search, the market or sitemaps. You can hold up to ten; one left idle for 30 days is deleted. It is on a paid plan, so plan gates never stand in the way.

## 2a. Mint a test token

On the sandbox seller, **Test tokens → Mint test token** (or `POST /api/developer/sandbox/sellers/:id/tokens` from your signed-in session). The token is shown once. It is a `crossly_pat_test_…` token that acts on that one sandbox seller only.

```bash
export CROSSLY_PAT=crossly_pat_test_…
curl -i https://crossly.net/api/v1/sandbox -H "Authorization: Bearer $CROSSLY_PAT"
# HTTP/2 200 … crossly-environment: sandbox
# { "environment": "sandbox", "seller": { "id": "…", "label": "Test store", … }, … }
```

The SDKs, the MCP servers and the CLI need no setting: test and live tokens both go to `https://crossly.net/api`.

```ts
import { createClient } from '@crossly/sdk';

const crossly = createClient({ pat: process.env.CROSSLY_PAT! }); // a _test_ token acts on your sandbox seller
```

A test token survives a reset of its seller and dies with it. Revoke it from the same screen.

## 2b. Or authorize your app as the sandbox seller

**Settings → API & developers → your app → Sandbox tab → Create sandbox credentials.** You get a second OAuth client on Crossly sign-in, with its own client id and secret (shown once) and redirect URIs (leave them empty to reuse your live ones, or point them at `http://localhost`). Its scopes follow your live app.

Run your normal OAuth flow with the **sandbox client id**. You sign in as yourself; the consent screen shows a **Sandbox** banner and asks which of your sandbox sellers the app acts on. The access token you get acts on that sandbox seller only. Choosing another seller later moves the grant.

## 3. Call the API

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
| `POST /api/v1/sandbox/reset` | back to the seed; your grant, test tokens and webhook subscriptions are kept |  |
| `GET /api/v1/sandbox/events` | the simulated marketplaces' call log |  |

Every webhook delivery is in the delivery log, the same one `GET /api/v1/webhooks/:id/deliveries` reads. On the **Sandbox** tab each delivery shows its status, attempts, HTTP status and payload, with **Redeliver** (same event id, new delivery id and signature). To receive deliveries on your machine without a tunnel, run `crossly dev --forward http://localhost:3000/webhooks`.

A sale from Crossly's shop with the address arriving later (the async case Poshmark and Mercari orders have):

```bash
curl -s https://crossly.net/api/v1/sandbox/simulate/order \
  -H "Authorization: Bearer $CROSSLY_PAT" -H "Content-Type: application/json" \
  -d '{ "lines": [{ "sku": "SBX-DS-NINJA-BL610", "quantity": 1 }], "platform": "crossly", "address": "delayed" }'
# 201 { "platform": "crossly", "platformOrderId": "SBX-CROSSLY-ORD-…", "orderIds": ["…"], "addressPending": true }
```

`order.created` arrives with `addressPending: true`; a few seconds later `order.address_available` follows with the buyer's name, phone and address, exactly as for a Poshmark or Crossly-shop order in production (or send `simulate/order.address` to have it now). Pushing tracking with `POST /api/v1/orders/:id/tracking` marks the order shipped (`order.shipped`), and the simulated carrier delivers it about 15 seconds later (`order.delivered`), completing the order.

## Marketplace behaviour

- **Latency.** Every simulated marketplace call takes 150 to 900 ms, and publishing, delisting and quantity pushes complete in the background, as real jobs do: `POST /api/v1/listings` answers with job ids and `listing.created` follows.
- **Failure injection.** Send `Crossly-Sandbox-Simulate: rate_limited` or `Crossly-Sandbox-Simulate: platform_error` on any sandbox call, and every marketplace call that request causes fails that way (429-shaped or 502-shaped, as the real workers report them). The header does nothing on a live token.
- **Dropship policy.** The production rules apply unchanged: a supplier-sourced item is refused with `dropship_not_allowed_on_platform` on a marketplace that bans it (Poshmark, Mercari and others ban any supplier; eBay takes wholesale suppliers only). Crossly's shop and Shopify accept it. Crosspost a seeded retail item to eBay, or the wholesale one to Poshmark, to see the refusal.
- **No real reach.** No call reaches a real marketplace, a seller's cookies or proxy, Stripe, a shipping-label provider, a tracking provider or CBX.

## Payments

The sandbox has no payments. Crossly runs one Stripe account and it is the live one, so a sandbox seller never reaches Stripe: checkout, billing, payouts and Connect are outside the sandbox (`403 sandbox_not_supported` on the route, `403 sandbox_real_path_refused` anywhere deeper). Test your own payment flows against your own Stripe account in test mode.

## Isolation rules

- **One central rule.** A test credential (`crossly_pat_test_…`, `crossly_pk_test_…`, a sandbox app token) acts only on a sandbox seller, and a live credential never acts on one. Anything else is `403 credential_environment_mismatch`, with a message that says which kind of credential you sent and what it may act on. The one exception is Crossly's own App Review demo store, which marketplace reviewers sign in to as itself with a live app.
- An app token is also bound to its grant: a sandbox app on a live account, a live app on a sandbox seller, or a sandbox seller another developer owns is `401 sandbox_environment_mismatch`.
- A test credential reaches only the API routes a seller app uses (inventory, listings, orders, sales, returns, webhooks, variation groups, channel inventory, reference data, and `/api/v1/sandbox`). Anything else, including buyer checkout, billing, payouts, the market, label purchases and AI generation, is `403 sandbox_not_supported`.
- Test credentials work on `/api/v1` only; every other surface treats them as unknown.
- `/api/v1/sandbox/*` refuses a live token with `403 sandbox_only`.
- Rate limits and scopes are the same as production, so code that passes here behaves the same there.

:::hint{style="warning" title="Never mix the two"}
A live token pointed at a sandbox seller, or a test token at your real store, fails loudly with `credential_environment_mismatch` instead of acting on the wrong data.
:::

The SDK has `crossly.sandbox` (`simulateOrder`, `simulateCancellation`, `simulateRefund`, `simulateDelivery`, `addressArrived`, `simulateSoldOut`, `simulateInventory`, `reset`, `events`), each taking `{ simulate }` for failure injection; the MCP server has the matching `sandbox_*` tools.

## Related

- [API quickstart](https://crossly.net/docs/api-quickstart)
- [Authentication](https://crossly.net/docs/api-authentication): live and test credentials
- [SDKs, MCP & CLI](https://crossly.net/docs/api-sdks)

---

<sub>Source: [https://crossly.net/docs/api-app-sandbox](https://crossly.net/docs/api-app-sandbox). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
