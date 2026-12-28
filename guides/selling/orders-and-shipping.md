<!-- Synced from https://crossly.net/guides/orders-and-shipping.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Orders and fulfillment

> Read this page on crossly.net: **[crossly.net/guides/orders-and-shipping](https://crossly.net/guides/orders-and-shipping)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

**Orders** is where you ship what you've sold. Every order from every connected marketplace lands in one list, with the buyer, the item, what you earned and what still needs doing. You can buy labels, print packing slips, mark orders shipped, message buyers, cancel and refund without opening each marketplace.

Open it from **Orders** in the sidebar. The page has three views at the top, each with its own address: **Orders** (this guide, /orders/orders), **Customers** (/orders/customers, see [Customers](https://crossly.net/guides/customers)) and **Returns** (/orders/returns, see [Returns](https://crossly.net/guides/returns)).

## The order list

Each row shows the item, marketplace, buyer, price and status. Click a row to open the order. Click **Ship** (or **Ship This** in the grid view) to go straight to shipping it.

### Statuses

| Status | What it means |
| --- | --- |
| **Needs Fulfillment** | The buyer has paid and you need to ship. |
| **Label Purchased** | A label exists, either one you bought in Crossly or the marketplace's prepaid label. |
| **Shipped** | The parcel has left: you marked it shipped, or the carrier scanned it. |
| **In Transit** | The carrier has scanned it on the way. |
| **Delivered** | The carrier reports it delivered. |
| **Completed** | The order is closed. |
| **Disputed** | The buyer opened a dispute, or the carrier reports the parcel returned or undeliverable. |
| **Cancelled** | The order was cancelled. |
| **Late Shipment** | The marketplace's ship-by date has passed and it hasn't shipped. |
| **Refunded** | A refund was issued. |
| **Layaway — do not ship yet** | A layaway order still being paid off. Don't ship until it's paid in full. |

Statuses move forward on their own as the carrier scans the parcel. A late or repeated tracking update never moves an order backwards.

Every new sale also sends you a notice with the ship-by date, and Crossly reminds you about 48 and 24 hours before that date while the parcel hasn't been scanned. See [Sale detection](https://crossly.net/guides/sale-detection#your-sale-notice).

### Searching and filtering

Use the search box to find an order by **Order #, buyer, item title**. The status pills above the list (**All**, **Needs Fulfillment**, **Label Purchased** and so on) filter by status, and the sort menu offers **Date (Newest)**, **Date (Oldest)**, **Price (Highest)** and **Price (Lowest)**.

Open the filter panel for more: **Platforms** (leave empty for every connected marketplace), **Store**, **Order date** (**Last 7d**, **Last 30d**, **Last 90d**, **YTD** or a custom range), **Sale price** (min and max), **Fulfillment**, **Carrier**, **Tracking number**, **Shipping label** and **Money issues** (**Refund**, **Dispute**). Click **Apply**, or **Clear all** to start over.

### Working with many orders at once

Tick the box on each order (or select all) and a bar appears with:

- **Buy labels**: buys the cheapest Crossly Shipping label for each selected order, picking the box and weight from the items. You confirm first, and it charges your shipping balance. Orders that fail are skipped and not charged; a results window shows each order's outcome. An order whose items have no weight (common for listings on flat-rate or free shipping) is skipped rather than labelled on a guess: open it and enter the weight under **Get rates**. See [Crossly Shipping](https://crossly.net/guides/crossly-shipping#buying-labels-in-bulk).
- **Print slips**: one PDF with a packing slip per selected order. Each slip ends with your thank-you line, set in **Settings → Shipping → Packing slip**, where you can also turn on a product passport QR (for a unit scanned in Pack mode), a **Shop my store** QR with a single-use thank-you discount for the buyer, and your store logo.
- **Schedule pickup** and **SCAN form**: for orders with Crossly Shipping labels. See [Crossly Shipping](https://crossly.net/guides/crossly-shipping#pickups-and-scan-forms).
- **Mark shipped**: marks every selected order shipped.
- **Export CSV**: downloads the selected orders as a spreadsheet.
- **Delete**: removes the orders from Crossly permanently. It doesn't cancel anything on the marketplace and can't be undone.
- **Clear**: deselects everything.

**Export CSV** at the top of the page exports the whole filtered list.

## Inside an order

The order page is split into cards.

- **Item**: the photo, title, **Sale Price** and **COGS** (your cost), with links to **View listing in Crossly** and **View inventory item**.
- **Buyer**: name, username and shipping address, and **View customer** to see everything this buyer has bought from you.
- **Financials**: **Buyer paid** (item, shipping and sales tax), **You earned**, **Selling fees**, your **Shipping label** cost, **Cost of goods** and **Net profit**. If the listing was created by a connected app that takes a share of sales, an **App share** line shows that app's cut (marked "estimated" until it's recorded). Sales tax that the marketplace collects and pays to the government is shown but left out of your revenue. **Download invoice (PDF)** gives you a printable invoice.
- **Shipping**: how this order can be shipped, labels bought, tracking, and the tracking timeline. See below.
- **Notes**: private notes about the order. Type and click **Save Notes**.
- **Order Info**: Crossly's order ID, the marketplace's order ID, the marketplace and dates.
- **Actions**: **Message buyer**, **Print packing slip**, **Issue refund**, **Start return** and **Cancel order**, when the marketplace allows them.

If the item is still live on another marketplace, or the sale didn't match a listing, a warning on the order shows it with a **Retry delist** or **Link to listing** button. See [Auto-delist](https://crossly.net/guides/auto-delist).

## Shipping an order

The **Shipping** card lists every way this particular order can be shipped, with the best one marked **Recommended**. Which ones you see depends on the marketplace:

| Option | When you see it |
| --- | --- |
| **Crossly labels** | Most marketplaces where you supply your own label. Buy a label at Crossly's rates and print it here. |
| **eBay labels** / **Amazon labels** | eBay and Amazon, which sell their own labels. |
| **Poshmark prepaid label**, **Whatnot prepaid label** and similar | Marketplaces that send you a prepaid label. For Poshmark and Whatnot, Crossly fetches the label for you; for the others you print it in the marketplace's app. |
| **Buy on Etsy**, **Buy on Shopify** and similar | Marketplaces that sell labels in their own dashboard. This opens the right page there. |
| **Enter tracking manually** | Always available. Already have a label? Paste the tracking number to mark the order shipped. |
| **Local pickup** | Facebook Marketplace and any order the buyer is collecting in person. No label needed. |

When a buyer chose a specific shipping service at checkout, the card shows **Buyer chose** and the service, so you buy the right one.

### Entering tracking yourself

Choose **Enter tracking manually**, type the **Tracking number** and, optionally, **Postage paid** (what the label cost you, counted against this sale's profit). Crossly marks the order shipped and sends the tracking number to the marketplace where it can. You can edit the postage cost later from the order's **Shipping** card.

### Which marketplaces receive your tracking

Crossly sends tracking back automatically to marketplaces that accept it, including eBay, Etsy, Shopify, Mercari, Depop, Grailed, Vinted and Vestiaire Collective. On Mercari, the tracking you enter also marks the order shipped there. For Poshmark, marking the order shipped runs Poshmark's own two-step shipping flow. Marketplaces that issue their own prepaid label (OfferUp and others) track the parcel themselves. Where Crossly can't send tracking, mark the order shipped on the marketplace as well.

### Who tracks the parcel

Every order shows who reports its parcel's progress, on its **Shipping** card:

- **A label you bought through Crossly** is tracked automatically, at no cost.
- **Marketplaces that report deliveries themselves** (Poshmark, Mercari, Grailed, Whatnot, Walmart, TikTok Shop, Reverb, StockX and others): Crossly copies their shipped and delivered updates onto the order, free. The card says **Tracked by** the marketplace.
- **eBay and Shopify** report deliveries for the carriers they follow (USPS, UPS, FedEx, Canada Post, Royal Mail, and DHL on eBay). Crossly copies their updates onto the order for free: in transit, out for delivery and delivered on Shopify, delivered on eBay. The card says **Tracked by** the marketplace.
- **Every other parcel** (an Etsy label, a carrier eBay or Shopify doesn't follow, a number you typed): Crossly's carrier tracking is **off** by default, because it uses tracking credits after the free monthly allowance. The card says **Crossly isn't tracking this parcel**, and the order stays **Shipped** until you mark it delivered.

To track those parcels, open **Settings → Detected events → Orders & returns**, choose **A tracking number came in** (the order page's **Turn on tracking** link opens it directly), and pick **Track it with Crossly (uses tracking credits)**. See [Detected events](https://crossly.net/guides/detected-events). You can limit it, for example to outside sales only or to one marketplace. Crossly never spends a credit on a parcel whose marketplace reports its delivery itself.

### Orders with several items

When a buyer buys several of your items in one checkout (an eBay cart, a Shopify order, a Poshmark bundle, an Etsy receipt), Crossly records every item: each one is marked sold, has its stock lowered and is delisted everywhere else. Each item appears in **Orders** with its own share of the money, and fees, shipping and tax the marketplace reports for the whole order are split across the items by price so the totals add up exactly. Ship them together as one parcel as you normally would.

### Sending more than one parcel

Click **Add another label** to buy a second label for the same order, for example when an order ships in two boxes.

## Packing slips

Click **Print packing slip** on an order, or select orders and click **Print slips**, to get a PDF. Each slip has your store name, the ship-to address, the item with quantity, SKU and condition, the marketplace, its order ID and the sale date, and a thank-you line. For Poshmark orders, Poshmark's own packing slip (which Poshmark prints on the same sheet as the label) is cut out and added in front of Crossly's. Whatnot orders also have a **Whatnot packing slip** button.

## Messaging the buyer

**Message buyer** sends a message through the marketplace for eBay, Etsy, BigCommerce, Cardmarket and Discogs orders. It becomes available once the buyer's username arrives, usually moments after the sale. Poshmark orders have their own **Message buyer**, which goes to the Poshmark order chat rather than to the listing comments. For other marketplaces, reply from the [Inbox](https://crossly.net/guides/unified-inbox).

## Cancelling an order

**Cancel order** is offered for eBay, Shopify, Etsy, WooCommerce, BigCommerce, Wix, Walmart, Amazon, TikTok Shop, OfferUp, Poshmark, Mercari, Cardmarket, Kaufland, GoDaddy, eBid and CardNexus, and only before the order has shipped. Choose a **Reason**. For eBay, the reasons come from eBay for that specific order. On Etsy, cancelling also refunds the buyer in full, and the confirmation says so.

If the marketplace refuses, Crossly tells you: **Cancelled in Crossly only** means you need to cancel on the marketplace too.

**Crossly shop orders** can be cancelled before they ship, too. Cancelling refunds the buyer in full straight away and tells them the order is cancelled; if the refund can't be made, nothing is cancelled. The item goes back on sale, unless you choose **Out of stock / can't fulfil**.

### When you can't fulfil a Crossly order

If you sold more than you had (the order shows **Oversold**), you don't have to ask the buyer to cancel or wait for the 7-day auto-cancel. The order's **Actions** card offers **Cancel: out of stock**: it refunds the buyer in full immediately, notifies them, and leaves the item out of stock rather than putting it back on sale. The confirmation shows what the cancel does to your cancel rate on the Analytics dashboard, because seller cancels count toward it.

## Refunds

**Issue refund** on a **Crossly shop order** is available any time before it's cancelled or fully refunded, shipped or not, and refunds the buyer's card. A partial refund leaves the rest refundable later, and Crossly never refunds more than the buyer paid. For marketplace orders, **Issue refund** appears once an order is delivered, completed or disputed, for eBay, Shopify, Etsy, WooCommerce, BigCommerce, Square, Walmart, Reverb, Allegro, Kaufland, Amazon and TikTok Shop. Enter a **Refund amount** (leave it blank for the full amount) and an optional **Reason**. The refund is issued on the marketplace and the order shows a **Refund** card with the amount, date and reason. For returns where the item comes back, use **Start return**. See [Returns and disputes](https://crossly.net/guides/returns).

## Order history and missing orders

To bring in older orders, click **Import** at the top of **Orders**. See [Sale detection](https://crossly.net/guides/sale-detection#importing-past-sales).

## On the mobile app

The Crossly seller app has **Orders** with the same status and marketplace filters. On an order you can buy a label, print it, submit tracking, mark it shipped, open the packing slip, issue a refund, cancel a Crossly shop order (including as out of stock) and open a dispute. **Pickup & SCAN form** is at the top of the orders list.

## FAQ

:::expandablegroup
:::expandable{title="Does deleting an order cancel it on the marketplace?"}
No. **Delete** only removes Crossly's copy. Use **Cancel order** to cancel with the buyer.
:::

:::expandable{title="Why is Message buyer missing?"}
Either the marketplace doesn't allow messaging from an order (use the Inbox), the buyer's username hasn't arrived yet, or the order is cancelled or refunded.
:::

:::expandable{title="Why can't I cancel an order that has shipped?"}
Marketplaces reject cancellations after shipment. Start a return instead.
:::
:::

## Related

- [Crossly Shipping](https://crossly.net/guides/crossly-shipping)
- [Returns and disputes](https://crossly.net/guides/returns)
- [Sale detection](https://crossly.net/guides/sale-detection)
- [Net profit and cost of goods](https://crossly.net/guides/net-profit-and-cogs)

---

<sub>Source: [https://crossly.net/guides/orders-and-shipping](https://crossly.net/guides/orders-and-shipping). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
