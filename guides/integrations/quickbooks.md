<!-- Synced from https://crossly.net/guides/quickbooks.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# QuickBooks Online

> Read this page on crossly.net: **[crossly.net/guides/quickbooks](https://crossly.net/guides/quickbooks)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Crossly for QuickBooks Online keeps your books up to date with what you sell. Crossly already knows every sale on every marketplace, with its fees, the label you bought and any refund. Once QuickBooks is connected, Crossly posts all of it to your company the way bookkeepers like it: a daily summary per marketplace, against a clearing account your marketplace payouts reconcile to.

Each store connects on its own, to one QuickBooks company. The books get that store's sales only.

## Connect QuickBooks

:::stepper
::step{title="Open the QuickBooks page in Crossly"}
In Crossly, go to **Settings → Integrations** and choose **QuickBooks**. Pick the store first in the store switcher, if you have more than one. Choose **Connect to QuickBooks**.
::
::step{title="Sign in to Intuit and pick the company"}
Intuit asks you to sign in and choose the QuickBooks Online company. Choose **Connect**. You need to be an admin of that company.
::
::step{title="Check the mapping and start"}
Back in Crossly, the accounts Crossly set up are shown. Change any you want, choose a start date, check **What will post**, and choose **Start syncing**. Nothing is posted before you do.
::
:::

Starting from the QuickBooks App Store works too: the Crossly listing links to [crossly.net/integrations/quickbooks](https://crossly.net/integrations/quickbooks), whose **Connect to QuickBooks** button signs you in to Crossly and then connects.

## The account mapping

When you connect, Crossly looks for these accounts by name and creates any that are missing:

| Role | Default account | Type |
| --- | --- | --- |
| Sales income | Marketplace Sales | Income |
| Shipping income | Shipping Income | Income |
| Marketplace fees | Marketplace Fees | Expense |
| Shipping labels | Shipping Expense | Expense |
| Clearing account | Marketplace Clearing | Other Current Asset |
| Cost of goods sold | Cost of Goods Sold | Cost of Goods Sold |
| Inventory asset | Inventory Asset | Other Current Asset |

It also creates two service items, **Marketplace Sales** and **Shipping Income**, which the receipts use, and one customer and one vendor per marketplace (for example "eBay (Crossly)") the first time that marketplace posts.

Pick any other account of the right type for a role. Each picker lists only the accounts QuickBooks allows for it. **Create missing default accounts** makes any default you deleted again and maps it. A change applies to documents posted from then on. Changing the account mapping never moves a document that is already in QuickBooks. If that document changes later, it is updated in the accounts it was first posted to.

**Clearing:** choose one **Marketplace Clearing** account for every marketplace, or **one per marketplace** (eBay Clearing, Poshmark Clearing…), which Crossly creates the first time each marketplace posts.

## Start date and the first sync

Sales detected before the start date are never posted. It defaults to the first of the current month. The first sync posts everything from the start date to yesterday, which can take a while for a busy store: QuickBooks allows about 500 requests a minute per company, and Crossly stays under it. After that, each finished day is posted overnight, and **Sync now** posts anything waiting.

Pick a start date after the last day your books already cover, so nothing is counted twice.

## Daily summary or every order

**Daily summary** (the default) posts, per marketplace per day:

- a **Sales Receipt**: the item sales and the shipping buyers paid, deposited to the clearing account
- an **Expense**: that day's marketplace fees and the shipping labels you bought, paid from the clearing account

**Every order** posts the same two documents for each sale instead. It gives more detail and many more transactions. Most bookkeepers prefer the summary.

A day is cut at midnight in the time zone you choose. A sale that arrives late (a marketplace that reports it a day later) is added to its own day's documents, which Crossly updates in QuickBooks.

If a fee or a label cost changes after a day was posted, Crossly updates that day's document.

Each document's number starts with **CX**, and its memo names the marketplace, the day, how many sales it covers and Crossly's reference.

## Choose which marketplaces post

Under **Marketplaces to post**, every marketplace connected to the store has a switch. All are on at first. Turn a marketplace off if its sales already reach QuickBooks another way, so they are not counted twice, then choose **Save**.

A marketplace that is off is never posted. If you turn it back on later, Crossly posts its sales from the start date on.

## Choose what posts

Your sales always post. Under **What Crossly posts**, four switches choose what posts with them. All are on at first:

- **Marketplace fees**: the fees each marketplace kept, as an expense from the clearing account.
- **Shipping labels**: labels you bought for your orders, as an expense from the clearing account.
- **Refunds and cancellations**: a Refund Receipt for each refund or cancelled sale.
- **Fee credits on refunds**: the fee a marketplace gives back when you refund. Marketplaces do not report this amount, so Crossly works it out from the share of the sale you refunded, and never credits more than the fee it posted. Turn it off if you would rather book fee credits yourself from the payout report. This switch is off while refunds are off.

Choose **Save** after a change. A change applies to documents posted from now on. Documents already in QuickBooks keep how they were posted.

With fees or labels off, the clearing account will not match the marketplace payout.

## Preview before you start

Before you choose **Start syncing**, **What will post** shows what the first sync will post: the number of sales, and the gross, fees and labels per marketplace, from the start date through the last finished day. A marketplace you turned off is listed as **Not posted**. The preview uses your saved settings.

If it says "Nothing is due yet", the first day has not ended. Each day posts after it ends.

Once syncing, choose **Preview the next sync** on the QuickBooks page to see what is waiting.

## Pause posting

Choose **Pause posting** on the QuickBooks page to stop for a while, for example while your accountant closes a period. The page shows **Paused**, and **Sync now** is off. Nothing is posted to QuickBooks while paused. The connection, the mapping and the sync history stay.

Choose **Resume posting** to carry on. When you resume, Crossly posts the days it skipped.

## Refunds and cancellations

A refund posts on the day it happens:

- a **Refund Receipt** for the refunded amount, against the same income accounts
- a **Deposit** for the part of the fee the marketplace gave back. Marketplaces do not report this amount, so Crossly works it out from the share of the sale you refunded, and never credits more than the fee it posted.

A cancelled sale that was already posted is reversed the same way, label included. A sale cancelled before it was posted is never posted.

## Cost of goods sold (optional)

Turn on **Post cost of goods sold** to add a daily **Journal Entry**: debit Cost of Goods Sold, credit Inventory Asset, for the item cost Crossly recorded when each item sold. When a sale is fully refunded (the item came back), the cost is reversed. Leave it off if your accountant books COGS another way, for example from inventory counts.

## Sales tax

Marketplaces collect and pay sales tax for you under marketplace facilitator laws, so it is not your liability. Crossly never posts it as income or as a tax liability: every line is non-taxable, and the tax the marketplace collected is noted in the document's memo for your records.

Companies outside the US choose the tax code the lines carry (an exempt or out-of-scope code) in the mapping.

## Reconciling payouts

Marketplaces pay you in batches, net of fees. Sales and fees post to the clearing account, so its balance is what the marketplaces owe you. When a payout lands in your bank, record it in QuickBooks as a **transfer** from the clearing account to the bank (or match the bank feed line to the clearing account). After every payout the clearing balance returns to about zero; what remains is sales not paid out yet.

## Multiple currencies

A sale in another currency (an eBay UK sale in GBP, say) posts in that currency when multicurrency is on in your QuickBooks company. Crossly then keeps a customer, a vendor and a clearing account per currency. Without it, those documents wait in the sync history with "Turn on multicurrency" instead of being converted silently.

## The sync history

The QuickBooks page lists every document Crossly posted, newest first, with its status:

- **Posted**: in QuickBooks, matching what Crossly computed. **Open in QuickBooks** opens it.
- **Waiting to post**: posts on the next sync.
- **Failed**: the reason is shown. Crossly retries it automatically, up to 10 times, and then it waits for **Post again**. **Post again** retries now.
- **Deleted in QuickBooks**: someone deleted or voided it in QuickBooks. **Post again** puts it back.

A document you void or delete in QuickBooks is never changed or put back by Crossly unless you press Post again.

Crossly never posts the same sales twice: every document carries Crossly's reference, and Crossly keeps a ledger of what it posted, so a retry updates the same transaction.

## Disconnect

Choose **Disconnect from QuickBooks** on the QuickBooks page. Crossly stops posting and revokes its access at Intuit. Everything already posted stays in your books.

You can also disconnect Crossly from QuickBooks (**Settings → Manage apps** in QuickBooks). Crossly notices, shows **Disconnected in QuickBooks**, and asks you to reconnect. Reconnecting the same company picks up where it left off.

If nothing syncs for 100 days, Intuit expires the connection and you reconnect the same way.

## Sandbox

If you build on Crossly and want to try it against a QuickBooks sandbox company, ask support: a Crossly running against Intuit's sandbox shows **sandbox** next to the company name.

## Data and security

- Crossly asks Intuit for the accounting permission only. Your Intuit password never reaches Crossly.
- Crossly's QuickBooks tokens are encrypted at rest, and every call is over TLS.
- What Crossly writes: accounts, two service items, a customer and a vendor per marketplace, and the sales receipts, expenses, refund receipts, deposits and journal entries above. It reads your chart of accounts, tax codes and company name, country and currency.
- Buyer names and addresses are never sent to QuickBooks.
- See the [privacy policy](https://crossly.net/privacy) and [terms](https://crossly.net/terms). Questions: support@crossly.net.

## For developers

Everything on the QuickBooks page is also in the public API under `/api/v1/integrations/quickbooks`, the SDK and the MCP server, per store (`X-Storefront-Id`). Connecting itself is a browser step: the API returns the Intuit consent URL to open. Reads need the `integrations:read` scope, changes `integrations:write`.

- **SDK** (`@crossly/sdk`): `crossly.quickbooks.status()`, `connectUrl()`, `accounts()`, `taxCodes()`, `updateSettings()`, `createDefaultAccounts()`, `start()`, `syncNow()`, `docs()`, `repostDoc(id)`, `disconnect()`.
- **MCP** (`@crossly/mcp`): `get_quickbooks_sync`, `get_quickbooks_connect_url`, `list_quickbooks_accounts`, `list_quickbooks_tax_codes`, `update_quickbooks_settings`, `create_quickbooks_default_accounts`, `start_quickbooks_sync`, `sync_quickbooks_now`, `list_quickbooks_docs`, `repost_quickbooks_doc`, `disconnect_quickbooks`.

## Known limits

- Foreign-currency sales need Multicurrency turned on in QuickBooks. Crossly then keeps a customer, a vendor and a clearing account per currency.
- A fee credit on a refund is Crossly's figure, not the marketplace's: the share of the fee that matches the share refunded. Check it against the payout report, or turn fee credits off.
- A partial refund is posted as the amount recorded in Crossly. If a marketplace's figure includes the sales tax it refunded, the Refund Receipt is higher by that tax. A full refund is never affected: it reverses exactly what was posted.
- A sale you delete in Crossly is taken out of its document, not refunded. If that leaves a document empty, the sync history asks you to delete it in QuickBooks, because Crossly never deletes from your books.
- Disconnecting and reconnecting the same company never posts a document twice.

## Troubleshooting

**"That QuickBooks company is already connected to another Crossly store."** One company takes one store's sales, so they cannot be counted twice. Disconnect it in the other store first, or connect another company.

**"Choose the … account."** A role has no account. Pick one, or choose **Create missing default accounts**.

**A document failed with "The books are closed for that date."** The day is before your company's closing date. Choose a later start date, or change the closing date in QuickBooks and choose **Post again**.

**"Turn on multicurrency."** A sale is in another currency. Turn on multicurrency in QuickBooks (**Settings → Account and settings → Advanced**) and choose **Post again**.

**"Disconnected in QuickBooks."** Crossly was disconnected in QuickBooks, or nothing synced for 100 days. Choose **Connect to QuickBooks** and pick the same company.

---

<sub>Source: [https://crossly.net/guides/quickbooks](https://crossly.net/guides/quickbooks). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
