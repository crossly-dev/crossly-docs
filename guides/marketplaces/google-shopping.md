<!-- Synced from https://crossly.net/guides/google-shopping.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Google Shopping

> Read this page on crossly.net: **[crossly.net/guides/google-shopping](https://crossly.net/guides/google-shopping)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Google Shopping shows products from Google Merchant Center in Google search and the Shopping tab as free listings. There's no checkout on Google: each product links to the item's page on your own storefront, where the buyer pays. Google takes no commission.

There are two ways in:

1. **The Google Merchant Center product feed (works today).** In **Settings → Platforms → Product feeds**, create a **Google Merchant Center** feed and add its URL in Merchant Center. See [Product feeds](https://crossly.net/guides/product-feeds).
2. **The direct Google Shopping connection (connect with your own app, Beta).** Crossly signs in to your Merchant Center and sends products itself. Until Google verifies Crossly's app, the connection runs on your own Google Cloud OAuth client.

## At a glance (direct connection)

|  | Google Shopping in Crossly |
| --- | --- |
| How it connects | Your own Google Cloud OAuth client, Continue with Google, then pick your Merchant Center account |
| Status | Connect with your own app (Beta) |
| Listings | Create, edit, end, reactivate |
| Sales | None to detect: the sale happens on your storefront |
| Fee estimate | Free listings, no Google fee |

## Before you start

You'll need:

- A **Merchant Center account**, signed in with the Google account that owns it.
- A **Google Cloud project** with the **Merchant API** enabled and an **OAuth client** (Web application). Add the `content` scope to its consent screen and set its publishing status to **In production**: a client left in **Testing** ends the connection every 7 days.
- **Shipping and return policies** set in Merchant Center.
- A **custom domain** on your Crossly storefront that you've claimed in Merchant Center: Google only shows products whose links are on a website you've claimed (**Hub → Storefront → Custom domain**).

## Connect

:::stepper
::step{title="Save your own Google Cloud client"}
**Settings → Platforms → Google Shopping → Connect with your own app**. Copy the redirect URI into your OAuth client's **Authorized redirect URIs**, paste its **Client ID** and **Client Secret**, and save. The dialog opens next.
::
::step{title="Continue with Google"}
Click **Continue with Google** and sign in with the Google account that owns your Merchant Center.
::
::step{title="Choose the account and country"}
Pick your **Merchant Center account** (or enter its Merchant Center ID) and where to **Show products in**. Crossly registers your Cloud project with that account first (the Merchant API answers nothing until it is), with your Crossly email as its developer contact. You'll see "Google Shopping is set up". **Reconnect Google** fixes an expired sign-in.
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
