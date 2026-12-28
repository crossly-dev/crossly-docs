<!-- Synced from https://crossly.net/guides/dashboard-analytics.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Dashboard and analytics

> Read this page on crossly.net: **[crossly.net/guides/dashboard-analytics](https://crossly.net/guides/dashboard-analytics)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Crossly sees every sale on every marketplace, which makes it the one place you can answer "how is my business actually doing?". Two pages answer it: the **Dashboard**, for today, and **Analytics**, for any period you choose.

## The Dashboard

**Dashboard** is the first page in the sidebar: an overview of your crosslisting business.

- **Today**: **Orders to ship**, **Unread messages**, **Stale listings to relist** and **Drafts waiting**, plus your typical reply time to buyer questions over the last 90 days and a **14-day activity** strip.
- **Headline numbers** for the last 30 days: **Total Revenue (30d)**, **Items Listed (30d)**, **Items Sold (30d)** and **Sell-Through Rate**.
- **Revenue chart** and **Sales by Platform**.
- **Recent Sales** and **Recent activity**: sales, delists, offers, listings, edits and messages as they happen.
- **Sale Detection**: whether your sale-detection channels are working (**Browser Extension**, **Email Detection**). If one shows as off, see [Sale detection](https://crossly.net/guides/sale-detection).
- **Quick Stats**: **Revenue (period)**, **Profit (period)**, **Avg days to sell** and **Referral credits**.
- **Profit by platform** for the last 90 days.
- **How long your stock has been sitting**: your inventory by age, sized by what you paid, because that's the money actually stuck. **Show me the oldest first** takes you straight to it.
- **Your shelf over time**: the value of your inventory, and the sell-through of what you took in.
- **Listings to improve**: listings with a low quality score, with **View all →**.

## The Analytics page

Open **Analytics** in the sidebar. It has four tabs: **Dashboard**, **Item Performance**, **Bookkeeping** and **Tax**.

### Choosing the period

Pick **7 Days**, **30 Days**, **90 Days**, **1 Year** or **Custom** (a start and end date). You can also filter by your inventory labels, for example to see only a consignment client's items. **Clear filters** resets everything.

### Dashboard tab

**Headline cards**, each compared with the previous period of the same length (**vs previous period**):

| Card | What it is |
| --- | --- |
| **Revenue** | What buyers paid for your items in the period, after partial refunds. Cancelled sales count as nothing. |
| **Net Profit** | Revenue minus marketplace fees, cost of goods and the shipping labels you paid for. See [Net profit and cost of goods](https://crossly.net/guides/net-profit-and-cogs). |
| **Sold Items** | Items sold in the period. |
| **Listed Items** | Items listed in the period. |
| **Avg Sale Price** | Revenue divided by items sold. |

Underneath: **Sell-Through Rate** (share of listed items that sold), **Avg Days to Sell**, **Cancel Rate** (highlighted when it gets high, because marketplaces grade you on it) and **Refunded**.

**Charts**:

- **Revenue & Profit Over Time**;
- **Sales by Platform**, **Revenue by Platform**, **Average Sale Price by Marketplace** and **Sold Items by Marketplace**, to see where your money really comes from;
- **Top Items by Revenue**, **Top Selling Categories**, **Top Selling Sub-categories** and **Top Selling Brands**;
- **Crossly sales by store**, if you sell on the Crossly marketplace with more than one store: **Orders**, **Revenue** and **Profit** per store.

### Item Performance tab

A sortable table of every item you sold in the period, with its sale details and metrics. Use it to find what sells fastest and at the best margin, and buy more of that.

### Bookkeeping tab

A year-at-a-glance profit and loss:

- **Monthly Profit & Loss**: for each **Month**, **Revenue**, **COGS**, **Platform Fees**, **Shipping** and **Net Profit**;
- **Annual Totals**;
- **Revenue by Platform**: **Sales**, revenue and **Avg Sale** per marketplace.

**Export CSV** downloads it for the year (`bookkeeping_<year>.csv`).

### Tax tab

The Schedule C summary and your mileage log. See [Taxes and Schedule C](https://crossly.net/guides/schedule-c-tax) and [Mileage tracking](https://crossly.net/guides/mileage-tracking).

## Where the numbers come from

- **Sale price**: what the marketplace reports the buyer paid for the item.
- **Fees**: the fee the marketplace actually charged when it reports one. When it doesn't, Crossly estimates it from that marketplace's fee schedule. For eBay, Crossly goes back and replaces estimates with the fees eBay actually charged.
- **Cost of goods**: what you entered as the item's cost, captured at the moment it sold.
- **Shipping**: the cost of labels you bought. Shipping the buyer paid is already part of the sale price.
- **Currency**: everything is shown in the store's currency (**Hub → Storefront → Settings → Currency**). Each store has its own.
- **Details pending**: when a marketplace tells Crossly about a sale but not its price or buyer (most often eBay on an expired connection), the sale is left out of revenue, profit and averages until the details arrive. Totals say so underneath ("3 sales pending details, not in these totals"). Reconnect the marketplace and the sale fills in. See [Sale detection](https://crossly.net/guides/sale-detection#sales-that-say-details-pending).

Sales from marketplaces Crossly doesn't list for you still count, as long as **Import sales from other marketplaces** is on. See [Smart actions and selling settings](https://crossly.net/guides/smart-actions).

## On the mobile app

The seller app has an **Analytics** screen with your key numbers, and **Settings → Tax** and **Settings → Mileage** for the tax summary and mileage log.

## FAQ

:::expandablegroup
:::expandable{title="My profit looks too high"}
Usually because items have no cost of goods entered: an item with no cost counts as $0 cost, so its whole sale price minus fees shows as profit. Add costs to your inventory items.
:::

:::expandable{title="Why does Analytics disagree with the marketplace's own report?"}
Timing and scope. Crossly counts a sale when it's detected, includes every marketplace, and subtracts your label costs and cost of goods. A marketplace counts only its own sales, often by payout date.
:::

:::expandable{title="Do cancelled orders count?"}
They count towards your cancel rate, but not towards revenue or profit.
:::
:::

## Related

- [Net profit and cost of goods](https://crossly.net/guides/net-profit-and-cogs)
- [Taxes and Schedule C](https://crossly.net/guides/schedule-c-tax)
- [Mileage tracking](https://crossly.net/guides/mileage-tracking)

---

<sub>Source: [https://crossly.net/guides/dashboard-analytics](https://crossly.net/guides/dashboard-analytics). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
