<!-- Synced from https://crossly.net/guides/shopify.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Shopify

> Read this page on crossly.net: **[crossly.net/guides/shopify](https://crossly.net/guides/shopify)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Shopify runs your own online store. Connecting it to Crossly means one inventory feeds your website and every marketplace: list once, publish a Shopify product alongside your crossposts, and when something sells anywhere, it comes down everywhere else, including your store.

Shopify is **live** in Crossly and connects through Shopify's official authorization.

## At a glance

|  | Shopify in Crossly |
| --- | --- |
| How it connects | Sign in with Shopify (official authorization) for your store |
| Listings | Create products (single or multi-variant), edit, archive, reactivate |
| Sale detection | Shopify notifies Crossly as soon as an order is placed |
| Orders | Add tracking, cancel, refund |
| Shipping labels | Crossly Shipping labels, or buy in Shopify |
| Video | Sent with the product |
| Fee estimate | 2.9% + $0.30 (Shopify Payments on the Basic plan) |

The estimate covers card processing only; your Shopify subscription isn't a per-sale fee and isn't included.

## Connect Shopify

:::stepper
::step{title="Click Connect"}
In **Settings → Platforms**, click **Connect** on the Shopify card.
::
::step{title="Enter your store address"}
**Connect Shopify store** asks for your store URL in the form **yourstore.myshopify.com**. You'll find it in your Shopify admin's URL bar. Your custom domain (like yourstore.com) won't work here.
::
::step{title="Approve on Shopify"}
Click **Connect**. Shopify asks you to approve Crossly's access to products, inventory and orders. Approve, and you're sent back.
::
::step{title="Import history"}
Choose how far back to import (**None** to **All time**). Your existing products come in as listings so Crossly can keep them in sync.
::
:::

Several stores? Use **Add Account** on the card and enter the next store's myshopify address.

## Publishing to Shopify

Open the **Shopify** tab. Required: a **Product type** and a **Price**. Crossly fills the product type from your listing's category and the vendor from its brand, so set those once on the main form. A package weight is optional: Crossly sends it when the listing has one, and your shipping rates come from your Shopify shipping settings, not from Crossly.

- **Status**: **Active (live on storefront)**, **Draft (hidden, editable)** or **Archived**. Draft is handy when you want the product in Shopify but not visible yet.
- **Variants**: to publish one product with sizes or colours, fill **Option names** (for example "Size, Color", up to three) and add a row per variant with **Option 1/2/3**, **Price ($)**, **Weight (g)** and SKU using **+ Add variant**. Leave the variant table empty for a single product using the main fields.
- Title, description, photos, tags and SKU come from your main listing unless you override them in the tab.

Dropshipped items are fine on Shopify: items from a dropshipping app publish here from any supplier.

Delisting a Shopify listing takes the product off sale; relisting reactivates the same product rather than creating a duplicate.

## Sales, stock and orders

Shopify tells Crossly the moment an order is placed. Crossly marks the item sold, reduces stock and delists it on every other marketplace ([Auto-delist](https://crossly.net/guides/auto-delist)). The reverse also works: a sale on Poshmark, eBay or anywhere else reduces the Shopify product's stock.

From the order you can add tracking, cancel or refund. If you sell in person through Shopify POS, those sales arrive the same way.

## Troubleshooting

:::expandablegroup
:::expandable{title="\"Invalid shop URL\""}
Use the format **yourstore.myshopify.com**, not your custom domain.
:::

:::expandable{title="My product published as a draft"}
Check **Status** in the Shopify tab. Draft products are hidden from the storefront.
:::

:::expandable{title="Variants didn't publish"}
Fill **Option names** first. Each variant's Option 1/2/3 must line up with those names in order.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Multi-quantity and channels" href="/guides/multi-quantity-and-channels" icon="layers"} How stock is shared across channels.
::card{title="WooCommerce" href="/guides/woocommerce" icon="layout"} Your own WordPress store.
::card{title="Product feeds" href="/guides/product-feeds" icon="link"} Send products to Google, Facebook Shops and TikTok.
::card{title="Connecting marketplaces" href="/guides/platform-overview" icon="plug"} Every marketplace and how it connects.
:::

---

<sub>Source: [https://crossly.net/guides/shopify](https://crossly.net/guides/shopify). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
