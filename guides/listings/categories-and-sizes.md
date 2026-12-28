<!-- Synced from https://crossly.net/guides/categories-and-sizes.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Categories, sizes and conditions

> Read this page on crossly.net: **[crossly.net/guides/categories-and-sizes](https://crossly.net/guides/categories-and-sizes)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Every marketplace has its own category tree, its own size lists and its own words for condition. eBay has tens of thousands of categories; Poshmark has three levels with sizes per category; Vinted's sizes depend on which catalog you pick; Grailed calls brands "designers". Crossly lets you describe the item once and translates it for each marketplace, while letting you check and correct every translation.

## Categories

### The Crossly category

On the Crosslister form, **Category** opens Crossly's own category tree. Drill down to the most specific category that fits (**Back to top-level categories** to go up, **Clear category** to start over). The more specific you are, the better every marketplace match will be.

### How it maps to each marketplace

For each marketplace you've enabled, Crossly picks that marketplace's category for you:

1. For common categories it uses a **reviewed mapping**, built by people, from the Crossly category to the marketplace's exact category. These matches are deliberate, not guesses.
2. Where there's no reviewed mapping yet, Crossly finds the closest category in the marketplace's live category list, using your category and title.

On the marketplace's tab you'll see the result with **Auto-matched from master** (or an "auto" tag in the category dropdown). **Always glance at it**, especially on general marketplaces like eBay and Facebook Marketplace with very large trees. To change it, pick a different category on that tab. Your choice applies to this listing's marketplace only.

Some marketplaces load their category list live from the marketplace (marked "• live from …", e.g. Reverb and Mercari), so you always see the current tree. Facebook's can take a moment the first time ("Preparing Facebook categories…").

### Marketplaces that only take certain categories

Some marketplaces only accept particular kinds of item. When the listing's category doesn't fit, that marketplace's tab shows a red warning and its fields are locked, and the publish dialog greys it out. Crossly never sends an item where it would be rejected or put your account at risk.

| Marketplace | Accepts | Warning you'll see |
| --- | --- | --- |
| [Depop](https://crossly.net/guides/depop) | Everything except electronics | "Depop doesn't allow electronics — listing there risks an account ban." |
| [Vestiaire Collective](https://crossly.net/guides/vestiaire) | Fashion only | "… doesn't allow electronics/general goods — listing there risks an account ban." |
| [Discogs](https://crossly.net/guides/discogs) | Recorded music | "Discogs only lists recorded music — vinyl, CDs and cassettes that exist as a release in its database." |
| [TCGplayer](https://crossly.net/guides/tcgplayer), [Cardmarket](https://crossly.net/guides/cardmarket), [Mana Pool](https://crossly.net/guides/manapool), CardNexus | Trading cards | "… only lists collectible trading cards — Pokémon, Magic, Yu-Gi-Oh and the sports-card catalog." |
| [BrickLink](https://crossly.net/guides/bricklink), [Brick Owl](https://crossly.net/guides/brickowl) | LEGO sets and minifigures | "… only lists LEGO — sets and minifigures that exist in its catalog." |
| Crossly Shop | Everything except bullion and coins as shop listings | Bullion and coins sell on the Crossly market instead |

### Catalog marketplaces

A few marketplaces don't take free-form listings at all. You pick an existing catalog product and list your copy against it:

- **Discogs**: the exact release (pressing).
- **TCGplayer**: the exact card printing, condition, language and finish (a SKU). **Mana Pool** reuses it.
- **Cardmarket**: the Cardmarket product ID.
- **CardNexus** (beta): the card, usually taken from your TCGplayer or Cardmarket pick.
- **BrickLink / Brick Owl**: the set or minifigure number.
- **Alias (GOAT & Stadium Goods)** and **POIZON**: the exact shoe (catalog item or article number) and size.
- **Amazon**: an ASIN, or a product type to create a new page.
- **OnBuy** and **Kaufland**: the product by barcode (EAN).

## Item specifics and attributes

Beyond the category, marketplaces ask for attributes: eBay's **item specifics**, OfferUp and Whatnot category attributes, Vestiaire's material and colour, Etsy's who-made-it and when-made. Crossly fills them from your main form (brand, size, colour, material, department, style, pattern…) wherever it can, and the marketplace's tab marks anything still missing as required. Fill these on the main form when you can; one value then feeds every marketplace.

To transform attributes for one marketplace automatically (for example mapping your colour names to a marketplace's colour list), use **Field rules** with a **lookup** action: **Settings → Platforms → [marketplace] → cog → Field rules**. See [Connecting marketplaces](https://crossly.net/guides/platform-overview).

## Sizes

Set **Size** (e.g. M, 10, OS) and **Size System** (US, UK, EU, FR…) on the main form. Each marketplace then needs a size from its own list:

- **Poshmark**: sizes belong to the category; pick from Poshmark's list for the chosen category.
- **Vinted**: sizes belong to the catalog. If the catalog has no sizes (bags, for example), no size is needed.
- **Grailed**: sizes depend on the category; exact sizes are only offered where Grailed allows them (never on menswear).
- **Depop**, **Mercari**, **Curtsy**: sizes from the marketplace's list for the product type or category.
- **Alias** and **POIZON**: the size is part of the product you list.

Crossly pre-selects the matching size where it can. If you change a marketplace's category, re-check its size, because the list may have changed.

**Measurements** (on the main form, in inches) go to Grailed and Vestiaire, converted to centimetres.

## Conditions

The main form's **Condition** is one of: **New with Tags**, **New without Tags**, **Refurbished**, **Good**, **Fair**, **Poor**. Crossly maps it to each marketplace's scale, for example:

| Marketplace | Its condition scale |
| --- | --- |
| Poshmark | New With Tags, or not |
| Grailed | New/Never Worn, Gently Used, Used, Worn |
| Vinted | New with tags, New without tags, Very good, Good, Satisfactory |
| eBay | The conditions eBay allows in that category, plus condition descriptors for cards |
| Discogs | Separate media and sleeve grades |
| Cardmarket | Mint, Near Mint, Excellent, Good, Light Played, Played, Poor |

Where a marketplace has its own condition field on its tab, you can override the mapped value. Where you leave a collectible's grade blank, Crossly grades down from your condition rather than up, because over-grading is the quickest way to earn a return.

**Refurbished** items: marketplaces without a refurbished option publish the item as "New" and prefix the description with the refurbished tier.

## FAQ

:::expandablegroup
:::expandable{title="The category Crossly picked is wrong"}
Change it on that marketplace's tab. Pick a more specific Crossly category too, so future listings in it match better.
:::

:::expandable{title="A marketplace tab is locked with a red warning"}
That marketplace doesn't accept this category (see the table above). Fix the category if it's wrong; otherwise leave that marketplace off.
:::

:::expandable{title="My size disappeared after changing the category"}
Sizes belong to categories on most fashion marketplaces. Re-pick the size from the new category's list.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Creating listings" href="/guides/creating-listings" icon="pencil"} The Crosslister form.
::card{title="Crossposting" href="/guides/crossposting" icon="share-2"} Marketplace tabs and overrides.
::card{title="Fixing failed listings" href="/guides/fixing-failed-listings" icon="wrench"} When a marketplace rejects a listing.
:::

---

<sub>Source: [https://crossly.net/guides/categories-and-sizes](https://crossly.net/guides/categories-and-sizes). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
