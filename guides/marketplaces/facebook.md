<!-- Synced from https://crossly.net/guides/facebook.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Facebook Marketplace

> Read this page on crossly.net: **[crossly.net/guides/facebook](https://crossly.net/guides/facebook)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Facebook Marketplace is the biggest local-selling marketplace there is. It's free to list, buyers browse by location, and many items sell for local pickup, though Marketplace also supports shipped sales in many categories.

Facebook Marketplace is **live** in Crossly. It connects through the Crossly browser extension with your own Facebook login; listing, edits, delisting and sale checks then run on Crossly's servers.

:::hint{style="info" title="Marketplace is not Facebook Shops"}
This page is about **Facebook Marketplace** (person-to-person listings). **Facebook Shops** and Instagram shopping use a product feed instead, set up separately. See [Product feeds](https://crossly.net/guides/product-feeds).
:::

## At a glance

|  | Facebook Marketplace in Crossly |
| --- | --- |
| How it connects | Browser extension, using your logged-in Facebook session |
| Regions | United States, United Kingdom, Canada, Australia, Germany, France, Italy, Spain |
| Listings | Create, edit, delist |
| Sale detection | Checked about every 30 minutes; other marketplaces are delisted automatically |
| Orders | Marketplace checkout orders are handled in Facebook; Crossly records the sale |
| Inbox | Marketplace Messenger threads sync into your Crossly inbox, and you can reply |
| Delivery | Shipping, Local Pickup, or both |
| Video | Sent with the listing |
| Offers | Facebook's **Auto-decline below ($)** floor per listing; buyers' offers arrive as messages |
| Vacation mode | Not available on Marketplace |
| Fee estimate | $0.40 on sales of $8 or less, otherwise 5% (shipped sales) |

Local pickup sales paid in person carry no Facebook fee; the estimate covers shipped checkout sales.

## Connect Facebook Marketplace

:::stepper
::step{title="Get the extension ready"}
Install and sign in to the Crossly browser extension on a desktop Chrome-based browser ([Browser extension](https://crossly.net/guides/browser-extension)).
::
::step{title="Click Connect and pick your country"}
In **Settings → Platforms**, find **Facebook Marketplace**, click **Connect** and choose the country you sell in.
::
::step{title="Sign in to Facebook"}
Log in to Facebook in the tab the extension opens, including any security check Facebook asks for. The card turns **Connected**.
::
::step{title="Import history"}
Choose how far back to import (**None** to **All time**). Crossly brings in your active Marketplace listings so it can delist them when they sell elsewhere.
::
:::

More Facebook profiles can be added with **+ → Add a different Facebook Marketplace account in…**, and **+ → Sign in again to an existing account** refreshes one whose session ended. Each account gets its own connection address: Free and Starter include 1, Pro 3, Business 5, Scale 10, shared by your browser-connected marketplaces in the same country; extras are $5/month each, confirmed (**Continue for $5/mo**) first.

On a phone the card shows **Connect on desktop**: connecting needs the extension, so use a desktop browser. (Connecting from the Crossly seller app is coming soon.)

## Listing on Facebook Marketplace

Open the **Facebook** tab. Required:

- **Facebook category**: search Marketplace's categories ("Search categories (e.g. media streamers)…"). Crossly loads Facebook's live category list, which can take a moment the first time ("Preparing Facebook categories…").
- **Condition**
- **Price**

A package weight is never required for Facebook: Marketplace shipping is buyer-paid and Facebook doesn't take a weight when the listing is created.

Other fields:

- **Delivery Types**: **Shipping**, **Local Pickup**, or **Both (Shipping & Pickup)**.
- **Location**: type a city, neighbourhood or ZIP; Marketplace shows the listing to buyers near it.
- **Auto-decline below ($)**: Facebook declines offers under this amount.
- **Retail price / MSRP ($)** and SKU, which default to the main form's values.

### Shipping depends on the category

Facebook decides whether an item can ship based on its **category**, and separately on whether your account is approved for shipping. Under **Delivery Types** the Facebook tab checks the category for you and shows **Shipping supported for this category** or **Shipping unavailable for this category**. If you choose Shipping anyway, or your account isn't eligible yet, Facebook lists it as pickup only or rejects the shipping option. Check the live listing after publishing.

### Default delivery for every listing

Set it once in **Settings → Platforms → Facebook Marketplace → cog → Local pickup default**: turn on **Allow local pickup on this platform**, set a **Default radius (miles)**, and choose a **Default fulfillment type** (Shipping, Local Pickup or Both, or **No default**), which pre-selects Delivery Types on every new listing. You can still change it per listing.

## Sales and orders

Crossly checks Marketplace for sales about every 30 minutes. When an item sells, Crossly marks it sold and delists it from your other marketplaces ([Auto-delist](https://crossly.net/guides/auto-delist)).

Local pickup sales happen in Messenger, so Facebook often never "sells" the listing itself. When you've sold something in person, **delist it in Crossly** so it comes down from Marketplace and everywhere else, and update the inventory item so your stock stays right ([Managing listings](https://crossly.net/guides/managing-listings)).

Shipped checkout orders (labels, tracking, refunds) are handled in Facebook.

Facebook doesn't allow dropshipped items on Marketplace, so Crossly won't publish an inventory item that has a supplier source there.

## Messages

Marketplace buyer threads sync into the [Unified inbox](https://crossly.net/guides/unified-inbox) and you can reply from Crossly. This is where most Marketplace "offers" happen, so [Auto-reply and templates](https://crossly.net/guides/auto-reply-and-templates) are worth setting up for the "Is this still available?" messages.

## Troubleshooting

:::expandablegroup
:::expandable{title="Reconnect didn't seem to finish"}
Facebook often asks for a security check on sign-in. Complete it in the tab the extension opened, then wait a few seconds for the card to flip to Connected. If it doesn't, click **Reconnect** again.
:::

:::expandable{title="Delisting failed with a sign-in error"}
Your Facebook session is degraded (signed in, but Facebook is treating it as logged out). **Reconnect** the account and the delist will go through.
:::

:::expandable{title="Some of my Marketplace listings weren't imported"}
Crossly pages through all of your active Marketplace listings when it imports. Listings Facebook has hidden, flagged or put under review may not appear until Facebook makes them active again.
:::

:::expandable{title="My edit removed the video"}
It shouldn't: Crossly carries your video over on edits. If it's missing, re-add it on the listing and save.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="OfferUp" href="/guides/offerup" icon="map-pin"} Another strong local-selling marketplace.
::card{title="Product feeds" href="/guides/product-feeds" icon="link"} Facebook Shops, Instagram and Google feeds.
::card{title="Unified inbox" href="/guides/unified-inbox" icon="inbox"} Marketplace messages in one place.
::card{title="Sale modes" href="/guides/sale-modes" icon="tag"} Local pickup, auctions and more.
:::

---

<sub>Source: [https://crossly.net/guides/facebook](https://crossly.net/guides/facebook). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
