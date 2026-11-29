<!-- Synced from https://crossly.net/guides/smart-actions.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Smart actions and selling settings

> Read this page on crossly.net: **[crossly.net/guides/smart-actions](https://crossly.net/guides/smart-actions)**, the always-current version.

Not everything needs a full automation rule. Crossly has a set of one-switch settings that change how selling behaves across your whole account. Most of them live on **Settings → Listings & inventory**; the ones buyers see at checkout are set per store in **Crossly Hub → Storefront → Checkout**. This guide explains each one in the selling area, with its default and when to change it.

## Auto-bump after sales (smart action)

**Settings → Listings & inventory → Auto-bump after sales.** Off by default.

When one of your items sells, it tells you what a buyer was willing to pay. If you have similar items still listed for less, you're probably underpricing them. With this switch on, after every sale Crossly:

1. looks for your other active listings with the **same brand** as the item that sold;
2. picks those priced **below** what the sold item fetched;
3. raises each one by **up to 5%**, never above the price the sold item fetched;
4. sends the new price to every marketplace those listings are live on.

Listings already at or above the sale price aren't touched, and a sold item with no brand doesn't trigger anything. The 5% cap stops one unusually high sale from moving your whole catalog.

:::hint{style="info" title="When to leave it off"}
If you deliberately price some items low (clearance, bundles, a promotion on one marketplace), leave this off or keep those items under a different brand label. Smart actions don't know about your intentions.
:::

## Import sales from other marketplaces

**Settings → Listings & inventory → Import sales from other marketplaces.** On by default. The same card has **Include archived sales in analytics** (on by default): turn it off to leave sales tied to archived listings out of your totals.

When a sale arrives for something you never listed through Crossly, Crossly creates the inventory item and sale record anyway, so your profit and tax reports include it. Turn it off and those orders are ignored. Items you archive or delete stay gone; turning this back on doesn't re-import history you removed. See [Sale detection](https://crossly.net/guides/sale-detection#sales-of-items-crossly-doesnt-know-about).

## Order-history import window

**Settings → Listings & inventory → Order-history import window.** Default **All time**.

Choose **None**, **30 days**, **90 days**, **1 year** or **All time**. When you connect a marketplace for the first time, Crossly imports its sold history this far back, and its currently active listings that were listed within the window. It only affects future connections and never removes sales already imported. **None** imports nothing automatically; you can still pull orders in from **Orders → Import**.

## Match my own lower prices

**Crossly Hub → Storefront → Checkout → Match my own lower prices.** Set per store.

If an item is cheaper on another marketplace you sell on, Crossly sells it at that price and buyers see **Lowest price anywhere**. Only dollar-priced copies are compared. Turn it off if you price one marketplace low on purpose (a promotion there, say) and want Crossly to keep its own price.

## Delete listings with their inventory item

**Settings → Listings & inventory → Delete listings with their inventory item.** Off by default.

Decides which choice comes first when you delete an inventory item: end its live listings on every marketplace too, or leave them live for you to manage. Every delete still asks, and ending listings always shows how many will end on each marketplace before you confirm.

## Account currency

**Settings → Listings & inventory → Account currency.**

The currency your inventory values, totals and analytics are shown in. It defaults from your region. Individual listings keep their own marketplace's currency.

## Reports & exports

**Analytics → Tax → Reports & exports** has two downloads to hand to your accountant or import into other software:

- **Tax pack**: sales, platform fees, cost of goods and mileage for the year you pick, as a **CSV**. See [Taxes and Schedule C](https://crossly.net/guides/schedule-c-tax).
- **Shipping labels (bulk)**: pending and paid orders with buyer addresses, ready to import into separate shipping software.

## Other settings on this page

**Settings → Listings & inventory** also has **Custom SKU template** and **Card price freshness** (listing and pricing). Shipping itself (ship-from addresses, package presets, **Who Pays Shipping?**, **Carrier Priority** and the packing slip message) is **Settings → Shipping** (see [Crossly Shipping](https://crossly.net/guides/crossly-shipping)), and **Offer layaway** is each store's, in **Crossly Hub → Storefront → Checkout**.

## Related

- [Automation rules](https://crossly.net/guides/automation-rules): for anything that needs a schedule or a condition
- [Sale detection](https://crossly.net/guides/sale-detection)
- [Crossly Shipping](https://crossly.net/guides/crossly-shipping): the shipping settings on the same page

---

<sub>Source: [https://crossly.net/guides/smart-actions](https://crossly.net/guides/smart-actions). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
