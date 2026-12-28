<!-- Synced from https://crossly.net/shop/docs/introduction.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Introduction to the Buyer API

> Read this page on crossly.net: **[crossly.net/shop/docs/introduction](https://crossly.net/shop/docs/introduction)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

The Crossly Buyer API lets an app act on **a person's own shopping** on Crossly Shop: what is in their cart, what they bought, the wishlists they keep, the offers they made, the cases they opened, and the searches they want to be told about. It is the API behind shopping assistants, price trackers, collection tools and AI agents that help someone buy well.

It is a different API from the one sellers use to run their stores. Both live on the same host, but they authenticate **different principals**, and a token for one never works on the other.

|  | Seller API | Buyer API |
| --- | --- | --- |
| Acts on | a seller's **store** | a person's **own shopping** |
| Token | `crossly_pat_…` or a seller OAuth access token (a JWT from Atlas) | a buyer OAuth access token (a JWT from Atlas, `buyer:*` scopes) |
| Scopes | `<domain>:<read\|write>` | `buyer:*` |
| Examples | listings, crossposting, fulfilment | cart, orders, wishlists, offers |
| Docs | [crossly.net/docs](https://crossly.net/docs) | you are here |

A seller Personal Access Token will **not** authenticate Buyer API endpoints, even when the seller and the shopper are the same human with one Crossly account. That is deliberate: a token granted from a shopping session can let an app read its owner's orders, and can never let it touch a store.

## Base URL

```
https://crossly.net/api
```

Every Buyer API path starts with `/v1/buyer/`, for example `GET https://crossly.net/api/v1/buyer/orders`.

## What you can build

The API is broad. The groups below map to the tags in the reference:

- **Profile and orders** — the shopper's profile and Crossly Bucks balance, order history (with CSV export), what can be done with an order right now (cancel, confirm receipt, open a case), feedback.
- **Cart** — add and remove lines, save for later, and **quote** the cart delivered: items, shipping, tax and, for cross-border parcels, duties.
- **Catalog** — search and browse live listings, read one listing, check availability, shipping options to a destination, landed cost to a country, sold history and the price guide.
- **Offers and auctions** — make offers, answer a seller's counter, withdraw an offer; read auctions you are bidding in and their anonymised bid history.
- **Resolution center** — list cases, read the thread, post messages, answer a partial-refund offer, escalate or withdraw.
- **Lists** — wishlists (including shared ones with co-editors), outfit boards, gift registries.
- **Following** — sellers you follow, with how many new listings each has put up since you last looked.
- **Monitors** — watch a search, a price or a restock and get a signed webhook (or poll for matches). See [Monitors](https://crossly.net/shop/docs/monitors).
- **Vault and market** — what you hold in the Crossly vault and what it is worth at market marks; market watches and resting bids.
- **Shopping agent** — start and continue conversations with the Crossly shopping agent.

The full list of endpoints, with request and response schemas, is in the API reference generated from the published OpenAPI document.

## Spending money is opt-in, per key

Almost everything in the Buyer API reads data or moves a row. Making an offer spends nothing; quoting a cart charges nothing. The exceptions are the endpoints that charge a saved card — buying a listing unattended, placing a winning auction bid, a market bid that fills, opening a pack. Those need the separate `buyer:checkout:write` scope **and** the key switched on with spending limits the shopper sets. Read [Purchases on a shopper's behalf](https://crossly.net/shop/docs/checkout-controls) before you touch them.

If you are building an assistant, the safe default is the one the official SDK, CLI and MCP server follow: they expose no purchase method at all. Your app proposes; the person pays on Crossly.

## Conventions at a glance

- **Money is integer cents.** `amountCents`, `totalCents`, `bucksBalanceCents`. Never floats.
- **Lists live under `data`.** Single objects are wrapped in `{ "data": … }` too. See [Responses and pagination](https://crossly.net/shop/docs/responses-and-pagination).
- **Errors have a stable `code`.** Branch on `error.code`, not the message. See [Errors](https://crossly.net/shop/docs/errors).
- **Quotas are per token.** Read the `X-Quota-*` headers. See [Rate limits](https://crossly.net/shop/docs/rate-limits).
- **Retries are safe with `Idempotency-Key`.** Required on unattended checkout; send it on every write that can charge a card. See [Idempotency](https://crossly.net/shop/docs/idempotency).

## Where to go next

:::cards{columns="2"}
::card{title="Quickstart" href="/shop/docs/quickstart" icon="rocket"} Get a token and make your first call in a few minutes.
::card{title="Authentication" href="/shop/docs/authentication" icon="key-round"} Register an app and send a shopper through consent.
::card{title="Scopes" href="/shop/docs/scopes" icon="lock"} Every buyer:* scope and what the shopper sees for it.
::card{title="SDK, CLI & MCP" href="/shop/docs/sdk" icon="terminal"} Official tools that wrap the API.
:::

---

<sub>Source: [https://crossly.net/shop/docs/introduction](https://crossly.net/shop/docs/introduction). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
