<!-- Synced from https://crossly.net/guides/fixing-failed-listings.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Fixing failed listings

> Read this page on crossly.net: **[crossly.net/guides/fixing-failed-listings](https://crossly.net/guides/fixing-failed-listings)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Sometimes a marketplace says no. Crossly is built to tell you exactly why, in plain words, and to fail one marketplace without holding up the others. This guide covers where failures show up and how to fix the common ones.

## Where you'll see a failure

- **Before publishing.** The form blocks the publish and highlights what's missing: "Fix the highlighted fields before listing." Each marketplace tab has a missing-fields banner listing what that marketplace still needs.
- **On the listing.** A marketplace that failed shows its reason in its row and tab. The others still go live.
- **After an edit.** A per-marketplace banner shows a change that didn't sync, with **Retry sync**, or, if the change can only apply to a new listing, **Relist to apply** with the reason.
- **In Background jobs.** Bulk actions report per job and per marketplace: **Queued**, **Working**, **Completed**, **Partly failed**, **Failed** or **Done**, with a **By marketplace** breakdown and **Open listing editor** on each failed item. Open it from the jobs panel's **History** link.
- **Marketplace badges.** **Unverified** ("We couldn't verify this listing is live — check the link") and **Ineligible** (the category isn't allowed there) appear on a listing's marketplace rows.

## Common causes and fixes

### A required field is missing

Every marketplace has its own required fields (a category, a size from its list, a brand, a condition on its scale). The tab's banner lists them: fill them in the main form or override them on the tab ("either satisfies the publish check"). Each marketplace guide lists its required fields; see [Categories, sizes and conditions](https://crossly.net/guides/categories-and-sizes) for how they map.

### "… so it needs a weight"

A package weight is required only when a shipping label will be priced from the package. If one is missing where it's needed, the marketplace's tab lists **Weight** as missing, and a publish is refused with the reason, for example "Crossly buys the shipping label for this listing (policy 'Heavy items' uses calculated shipping), so it needs a weight." Add **Item Weight** in **Package Details** on the main form, or take the other way out the message names:

| Marketplace | Needs a weight when | Other way out |
| --- | --- | --- |
| Crossly, eBay | The listing's shipping policy uses calculated shipping, and neither the item nor the policy's default package has a weight | Switch the listing to a flat-rate or free-shipping policy (on eBay, also picking one of your own eBay shipping policies) |
| Whatnot | Always: every Whatnot sale ships on a Whatnot label priced by weight | Pick a Whatnot shipping profile |
| Vinted | Always: Vinted ships only on its own label, priced by package size | Pick a Vinted package size |
| Mercari | On Mercari's prepaid label | Pick a Mercari shipping class, or **Ship on your own** |
| Depop | On a Depop label | Pick a Depop parcel size, or use your own shipping methods |

Flat-rate, free-shipping and ship-on-your-own-label listings publish without a weight everywhere else (Poshmark, Etsy, Shopify, Grailed, Vestiaire Collective, Curtsy, OfferUp, Facebook Marketplace and the rest). When you buy a Crossly label for one of those after the sale, Crossly asks for the weight under **Get rates** instead of guessing.

### The category isn't allowed

A red warning on a marketplace's tab, or an **Ineligible** badge, means that marketplace doesn't accept this kind of item (electronics on Depop, non-music on Discogs, non-LEGO on BrickLink…). Fix the category if it's wrong, otherwise leave that marketplace off.

### "Not published to …: your shipping policy says "Don't publish there""

The listing's shipping policy has ship-to rules and is set to **Don't publish there** when a marketplace can't follow every rule, so Crossly skipped that marketplace (the message lists which rules it couldn't follow). Either switch the policy to **Publish the closest it supports**, loosen the rules, or pick another shipping policy for this listing. See [Policy presets](https://crossly.net/guides/policy-presets#where-a-policy-ships).

### Your session expired

For browser-connected marketplaces, an expired session shows as **Session expired** with **Reconnect**, or "Account disconnected — delist will fail." Connections that need reconnecting are counted in amber on **Settings** and on the **Platforms** tab, and listed at the top of **Settings → Platforms** with a **Reconnect** button each. Reconnect, then retry. Crossly asks you to reconnect before a publish rather than letting it fail when it can tell in advance. See [Browser-connected marketplaces](https://crossly.net/guides/cookie-platforms).

### You've hit a limit

- **Your Crossly plan.** Each marketplace a listing goes live on is one crosspost. If a publish would take you over your monthly allowance, Crossly tells you how many you've used ("This would put you at …/… crossposts this month") before anything is sent. Upgrade in **Settings → Billing**, or wait for next month. See [Billing and plans](https://crossly.net/guides/billing-and-plans).
- **eBay free listings.** With **Block crossposts past free tier** on, Crossly stops eBay publishes at your free allowance ([eBay](https://crossly.net/guides/ebay)).
- **eBay selling cap.** Newer eBay accounts have a monthly cap that only eBay can raise.
- **Marketplace restrictions.** If a marketplace is restricting your account (for example Vinted blocking new listings), the restriction shows on its card in **Settings → Platforms**.

### The marketplace rejected a value

Some rejections are about the marketplace's own rules, and Crossly translates them:

| Marketplace | Common rejection | Fix |
| --- | --- | --- |
| Poshmark | Cents in the price; size not in the category's list | Use whole dollars; re-pick the size |
| Grailed | "Price cannot be increased after a price drop" | Match the lower price, or delist and relist |
| Grailed | A style or colour not in its list | Re-pick from the Grailed tab |
| eBay | A required item specific is missing | Fill everything marked **Required by eBay for this category** |
| Etsy | Who made it / when made missing | Fill both in the Etsy tab |
| Vinted | Size doesn't belong to the catalog | Pick the catalog first, then its size |
| OfferUp | A required category attribute is blank | Fill the attributes marked required |
| Mercari | A generic validation error | Check the category goes down to the detail level, the size, and the weight or shipping class |

## Retrying

- **One marketplace**: fix the cause, then open the marketplace's tab and click **List on [marketplace]** (or **Update listing** for an edit).
- **A failed edit**: **Retry sync** on its banner, or **Relist to apply** when Crossly says the change needs a new listing.
- **A bulk job**: open the job in **Background jobs**, use **Open listing editor** on each failed item, fix and retry.

Crossly retries temporary problems (a marketplace briefly down, a timeout) on its own. It doesn't keep retrying rejections that will never succeed, like the Grailed price rule, so they don't pile up duplicate drafts on the marketplace.

:::hint{style="success" kind="tip" title="Sold but Still Live"}
The most important failure to catch is a delist that didn't happen after a sale. On the Listings page, **Advanced filters → Sold but Still Live** shows every sold item that's still buyable somewhere. See [Managing listings](https://crossly.net/guides/managing-listings).
:::

## Still stuck?

Note the listing, the marketplace and the exact message, and contact support. For browser-connected marketplaces, **Fix** on the account's status line in **Settings → Platforms**, then **Copy diagnostics**, gives support what it needs.

## Related guides

:::cards{columns="2"}
::card{title="Crossposting" href="/guides/crossposting" icon="share-2"} How publishing works.
::card{title="Categories, sizes and conditions" href="/guides/categories-and-sizes" icon="list"} Required fields and mapping.
::card{title="Connecting marketplaces" href="/guides/platform-overview" icon="plug"} Sessions, accounts and settings.
:::

---

<sub>Source: [https://crossly.net/guides/fixing-failed-listings](https://crossly.net/guides/fixing-failed-listings). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
