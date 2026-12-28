<!-- Synced from https://crossly.net/guides/stockx.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# StockX

> Read this page on crossly.net: **[crossly.net/guides/stockx](https://crossly.net/guides/stockx)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

StockX is a live marketplace for sneakers, streetwear, collectibles and electronics. Sellers don't create listings there; they place an **ask** (a price) on a product and size that already exists in StockX's catalog, and items are authenticated by StockX before reaching the buyer.

StockX connects with **your own StockX app**. StockX vets every app that uses its API and Crossly's own app is still pending, so the StockX card in **Settings → Platforms** shows **Connect with your own app**. With your own app you get the full integration: listing, price changes, orders and tracking all run on it.

## At a glance

|  | StockX in Crossly |
| --- | --- |
| How it connects | Your own StockX developer app (Client ID, Client Secret and API key), then StockX's sign-in |
| Status | Connect with your own app |
| Listings | Asks on catalog products: the StockX tab on the listing form picks the product and size |
| Sale detection | Crossly checks StockX for new orders about every 5 minutes once connected |
| Shipping | StockX's own label, shipped to authentication |
| Fee estimate | About 9% transaction + 3% payment processing (varies by seller level) |

## Connecting with your own app

:::stepper
::step{title="Create a StockX app"}
In the StockX Developer Portal, create an application for your own seller account. Add the **redirect URI** shown in Crossly's dialog to the app.
::
::step{title="Enter it in Crossly"}
On the StockX card, click **Connect with your own app**, then paste the app's **Client ID**, **Client Secret** and **API key**. Secrets are stored encrypted and never shown again.
::
::step{title="Sign in to StockX"}
Click **Save and connect** and approve Crossly on StockX. The card then lists the account.
::
:::

When Crossly's own StockX app is approved, the card switches to a plain **Connect**.

## Listing an ask

On the listing form's **StockX** tab, search the StockX catalog by name or style code, pick the exact product, then the size. The listing's price is your ask; the tab shows the lowest ask and highest bid for that size so you can price it.

## What happens once connected

When StockX is connected, sales on StockX are picked up about every 5 minutes, recorded in Crossly, and the item is delisted from your other marketplaces ([Auto-delist](https://crossly.net/guides/auto-delist)). StockX supplies the shipping label; the item goes to StockX for authentication.

## Related guides

:::cards{columns="2"}
::card{title="Alias (GOAT & Stadium Goods)" href="/guides/alias" icon="shopping-cart"} Sneakers on GOAT and Stadium Goods.
::card{title="POIZON" href="/guides/poizon" icon="shopping-cart"} Sneakers and streetwear to Asia.
:::

---

<sub>Source: [https://crossly.net/guides/stockx](https://crossly.net/guides/stockx). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
