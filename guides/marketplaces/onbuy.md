<!-- Synced from https://crossly.net/guides/onbuy.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# OnBuy

> Read this page on crossly.net: **[crossly.net/guides/onbuy](https://crossly.net/guides/onbuy)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

OnBuy is a UK-born marketplace that now runs storefronts across Europe from one seller account. Listings attach to products in OnBuy's catalog, ideally matched by barcode.

OnBuy is in **beta** in Crossly: connectable and self-serve, but newer than most integrations, so check your first listings and orders on OnBuy.

## At a glance

|  | OnBuy in Crossly |
| --- | --- |
| How it connects | Consumer key + secret key from your OnBuy Seller Control Panel |
| Status | Beta |
| Storefronts | OnBuy UK, France, Germany, Czech Republic, Netherlands, Austria, Belgium, Denmark, Spain, Finland, Greece, Hungary, Ireland, Italy, Norway, Poland and more |
| Listings | Create, edit, end (stock set to zero), reactivate |
| Sale detection | Crossly checks OnBuy for new orders about every 5 minutes |
| Orders | Add tracking |
| Shipping labels | Crossly Shipping labels |
| Fee estimate | Category commission of roughly 5–9% (Crossly assumes 9%); seller plans also carry a monthly fee |

## Connect OnBuy

:::stepper
::step{title="Get your keys"}
In your OnBuy **Seller Control Panel**, go to **OnCommerce → API Integration** and copy your consumer key and secret key. Use the **live** keys, not the test pair: OnBuy issues both and they look identical.
::
::step{title="Paste and pick your storefront"}
**Settings → Platforms → OnBuy → Connect**. Paste both keys and choose the **Storefront** you sell on. If you don't choose, OnBuy assumes the UK.
::
:::

## Listing on OnBuy

In the **OnBuy** tab:

- **Find the product on OnBuy**: if the item has a barcode, Crossly matches on it ("Matching on barcode — an exact identifier, so it beats searching by title"). Otherwise **Search instead** and pick the product, or give a **Category ID**.
- **Barcode (EAN / UPC / ISBN)**: OnBuy wants one for most categories, and it stops a duplicate product being created next time.
- **Condition**: defaults from the item.

Price and quantity come from the main listing. Delisting on OnBuy sets stock to zero rather than removing the offer, so the listing keeps its standing if you relist.

## Sales and orders

OnBuy orders are picked up about every 5 minutes and run the sale cascade ([Auto-delist](https://crossly.net/guides/auto-delist)). Add tracking from the order.

## Related guides

:::cards{columns="2"}
::card{title="Kaufland" href="/guides/kaufland" icon="globe"} Germany and eight more European storefronts.
::card{title="Allegro" href="/guides/allegro" icon="globe"} Poland's biggest marketplace.
:::

---

<sub>Source: [https://crossly.net/guides/onbuy](https://crossly.net/guides/onbuy). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
