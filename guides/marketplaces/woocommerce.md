<!-- Synced from https://crossly.net/guides/woocommerce.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# WooCommerce

> Read this page on crossly.net: **[crossly.net/guides/woocommerce](https://crossly.net/guides/woocommerce)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

WooCommerce is the store plugin for WordPress sites. Connecting it lets your own website share one inventory with every marketplace you sell on: publish products from Crossly, and when something sells anywhere, stock updates everywhere.

WooCommerce is **live** in Crossly and connects through WooCommerce's own REST API.

## At a glance

|  | WooCommerce in Crossly |
| --- | --- |
| How it connects | One-click authorization on your store, or REST API keys you paste |
| Listings | Create, edit, end, reactivate |
| Sale detection | Crossly checks your store for new orders about every 5 minutes |
| Orders | Add tracking, cancel, refund (the refund goes through your payment gateway) |
| Shipping labels | Crossly Shipping labels |
| Fee estimate | No WooCommerce fee (you pay your payment gateway) |

## Connect WooCommerce

### One-click (recommended)

:::stepper
::step{title="Enter your store address"}
In **Settings → Platforms**, click **Connect** on WooCommerce. **Connect WooCommerce store** asks for your full store URL, such as https://yourstore.com.
::
::step{title="Approve on your store"}
Click **Continue**. Your WordPress site asks you (as an admin) to approve Crossly's access. Approve it and you're sent back with "WooCommerce connected — Store linked successfully."
::
::step{title="Import history"}
Choose how far back to import (**None** to **All time**).
::
:::

### Manual keys (older WooCommerce)

If one-click doesn't work on your version, choose **Older WooCommerce? Enter keys manually**. Generate keys in **WP Admin → WooCommerce → Settings → Advanced → REST API** with read/write access, then paste the **Consumer Key** (starts ck_) and **Consumer Secret** (starts cs_) together with your store URL. **← Use one-click auth instead** takes you back.

## Publishing to WooCommerce

Select WooCommerce on the listing form. Crossly sends the title, description, photos, price, SKU, quantity and category to your store as a product. Delisting ends it; relisting reactivates the same product rather than creating a new one.

## Sales and orders

Crossly checks your store for new orders and treats each one like any marketplace sale: the item is marked sold and delisted from your other marketplaces ([Auto-delist](https://crossly.net/guides/auto-delist)). From the order you can add tracking, cancel, or refund. Refunds are sent so that your payment gateway actually returns the money, not just a note on the order.

## Troubleshooting

:::expandablegroup
:::expandable{title="\"Validation failed. Check the URL and keys.\""}
Use the full URL including https://, check the keys have **Read/Write** permission, and that your site's REST API isn't blocked by a security plugin.
:::

:::expandable{title="One-click approval never returned to Crossly"}
Some hosts or security plugins block the approval redirect. Use manual keys instead.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Shopify" href="/guides/shopify" icon="layout"} The other big store builder.
::card{title="Multi-quantity and channels" href="/guides/multi-quantity-and-channels" icon="layers"} Shared stock across channels.
::card{title="Connecting marketplaces" href="/guides/platform-overview" icon="plug"} Every marketplace and how it connects.
::card{title="Sale detection" href="/guides/sale-detection" icon="bell"} How sales reach Crossly.
:::

---

<sub>Source: [https://crossly.net/guides/woocommerce](https://crossly.net/guides/woocommerce). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
