<!-- Synced from https://crossly.net/guides/crossposting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Crossposting

> Read this page on crossly.net: **[crossly.net/guides/crossposting](https://crossly.net/guides/crossposting)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Crossposting is publishing one listing to several marketplaces at once. You fill the shared details once in the Crosslister form ([Creating listings](https://crossly.net/guides/creating-listings)); Crossly then shapes them for each marketplace (its category, its size list, its condition names, its title length) and publishes. This guide covers choosing marketplaces, the per-marketplace tabs, overrides, publishing and keeping everything in sync afterwards.

## Step 2: Marketplace Forms

In the listing editor's left sidebar, under **Step 2: Marketplace Forms**, every connected marketplace has a row. Its status reads **Enabled**, **Disabled**, **Listed** or **Not connected**. Click a row to open its menu:

- **Enable** / **Disable**: include or exclude this marketplace for this listing.
- **List**: publish to just this marketplace now.
- **Mark Listed**: if the item is already listed on this marketplace (you listed it by hand), paste the listing's link. "We'll fetch the real listing (title, price, photos, condition) from that link." Crossly then tracks it like any other, including delisting it when the item sells elsewhere.
- **Mark Delisted**: tell Crossly the listing is no longer up.
- **Default account**: when you've connected several accounts on one marketplace, choose which one this listing goes to.

If a connected account's session has expired, the row asks you to **Reconnect** first, rather than letting a publish fail.

## The marketplace tab

Opening a marketplace shows its tab. At the top, **Inherits from master** lists the shared fields (Title, Description, Brand, Condition, Photos, Category, Size, Colors, Material, Tags), read-only, with the note "change in the main form to update everywhere". Below that are the marketplace's own fields: its category picker, item specifics, size list, shipping options and so on. Each marketplace guide (for example [eBay](https://crossly.net/guides/ebay), [Poshmark](https://crossly.net/guides/poshmark) or [Mercari](https://crossly.net/guides/mercari)) explains its fields.

Things you'll see on a tab:

- **Auto-matched from master**: Crossly picked this value (for example the category) from your main form. Check it and change it if needed.
- **Missing fields**: a banner lists any required field still empty. "Fill them in the master form OR override on this tab — either satisfies the publish check." When everything's there it says "Every required field has a value (master or per-platform)."
- **Use main price**: shown when the tab has its own price; click to go back to the main price.
- A red warning with locked fields means the marketplace doesn't accept this category at all (for example electronics on Depop, or anything but recorded music on Discogs). See [Categories and sizes](https://crossly.net/guides/categories-and-sizes).

### Overriding a field for one marketplace

Anything you change on a marketplace tab applies only to that marketplace; the main listing and other marketplaces keep their values. Typical overrides:

- A shorter or keyword-heavy title for eBay, a casual lowercase one for Depop.
- A higher price on a marketplace with higher fees.
- A different description for a marketplace with different policies.

If you later change the main listing, Crossly flags overrides that no longer match: "A per-platform override no longer matches your master info — sync it, or leave it if that's intentional." Choose **Sync to master** to drop the override or **Keep mine** to keep it.

To apply the same change to every listing on a marketplace (for example always prefixing the brand on Poshmark), use **Field rules** instead of editing each tab: **Settings → Platforms → [marketplace] → cog → Field rules**. See [Connecting marketplaces](https://crossly.net/guides/platform-overview).

## Publishing

Click **Create & List** (or **Save & List**). The publish dialog shows:

- **Sell as**: the sale mode (fixed price or auction). "Auction — only one marketplace at a time."
- **Also list on**: every eligible marketplace, all ticked. Untick any you don't want. A marketplace that can't take the listing yet is greyed out with the reason and isn't published: it doesn't accept this category, its session expired ("Session expired — reconnect to list here"), or required fields are still empty ("Missing: …", for example **Weight** on Whatnot or Vinted). A marketplace where the category looks like a poor fit stays selectable, with a warning.
- For a listing that's already live somewhere, a separate section lists those marketplaces with **Update**, **Don't change** or **Relist**.

The confirm button says exactly how many marketplaces it will publish to. On a single marketplace's tab, the button is **List on [marketplace]** instead.

### What happens next

Publishing runs in the background, so you can keep working. Each marketplace row updates to **Listed** with a link to the live listing when it succeeds. If one marketplace fails, the others still go live; the failed one shows the marketplace's reason. Crossly also checks your shipping policy at this point: a marketplace whose label is priced from the package needs a weight (see [Creating listings](https://crossly.net/guides/creating-listings#package-details)), and a policy set to **Don't publish there** skips any marketplace that can't follow its ship-to rules (see [Policy presets](https://crossly.net/guides/policy-presets#where-a-policy-ships)). See [Fixing failed listings](https://crossly.net/guides/fixing-failed-listings).

Bulk publishes and other bulk actions show their progress in the jobs panel that pops up at the corner of the screen ("Jobs continue in the background — keep working."). Its **History** link opens **Background jobs**, where each job has a breakdown **By marketplace**.

:::hint{style="info" title="Crossposts and your plan"}
Each marketplace a listing goes live on counts as one crosspost toward your monthly allowance (Free 50, Starter 500, Pro 2,000, Business 100,000, Scale 1,000,000). A publish that fails doesn't count. Bulk crossposts and relists count too: anything past your allowance isn't sent and shows on the job with the reason, and a relist that doesn't fit leaves the listing live.
:::

## After publishing: keeping marketplaces in sync

- **Editing.** Save your changes and, for a live listing, choose per marketplace whether to **Update** it, **Don't change** it, or **Relist** it. Most edits update in place. Some changes can only be applied by relisting on certain marketplaces (for example raising a price on Grailed after a price drop); Crossly offers **Relist to apply** with the reason.
- **Out of Sync.** If you save without pushing, the top bar shows **Out of Sync** and a banner says "This listing has unsaved-to-marketplace changes". **Re-list to sync** pushes them.
- **Failed updates.** A per-marketplace banner shows what didn't sync, with **Retry sync**.
- **Sales.** When the item sells on any marketplace, Crossly delists it from the rest. See [Auto-delist](https://crossly.net/guides/auto-delist).

## Choosing marketplaces: a starting point

| You sell | Good places to start |
| --- | --- |
| Women's fashion | Poshmark, Mercari, Depop, Vinted, Curtsy |
| Menswear, streetwear, designer | Grailed, eBay, Depop, Vestiaire Collective |
| Sneakers | eBay, Alias (GOAT & Stadium Goods), POIZON, Grailed |
| Trading cards | eBay, Whatnot, TCGplayer, Cardmarket, Mana Pool, CardNexus (beta) |
| Records | Discogs, eBay, Reverb |
| Music gear | Reverb, eBay, Mercari |
| LEGO | BrickLink, Brick Owl, eBay |
| Electronics, home, general | eBay, Mercari, Facebook Marketplace, OfferUp, Bonanza |
| Furniture and bulky items | Facebook Marketplace, OfferUp |
| Handmade and vintage | Etsy, your own store (Shopify, WooCommerce) |

Listing everywhere is fine, but quality per marketplace matters more than reach: a well-categorised listing with the marketplace's item specifics filled outsells a bare crosspost.

## Related guides

:::cards{columns="2"}
::card{title="Creating listings" href="/guides/creating-listings" icon="pencil"} The Crosslister form, section by section.
::card{title="Connecting marketplaces" href="/guides/platform-overview" icon="plug"} Every marketplace and how it connects.
::card{title="Fixing failed listings" href="/guides/fixing-failed-listings" icon="wrench"} When a marketplace says no.
::card{title="Bulk edits" href="/guides/bulk-edits" icon="layers"} Change many listings at once.
:::

---

<sub>Source: [https://crossly.net/guides/crossposting](https://crossly.net/guides/crossposting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
