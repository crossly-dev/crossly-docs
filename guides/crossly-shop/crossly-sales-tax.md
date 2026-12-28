<!-- Synced from https://crossly.net/guides/crossly-sales-tax.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Sales tax on Crossly sales

> Read this page on crossly.net: **[crossly.net/guides/crossly-sales-tax](https://crossly.net/guides/crossly-sales-tax)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

When a buyer checks out on Crossly's own marketplace, Crossly is the **marketplace facilitator**. In most US states, a marketplace facilitator that is registered there collects the sales tax from the buyer and pays it to the state, so the seller doesn't have to.

Crossly only collects where it is **registered to collect**. Where it isn't registered yet, it collects no sales tax on the sale. This page explains what that means for you and where to see it.

This applies only to sales on Crossly itself. eBay, Poshmark, Etsy and the other marketplaces collect their own sales tax under their own rules.

:::hint{style="warning" title="Not tax advice"}
Crossly tells you, sale by sale, whether it collected sales tax. It doesn't work out what you owe and can't tell you whether you owe it. Check your state's rules, or ask a tax professional.
:::

## Where Crossly collects today

The list of states (and countries) where Crossly collects sales tax changes as Crossly registers in more places. It is always shown live, straight from Crossly's tax registrations:

- **Crossly Hub → Payouts → Sales tax** says where Crossly collects right now.
- Every Crossly order shows a **Sales tax** card saying whether Crossly collected tax on that sale.

When Crossly registers in a new state, sales into that state are taxed from that day on, and the list updates by itself. Earlier sales stay as they were: the order card tells you if Crossly collects there now but didn't when the sale was made.

## What each sale says

Open any Crossly order. The **Sales tax** card shows one of these:

| The card says | What it means |
| --- | --- |
| **Crossly collected and remits $X sales tax for this sale — nothing for you to do.** | Crossly charged the buyer the tax and pays it to the state. It isn't part of your payout. |
| **Crossly did not collect sales tax on this sale (buyer in NJ). If you're required to collect sales tax in NJ, you may owe it on this sale.** | Crossly isn't registered in that state, so the buyer paid no sales tax. If you have your own obligation there, this sale may count toward it. |
| **Crossly could not calculate sales tax for this sale** | The tax calculation didn't run (for example, a pickup order from a store with no ship-from address). Treat it like the line above. |
| **No sales tax was charged: the buyer is tax-exempt there** | The buyer has an approved exemption (such as a resale certificate) on file with Crossly. |
| **No sales tax was due on this sale** | Crossly's tax calculation found the item not taxable there. |
| **No US sales tax applies to this sale** | The parcel shipped abroad. Import taxes and duties were charged at checkout or by customs. |

### Where the sale "happened"

- **Shipped orders** are taxed where the buyer receives them: the state of the buyer's delivery address.
- **Local pickup** orders are taxed where the buyer collects them: your store's ship-from address.

## When you might owe it

You may have your own sales tax obligation in a state if, for example:

- you're registered to collect sales tax there (often your home state, if you sell in person or on your own website), or
- your sales into that state, across every channel you sell on, are enough to give you **nexus** there.

States treat marketplace sales differently. Some count them toward a seller's own threshold and some don't, and some expect the seller to report sales the marketplace didn't collect on. That's why Crossly says "you may owe it" and not "you owe it". Check your state's rules.

## See every sale Crossly didn't collect on

**Crossly Hub → Payouts → Sales tax** lists your Crossly sales where Crossly didn't collect sales tax, grouped by state (or country):

- the number of sales and their gross (what the buyer paid, less any tax; shipping included),
- the first and last sale date,
- why tax wasn't collected, with **you may owe** marked where that applies.

Pick a date range at the top (this calendar year by default). Click **Export CSV** to download one row per sale (date, order, state, reason, gross and shipping) for your records or your accountant.

The same figures are available through the API and MCP for your own tools: see [Analytics and tax](https://crossly.net/docs/api-analytics) in the API docs.

## Related

- [Selling on Crossly](https://crossly.net/guides/crossly-shop): fees and what Crossly charges.
- [Taxes and Schedule C](https://crossly.net/guides/schedule-c-tax): your income and expenses for the year.

---

<sub>Source: [https://crossly.net/guides/crossly-sales-tax](https://crossly.net/guides/crossly-sales-tax). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
