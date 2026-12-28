<!-- Synced from https://crossly.net/guides/sourcing.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Sourcing

> Read this page on crossly.net: **[crossly.net/guides/sourcing](https://crossly.net/guides/sourcing)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

**Sourcing** is for the moment before you buy: standing in a thrift store, at an estate sale, or scrolling a wholesale lot. Scan a barcode or type what's on the label, and Crossly pulls sold and active prices from across the marketplaces so you can decide whether the item is worth it. **Watchlists** keep an eye on the market for you over time.

The page sums it up: "Scan a comp on the spot, or watch what sells over time."

## Where to find it

- **Web:** **Sourcing** in the left rail. It's built to work on a phone browser too, so you can use it in the aisle.
- **Mobile seller app:** **More → Sourcing** ("UPC comps + receipt scan").

The web page has two tabs, **Scan & Search** and **Watchlists**. Under both you'll find **Wanted right now**.

## Scan & Search: find a comp in seconds

"Point your camera at a tag or type what's on the label. We pull live comps from every marketplace — eBay, Poshmark, Mercari, Depop, Grailed, StockX & more — so you can decide before you buy."

:::stepper
::step{title="Scan or type"}
Click **Scan barcode (camera)** and point your camera at the barcode ("Point at the barcode. Auto-detects UPC, EAN, ISBN."), or type into **Search title, brand, model…** and press **Scan**. For text, brand + model works best.
::
::step{title="Read the headline price"}
The top of the results shows **Median sold price** when there are sold listings, or **Median asking price** when there are only active ones, plus how many were sold and active and on which marketplaces.
::
::step{title="Check the comps"}
Below that is each matching listing with its photo, price, **Sold** or **Active** status, marketplace and condition. Click one to open the original listing.
::
:::

**Sold beats active.** The median sold price is what the item is really worth. Asking prices are only what sellers hope to get.

**Cancel scan** stops the camera if you change your mind.

## Paste a store link: reverse sourcing

Found something in a store rather than a thrift aisle? Paste the product's link from a retailer such as Target, Walmart, Amazon, Best Buy, Sephora or any Shopify brand store. Crossly pulls the product's photos, title, brand, UPC and the store's price, then shows what it resells for on each marketplace (sold or asking, labelled), each marketplace's fees, what you'd keep and your profit against the store's price. See [Reverse sourcing](https://crossly.net/guides/reverse-sourcing).

## On the mobile app

The mobile **Sourcing** screen has two tabs: **UPC / barcode** and **Receipt scan**.

### UPC / barcode

Type the code into **UPC / EAN**, or tap **📷 Scan barcode**. Crossly answers three questions separately, so a slow answer never holds up the others:

- **What it is.** The catalogue product the barcode belongs to, when Crossly knows it.
- **What it sells for.** Market sold and active prices across the marketplaces.
- **Your sales.** What you've sold this item for before, per marketplace.

Tap **Create listing from this** to open a new listing with the title filled in. If nothing comes back you'll see "No prices and no catalog match for that barcode — start a listing from it anyway, or try a keyword search on the web app."

### Receipt scan

Tap **Snap receipt** to photograph a shopping receipt. Crossly reads the vendor and each line item with its price. Fix anything under **Parsed**, add lines with **+ Add row**, and tap **Log to sourcing** to save it.

Receipt reading uses your own AI provider's vision model, so it needs a vision-capable key under **AI providers** in **Settings → Integrations**. See [AI listing tools](https://crossly.net/guides/ai-listing-tools).

:::hint{style="info" title="Where logged receipts go"}
Logged receipts are saved to your account, but there's no screen to browse them yet, and they don't change the cost on your inventory items. Enter what you paid as the cost on the item or listing itself.
:::

## Watchlists: watch what sells

A watchlist is a saved search. "Save a search filter and we'll scrape PUBLIC sold listings every 4h, then push you the moment a match sells."

:::stepper
::step{title="Create a watchlist"}
Open the **Watchlists** tab and click **New watchlist** (or **Create your first watchlist**).
::
::step{title="Set the filter"}
Give it a **Name** (for example "Yeezy 350s on StockX"), then fill any of **Brand**, **Category**, **Platform**, **Condition**, **Min price ($)** and **Max price ($)**. "Set at least one of brand, category, or platform. Empty fields match anything."
::
::step{title="Save and wait"}
Crossly confirms "You will get a real-time alert when a matching sale lands." Recent comps that match fill in under the watchlist.
::
:::

**How it collects sold prices.** Every 4 hours Crossly gathers public sold listings from eBay, StockX, Poshmark, Mercari and Depop. If you set **Platform** to one of those, only that marketplace is checked. If you leave it as **— any platform —**, all five are. A watchlist set to a different marketplace won't collect public comps, though it can still match your own sales there.

**Scrape now** (the refresh button, "Scrape now (bypasses the 4h cooldown)") checks straight away and tells you how many new comps it found and how many matched. If nothing has come in yet you'll see "No matching comps scraped yet. Scrape now or wait for the next 4h tick."

**Alerts.** When a new matching sale lands, or one of your own sales matches a watchlist, Crossly shows an alert in your dashboard.

Use the delete button to remove a watchlist you no longer need.

## Wanted right now

**Wanted right now** shows demand: things shoppers are looking for. It has two views:

- **Yours.** Items you hold or have sold before that shoppers are searching for. "Nothing yet. This fills in when shoppers look for something you hold or have sold before."
- **Market.** "Seen by Crossly Scout users on other retailers' product pages. A sample, not the whole market."

Use it as a buying list: if something you can source keeps appearing here, it's worth picking up.

## Tips for sourcing well

- Scan the barcode whenever there is one. It's far more exact than a text search.
- For clothing without a barcode, search brand + style name + size.
- Compare the median sold price to what you'd pay, after fees and shipping. Crossly's fee estimates are on each marketplace guide.
- Set watchlists for the brands you buy most, so you notice price moves before you're in the store.

## FAQ

:::expandablegroup
:::expandable{title="Does sourcing need a connected marketplace?"}
No. Scan & Search and watchlists use public sold and active listings. Connecting marketplaces helps elsewhere in Crossly, and the mobile **Your sales** view uses your own sales history.
:::

:::expandable{title="Why does it say median asking price instead of sold?"}
There were no sold listings for that search, only active ones. Treat an asking-price median with caution: it's what sellers hope for, not what buyers paid.
:::

:::expandable{title="Can I list the item straight from Sourcing?"}
On mobile, **Create listing from this** opens a new listing with the title filled in. On the web, start a [Magic List](https://crossly.net/guides/magic-list) or [Market listing](https://crossly.net/guides/market-listing) once you've bought it.
:::

:::expandable{title="How often do watchlists update?"}
Every 4 hours, or right away when you click **Scrape now**.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Magic List" href="/guides/magic-list" icon="wand"} List what you bought from a photo.
::card{title="Market listing" href="/guides/market-listing" icon="zap"} List catalogue items without photos.
::card{title="Reverse sourcing" href="/guides/reverse-sourcing" icon="link"} Paste a store link and see the resale profit per marketplace.
::card{title="Pricing tools" href="/guides/pricing-tools" icon="dollar-sign"} Set and adjust prices once you list.
::card{title="Dashboard and analytics" href="/guides/dashboard-analytics" icon="bar-chart"} Track what sells and your profit.
:::

---

<sub>Source: [https://crossly.net/guides/sourcing](https://crossly.net/guides/sourcing). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
