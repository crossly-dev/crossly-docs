<!-- Synced from https://crossly.net/guides/trademe.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Trade Me

> Read this page on crossly.net: **[crossly.net/guides/trademe](https://crossly.net/guides/trademe)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Trade Me is New Zealand's dominant marketplace. It's auction-first: even fixed-price items are listed as auctions with a Buy Now price.

Trade Me connects in Crossly with **your own Trade Me application** (**Connect with your own app**) until Crossly's Trade Me app is registered; then the card turns to a plain **Connect**. Everything below runs on your application. Trade Me is in **Beta**: tell us if anything looks off.

## At a glance

|  | Trade Me in Crossly |
| --- | --- |
| How it connects | Your own Trade Me application, then sign in with Trade Me (official authorization) |
| Status | Connect with your own app (Beta) |
| Listings | Create, edit, end, relist (as a new listing) |
| Sale modes | Buy Now (as an auction) or a real auction |
| Sale detection | Crossly checks Trade Me for new sales about every 5 minutes |
| Shipping labels | Crossly Shipping labels |
| Fee estimate | Success fee 7.9% under $200, tapering to 1.9% above $1,500 (capped at $199 per item) |

## Connect Trade Me

:::stepper
::step{title="Register your own application"}
Register an application for your Trade Me member account at developer.trademe.co.nz (self-serve) and copy its **Consumer Key** and **Consumer Secret**. There is no redirect URI to set.
::
::step{title="Save it and connect"}
**Settings → Platforms → Trade Me → Connect with your own app**. Paste the Consumer Key and Consumer Secret, save, then sign in to Trade Me and approve your application. Crossly asks only to read and write your listings, never to bid or buy.
::
:::

Removing your application later (**Your own app** on the card) disconnects Trade Me.

## Listing on Trade Me

How fixed-price works: "Trade Me is auction-first, so this lists as an auction whose start price equals your Buy Now price — nobody can bid under it, so buying is the only move." To run a real auction, choose **Auction** under **Sale mode** on the main form ([Sale modes](https://crossly.net/guides/sale-modes)).

In the **Trade Me** tab:

- **Category**: pick Trade Me's category and subcategory (**← Back** to go up a level).
- **Listing runs for**: the listing duration.
- **Pickup**: whether buyers can collect.

Trade Me listings **end** rather than pause, so relisting creates a new listing.

## Sales and orders

Trade Me sales are picked up about every 5 minutes and run the sale cascade ([Auto-delist](https://crossly.net/guides/auto-delist)). Shipping, tracking and payment for Trade Me sales are handled on Trade Me.

## Related guides

:::cards{columns="2"}
::card{title="eBid" href="/guides/ebid" icon="tag"} Another auction and Buy Now marketplace.
::card{title="Sale modes" href="/guides/sale-modes" icon="tag"} Auctions and fixed price.
:::

---

<sub>Source: [https://crossly.net/guides/trademe](https://crossly.net/guides/trademe). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
