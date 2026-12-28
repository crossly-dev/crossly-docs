<!-- Synced from https://crossly.net/guides/instagram-shop.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Instagram Shop

> Read this page on crossly.net: **[crossly.net/guides/instagram-shop](https://crossly.net/guides/instagram-shop)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Instagram shopping tags products from a catalog in your Facebook/Meta account onto posts and your profile's shop. Checkout on Instagram itself is only offered in some regions; elsewhere, a product tag links buyers to your own checkout.

There are two ways to get your Crossly products onto Instagram:

1. **A product feed (works today).** Create a **Facebook Shops & Instagram** feed in **Settings → Platforms → Product feeds** and add its URL as a data source in Meta Commerce Manager. Meta re-reads it on its own schedule, so prices and stock stay current. See [Product feeds](https://crossly.net/guides/product-feeds).
2. **The direct Instagram Shop connection (with your own Meta app).** Crossly can publish to and update an Instagram Shop catalog directly through Meta's API. Crossly's own Meta app is not reviewed yet, so you connect through a Meta app registered to your own business.

## At a glance (direct connection)

|  | Instagram Shop in Crossly |
| --- | --- |
| How it connects | Your own Meta app (App ID and App secret), then Meta's sign-in |
| Status | Connect with your own app |
| Listings | Create, edit, end in your catalog |
| Sales | Checkout happens through Meta or your own store; there are no Instagram orders for Crossly to read |
| Fee estimate | No platform fee (payments through Meta or your external checkout) |

## Connecting directly

1. Create a Meta app with the Commerce and Catalog permissions for your own Business Manager, and add the **redirect URI** shown in Crossly's dialog to its Facebook Login "Valid OAuth Redirect URIs".
2. On the Instagram Shop card in **Settings → Platforms**, click **Connect with your own app** and paste the app's **App ID** and **App secret**.
3. Click **Save and connect**, sign in with Meta, approve your business and catalog, and you're returned to **Settings → Platforms**.

When Crossly's own Meta app is approved, the card switches to a plain **Connect**.

## Which should I use?

For most sellers the **product feed** is the better choice: it needs no approval, covers Facebook Shops and Instagram at once, and includes everything live on your storefront with filters for categories, brands and prices. Use the direct connection only if you need per-listing control over what goes into your Instagram catalog.

## Related guides

:::cards{columns="2"}
::card{title="Product feeds" href="/guides/product-feeds" icon="link"} Facebook Shops, Instagram, Google and TikTok feeds.
::card{title="Facebook Marketplace" href="/guides/facebook" icon="map-pin"} Person-to-person listings on Facebook.
:::

---

<sub>Source: [https://crossly.net/guides/instagram-shop](https://crossly.net/guides/instagram-shop). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
