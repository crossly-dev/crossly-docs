<!-- Synced from https://crossly.net/guides/alias.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Alias (GOAT & Stadium Goods)

> Read this page on crossly.net: **[crossly.net/guides/alias](https://crossly.net/guides/alias)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Alias is the seller platform behind both **GOAT** and **Stadium Goods**. One Alias account (and one token) sells into both marketplaces; each sale tells you which one it came through. Items are authenticated: you ship to an authentication facility, not to the buyer.

Alias is **live** in Crossly. You connect with a personal access token from Alias's token manager.

## At a glance

|  | Alias in Crossly |
| --- | --- |
| How it connects | Paste a personal access token |
| Sells on | GOAT and Stadium Goods (one connection) |
| Listings | Create, edit, deactivate (delist), reactivate |
| Sale detection | Crossly checks Alias for new orders regularly and confirms them for you |
| Orders | Alias issues the shipping label; you ship to authentication |
| Fee estimate | About 9.5% commission + 2.9% processing + a $5 seller fee (tiered by seller level) |

## Connect Alias

:::stepper
::step{title="Create a token"}
Open the **Alias token manager** (linked in the Connect dialog) and create a personal access token.
::
::step{title="Paste it into Crossly"}
**Settings → Platforms → Alias (GOAT & Stadium Goods) → Connect**, paste the **Personal access token**, and connect. You'll see "Alias connected — GOAT and Stadium Goods are both live on this token."
::
:::

## Listing on Alias

There's no free-text listing on Alias; every listing attaches to a product in Alias's catalog. In the **Alias** tab:

- **Catalog item**: search a name, SKU or style code (e.g. "Air Jordan 1 Chicago" or "DZ5485-612") and pick the exact shoe.
- **Size**: required; Alias rejects a listing without one.
- Some products need listing photos; when they do, your listing images are sent automatically.

Price comes from the main form. Delisting **deactivates** the listing (it keeps its history) and relisting reactivates the same listing.

## Sales, orders and shipping

When an Alias order arrives, Crossly records the sale, delists the item everywhere else ([Auto-delist](https://crossly.net/guides/auto-delist)), and **confirms the order on Alias** for you. Alias cancels orders that aren't confirmed in time, so this matters.

Alias provides the shipping label and the item goes to an authentication facility, so there's no buyer address and no tracking to add. Download and use Alias's label.

## Consignment

Alias doesn't let sellers create consignment listings through its API; consignment is arranged with GOAT directly. Crossly therefore never offers "list as consignment" on Alias, but it **does** recognise consigned stock when importing your Alias listings and marks it, because those pairs are in GOAT's warehouse and you can't ship them yourself.

## FAQ

:::expandablegroup
:::expandable{title="Can I choose GOAT or Stadium Goods for a listing?"}
No. One Alias listing is offered on both; each sale tells you which marketplace it came through.
:::

:::expandable{title="Why can't I add tracking to an Alias order?"}
Alias generates the shipping label and its tracking itself, and the item goes to an authentication facility. There's no tracking for you to send.
:::

:::expandable{title="What if Crossly misses an order confirmation?"}
Crossly records the sale first and confirms afterwards, retrying on the next check if the confirmation fails. Alias cancels orders that are never confirmed, so keep the connection healthy.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="POIZON" href="/guides/poizon" icon="shopping-cart"} Sneakers and streetwear to Asia.
::card{title="StockX" href="/guides/stockx" icon="shopping-cart"} The other big sneaker marketplace.
:::

---

<sub>Source: [https://crossly.net/guides/alias](https://crossly.net/guides/alias). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
