<!-- Synced from https://crossly.net/guides/sale-modes.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Sale modes

> Read this page on crossly.net: **[crossly.net/guides/sale-modes](https://crossly.net/guides/sale-modes)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Most listings are simply fixed price. But Crossly also supports auctions, declining-price Dutch auctions, pre-orders, best offers, local pickup, bundles and multi-option (variation) listings. Each only works on the marketplaces that support it, and Crossly switches off the marketplaces that don't so you can't publish something a marketplace would reject.

You choose the mode under **Sale mode** near the top of the Crosslister form: "How this listing sells. Non-conforming platforms will be disabled if you pick an auction mode."

## The modes at a glance

| Sale mode | What it does | Where it works |
| --- | --- | --- |
| **Fixed price** | "Standard — every marketplace." | Every marketplace |
| **Auction** | Timed bids from a start price, with an optional reserve. | eBay, Crossly Shop, Trade Me, eBid |
| **Dutch auction** | "Scheduled price decay": the price steps down from a start price to a floor by an end time. | Crossly Shop only |
| **Pre-order** | "Ships when in stock": sell before you have the item, with an expected ship date and optional deposit. | Crossly Shop only |
| **Trade** | "Swap for other items." | Crossly Shop only |
| **For rent** | "Rent it out by the day." | Crossly Shop only |

Crossly Shop modes (Dutch auction, pre-order, trade, renting) are covered in the Crossly Hub guides. The rest of this page covers what applies across marketplaces.

## Fixed price

The default. Set **Price** (required: "every marketplace needs a price"), and optionally a different price per marketplace. Fixed-price listings run until sold or delisted, except where a marketplace or your **Listing duration** says otherwise (below).

### Best offer

Tick **Accept best offers** under shipping and policies to let buyers make offers. It applies on Poshmark, Mercari, Grailed, eBay and OfferUp. Some marketplaces also have a per-listing floor that auto-declines low offers: **Auto-decline below ($)** on Grailed and Facebook Marketplace. How you answer offers (manually or with automations) is covered in [Unified inbox](https://crossly.net/guides/unified-inbox) and [Automation rules](https://crossly.net/guides/automation-rules).

## Auctions

:::stepper
::step{title="Choose Auction"}
Under **Sale mode**, pick **Auction** ("Timed bids"). Marketplaces that don't run auctions are disabled for this listing; the form tells you which ("… won't accept this mode … They'll be disabled in the platform picker while this mode is active.").
::
::step{title="Set the auction prices"}
Under **Auction pricing**, set **Start price ($)** and, optionally, **Reserve ($, optional)**: the lowest price you'll accept.
::
::step{title="Set the duration"}
Choose a **Listing duration**: 3, 5, 7, 10 or 30 days.
::
::step{title="Publish to one marketplace"}
In the publish dialog, **Sell as** shows the auction and notes "Auction — only one marketplace at a time". An auction can't safely run in two places at once, because two buyers could win the same item.
::
:::

On Trade Me, even fixed-price items are listed as auctions whose start price equals the Buy Now price; see [Trade Me](https://crossly.net/guides/trademe).

## Listing duration

**Listing duration** (3-day, 5-day, 7-day, 10-day or 30-day): "Crossly manages listing duration across all your platforms — set it once and we auto-relist / end everywhere it applies." Use it for auctions, or to have fixed-price listings refreshed on a cycle. For relisting strategy see [Relisting and refreshing](https://crossly.net/guides/relisting-and-refreshing).

## Local pickup

Tick **Allow local pickup** to let buyers collect. It "defaults from connection settings — flip here to override for this listing". Local pickup is offered on OfferUp, Facebook Marketplace, Mercari and Crossly Shop. Set your default per marketplace in **Settings → Platforms → [marketplace] → cog → Local pickup default**, including a **Default radius (miles)**. The **Item location (zip)** places the listing on local marketplaces' maps.

## Bundles: several items as one listing

To sell several inventory items together, link them all to one listing: in **Link an inventory item**, "Add several to sell them together as a bundle — a sale decrements every item's stock and delists the rest." This is your own bundle (a "lot"), published as one listing everywhere.

Separately, Poshmark and Mercari have native **buyer bundles**, where a buyer combines several of your separate listings into one purchase. Crossly supports those sales: each item in the bundle is marked sold and delisted elsewhere.

eBay also has **Lot size** in the eBay tab, for several identical units sold as one lot.

## Variations: one product, several options

When you sell the same item in several sizes or colours, a **variation listing** groups them into one product where the marketplace supports it.

- **From the editor**: on a saved listing, **Add variations** opens a generator. Choose what it **Varies by** (size, colour…), set what **This listing is**, then **Add option** rows, each with its own value, **Price ($)** (blank = same price), **Qty** and an optional **SKU**. Crossly creates the option listings as one group: "… options in one group. Publish it below."
- **From the Listings page**: select listings that are options of one item and click **Variations** in the bulk bar. In **Create variation listing**, choose **Options of one item**, set **Options vary by**, and confirm each option's value (Crossly pre-fills from each listing's size).

The same dialog's **Sell together (purchase rule)** sets a multi-buy rule instead: **Buy at least (items)** or **Or spend at least ($)**, with an optional **Note to buyers**, or **Or pair with anything else in my shop**.

Every option must have a value before the group can be created; a group with a blank option is rejected as a whole by eBay.

## Multi-quantity

If you have several identical units, set the quantity rather than creating several listings. Marketplaces that support quantity get it; one-of-one marketplaces get one at a time and are refilled as units sell. See [Multi-quantity and channels](https://crossly.net/guides/multi-quantity-and-channels).

## Changing the mode of a live listing

Marketplaces can't switch a live listing between fixed price and auction. If you change the sale mode while the listing is live, Crossly warns "Saving will delist + re-list on … platforms" and explains that the listing loses its existing URL, views and follower count on those marketplaces.

## Related guides

:::cards{columns="2"}
::card{title="Creating listings" href="/guides/creating-listings" icon="pencil"} The Crosslister form, section by section.
::card{title="eBay" href="/guides/ebay" icon="tag"} Auctions, Best Offer and lots on eBay.
::card{title="Multi-quantity and channels" href="/guides/multi-quantity-and-channels" icon="layers"} Selling several units.
::card{title="Scheduled listings" href="/guides/scheduled-listings" icon="calendar"} Drafts and timed publishing.
:::

---

<sub>Source: [https://crossly.net/guides/sale-modes](https://crossly.net/guides/sale-modes). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
