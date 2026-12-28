<!-- Synced from https://crossly.net/guides/api-platforms.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# API platforms

> Read this page on crossly.net: **[crossly.net/guides/api-platforms](https://crossly.net/guides/api-platforms)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Most marketplaces Crossly supports publish an official API for sellers' tools. Crossly connects to those directly from its servers, so there's no browser extension involved, and Crossly never sees your marketplace password. This page explains how those connections work and what's worth knowing about each one. The marketplaces without a seller API (Poshmark, Mercari, Depop and the rest) are covered in [Browser-connected marketplaces](https://crossly.net/guides/cookie-platforms).

## Connecting

Everything starts in **Settings → Platforms**. Depending on the marketplace, the card offers one of these:

- **Connect** (sign in with the marketplace). You're sent to the marketplace's own sign-in and consent page, approve Crossly, and come back to Crossly with the card showing **Connected**. eBay, Shopify, Bonanza, Discogs and Wix Stores work this way.
- **Connect** (paste a key). A dialog asks for an API key, token or store address you create in the marketplace's own seller settings: Reverb, BigCommerce, WooCommerce, Squarespace, Square, GoDaddy, Mana Pool, Cardmarket, BrickLink, Brick Owl, OnBuy, Kaufland, Alias, POIZON, CardNexus and Lightspeed X-Series. Some of these dialogs also show a sign-in button once the marketplace has approved Crossly's app; either way works.
- **Connect with your own app**. The marketplace needs a developer app Crossly isn't approved for yet: Etsy, StockX, TikTok Shop, Instagram Shop, Amazon, Google Shopping, Allegro, Trade Me, eBid and Lightspeed R-Series take your own developer app (its id and secret, plus StockX's API key or TikTok's Service ID), TCGplayer and Walmart your own seller API keys. You get the full integration on your app. When Crossly's app is approved, the card switches to **Connect**.
- **Coming soon**. Crossly can't connect the marketplace yet (only Curtsy today), so there is no connect button.

After the first connection Crossly asks **How far back should we import?** (**None**, **30 days**, **90 days**, **1 year** or **All time**) and brings in your active listings too, so it knows what to delist when something sells elsewhere.

**More than one account or store?** Once a marketplace is connected, its card shows **Add account**. On eBay, Crossly forces eBay's login screen so you can sign in as the other account rather than being waved through as the first.

:::hint{style="warning" title="One marketplace account, one Crossly account"}
The same marketplace account can be linked to only one Crossly account at a time. To give staff access, use [Teams and VAs](https://crossly.net/guides/teams-and-vas) instead of connecting the account twice.
:::

## Keeping access fresh

Marketplaces hand out short-lived access that has to be renewed regularly. Crossly renews it for you in the background before it runs out; you never need to reconnect just because time passed.

A connection does stop working when the marketplace ends it: you removed Crossly's access on the marketplace, changed your password, or eBay's 18-month authorization ran out. The card then shows **Needs reconnect** with a red **Reconnect** button, and Crossly tells you which connections need attention. Click **Reconnect**, approve again, and everything picks up where it left off.

## Disconnecting

**Disconnect** on an account chip removes the connection. Crossly revokes its access at the marketplace where the marketplace allows it, and deletes the access it held. Your listings on the marketplace stay as they are; Crossly just stops managing them.

## Per-marketplace notes

Each marketplace has its own guide with fields, quirks and troubleshooting. The essentials:

### eBay

- Listings use your eBay **business policies** for shipping, returns and payment. If you have none, Crossly creates "Crosslister Default" policies on your account, which you can view and edit in eBay Seller Hub.
- A package weight is needed only when the listing uses calculated shipping.
- eBay notifies Crossly of sales straight away, with a backup check in case a notice is missed.
- Dropshipped items are accepted only from a wholesale supplier.

See [eBay](https://crossly.net/guides/ebay).

### Etsy

- Every listing needs an Etsy category, **Who Made It?** and **When Was It Made?**, and Etsy only accepts handmade, vintage (20+ years) or craft-supply items.
- Each listing and renewal costs an Etsy listing fee.
- Dropshipped items aren't allowed.

See [Etsy](https://crossly.net/guides/etsy).

### Shopify

- You connect with your **yourstore.myshopify.com** address, not a custom domain.
- Shopify notifies Crossly of every order as it happens, and products can have variants.
- To make your store the source of truth for your catalogue, see [Store sync](https://crossly.net/guides/store-sync).

See [Shopify](https://crossly.net/guides/shopify).

### WooCommerce

- Self-hosted on your own WordPress site, so you connect with your site's address. WooCommerce itself takes no fee; your payment gateway does.

See [WooCommerce](https://crossly.net/guides/woocommerce).

### Amazon

- Seller-fulfilled (FBM) orders only; Fulfilled by Amazon is separate.
- Listings attach to an existing Amazon product (ASIN), so a barcode helps Crossly find the match.

See [Amazon](https://crossly.net/guides/amazon).

### Walmart Marketplace

- Seller-fulfilled only. Walmart needs a real barcode (GTIN/UPC) in most categories, and a missing one is the most common reason a listing fails.

See [Walmart](https://crossly.net/guides/walmart).

### StockX and Alias

- Catalog marketplaces: you can only sell items that exist in their catalog, and a listing is an "ask" at your price.

See [StockX](https://crossly.net/guides/stockx) and [Alias](https://crossly.net/guides/alias).

### Everything else

Reverb (music gear), Bonanza, BigCommerce, Wix Stores, Squarespace, Square, GoDaddy, Discogs, the trading-card and LEGO marketplaces, and the European marketplaces each have their own guide. Start from [Connecting marketplaces](https://crossly.net/guides/platform-overview), which lists every marketplace with its status, how it connects and its fee estimate.

## Related guides

:::cards{columns="2"}
::card{title="Connecting marketplaces" href="/guides/platform-overview" icon="plug"} Every marketplace, its status and how it connects.
::card{title="Browser-connected marketplaces" href="/guides/cookie-platforms" icon="plug"} The marketplaces that connect through the extension.
::card{title="Sale detection" href="/guides/sale-detection" icon="bell"} How sales reach Crossly.
::card{title="Crossposting" href="/guides/crossposting" icon="share-2"} Publish one listing to many marketplaces.
:::

---

<sub>Source: [https://crossly.net/guides/api-platforms](https://crossly.net/guides/api-platforms). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
