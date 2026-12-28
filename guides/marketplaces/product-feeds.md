<!-- Synced from https://crossly.net/guides/product-feeds.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Product feeds

> Read this page on crossly.net: **[crossly.net/guides/product-feeds](https://crossly.net/guides/product-feeds)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Some channels don't take listings one by one. They read a **catalogue feed**: a file listing all your products, which they fetch again on their own schedule. Crossly can host that feed for you. You paste a private feed URL into the channel once, and from then on it re-reads your catalogue with prices and stock kept current. No app approval is needed on either side.

Product feeds cover three channels:

- **Facebook Shops & Instagram** (via Meta Commerce Manager)
- **Google Merchant Center** (free Shopping listings and ads)
- **TikTok catalog**

## What goes into a feed

A feed lists the items that are **live on your Crossly storefront** (Crossly Shop). Each product links buyers to its page on your storefront, where they check out, so a feed only includes items a buyer can actually buy there. Products with options (size, colour) go in one row per option, grouped together. Digital goods aren't included.

So before you set up a feed, publish the items you want in it to your Crossly storefront. Turning on and customising the storefront is covered in the Crossly Hub guides.

:::hint{style="warning" title="Google needs your own domain"}
Google only shows products whose links are on a website you've claimed in Merchant Center. Connect a custom domain to your storefront first (**Hub → Storefront → Custom domain**) and claim it in Merchant Center.
:::

## Set up a feed

:::stepper
::step{title="Open Product feeds"}
Go to **Settings → Platforms** and scroll to **Product feeds**: "Sell on channels that read a catalogue feed."
::
::step{title="Create the feed"}
Next to the channel (**Facebook Shops & Instagram**, **Google Merchant Center** or **TikTok catalog**), click **Set up feed**. Crossly creates it and shows "… feed created — Copy the URL into the channel to start syncing."
::
::step{title="Copy the Feed URL"}
Click **Manage** and **Copy** the **Feed URL**. Where the channel reads more than one file format, choose it next to the URL: **XML (RSS 2.0)**, **Tab-separated (TSV)** or **Comma-separated (CSV)**. XML works everywhere, and the format you pick becomes the feed's default.
::
::step{title="Add it in the channel"}
In Meta Commerce Manager, Google Merchant Center or TikTok's catalog manager, add a data source that fetches from a URL (a scheduled feed) and paste the Feed URL. The channel reads it on its own schedule from then on.
::
:::

You can have more than one feed per channel (**Add another feed**), for example one per product line, each with its own filters.

## Feed settings

**Manage** opens the feed's settings:

| Setting | What it does |
| --- | --- |
| **Live / Paused** | A paused feed stops serving products. |
| **Feed name** | Your own label. |
| **Only these categories** / **Never these categories** | Comma-separated top-level categories to include or exclude (e.g. Clothing, Shoes & Accessories). |
| **Only these brands** / **Never these brands** | Comma-separated brands. |
| **Minimum price (USD)** / **Maximum price (USD)** | Price range to include. |
| **Brand for unbranded items** | Channels often require a brand; use e.g. your shop name for items with none. |
| **Item id prefix** | Optional, up to 10 characters, to keep ids unique if you send several feeds into one catalog. |
| **Keep sold-out listings in the feed as "out of stock"** | Instead of dropping them, so the channel keeps the product page. |
| **Rotate URL** | Issues a new Feed URL. "The current URL stops working immediately." Paste the new one into the channel or its next fetch will fail. |
| **Delete feed** | The URL stops working at once. Remove the data source in the channel too; it keeps already-imported items until its own expiry. |

### Feed contents and fixes

The feed's report (**Feed contents**) lists items with problems a channel would reject, such as **No photo**, **No title**, **No description**, **No brand**, **No GTIN (new items)**, **Invalid GTIN** or **No Google category**, so you can fix them. Use **Leave out** to exclude a single item from the feed, and **Include them again** to undo. When everything's fine it says "Every listing in this feed is complete. Nothing to fix."

## Feeds vs direct connections

|  | Product feed | Direct connection |
| --- | --- | --- |
| Approval needed | None | Some channels connect with your own app ([Instagram Shop](https://crossly.net/guides/instagram-shop), [TikTok Shop](https://crossly.net/guides/tiktok-shop), [Google Shopping](https://crossly.net/guides/google-shopping)) |
| What it sends | Everything live on your storefront, filtered | Each listing you choose |
| Where buyers check out | Your Crossly storefront | Depends on the channel |
| Update speed | When the channel next fetches | When you save |

For most sellers a feed is the quickest way onto these channels.

## FAQ

:::expandablegroup
:::expandable{title="My feed is empty"}
Feeds only include items live on your Crossly storefront. Publish items there, and check the feed's category, brand and price filters. **Manage** also shows when the channel last fetched the feed; **Not fetched yet** means the channel hasn't read the URL since you added it.
:::

:::expandable{title="Someone else has my feed URL"}
Click **Rotate URL**, then paste the new URL into the channel. The old one stops working immediately.
:::

:::expandable{title="Is this Facebook Marketplace?"}
No. Marketplace is person-to-person listings and connects through the browser extension; see [Facebook Marketplace](https://crossly.net/guides/facebook). The feed is for Facebook Shops and Instagram.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Connecting marketplaces" href="/guides/platform-overview" icon="plug"} Every marketplace and how it connects.
::card{title="Google Shopping" href="/guides/google-shopping" icon="search"} The direct Merchant Center connection.
:::

---

<sub>Source: [https://crossly.net/guides/product-feeds](https://crossly.net/guides/product-feeds). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
