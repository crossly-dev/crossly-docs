<!-- Synced from https://crossly.net/guides/tiktok-shop.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# TikTok Shop

> Read this page on crossly.net: **[crossly.net/guides/tiktok-shop](https://crossly.net/guides/tiktok-shop)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

TikTok Shop lets buyers purchase straight from TikTok videos, lives and your shop tab. It's a strong channel for sellers who already make content.

TikTok Shop connects with **your own TikTok Shop app** in Crossly. TikTok's partner programme vets integrations and Crossly's own app is not approved yet, so the card in **Settings → Platforms** shows **Connect with your own app**. Your app gets the full integration.

## At a glance

|  | TikTok Shop in Crossly |
| --- | --- |
| How it connects | Your own Partner Center app (App key, App secret, Service ID), then TikTok Shop's sign-in |
| Status | Connect with your own app |
| Listings | Create from the TikTok Shop tab (category, required attributes; photos upload automatically), edit, end |
| Sale detection | Crossly checks TikTok Shop for new orders about every 5 minutes once connected |
| Orders | Add tracking, cancel and refund (through TikTok's return and refund process) |
| Shipping | TikTok Shop's own label |
| Fee estimate | About 5% commission plus payment processing (varies by category) |

## Ways to connect

1. In TikTok Shop **Partner Center**, create an app and add the **redirect URI** shown in Crossly's dialog.
2. On the TikTok Shop card, click **Connect with your own app** and paste the app's **App key**, **App secret** and **Service ID**. Secrets are stored encrypted.
3. Click **Save and connect**, sign in to TikTok Shop Seller Center and authorize. You're sent back to **Settings → Platforms**.

When Crossly's own TikTok app is approved, the card switches to a plain **Connect**.

:::hint{style="info" title="Want your products on TikTok today?"}
Use a **TikTok catalog** product feed: in **Settings → Platforms → Product feeds**, create a TikTok catalog feed and paste its URL into TikTok. It lists everything live on your Crossly storefront and keeps prices and stock current. See [Product feeds](https://crossly.net/guides/product-feeds).
:::

## Listing on TikTok Shop

Open the **TikTok Shop** tab on the listing form and pick a category from TikTok's own tree (drill down to the last level). If the category requires attributes, they appear under it. When you list, Crossly uploads the listing's photos to TikTok (up to 9, 5 MB each) and creates the product.

## Orders

Once connected, TikTok Shop orders are picked up about every 5 minutes and run the sale cascade ([Auto-delist](https://crossly.net/guides/auto-delist)). You can add tracking, and cancel or refund through TikTok's return and refund process, which decides the allowed reason from the order's eligibility.

## Related guides

:::cards{columns="2"}
::card{title="Product feeds" href="/guides/product-feeds" icon="link"} TikTok, Google and Facebook Shops catalogs.
::card{title="Instagram Shop" href="/guides/instagram-shop" icon="image"} Selling through Instagram.
:::

---

<sub>Source: [https://crossly.net/guides/tiktok-shop](https://crossly.net/guides/tiktok-shop). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
