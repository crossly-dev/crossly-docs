<!-- Synced from https://crossly.net/guides/walmart.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Walmart Marketplace

> Read this page on crossly.net: **[crossly.net/guides/walmart](https://crossly.net/guides/walmart)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Walmart Marketplace is an invitation-based marketplace for established sellers. Listings are catalog-driven: each product needs a Walmart category with its own required attributes and, for branded items, a real barcode (GTIN).

Walmart connects with **your own app keys** in Crossly. Walmart has no click-to-connect flow for third-party apps until Crossly's Solution Provider app is approved, so the card shows **Connect with your own app**: you link your account with API credentials from your own Walmart Seller Center and get the full integration on them.

## At a glance

|  | Walmart in Crossly |
| --- | --- |
| How it connects | Paste your Client ID and Client Secret from Walmart Seller Center |
| Status | Connect with your own app |
| Listings | Create (including variant groups), edit, end |
| Sale detection | Crossly checks Walmart for new orders about every 5 minutes |
| Orders | Seller-fulfilled: add tracking, cancel, refund (line by line) |
| Shipping labels | Crossly Shipping labels |
| Fee estimate | About 6–20% referral fee (varies by category); no listing or subscription fee |

## Connect Walmart

:::stepper
::step{title="Get your API keys"}
In Walmart **Seller Center → Developer Portal**, create API keys for your seller account.
::
::step{title="Paste them into Crossly"}
In **Settings → Platforms**, click **Connect with your own app** on the Walmart Marketplace card. **Connect Walmart Marketplace** asks for the **Client ID**, **Client Secret** and optionally your **Partner ID**. The secret is stored encrypted; Crossly creates short-lived access tokens from it as needed.
::
:::

## Listing on Walmart

Open the **Walmart** tab. Required: **Product category**, a **Product identifier** type and **Price**.

- **Product category**: Walmart's categories (Apparel & Accessories, Electronics, Home & Garden, Toys and so on). Each has its own required attributes.
- **Product identifier (optional)**: **GTIN** or **ISBN** (12-digit UPC, 13-digit EAN…). Branded items need a real identifier.
- **GTIN exempt (no barcode)**: for private-label or unique items, first request a GTIN exemption in Seller Center for the category, then turn this on and leave the identifier blank. Only enable it once Walmart has approved the exemption.
- **Shipping weight (lbs)**: Walmart's shipping calculator runs on this. The default of 1 lb under-counts heavy items and over-counts light ones.
- **Refurbished tier (optional)**: **Not refurbished**, **Refurbished — Certified (Tier A)**, **Excellent (Tier B)** or **Good (Tier C)**.

## Sales and orders

Walmart orders are picked up about every 5 minutes and run the sale cascade ([Auto-delist](https://crossly.net/guides/auto-delist)). You can add tracking, cancel and refund. Walmart cancels and refunds per order line; a partial refund on a multi-line order is refused rather than guessed.

## Related guides

:::cards{columns="2"}
::card{title="Amazon" href="/guides/amazon" icon="package"} The biggest marketplace.
::card{title="Connecting marketplaces" href="/guides/platform-overview" icon="plug"} Every marketplace and how it connects.
:::

---

<sub>Source: [https://crossly.net/guides/walmart](https://crossly.net/guides/walmart). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
