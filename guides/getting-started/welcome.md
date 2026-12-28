<!-- Synced from https://crossly.net/guides/welcome.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Welcome to Crossly

> Read this page on crossly.net: **[crossly.net/guides/welcome](https://crossly.net/guides/welcome)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Crossly is a crossposting and back-office system for resellers. You photograph an item once, write its description once, and Crossly publishes it to every marketplace you sell on. When it sells anywhere, Crossly pulls it off every other platform before someone else buys the same physical item.

It's competitive with Vendoo, List Perfectly, and Flyp, but built around three things those tools don't ship: a real public API, an MCP server so an LLM agent can run your store, and first-class bookkeeping that exports a Schedule C without a spreadsheet.

## Who this is for

Resellers running between roughly 50 and 5,000 active listings across two or more of these marketplaces:

- **API marketplaces** — eBay, Etsy, Shopify, WooCommerce, Amazon, Walmart Marketplace, StockX, TikTok Shop, Reverb, Bonanza, BigCommerce, Wix Stores, Squarespace Commerce, Discogs, TCGplayer, Cardmarket and more (see [Platform overview](https://crossly.net/guides/platform-overview))
- **Cookie marketplaces** — Poshmark, Mercari, Facebook Marketplace, Depop, Grailed, Vinted, Whatnot, Vestiaire Collective, OfferUp, Curtsy

If you only sell on eBay, you don't need Crossly. If you sell on Poshmark and Mercari and you've ever double-sold an item because you couldn't pull it down fast enough, this is the tool.

## The one-page mental model

Crossly's data model has four nouns. The shape of the rest of the product follows from how they relate.

| Noun | What it is | Lives in |
| --- | --- | --- |
| Inventory item | A physical thing you own (one Nike Air Max 90, size 10, white) | `inventory_items` |
| Listing | A description + photos + price you'd publish — a template, not a published thing | `listings` |
| Platform listing | An actual live listing on a specific marketplace, with that marketplace's own ID | `platform_listings` |
| Sale / order | A buyer bought one inventory item from one platform listing | `sales`, `orders` |

A single inventory item can be linked to several listings (rare). A single listing can have many platform listings — one per marketplace it's live on. When one platform listing sells, that's the inventory item gone — every _other_ platform listing for the same inventory item gets a delist job queued. Read [Core concepts](https://crossly.net/guides/core-concepts) for the long version.

## The two-track platform model

Every marketplace Crossly supports falls into one of two tracks. The distinction is load-bearing — almost every operation has two implementations:

- **API track.** The marketplace publishes a real OAuth-backed API for sellers. Crossly holds a refresh token, refreshes access tokens automatically, and never sees your password. Listing/delisting/order fetching all run server-side. Examples: eBay's Inventory API, Etsy's Open API v3, Shopify's Admin REST 2024-10, Amazon SP-API.
- **Cookie track.** The marketplace doesn't publish a usable API (or restricts it to partners). When you click Connect, Crossly's browser extension shares the session from a tab where you're already logged in. Listing, delisting, orders, messages and offers then run on Crossly's servers using that session — no tab needs to stay open. Examples: Poshmark, Mercari, Depop, Grailed.

See [Platform overview](https://crossly.net/guides/platform-overview) for the full breakdown.

## What happens when a sale lands

A sale on any platform kicks off the same five-step cascade:

1. **Detection.** Shopify and eBay push a signed notice the moment it happens. Etsy and the other API marketplaces are polled every few minutes. Cookie platforms are checked server-side using your connected session, roughly every 30 minutes. An IMAP scan of your inbox is the last-ditch fallback for everything.
2. **Idempotency.** Crossly indexes on `(platform, platformOrderId)` — the same sale arriving twice (webhook + poller + email) is recorded once.
3. **Inventory update.** In a DB transaction: the inventory item's `quantityAvailable` decrements, the platform listing flips to `sold`, the platform fee is calculated, and `sales` + `orders` rows are inserted.
4. **Delist cascade.** Every _other_ active platform listing for the same inventory item gets a delist job, run on Crossly's servers for API and cookie platforms alike.
5. **Buyer + fulfillment.** If the platform didn't return a buyer address (most cookie platforms don't, immediately), a `fetchOrderAddress` job is enqueued. Order rows land in your **Orders → Needs fulfillment** queue. You buy a shipping label through Crossly in one click; tracking is submitted back to each marketplace automatically.

See [Sale detection](https://crossly.net/guides/sale-detection) and [Auto-delist](https://crossly.net/guides/auto-delist) for the full mechanism, including realistic latency expectations.

## What you'll need

- A Crossly account at `https://crossly.net` (email and password, Google, Apple or Discord)
- An active seller account on at least one supported marketplace
- The Crossly browser extension (Chrome, Brave, or Edge — Manifest V3) if you sell on any cookie-track platform

You can run Crossly with API-track platforms only and never install the extension. If you sell on Poshmark or Mercari, you need it.

## Pricing in one paragraph

Five tiers — Free, Starter, Pro, Business, Scale — gated on items/month, crossposts/month, automation rules, AI enhancements, and email-based sale detection (which is off on Free). Start on Free for as long as you like. You upgrade, downgrade and cancel yourself in **Settings → Billing**, with secure Stripe checkout for a new subscription and the billing portal for your card. See [Billing and plans](https://crossly.net/guides/billing-and-plans) for the full table.

## What's next

If you want to get a listing live in the next ten minutes, jump to [Getting started](https://crossly.net/guides/getting-started). If you want to understand the data model first — recommended if you're going to drive Crossly from the API or MCP — read [Core concepts](https://crossly.net/guides/core-concepts). If you came here because something specific isn't working, the [Platform overview](https://crossly.net/guides/platform-overview) explains why some marketplaces behave the way they do.

---

<sub>Source: [https://crossly.net/guides/welcome](https://crossly.net/guides/welcome). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
