<!-- Synced from https://crossly.net/guides/creating-listings.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Creating listings

> Read this page on crossly.net: **[crossly.net/guides/creating-listings](https://crossly.net/guides/creating-listings)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

A **listing** is what you publish: the title, description, photos, price and details buyers see. You write it once in Crossly's **Crosslister form**, and Crossly turns it into a listing on every marketplace you choose, each in that marketplace's own format. This guide walks through the form from top to bottom. [Crossposting](https://crossly.net/guides/crossposting) covers the second half: the per-marketplace tabs and publishing.

## Four ways to start a listing

Click the **+** (New Listing) button at the bottom of the left rail, or **New Listing** on the Listings page:

| Option | What it does | Guide |
| --- | --- | --- |
| **Manual listing** | "Fill the form yourself." Opens the Crosslister form empty. | This page |
| **Magic listing** | "Snap a photo, we fill it in." AI drafts the listing from your photos. | [Magic List](https://crossly.net/guides/magic-list) |
| **Market listing** | "Search the catalogue, list in one tap." Starts from a known product. | [Market listing](https://crossly.net/guides/market-listing) |
| **Bulk market listing** | "Many photos or scans at once." | [Bulk market listing](https://crossly.net/guides/bulk-market-listing) |

You can also start from an inventory item, which fills the form from the item.

## How the editor is laid out

The editor has two steps, shown in the left sidebar:

1. **Step 1: Crosslister Form**, the master listing. Everything here is shared by every marketplace.
2. **Step 2: Marketplace Forms**, one tab per marketplace, for the fields only that marketplace needs (its category, item specifics, shipping options) and any overrides.

The top bar shows the listing's state: **UNSAVED**, **SAVED**, **PLATFORM CHANGES** or **Out of Sync** (you've saved changes that haven't been pushed to a live marketplace yet). Each marketplace in the sidebar shows **Listed**, **Enabled**, **Disabled** or **Not connected**.

## The Crosslister form, section by section

### Item Photos & Video

Drag in photos (the first is the cover) and reorder them. The **Add media** tile at the end of the row offers **Upload photos**, **Upload video** (one product clip) and **Generate with AI**; you can also drop photos and a clip on it together. Video is sent to Crossly Shop, eBay, Etsy, Shopify, Poshmark and Facebook Marketplace; other marketplaces don't receive video yet (the line under the photos says so). **Guess category from photo** and **Photo Studio** sit at the top of the section. Switch on **Includes AI media** if the listing has AI images or video made elsewhere (photos generated here are labelled automatically). See [Photos](https://crossly.net/guides/inventory-photos).

### Sale mode

How the listing sells: pick one of **Fixed price** (every marketplace), **Auction**, **Dutch auction** or **Trade**, and switch on **Pre-order** or **For rent** beside it. The line underneath shows which marketplaces the choice publishes to; hover a mode to see its marketplaces. Modes other than fixed price only work on some marketplaces, and the others are switched off while that mode is on. See [Sale modes](https://crossly.net/guides/sale-modes).

### Item Details

At the top of the section:

- **Fill with AI** fills everything below it (details, title, description and package) and asks first: **Fill missing only** or **Overwrite**. See [AI listing tools](https://crossly.net/guides/ai-listing-tools).
- **Variations** sells the item in several sizes or colours, each option with its own price, stock and SKU. It shows which of your marketplaces get one listing with a picker and which get separate listings. Switching it on moves this listing's Size, SKU and Listable units into the variation table (a new listing is saved as a draft first). Once the group exists, its options and **Publish group** appear under the header.
- **Title**: e.g. "Nike Air Max 90 - White/Black - Size 10".
- **Description**.
- **Brand**: search or type. Crossly matches it to each marketplace's brand list.
- **Condition**, and for refurbished items **Refurbished tier**, **Warranty (months)** and **Battery health (%)**. Marketplaces without a refurbished option publish the item as "New" with the tier added to the description.
- **Category**: one Crossly category; Crossly maps it to each marketplace ([Categories and sizes](https://crossly.net/guides/categories-and-sizes)).
- **Size**, **Primary Color**, **Secondary Color**, **Material**.
- **Department**, **Gender**, **Style**, **Pattern**, **Item Type**, **Size System** (US, UK, EU…).
- **Tags**.
- **SKU**, auto-filled from your SKU template if you have one.

### Inventory item

The linked inventory item shows as a row; the green **+** next to it opens a dialog to search, pick or create items. Picking one links it and auto-fills every empty field (title, photos, brand, condition, sizes, weight, tags). Tick **Sell as a bundle** in that dialog to link several items (a sale decrements every item's stock and delists the rest) or, on a saved listing, to bundle other listings of yours. Linking matters: it's how Crossly knows which stock to reduce when the listing sells. See [Inventory basics](https://crossly.net/guides/inventory-model).

### Price

- **Price**: required, "every marketplace needs a price". Under it, Crossly can show **Comparable sales** ("Use this as the listing price") and a **Sell-through estimate**. See [Pricing tools](https://crossly.net/guides/pricing-tools).
- **Cost of Goods**: "Enter the price you paid on this item." Used for profit in Analytics, never shown to buyers.
- **Listable units**: how many you have to sell. Price, Cost of Goods and Listable units sit on one line.
- **Accept best offers** sits under that line, with its auto-accept and auto-decline amounts.
- A different price on one marketplace is set on that marketplace's own tab (**Price on [marketplace]**).
- Auction, Dutch auction and Pre-order fields appear here when you pick those modes.

### Shipping & policies

- **Return policy**, **Shipping policy**, **Payment policy**: the section shows just these three. Each starts on your default policy from **Settings → Policies** (marked **· Default**). Pick another policy, **Use platform default**, or on eBay one of your eBay business policies under **Import from eBay**. A listing left on the default follows it if you change the default later. See [Policy presets](https://crossly.net/guides/policy-presets).
- Your policies carry the shipping charge, who pays shipping, handling time, returns and their window, the ship-from ZIP and local pickup. Under each picker Crossly checks the policy against every marketplace you've selected and names anything one of them still needs (for example "Missing for Mercari: who pays shipping"). **Edit policy** opens that policy right there without leaving the form; **Create policy** makes one when you're on a platform default.
- **Adjust for this listing** opens the same terms prefilled from your policies, for a one-off change. **Apply** only turns on when the changed terms still satisfy every selected marketplace, and **Reset to policy** puts a field back.
- **Accept best offers** lives under **Price**.

### Package Details

**Item Weight** and **Item Dimensions**. You only need a weight when a shipping label will be priced from the package:

- **Calculated shipping** (Crossly or eBay): the item needs its weight and dimensions, unless the shipping policy has a **Default package**. The form warns you under **Buyer pays for shipping** when they're missing.
- **Whatnot** and **Vinted** always price their label by weight or size: add a weight, or pick a Whatnot shipping profile or a Vinted package size on their tabs.
- **Mercari** and **Depop** need one for their prepaid labels, unless you pick a Mercari shipping class or **Ship on your own**, or a Depop parcel size.

A flat-rate, free-shipping or ship-on-your-own-label listing publishes without a weight. When it sells, Crossly asks for the weight when you buy the label (under **Get rates**) instead of guessing one. Adding a weight now still saves you that step and lets Crossly suggest a box. If you've saved boxes in **Settings → Shipping**, Crossly picks one and warns **Too large for your boxes** when nothing fits.

### Shared specs

"Fields only some marketplaces support — set once, applied wherever it's accepted": retail price (the struck-through "was" price, not your cost), occasions (Etsy's occasion filter, Depop's attributes, Curtsy), country of origin and style tags.

### Item specifics and Measurements

**Item specifics** holds extra key/value details. **Measurements** ("Lay the garment flat and measure in inches") is optional but converts better; it's published to Grailed and Vestiaire, converted to centimetres.

### EU compliance

Manufacturer and responsible-person details for selling into the EU. eBay's EU sites use it; see [eBay](https://crossly.net/guides/ebay).

### Listing duration and Schedule

**Listing duration** (3, 5, 7, 10 or 30 days): "Crossly manages listing duration across all your platforms — set it once and we auto-relist / end everywhere it applies." **Schedule (optional)** saves the listing as a draft and publishes it later; see [Scheduled listings](https://crossly.net/guides/scheduled-listings).

### Automations, labels and notes

- **Automations**: force rules and workflows to always run on this listing, or block them from it. See [Automation rules](https://crossly.net/guides/automation-rules).
- **Labels**: your own groupings ("Summer Collection", "Thrift Haul"), usable as filters.
- **Internal Notes**: private, never shown to buyers.

Sections for Crossly's own marketplace (storefront sections, drops, promotion, renting, trades) appear when Crossly Shop is on; those are covered in the Crossly Hub guides.

## Saving and publishing

The action bar at the bottom of the form:

- **Create & List** (new listing) or **Save & List** (existing): saves and opens the publish dialog, where you choose **Sell as** and **Also list on**. See [Crossposting](https://crossly.net/guides/crossposting).
- **Save as Draft**: "Keep working without publishing." Drafts appear under **Draft** on the Listings page.
- **More save options** adds **Auto-fill empty fields from your item details** and **Add to market catalog** ("So anyone can list against it").
- On a marketplace tab the button becomes **List on [marketplace]**, or **Update listing** if it's already live there.

If anything required is missing, Crossly highlights it: "Fix the highlighted fields before listing."

### Plan limits

| Plan | New items per month | Crossposts per month |
| --- | --- | --- |
| Free | 25 | 50 |
| Starter | 150 | 500 |
| Pro | 500 | 2,000 |
| Business | 10,000 | 100,000 |
| Scale | 100,000 | 1,000,000 |

A crosspost is counted per marketplace (one item on nine marketplaces is nine crossposts) and only when it actually goes live; a failed publish doesn't use your allowance. Scheduled listings, automations and relists count the same way. See [Billing and plans](https://crossly.net/guides/billing-and-plans).

## Editing a live listing

Edit and save as usual. If the listing is live, Crossly asks **This item is live — push your edits?** and lists each marketplace with **Update**, **Don't change** or **Relist** (with **Apply to all**). The button summarises your choice, e.g. "Save & update 3 + relist 1". Changing the sale mode of a live listing always means delisting and relisting on the affected marketplaces, because marketplaces can't switch mode in place; Crossly warns you before saving.

## Related guides

:::cards{columns="2"}
::card{title="Crossposting" href="/guides/crossposting" icon="share-2"} Marketplace tabs, overrides and publishing.
::card{title="Categories and sizes" href="/guides/categories-and-sizes" icon="list"} How one category maps everywhere.
::card{title="Listing templates" href="/guides/listing-templates" icon="file-text"} Reuse titles and descriptions.
::card{title="Managing listings" href="/guides/managing-listings" icon="list-checks"} The Listings page and what to do next.
:::

---

<sub>Source: [https://crossly.net/guides/creating-listings](https://crossly.net/guides/creating-listings). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
