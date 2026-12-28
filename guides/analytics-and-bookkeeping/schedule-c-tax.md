<!-- Synced from https://crossly.net/guides/schedule-c-tax.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Taxes and Schedule C

> Read this page on crossly.net: **[crossly.net/guides/schedule-c-tax](https://crossly.net/guides/schedule-c-tax)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

If you sell as a business in the US, your reselling income and costs go on a Schedule C. Pulling them together from a dozen marketplaces is the worst part of tax season. Crossly already has every sale, fee, label, refund and cost, plus your mileage log, so it lays them out line by line for you.

:::hint{style="warning" title="Not tax advice"}
Crossly gives you the numbers it has. Your tax preparer decides how they're filed, and some costs (supplies, storage, subscriptions and so on) aren't in Crossly at all.
:::

## Where to find it

Open **Analytics** and click the **Tax** tab. Pick the tax year with the year picker at the top of the Analytics page; all four Analytics tabs share it. The Tax tab has three parts: business info, the **Schedule C** summary for the year, and your mileage log.

## Business info

Click **Business info** to fill in **Business name**, **EIN** (for example 12-3456789) and **Address**. These are optional and only fill in the PDF's header. The numbers are calculated the same either way.

## What's in the summary

The summary is read-only. It's built from your sales, refunds, shipping costs and mileage for the year.

### Part I — Income

| Line | What Crossly puts there |
| --- | --- |
| **Gross receipts or sales** | Every sale in the year, at the sale price (including shipping the buyer paid). Cancelled sales are left out. |
| **Returns and allowances** | Refunds you issued during the year. |
| **Net sales (Line 1 − Line 2)** | Gross receipts minus returns and allowances. |

### Part II — Expenses

| Line | What Crossly puts there |
| --- | --- |
| **Business miles driven** | The total from your mileage log. |
| **Car & truck expenses (miles × IRS rate)** | Your miles multiplied by the IRS standard mileage rate for the year. |
| **Cost of goods sold** | The cost of goods recorded on each sale. |
| **Platform / marketplace fees** | The fees marketplaces charged on your sales. Cancelled sales add none. |
| **Shipping & postage** | Labels bought with Crossly Shipping (including Crossly's 5% service fee, minus anything refunded for voided labels), postage you recorded for labels bought elsewhere, and tracking charges for marketplace labels. |
| **Total expenses** | The sum of the above. |

**Line 31 — Net profit** is net sales minus total expenses.

:::hint{style="info" title="Cost of goods on the real form"}
Crossly's summary lists cost of goods with the expenses so you can see everything in one place. On the actual Schedule C, cost of goods is worked out in Part III and carried to line 4. Give your preparer the figure and let them place it.
:::

## Downloads

On the **Tax** tab:

- **PDF**: the Schedule C summary for the year, with your business info in the header.
- **Transactions CSV**: one row per sale with **date**, **platform**, **listing title**, **sale price**, **platform fee**, **shipping cost**, **cost of goods**, **net profit** and **buyer username**. This is the detail behind gross receipts, for your preparer or your bookkeeping software.

Also useful:

- **Analytics → Bookkeeping → Export CSV**: the monthly profit and loss for the year.
- **Analytics → Tax → Reports & exports → Tax pack**: sales, platform fees, cost of goods and mileage for the year you choose, in one CSV.

## Making the numbers right

The summary is only as good as what Crossly knows. Before you download:

:::stepper
::step{title="Fill in missing costs"}
Items sold with no cost of goods count as $0 cost, which overstates your profit and your tax. Check the **Transactions CSV** for sales with a cost of goods of 0. See [Net profit and cost of goods](https://crossly.net/guides/net-profit-and-cogs).
::
::step{title="Record outside postage"}
If you bought labels outside Crossly, add what you paid as **Postage paid** on those orders.
::
::step{title="Import every sale"}
Sales you made before connecting a marketplace, or on marketplaces you never listed through Crossly, are only included if they were imported. Use **Orders → Import** with **All time** for each marketplace. See [Sale detection](https://crossly.net/guides/sale-detection#importing-past-sales).
::
::step{title="Clear sales with details pending"}
A sale the marketplace reported without its price (it shows **Details pending**) is left out of the summary and the CSVs until its details load. Reconnect that marketplace in **Settings → Platforms** so those sales count. See [Sale detection](https://crossly.net/guides/sale-detection#sales-that-say-details-pending).
::
::step{title="Log your miles"}
Add your sourcing and post-office trips. See [Mileage tracking](https://crossly.net/guides/mileage-tracking).
::
::step{title="Record refunds and cancellations"}
Refunds and cancellations issued through Crossly are recorded automatically. If you refunded a buyer directly on a marketplace, make sure the order shows it.
::
:::

## 1099-K forms

Marketplaces that pay you send their own 1099-K forms. For sales on the Crossly marketplace, add your tax information in **Crossly Hub → Payouts** (**Add tax info for 1099-K** on the payout account card). See [Payouts](https://crossly.net/guides/payouts).

## On the mobile app

In the seller app, **Settings → Tax** shows **Business information** (**Business name**, **EIN**, **Address**, then **Save business info**) and the **Schedule C** for the year (**Gross receipts**, **Returns & allowances**, **COGS**, **Gross income**, **Total expenses**, **Net profit**), with an **Expense breakdown**, **Download PDF** and **Transactions CSV**.

## FAQ

:::expandablegroup
:::expandable{title="Which year does a sale count in?"}
The year it was sold (detected). Refunds count in the year the refund was issued.
:::

:::expandable{title="I sell outside the US. Is this useful?"}
The layout follows the US Schedule C, but the figures (gross sales, refunds, fees, cost of goods, shipping, profit) are the same ones any bookkeeper needs. Use the CSVs.
:::
:::

## Related

- [Mileage tracking](https://crossly.net/guides/mileage-tracking)
- [Net profit and cost of goods](https://crossly.net/guides/net-profit-and-cogs)
- [Dashboard and analytics](https://crossly.net/guides/dashboard-analytics)

---

<sub>Source: [https://crossly.net/guides/schedule-c-tax](https://crossly.net/guides/schedule-c-tax). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
