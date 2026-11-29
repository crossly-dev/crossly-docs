<!-- Synced from https://crossly.net/guides/creating-listings.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Creating listings

> Read this page on crossly.net: **[crossly.net/guides/creating-listings](https://crossly.net/guides/creating-listings)**, the always-current version.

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

### Link an inventory item (optional)

"Pick one item to link it (auto-fills every empty field — title, photos, brand, condition, sizes, weight, tags). Add several to sell them together as a bundle — a sale decrements every item's stock and delists the rest." Linking matters: it's how Crossly knows which stock to reduce when the listing sells. See [Inventory basics](https://crossly.net/guides/inventory-model).

### Item Photos & Video

Drag in photos (the first is the cover) and reorder them. Under the photos you can **Add product video (optional)**. Video is sent to Crossly Shop, eBay, Etsy, Shopify, Poshmark and Facebook Marketplace; other marketplaces don't receive video yet. With no photos, **No photos yet? Generate one with AI** can create one (listings that include AI images or video are marked as such). See [Photos](https://crossly.net/guides/inventory-photos).

### Sale mode

How the listing sells: **Fixed price** (every marketplace), **Auction**, **Dutch auction**, **Trade**, **Pre-order** or **For rent**. Modes other than fixed price only work on some marketplaces, and the others are switched off while that mode is on. See [Sale modes](https://crossly.net/guides/sale-modes).

### Item Details

- **Title**: e.g. "Nike Air Max 90 - White/Black - Size 10".
- **Description**. Next to title and description, the AI button offers **Generate new**, **Rewrite** and **Polish the text you already have**. See [AI listing tools](https://crossly.net/guides/ai-listing-tools).
- **Brand**: search or type. Crossly matches it to each marketplace's brand list.
- **Condition**, and for refurbished items **Refurbished tier**, **Warranty (months)** and **Battery health (%)**. Marketplaces without a refurbished option publish the item as "New" with the tier added to the description.
- **Category**: one Crossly category; Crossly maps it to each marketplace ([Categories and sizes](https://crossly.net/guides/categories-and-sizes)).
- **Size**, **Primary Color**, **Secondary Color**, **Material**.
- **Department**, **Gender**, **Style**, **Pattern**, **Item Type**, **Size System** (US, UK, EU…).
- **Tags**.
- **SKU**, auto-filled from your SKU template if you have one.

### Price

- **Price**: required, "every marketplace needs a price". Under it, Crossly can show **Comparable sales** ("Use this as the listing price") and a **Sell-through estimate**. See [Pricing tools](https://crossly.net/guides/pricing-tools).
- **Price per marketplace**: a different price on specific marketplaces (for example to cover a higher fee).
- **Cost of Goods**: "Enter the price you paid on this item." Used for profit in Analytics, never shown to buyers.
- Auction, Dutch auction and Pre-order fields appear here when you pick those modes.

### Shipping & policies

- **Return policy**, **Shipping policy**, **Payment policy**: each starts on your default policy from **Settings → Policies** (marked **· Default**). Pick another policy, **Use platform default**, or on eBay one of your eBay business policies under **Import from eBay**. **Save current as preset** saves this listing's terms as a new policy. A listing left on the default follows it if you change the default later. See [Policy presets](https://crossly.net/guides/policy-presets).
- **Buyer pays for shipping**: **A flat rate** (enter the **Shipping charge**), **Nothing: free shipping**, or **Buyer pays: calculated at checkout**, where the buyer pays the live rate of the label Crossly buys for the parcel. Calculated picks your calculated shipping policy, or creates one if you don't have one. Marketplaces without calculated shipping get the flat rate from that policy.
- **Accept best offers**: applies on Poshmark, Mercari, Grailed, eBay and OfferUp.
- **Allow local pickup**: defaults from your connection settings; flip it per listing. Crossly names the selected marketplaces that don't support pickup (they list as shipping-only).
- **Who pays shipping?**: **Use platform default**, **I'll pay shipping (free for buyer)** or **Buyer pays calculated rate**, for the marketplaces that ask (Mercari, Depop, Vinted, OfferUp and Crossly).
- **Handling time (days)**: eBay handling time, Etsy processing time, Walmart and Amazon ship-by.
- **Returns**: **Use platform default**, **Accept returns** or **No returns** (eBay, Etsy, Mercari).
- **Item location (zip)**: used by eBay's shipping calculator, OfferUp and Facebook radius search, and Mercari.

The fields in the lower row only appear when a marketplace you've selected uses them.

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
