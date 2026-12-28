<!-- Synced from https://crossly.net/guides/pricing-tools.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Pricing tools

> Read this page on crossly.net: **[crossly.net/guides/pricing-tools](https://crossly.net/guides/pricing-tools)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Pricing is the biggest lever a reseller has: too high and an item sits, too low and you leave money on the table, and different fees on each marketplace mean the same price nets different amounts. Crossly gives you data while you price, control over per-marketplace prices, and automations that move prices for you within limits you set.

## While you're pricing: data on the listing form

Under **Price** on the Crosslister form, Crossly shows two panels when it has enough data. They stay hidden rather than show a misleading guess.

### Comparable sales

"Items like this sold for $X–$Y": a price band and recent examples from comparable items, based on the listing's brand, category and condition. Click **Use this as the listing price** to apply it. If you see nothing, add more detail (brand, specific category, condition); new accounts and niche items may have no comparables.

### Sell-through estimate

"$48 has a ~78% chance of selling in 14 days": an estimate of how likely the current price is to sell within a time window, based on comparable sales. It recalculates as you change the price, so you can feel out the trade-off between speed and price. It only appears when there are enough comparable sales (it falls back from brand + category + condition to broader matches, and stays hidden if none has enough).

### Quality grade

Each listing gets a letter grade on the Listings page for how complete and buyer-ready it is ("Looks great — nothing to fix." when there's nothing to improve). Better-filled listings sell faster at the same price.

## Different prices on different marketplaces

Fees vary a lot: Poshmark takes 20% on most sales, Mercari 10%, Vinted charges the seller nothing. You can reflect that:

- **Per listing**: on the Crosslister form, **Price per marketplace** sets a different price for specific marketplaces. On a marketplace's tab, **Use main price** reverts to the shared price.
- **Across your catalogue**: channel price rules in **Settings → Policies → Pricing** apply a markup or adjustment per marketplace automatically. See [Multi-quantity and channels](https://crossly.net/guides/multi-quantity-and-channels).
- **Per site on eBay**: copies of an item on other eBay sites keep their own price and currency ([eBay](https://crossly.net/guides/ebay)).

### Price gap warning

If a listing is live on several marketplaces at prices more than about 10% apart, the listing shows a price-gap warning. Big gaps invite buyers to shop around (or message you to match), so check they're deliberate.

### Marketplace price rules to know

- **Poshmark** only accepts whole-dollar prices, minimum $3. Crossly rounds to the nearest dollar.
- **Grailed** never lets a listing's price go back up after a price drop. Plan drops carefully, or relist to reset.
- **Cardmarket** prices are in euros; **Vinted**, **Depop** and others use your connected country's currency.

## Automating prices

Pricing automations live in [Automation rules](https://crossly.net/guides/automation-rules) (left rail → **Automation**). The price actions:

| Action | What it does |
| --- | --- |
| **Lower the listing price** | Drops the price by a percent (5–90%) or a fixed amount, never below a floor you set, optionally only on listings older than N days. Pushes the new price to every marketplace. |
| **Reprice against the market** | Market-reactive repricing (strategies below). |
| **Raise the listing price** | The opposite of a drop. |
| **Sync price to the lowest active platform** | Brings every marketplace in line with the lowest live price. |
| **Timed sitewide discount** | Takes a snapshot of prices, applies a discount, then reverts. |

### Reprice against the market: strategies

- **Undercut the cheapest listing**: beat the cheapest comparable listing by a set number of cents or a percentage.
- **Match the market median**: price at a percentage of the median (100 = match it).
- **Step down each run**: drop a set percentage every time the rule fires.
- **Climb back when undercut ends**: raise the price again once the seller who undercut you is gone, never past the cheapest comparable.
- **Drop to sold median**: drop to what the same catalog product actually sold for across Crossly, at the **Median** or the 10th, 25th, 75th or 90th percentile. It never raises the price, and only works for listings linked to a catalog product.

Safety settings on every repricer:

- **Floor** (and optionally treat the floor as **take-home**, so Crossly converts it to a different list price per marketplace after fees). A floor on the item itself overrides the rule's floor.
- **Ceiling**: never price above this.
- **Minimum sample**: hold when there are too few comparables (default 2; one comparable is an anecdote).
- **Minimum change**: ignore moves smaller than this (default 25¢) to avoid churn.
- **Require approval**: propose changes instead of applying them, so each one waits for your **Apply** or **Skip**.
- Per-price-band settings and a marketplace filter.

Every repricing decision, including deciding not to move, is recorded with its reason.

## Bump similar listings after a sale

The workflow template **After a sale, bump similar brand+category listings** (**Automations → Templates**): when one of your items sells, your other live listings of the same brand and category that are priced below the sale go up 5%, never above what it sold for. It replaced the old **Auto-bump after sales** switch; see [Smart actions](https://crossly.net/guides/smart-actions).

## Cost and profit

Enter **Cost of Goods** on each listing ("Enter the price you paid on this item"). Crossly combines it with each marketplace's fee to show your real profit per sale in Analytics. Where a marketplace doesn't report its actual fee, Crossly uses its fee estimate (listed in each marketplace guide and in [Connecting marketplaces](https://crossly.net/guides/platform-overview)).

## Related guides

:::cards{columns="2"}
::card{title="Automation rules" href="/guides/automation-rules" icon="zap"} Build price-drop and repricing rules.
::card{title="Relisting and refreshing" href="/guides/relisting-and-refreshing" icon="repeat"} When a fresh listing beats a lower price.
::card{title="Multi-quantity and channels" href="/guides/multi-quantity-and-channels" icon="layers"} Channel price rules.
:::

---

<sub>Source: [https://crossly.net/guides/pricing-tools](https://crossly.net/guides/pricing-tools). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
