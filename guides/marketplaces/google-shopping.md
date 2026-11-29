<!-- Synced from https://crossly.net/guides/google-shopping.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Google Shopping

> Read this page on crossly.net: **[crossly.net/guides/google-shopping](https://crossly.net/guides/google-shopping)**, the always-current version.

Google Shopping shows products from Google Merchant Center in Google search and the Shopping tab as free listings. There's no checkout on Google: each product links to the item's page on your own storefront, where the buyer pays. Google takes no commission.

There are two ways in:

1. **The Google Merchant Center product feed (works today).** In **Settings → Platforms → Product feeds**, create a **Google Merchant Center** feed and add its URL in Merchant Center. See [Product feeds](https://crossly.net/guides/product-feeds).
2. **The direct Google Shopping connection (beta).** Crossly signs in to your Merchant Center and sends products itself.

## At a glance (direct connection)

|  | Google Shopping in Crossly |
| --- | --- |
| How it connects | Continue with Google, then pick your Merchant Center account |
| Status | Beta |
| Listings | Create, edit, end, reactivate |
| Sales | None to detect: the sale happens on your storefront |
| Fee estimate | Free listings, no Google fee |

## Before you start

You'll need:

- A **Merchant Center account**, signed in with the Google account that owns it.
- **Shipping and return policies** set in Merchant Center.
- A **custom domain** on your Crossly storefront that you've claimed in Merchant Center: Google only shows products whose links are on a website you've claimed (**Hub → Storefront → Custom domain**).

## Connect

:::stepper
::step{title="Open the dialog"}
**Settings → Platforms → Google Shopping → Connect**. If the dialog says Google Shopping isn't available on this Crossly server yet, use the product feed instead.
::
::step{title="Continue with Google"}
Click **Continue with Google** and sign in with the Google account that owns your Merchant Center.
::
::step{title="Choose the account and country"}
Pick your **Merchant Center account** (or enter its Merchant Center ID) and where to **Show products in**. You'll see "Google Shopping is set up". **Reconnect Google** fixes an expired sign-in.
::
:::

## Listing on Google Shopping

The **Google Shopping** tab adds:

- **Product link (optional)**: where the product should send buyers. By default it's the item on your Crossly storefront.
- **GTIN / barcode** (UPC, EAN or ISBN) and the manufacturer part number. Google ranks products with real identifiers better.

Google expires products it hasn't heard about in 30 days; Crossly refreshes your live products before then.

## Related guides

:::cards{columns="2"}
::card{title="Product feeds" href="/guides/product-feeds" icon="link"} Feeds for Google, Facebook Shops and TikTok.
::card{title="Connecting marketplaces" href="/guides/platform-overview" icon="plug"} Every marketplace and how it connects.
:::

---

<sub>Source: [https://crossly.net/guides/google-shopping](https://crossly.net/guides/google-shopping). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
