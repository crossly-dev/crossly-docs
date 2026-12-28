<!-- Synced from https://crossly.net/guides/bigcommerce.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# BigCommerce

> Read this page on crossly.net: **[crossly.net/guides/bigcommerce](https://crossly.net/guides/bigcommerce)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

BigCommerce is a hosted store platform used by growing and larger sellers. Connected to Crossly, your BigCommerce store shares one inventory with every marketplace you list on.

BigCommerce is **live** in Crossly. You can connect with a store-level API token you create in your store, or with one-click **Connect with BigCommerce** when it's offered. Both give Crossly the same permanent access.

## At a glance

|  | BigCommerce in Crossly |
| --- | --- |
| How it connects | Paste a store-level API token, or sign in with BigCommerce |
| Listings | Create, edit, end, reactivate |
| Sale detection | Crossly checks your store for new orders about every 5 minutes |
| Orders | Add tracking, cancel, refund, message the buyer on the order |
| Shipping labels | Crossly Shipping labels |
| Fee estimate | No platform fee (you pay your BigCommerce plan and payment processing) |

## Connect BigCommerce

:::stepper
::step{title="Create a store-level API account"}
In your BigCommerce control panel, go to **Settings → Store-level API accounts** and create one with **read/write** scopes for Products, Orders and Customers.
::
::step{title="Open the Connect dialog"}
In Crossly, **Settings → Platforms → BigCommerce → Connect**.
::
::step{title="Paste the details"}
Paste the **API path** BigCommerce showed you (it looks like https://api.bigcommerce.com/stores/abc123xyz/v3/; the store hash on its own also works) and the **Access token**. The token is permanent, so Crossly never needs to ask again. You'll see **BigCommerce connected** with your store's name.
::
:::

If the dialog shows **Connect with BigCommerce**, you can authorize that way instead of creating a token.

Crossly tracks BigCommerce orders from the moment you connect; past orders aren't imported.

## Publishing, sales and orders

Select BigCommerce on the listing form to publish the listing as a product. Edits sync, delisting ends the product and relisting reactivates it.

New BigCommerce orders are picked up about every 5 minutes; the item is marked sold and delisted everywhere else ([Auto-delist](https://crossly.net/guides/auto-delist)). From the order you can add tracking, cancel, refund (Crossly first asks BigCommerce what's refundable and through which payment provider), and send the buyer a message on the order.

## Troubleshooting

:::expandablegroup
:::expandable{title="\"BigCommerce rejected those credentials\""}
Check the token and store hash were copied in full and that the API account has read/write on Products, Orders and Customers.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Shopify" href="/guides/shopify" icon="layout"} Connect a Shopify store.
::card{title="Connecting marketplaces" href="/guides/platform-overview" icon="plug"} Every marketplace and how it connects.
:::

---

<sub>Source: [https://crossly.net/guides/bigcommerce](https://crossly.net/guides/bigcommerce). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
