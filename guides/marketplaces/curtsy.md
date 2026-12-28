<!-- Synced from https://crossly.net/guides/curtsy.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Curtsy

> Read this page on crossly.net: **[crossly.net/guides/curtsy](https://crossly.net/guides/curtsy)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Curtsy is a US fashion resale app aimed at women's clothing, with a young, mobile-first audience and prepaid shipping provided by Curtsy.

Curtsy is **coming soon** in Crossly: Curtsy changed how listings are created and Crossly is verifying the new format, so the Curtsy card has no connect button for now. An account you already connected keeps working through the Crossly browser extension: Crossly reads your Curtsy listings, watches for sales, delists sold items and syncs messages, all on its servers.

:::hint{style="warning" title="Creating and editing Curtsy listings is limited right now"}
Curtsy changed the format it uses for new listings, and Crossly's support for creating and editing Curtsy listings is being re-verified against it. You can still select Curtsy on the listing form, but treat a Curtsy publish as "check it went live": open the listing afterwards, and if it failed, list it in the Curtsy app. Everything else on this page works normally.
:::

## At a glance

|  | Curtsy in Crossly |
| --- | --- |
| How it connects | Browser extension, using your logged-in Curtsy session |
| Listings | Import and track existing listings, delist. Creating and editing: limited (see above) |
| Sale detection | Checked about every 30 minutes; other marketplaces are delisted automatically |
| Orders | Buyer address is fetched; labels, tracking and cancellations are handled in Curtsy |
| Offers | Handled in Curtsy |
| Inbox | Curtsy conversations sync into your Crossly inbox, and you can reply |
| Shipping | Curtsy's prepaid label |
| Vacation mode | Not available through Crossly |
| Fee estimate | 12.5% + $0.50 |

The fee estimate is for profit figures; Curtsy's real fee shows on each sale.

## Connect Curtsy

:::stepper
::step{title="Get the extension ready"}
Install and sign in to the Crossly browser extension on a desktop Chrome-based browser ([Browser extension](https://crossly.net/guides/browser-extension)).
::
::step{title="Connect"}
Go to **Settings → Platforms**, find **Curtsy** and click **Connect**.
::
::step{title="Sign in"}
Log in to Curtsy in the tab the extension opens. The card turns **Connected**.
::
::step{title="Import history"}
Choose how far back to import (**None** to **All time**). Your active Curtsy listings are brought in so Crossly can delist them when they sell elsewhere.
::
:::

More Curtsy accounts go through **+ → Add a different Curtsy account**. A second account needs its own connection address: your plan includes 1 on Free and Starter, 3 on Pro, 5 on Business and 10 on Scale, and each extra is $5/month, confirmed first.

## The Curtsy tab on the listing form

When you do list to Curtsy, its tab asks for:

- **Department**, **Category** and **Subcategory** (Curtsy's own tree)
- **Size**, **Brand** and **Condition** (with a **New With Tags** option)
- **Price** (no package weight is needed: Curtsy issues its own label after the sale)
- **Retail price / MSRP ($)**, which defaults to the retail price on your main form
- **Shipping price ($)**: 0 means the buyer pays shipping
- **Facets**: Curtsy's extra attributes for the category

Changing the quantity of a Curtsy listing works by relisting it rather than editing it in place.

## Sales and orders

Crossly checks Curtsy for sales about every 30 minutes. When an item sells, Crossly marks it sold and delists it from your other marketplaces ([Auto-delist](https://crossly.net/guides/auto-delist)), and fetches the buyer's address onto the order. Print Curtsy's prepaid label, add tracking and cancel orders in the Curtsy app.

If you sell the same item on another marketplace first, Crossly delists it from Curtsy for you.

## Messages and offers

Curtsy conversations appear in the [Unified inbox](https://crossly.net/guides/unified-inbox) and you can reply from Crossly. Offers are handled in the Curtsy app.

## Troubleshooting

:::expandablegroup
:::expandable{title="My Curtsy publish failed"}
See the warning at the top of this page. List the item in the Curtsy app; Crossly will pick it up on the next import and can still delist it when it sells elsewhere.
:::

:::expandable{title="The card asks me to Reconnect"}
Your Curtsy session ended. Click **Reconnect** and sign in again.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Poshmark" href="/guides/poshmark" icon="shopping-cart"} The largest US social fashion marketplace.
::card{title="Mercari" href="/guides/mercari" icon="shopping-cart"} General resale with prepaid labels.
::card{title="Auto-delist" href="/guides/auto-delist" icon="refresh-cw"} How sold items come down everywhere.
::card{title="Browser-connected marketplaces" href="/guides/cookie-platforms" icon="plug"} How extension connections work.
:::

---

<sub>Source: [https://crossly.net/guides/curtsy](https://crossly.net/guides/curtsy). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
