<!-- Synced from https://crossly.net/guides/smart-actions.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Smart actions and selling settings

> Read this page on crossly.net: **[crossly.net/guides/smart-actions](https://crossly.net/guides/smart-actions)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Not everything needs a full automation rule. Crossly has a set of one-switch settings that change how selling behaves across your whole account. They live where they're used: **Settings → Detected events**, each platform account's settings on **Settings → Platforms**, and the listing form; the ones buyers see at checkout are set per store in **Crossly Hub → Storefront → Checkout**. This guide explains each one in the selling area, with its default and when to change it.

## Bump similar listings after a sale (workflow template)

**Automations → Templates → After a sale, bump similar brand+category listings.** This used to be the **Auto-bump after sales** switch; it is a workflow now, so you can see every run, change the percentage, add conditions or turn it off like any other automation. If you had the switch on, Crossly created this workflow for you, already on.

When one of your items sells, it tells you what a buyer was willing to pay. If you have similar items still listed for less, you're probably underpricing them. After every sale the workflow:

1. loads the item that sold and stops if it has no brand;
2. looks for your other active listings with the **same brand** and **category**, priced at or below what it sold for;
3. raises each one by **5%**, never above the price the sold item fetched, on every marketplace it is live on.

Listings already at the sale price aren't touched. The 5% cap stops one unusually high sale from moving your whole catalog, and your automation guardrails (price safety, daily limits) apply as they do to every workflow.

:::hint{style="info" title="When to leave it off"}
If you deliberately price some items low (clearance, bundles, a promotion on one marketplace), turn the workflow off, or add a condition to its **Find listings** step (a tag to skip, say). It doesn't know about your intentions.
:::

## Import sales from other marketplaces

**Settings → Detected events → Sales from other marketplaces.** On by default. The same section has **Include archived sales in analytics** (on by default): turn it off to leave sales tied to archived listings out of your totals.

When a sale arrives for something you never listed through Crossly, Crossly creates the inventory item and sale record anyway, so your profit and tax reports include it. Turn it off and those orders are ignored. Items you archive or delete stay gone; turning this back on doesn't re-import history you removed. See [Sale detection](https://crossly.net/guides/sale-detection#sales-of-items-crossly-doesnt-know-about).

## Order-history import window

**Settings → Platforms → an account's settings (the cog) → Order-history import.** Set per marketplace account, and first asked when you connect it.

Choose **None**, **30 days**, **90 days**, **1 year** or **All time**. Crossly imports the account's sold history this far back, and its currently active listings that were listed within the window. Changing it never removes sales already imported. **None** imports nothing automatically; you can still pull orders in from **Orders → Import**.

## Match my own lower prices

**Crossly Hub → Storefront → Checkout → Match my own lower prices.** Set per store.

If an item is cheaper on another marketplace you sell on, Crossly sells it at that price and buyers see **Lowest price anywhere**. Only dollar-priced copies are compared. Turn it off if you price one marketplace low on purpose (a promotion there, say) and want Crossly to keep its own price.

## Delete listings with their inventory item

**Settings → Detected events → Delete listings with their inventory item**. Off by default.

Decides which choice comes first when you delete an inventory item: end its live listings on every marketplace too, or leave them live for you to manage. Every delete still asks, and ending listings always shows how many will end on each marketplace before you confirm.

## Store currency

**Hub → Storefront → Settings → Currency.**

The currency a store's inventory values, totals and analytics are shown in, set per store. A new store starts in your detected country's currency. Individual listings keep their own marketplace's currency.

## Reports & exports

**Analytics → Tax → Reports & exports** has two downloads to hand to your accountant or import into other software:

- **Tax pack**: sales, platform fees, cost of goods and mileage for the year you pick, as a **CSV**. See [Taxes and Schedule C](https://crossly.net/guides/schedule-c-tax).
- **Shipping labels (bulk)**: pending and paid orders with buyer addresses, ready to import into separate shipping software.

## Other settings on this page

**SKU presets** sit next to the SKU field in the listing form, and **Card price freshness** is in **Settings → Policies → Pricing**. Shipping itself (ship-from addresses, package presets, **Who Pays Shipping?**, **Carrier Priority** and the packing slip message) is **Settings → Shipping** (see [Crossly Shipping](https://crossly.net/guides/crossly-shipping)), and **Offer layaway** is each store's, in **Crossly Hub → Storefront → Checkout**.

## Related

- [Automation rules](https://crossly.net/guides/automation-rules): for anything that needs a schedule or a condition
- [Sale detection](https://crossly.net/guides/sale-detection)
- [Crossly Shipping](https://crossly.net/guides/crossly-shipping): the shipping settings on the same page

---

<sub>Source: [https://crossly.net/guides/smart-actions](https://crossly.net/guides/smart-actions). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
