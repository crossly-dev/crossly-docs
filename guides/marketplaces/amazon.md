<!-- Synced from https://crossly.net/guides/amazon.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Amazon

> Read this page on crossly.net: **[crossly.net/guides/amazon](https://crossly.net/guides/amazon)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Amazon is the biggest marketplace there is, and also the strictest: products live on catalog pages identified by an **ASIN**, every category has a **product type** with required attributes, and some categories need approval before you can sell.

Amazon connects through Amazon's Selling Partner API. Amazon's developer approval is long and Crossly's own SP-API app is not approved yet, so the card shows **Connect with your own app**: you connect through an SP-API app registered to you and get the full integration on it.

## At a glance

|  | Amazon in Crossly |
| --- | --- |
| How it connects | Your own SP-API app (LWA client id and secret), then Seller Central's sign-in |
| Status | Connect with your own app |
| Listings | Create (new page or match an ASIN), edit, end |
| Sale detection | Crossly checks Amazon for new orders about every 5 minutes |
| Orders | Merchant-fulfilled: add tracking, cancel unshipped orders, refund |
| Shipping labels | Crossly Shipping labels |
| Fee estimate | About 8–15% referral fee (varies by category) + $0.99 per item (Individual) or $39.99/month (Professional) |

## Connect Amazon

1. Register as your own SP-API developer in Seller Central's Developer Console (Amazon reviews this, typically weeks) and add the **redirect URI** shown in Crossly's dialog to the app's OAuth Redirect URIs.
2. On the Amazon card in **Settings → Platforms**, click **Connect with your own app** and paste the app's **LWA client id** and **client secret**.
3. Click **Save and connect**, sign in to Seller Central and approve, and you're returned to **Settings → Platforms** with Amazon connected.

When Crossly's own SP-API app is approved, the card switches to a plain **Connect**.

## Listing on Amazon

Open the **Amazon** tab. Required: **Product type** (Amazon's product type, e.g. SHOES, SHIRT, LUGGAGE; see Amazon's Product Type table), **Condition** and **Price**.

- **ASIN (optional)**: the 10-character Amazon catalog ID (e.g. B07PXGQC1Q). Enter it to sell on an existing product page, which is what you want for anything Amazon already sells. Leave it blank to create a new product page.
- **Product-type attributes**: the extra attributes Amazon requires for that product type.
- **Fulfillment**: **Merchant-fulfilled (you ship)** or **Fulfilled by Amazon (FBA)**. Crossly's order handling covers merchant-fulfilled orders; FBA orders are fulfilled by Amazon.

## Sales and orders

Amazon orders are picked up about every 5 minutes and run the sale cascade ([Auto-delist](https://crossly.net/guides/auto-delist)). For merchant-fulfilled orders you can add tracking, **cancel** an unshipped order (no money moves, since Amazon hasn't charged the buyer yet), and **refund**, including partial refunds spread across the order's lines. Amazon processes cancels and refunds in batches, so they can take a little while to show as complete.

## Related guides

:::cards{columns="2"}
::card{title="Walmart Marketplace" href="/guides/walmart" icon="package"} The other big-box marketplace.
::card{title="Connecting marketplaces" href="/guides/platform-overview" icon="plug"} Every marketplace and how it connects.
:::

---

<sub>Source: [https://crossly.net/guides/amazon](https://crossly.net/guides/amazon). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
