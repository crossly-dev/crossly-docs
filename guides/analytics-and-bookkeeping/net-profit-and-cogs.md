<!-- Synced from https://crossly.net/guides/net-profit-and-cogs.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Net profit and cost of goods

> Read this page on crossly.net: **[crossly.net/guides/net-profit-and-cogs](https://crossly.net/guides/net-profit-and-cogs)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Revenue is easy to see on any marketplace. What you actually made is not: a $40 sale can leave you $15 after the marketplace's cut, the label and what you paid for the item. Crossly works out net profit for every sale, on every marketplace, the same way, so you can compare marketplaces fairly and know which items are worth buying again.

## The formula

> **Net profit = sale price − marketplace fees − cost of goods − shipping you paid**

| Part | Where it comes from |
| --- | --- |
| **Sale price** | What the buyer paid for the item, as reported by the marketplace. Shipping the buyer paid is already included. Sales tax the marketplace collects and pays to the government is left out. |
| **Marketplace fees** | The fee the marketplace actually charged, when it reports it. Otherwise Crossly estimates it from that marketplace's fee schedule; for eBay, estimates are later replaced with the real charges. |
| **Cost of goods** | What you paid for the item (see below). An item with no cost entered counts as $0. |
| **Shipping you paid** | The labels you bought: Crossly Shipping labels automatically, and any **Postage paid** you enter for labels bought elsewhere. |

Example: a $40 sale (including what the buyer paid for shipping), a $5.20 fee, a $7.50 label and an item you bought for $12:

> $40.00 − $5.20 − $12.00 − $7.50 = **$15.30 net profit**

If the buyer paid $5 for shipping and your label cost $7, that sale loses $2 on shipping, and the profit shows it.

## Where you see it

- **On every order**: the **Financials** card shows **Buyer paid**, **You earned**, **Selling fees**, **Shipping label**, **Cost of goods** and **Net profit**.
- **On every sale**: the sale page shows **Sale price**, **Platform fee**, **Shipping**, **COGS**, **Net profit** and **Margin**, plus the **Detection source**.
- **Across periods**: **Analytics** (net profit card, **Revenue & Profit Over Time**, **Profit by platform**) and **Bookkeeping** (monthly P&L). See [Dashboard and analytics](https://crossly.net/guides/dashboard-analytics).
- **For taxes**: the Schedule C summary. See [Taxes and Schedule C](https://crossly.net/guides/schedule-c-tax).

## Entering your cost of goods

Cost of goods (COGS) is the one number Crossly can't learn from a marketplace. Without it, every sale looks like pure profit.

### When you create a listing

In the listing form's **Price** section, enter **Cost of Goods**: what you paid for the item. If you leave it empty, it's set to 0. Don't confuse it with the "original" or "was" price in the listing details, which buyers see and which is never your cost.

Magic List and bulk listing review screens have the same cost field, so you can enter costs as you list in volume.

### Recording purchase invoices

On an inventory item's form, the **Invoices** section (optional) keeps a record of what you paid: for each invoice, **Add Invoice** and fill in **Units**, **Subtotal**, **Shipping Cost** and **Tax Paid**, and attach **Files** such as receipts. Crossly totals them as **Cost of Goods (Landed)**: subtotal plus shipping, plus tax if you tick **Include tax in landed cost**. If the item has no cost of its own, the landed figure **is** its cost of goods: profit and Schedule C use it. A cost you enter yourself always wins over the landed figure, and saving invoices never overwrites it. When every invoice has **Units** filled in, the landed figure is divided by the units, so each unit sold carries its share.

### Cost is captured when the item sells

When an item sells, Crossly records its cost of goods on that sale. Changing an item's cost afterwards affects future sales, not ones already recorded, so your past reports don't shift under you.

:::hint{style="info" title="Find items with no cost"}
In **Inventory**, the filters include **Cost range (what you paid)**. Look for items at $0 and fill in what you can before they sell.
:::

## Refunds and cancellations

- **A cancelled sale earns nothing.** It stays in your records (marketplaces grade you on cancel rate, so Crossly counts it there), but it adds no revenue or profit.
- **A sale with details pending counts as nothing yet.** If a marketplace reported the order without its price or buyer (most often eBay on an expired connection), the sale shows **Details pending** and is left out of revenue, fees, cost of goods and profit until you reconnect and the details load. See [Sale detection](https://crossly.net/guides/sale-detection#sales-that-say-details-pending).
- **A refund reduces the sale.** Refunding $5 of a $25 sale leaves $20 of revenue; a full refund leaves nothing. In the Schedule C summary, refunds are reported on their own line as **Returns and allowances**.

## Shipping costs in more detail

- **Crossly Shipping labels** are recorded automatically at the price you paid, which includes Crossly's 5% service fee (waived for Crossly One members). A voided label costs nothing.
- **Labels bought elsewhere**: enter the cost in **Postage paid** when you add the tracking number, or later on the order's **Shipping** card.
- **Tracking for marketplace labels**: Crossly follows the first 100 marketplace-issued tracking numbers each calendar month for free; after that each one costs $0.02 from your shipping balance. Those charges count as shipping costs on your Schedule C.

## Comparing marketplaces

Because profit is worked out the same way everywhere, **Profit by platform** on the Dashboard and **Revenue by Platform** on the Bookkeeping tab show where you actually make money, not just where you sell the most. It's common for the marketplace with the most sales to be the one with the thinnest margin.

## FAQ

:::expandablegroup
:::expandable{title="Why doesn't Crossly's profit match my marketplace payout?"}
Crossly's figure subtracts your cost of goods, which no marketplace knows, and the labels you bought. A marketplace's payout may also include or leave out other charges it bills separately. Check the order's **Financials** card to see each part.
:::

:::expandable{title="Can I add other business expenses?"}
Crossly tracks the costs tied to sales (fees, labels, cost of goods) and your mileage. Other expenses, such as supplies, storage or subscriptions, aren't recorded in Crossly; give them to your accountant alongside the Schedule C summary.
:::
:::

## Related

- [Dashboard and analytics](https://crossly.net/guides/dashboard-analytics)
- [Taxes and Schedule C](https://crossly.net/guides/schedule-c-tax)
- [Crossly Shipping](https://crossly.net/guides/crossly-shipping)

---

<sub>Source: [https://crossly.net/guides/net-profit-and-cogs](https://crossly.net/guides/net-profit-and-cogs). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
