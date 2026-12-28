<!-- Synced from https://crossly.net/guides/whatnot.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Whatnot

> Read this page on crossly.net: **[crossly.net/guides/whatnot](https://crossly.net/guides/whatnot)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Whatnot is a live-shopping marketplace: sellers run livestream shows and also keep "buy it now" listings in the Whatnot marketplace. It's huge for trading cards, sneakers, collectibles, comics and vintage.

Whatnot is **live** in Crossly and connects through the Crossly browser extension with your Whatnot login. After that, everything (listing, edits, pausing, sale checks, labels and messages) runs on Crossly's servers.

## At a glance

|  | Whatnot in Crossly |
| --- | --- |
| How it connects | Browser extension, using your logged-in Whatnot session |
| Regions | United States, United Kingdom, Germany, France |
| Listings | Create, edit, pause (delist), unpause (relist in place), delete permanently |
| Sale detection | Checked about every 30 minutes; other marketplaces are delisted automatically |
| Orders | Buyer address, tracking and Whatnot's shipping label from Crossly |
| Inbox | Whatnot direct messages sync into your Crossly inbox, and you can reply |
| Shipping | Whatnot shipping profiles and labels |
| Video | Not supported: Whatnot listing video is livestream-only |
| Offers | Not available through Crossly |
| Vacation mode | Supported |
| Fee estimate | 8% |

The estimate is for profit figures; Whatnot's real commission and processing fees show on each order.

## Connect Whatnot

:::stepper
::step{title="Get the extension ready"}
Install and sign in to the Crossly browser extension on a desktop Chrome-based browser ([Browser extension](https://crossly.net/guides/browser-extension)).
::
::step{title="Click Connect and pick your country"}
In **Settings → Platforms**, find **Whatnot**, click **Connect** and choose **United States**, **United Kingdom**, **Germany** or **France**.
::
::step{title="Sign in"}
Log in to Whatnot in the tab the extension opens. The card turns **Connected**.
::
::step{title="Import history"}
Choose how far back to import (**None** to **All time**).
::
:::

Crossly keeps your Whatnot session alive on its own, separately from your browser, so using Whatnot normally (including going live) doesn't disconnect Crossly. Extra accounts: **+ → Add a different Whatnot account in…**. A second account, or one in another country, needs its own connection address: your plan includes 1 on Free and Starter, 3 on Pro, 5 on Business and 10 on Scale, and each extra is $5/month, confirmed first.

## Listing on Whatnot

Open the **Whatnot** tab. Required: **Whatnot category** (category, subcategory and detail), **Condition** once a category is chosen, **Price**, and either a package **Weight** or a **Shipping profile**. Every Whatnot sale ships on a Whatnot label from a weight-tiered shipping profile, so Crossly won't publish with neither (Whatnot would fall back to its lightest tier).

Other fields:

- **Category attributes**: Whatnot's category-specific fields (for example, grading details for cards). Crossly loads them for the category you pick.
- **List as**: **Shoppable listing** puts it on the Whatnot marketplace. **Inventory only (hidden)** keeps it in your Whatnot inventory, ready to sell in a show, without showing it in the marketplace.
- **Shipping profile**: leave on **Auto — matched to package weight** or pick one of your Whatnot shipping profiles.
- **Hazmat type**: **Not hazardous**, **Battery**, **Flammable**, **Liquid**, **ORM-D** or **Other hazmat**. Whatnot requires this for anything that ships with restrictions.
- **Cost per item ($)**: your cost, kept with the listing for profit tracking.
- SKU, which defaults to the main form's SKU.

## Pause, unpause and delete

Whatnot has three different actions, and Crossly uses each one correctly:

- **Delist** in Crossly **pauses** the Whatnot listing: it leaves the marketplace but stays in your Whatnot inventory.
- **Relist** **unpauses** the same listing, so it comes back with its history instead of being recreated.
- **Delete** or archive in Crossly **deletes** the listing from Whatnot permanently.

When an item sells elsewhere, Crossly pauses it on Whatnot, so you can bring it back if the other sale falls through.

## Sales, orders and shipping

Crossly checks Whatnot for sales about every 30 minutes, marks the item sold and pauses it everywhere else ([Auto-delist](https://crossly.net/guides/auto-delist)). From the order you can see the buyer's address, download Whatnot's shipping label and add tracking.

## Messages and vacation

- Whatnot direct messages sync into the [Unified inbox](https://crossly.net/guides/unified-inbox), and replies go back as Whatnot messages.
- **Vacation mode** can be set for Whatnot from Crossly ([Vacation mode](https://crossly.net/guides/vacation-mode)).

## Troubleshooting

:::expandablegroup
:::expandable{title="Whatnot asks for a condition I can't find"}
Condition on Whatnot is a category attribute, so it only appears after you choose the category. Pick the category, then the condition field shows up.
:::

:::expandable{title="My listing went to inventory, not the marketplace"}
Check **List as**. **Inventory only (hidden)** never appears in the marketplace; switch it to **Shoppable listing** and save.
:::

:::expandable{title="I deleted in Crossly and now want it back on Whatnot"}
Delete is permanent on Whatnot. Publish the listing to Whatnot again from Crossly to create a new one. Next time, use **Delist** if you might want it back.
:::

:::expandable{title="The card asks me to Reconnect"}
Whatnot ended the session (often after a password change). Click **Reconnect** and sign in; the account keeps its slot.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Card scanners" href="/guides/card-scanners" icon="scan-search"} List trading cards in bulk.
::card{title="eBay" href="/guides/ebay" icon="tag"} The other big collectibles marketplace.
::card{title="Managing listings" href="/guides/managing-listings" icon="list"} Delist, relist and archive.
::card{title="Browser-connected marketplaces" href="/guides/cookie-platforms" icon="plug"} How extension connections work.
:::

---

<sub>Source: [https://crossly.net/guides/whatnot](https://crossly.net/guides/whatnot). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
