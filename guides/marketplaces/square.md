<!-- Synced from https://crossly.net/guides/square.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Square

> Read this page on crossly.net: **[crossly.net/guides/square](https://crossly.net/guides/square)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Square runs card payments, an online store (Square Online) and point-of-sale for physical shops. Because both run off one Square catalog, connecting Square to Crossly ties your shop counter and your website to your marketplaces: an item sold at the counter can be delisted everywhere else automatically.

Square is **live** in Crossly. You connect with a Production access token from Square's developer dashboard; if the dialog offers **Connect with Square**, you can authorize that way instead.

## At a glance

|  | Square in Crossly |
| --- | --- |
| How it connects | Paste a Production access token (or sign in with Square when offered) |
| Covers | Square Online and in-person POS (one catalog) |
| Listings | Create, edit, end |
| Sale detection | Crossly checks Square for new orders about every 5 minutes |
| Orders | Add tracking, refund |
| Shipping labels | Crossly Shipping labels, or Square's own labels in your Square dashboard |
| Fee estimate | 2.9% + $0.30 online (2.6% + $0.10 in person); no listing fee |

## Connect Square

:::stepper
::step{title="Get a Production access token"}
Open Square's developer dashboard (developer.squareup.com/apps), open or create an application, and copy its **Production** access token, **not the Sandbox one**. It needs read/write on Items, Inventory and Orders.
::
::step{title="Paste it into Crossly"}
**Settings → Platforms → Square → Connect**, paste into **Production access token** (it starts EAAA…) and connect.
::
::step{title="Import history"}
Choose how far back to import (**None** to **All time**).
::
:::

## Publishing, sales and orders

Select Square on the listing form to add the item to your Square catalog. Edits and stock sync; delisting removes it from sale.

Sales from Square Online and from the POS reach Crossly as orders, marking the item sold and delisting it everywhere else ([Auto-delist](https://crossly.net/guides/auto-delist)). From the order you can add tracking and refund the payment. Refunds are protected against double-sending if you retry.

## Troubleshooting

:::expandablegroup
:::expandable{title="\"Square rejected that token\""}
Check it's the Production token (Sandbox tokens look similar) and that it was copied in full.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Shopify" href="/guides/shopify" icon="layout"} Online store with POS.
::card{title="Multi-quantity and channels" href="/guides/multi-quantity-and-channels" icon="layers"} Shared stock across channels.
:::

---

<sub>Source: [https://crossly.net/guides/square](https://crossly.net/guides/square). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
