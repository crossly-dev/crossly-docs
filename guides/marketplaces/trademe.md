<!-- Synced from https://crossly.net/guides/trademe.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Trade Me

> Read this page on crossly.net: **[crossly.net/guides/trademe](https://crossly.net/guides/trademe)**, the always-current version.

Trade Me is New Zealand's dominant marketplace. It's auction-first: even fixed-price items are listed as auctions with a Buy Now price.

Trade Me is in **beta** in Crossly. You connect by signing in to Trade Me and approving Crossly.

## At a glance

|  | Trade Me in Crossly |
| --- | --- |
| How it connects | Sign in with Trade Me (official authorization) |
| Status | Beta |
| Listings | Create, edit, end, relist (as a new listing) |
| Sale modes | Buy Now (as an auction) or a real auction |
| Sale detection | Crossly checks Trade Me for new sales about every 5 minutes |
| Shipping labels | Crossly Shipping labels |
| Fee estimate | Success fee 7.9% under $200, tapering to 1.9% above $1,500 (capped at $199 per item) |

## Connect Trade Me

**Settings → Platforms → Trade Me → Connect**, sign in to Trade Me and approve Crossly. If connecting fails with a message that Trade Me isn't configured, it hasn't been switched on for this Crossly server yet; contact support.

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
