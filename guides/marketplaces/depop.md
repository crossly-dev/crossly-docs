<!-- Synced from https://crossly.net/guides/depop.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Depop

> Read this page on crossly.net: **[crossly.net/guides/depop](https://crossly.net/guides/depop)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Depop is a fashion resale app popular with younger buyers, strong for vintage, streetwear and Y2K. Listings are photo-led, buyers message a lot, and Depop runs separate sites by country.

Depop is **live** in Crossly and connects through the Crossly browser extension with your own Depop login. Once connected, publishing, edits, delisting and sale checks run on Crossly's servers.

## At a glance

|  | Depop in Crossly |
| --- | --- |
| How it connects | Browser extension, using your logged-in Depop session |
| Regions | United States, United Kingdom, Australia, Italy, Europe (other) |
| Listings | Create, edit, delist. Relist through **Auto-relist (delist + republish to refresh)** |
| Sale detection | Checked about every 30 minutes; other marketplaces are delisted automatically |
| Orders | Buyer address is fetched; tracking can be added from Crossly |
| Offers | Seen in Crossly and answered from Crossly |
| Inbox | Depop messages sync into your Crossly inbox, and you can reply |
| Shipping | Depop's own shipping or your own label, set per listing |
| Category limits | Electronics can't be listed on Depop |
| Video | Not sent |
| Vacation mode | Supported |
| Fee estimate | 10% |

Crossly uses the fee estimate for profit figures. Depop's actual fees, including payment processing, can differ by country.

## Connect Depop

:::stepper
::step{title="Get the extension ready"}
Install the Crossly browser extension on a desktop Chrome-based browser and sign in to it ([Browser extension](https://crossly.net/guides/browser-extension)).
::
::step{title="Click Connect"}
Go to **Settings → Platforms**, find **Depop** and click **Connect**.
::
::step{title="Pick your country"}
Choose **United States**, **United Kingdom**, **Australia**, **Italy** or **Europe (other)**. Pick the country your Depop shop is registered in, because Crossly connects from that region and prices in its currency.
::
::step{title="Sign in to Depop"}
Log in to Depop in the tab the extension opens. The card turns **Connected**.
::
::step{title="Import history"}
Choose how far back to import (**None** to **All time**).
::
:::

For a second Depop shop use **+ → Add a different Depop account in…** and pick its country; **+ → Sign in again to an existing account** refreshes one whose session ended. Each account gets its own connection address. Free and Starter include 1 address, Pro 3, Business 5, Scale 10, shared by your browser-connected marketplaces in the same country (a shop in a second country needs its own); extras are $5/month each, confirmed (**Continue for $5/mo**) before you're charged.

On a phone the Depop card shows **Connect on desktop**: connecting needs the extension, so use a desktop browser. (Connecting from the Crossly seller app is coming soon.)

## Listing on Depop

Open the **Depop** tab on the listing form.

**Required:** a **Depop product type** (Depop's category, such as T-shirts, Jeans or Sneakers), **Condition** and **Price**. When the item ships with Depop's own label, Depop prices it by parcel size, so Crossly needs either the package **Weight** (it picks the parcel size from it) or a **Parcel size** you choose. Shipping with your own provider needs neither.

**Other Depop fields:**

- **Brand**: search Depop's brand list ("Start typing to search Depop brands…").
- **Size**: from Depop's sizes for the product type.
- **Gender**, **Colour** and **Source** (Depop's attributes, such as vintage or handmade) help buyers filter.
- **Shipping provider** and **Parcel size**: choose Depop's shipping or your own.
- **Ship from**: leave as **Default (your account's default address)** or pick another of your Depop addresses.
- Domestic and international shipping prices when you ship yourself (blank or 0.00 means the buyer pays nothing extra).
- **Country** for where the item ships from.

Crossly loads Depop's live category list. If it can't reach Depop, it falls back to a built-in list of common product types, so you can still publish.

:::hint{style="info" title="No electronics on Depop"}
Depop doesn't accept electronics. If the listing's category is electronics, the Depop tab shows "Depop doesn't allow electronics — listing there risks an account ban." and its fields are locked.
:::

## Sales, orders and shipping

Crossly checks Depop sales about every 30 minutes. A sale marks the item sold and delists it from your other marketplaces ([Auto-delist](https://crossly.net/guides/auto-delist)). Crossly pulls the buyer's address onto the order, and you can add tracking from the order page. Depop-issued labels are printed in Depop.

Crossly is careful about Depop's "page not found" answers: Depop sometimes shows a soft not-found page for listings that are still live, so Crossly double-checks before treating a listing as gone. You shouldn't see false "delisted" statuses.

## Offers, messages and more

- **Offers** on Depop appear in Crossly and can be accepted or declined there, or handled by **Auto-respond to offers (any platform, on net payout)** in [Automation rules](https://crossly.net/guides/automation-rules).
- **Messages** sync into the [Unified inbox](https://crossly.net/guides/unified-inbox), and replies go back out as Depop messages.
- **Relisting** keeps Depop listings fresh; Crossly suggests it for stale items ([Relisting and refreshing](https://crossly.net/guides/relisting-and-refreshing)).
- **Vacation mode** works on Depop ([Vacation mode](https://crossly.net/guides/vacation-mode)).
- **Field rules** (account cog) rewrite titles, descriptions or attributes for Depop only. A common one lowercases titles to match Depop's casual style.
- **Shipping presets.** A shipping preset with location rules (which countries you ship to) carries over to Depop's domestic and international shipping, unless you set those prices on the Depop tab yourself. See [Policy presets](https://crossly.net/guides/policy-presets).
- **No dropshipping.** Depop doesn't allow items shipped straight from a supplier, so Crossly won't publish an inventory item that has a supplier source to Depop.

## Troubleshooting

:::expandablegroup
:::expandable{title="The Depop tab is locked with a red warning"}
The item's category is electronics, which Depop doesn't allow. Change the category if it's wrong, or leave Depop off this listing.
:::

:::expandable{title="My session keeps dropping"}
Depop signs sessions out after a while or after a password change. Use **Reconnect** on the Depop card. If you sell in two countries, make sure each shop is connected under its own country.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Crossposting" href="/guides/crossposting" icon="share-2"} Publish one listing to many marketplaces.
::card{title="Categories and sizes" href="/guides/categories-and-sizes" icon="list"} How categories map to each marketplace.
::card{title="Grailed" href="/guides/grailed" icon="shopping-cart"} Streetwear and designer menswear.
::card{title="Vinted" href="/guides/vinted" icon="shopping-cart"} Fee-free fashion resale.
:::

---

<sub>Source: [https://crossly.net/guides/depop](https://crossly.net/guides/depop). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
