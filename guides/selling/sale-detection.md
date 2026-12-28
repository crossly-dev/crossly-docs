<!-- Synced from https://crossly.net/guides/sale-detection.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Sale detection

> Read this page on crossly.net: **[crossly.net/guides/sale-detection](https://crossly.net/guides/sale-detection)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Sale detection is the part of Crossly you never see working until it matters. When a buyer pays on any marketplace you are connected to, Crossly records the sale, marks your item sold, takes it down everywhere else and puts the order in **Orders** so you can ship it. Everything else in Crossly (auto-delist, your profit numbers, your taxes, your customers list) depends on it.

This guide explains where sales come from, how Crossly decides which of your items sold, and what to do when something looks wrong.

## Where Crossly hears about a sale

Crossly listens on several channels at once. They overlap on purpose: if one is slow or down, another catches the sale. A sale is only ever recorded once, however many channels report it.

| Channel | Which marketplaces | How fast |
| --- | --- | --- |
| **Instant notifications** | eBay, Shopify and CardNexus tell Crossly the moment an order is placed | Seconds |
| **Order checks** | Every other marketplace with an official connection: Etsy, Amazon, Walmart, Reverb, TikTok Shop, WooCommerce, BigCommerce, Wix, Squarespace, Discogs, TCGplayer, Cardmarket and the rest | Usually every 5 minutes; a few marketplaces every 30 to 60 minutes |
| **Sales sync for extension-connected marketplaces** | Poshmark, Mercari, Depop, Grailed, Vinted, Whatnot, Vestiaire Collective, OfferUp, Curtsy and Facebook Marketplace | About every 30 minutes, from Crossly's servers |
| **Email scanning** (optional) | Any marketplace that emails you a "you sold it" message | Every few minutes |
| **Listing status checks** | Any marketplace: when a routine check finds a listing has sold, the sale is recorded | Whenever the check runs |
| **You** | Anything, including in-person sales | Immediately |

You don't need to keep a browser tab open for any of these. The extension-connected marketplaces are checked from Crossly's servers using the session your browser extension shares (see [Browser extension](https://crossly.net/guides/browser-extension)). If that session expires, sales on that marketplace stop arriving until you reconnect. An amber count appears on **Settings** in the sidebar, and **Settings → Platforms** lists every account that needs reconnecting at the top, each with a **Reconnect** button.

:::hint{style="info" title="Why more than one channel?"}
Marketplaces miss notifications, sessions expire, and emails get delayed. Running channels side by side means a sale that one of them misses is still caught by the next. Because each order is recorded once, the overlap never creates duplicates.
:::

## How a sale is matched to your item

When a sale arrives, Crossly works out which of your items sold.

1. **By the marketplace's own listing ID.** Every listing Crossly publishes or imports carries the marketplace's ID, so nearly every sale matches exactly with no guesswork.
2. **By other hard identifiers.** If the ID is unfamiliar (for example a relisted copy), Crossly looks for another identifier the two records share before it falls back to anything looser.
3. **By title, for email only.** Sale emails sometimes have no usable order number. As a last resort for email-detected sales, Crossly compares the title in the email with your active listings.

Once matched, Crossly:

- marks the item sold on the marketplace where it sold;
- lowers your stock by the quantity sold (bundles and kits lower every item they contain);
- starts [Auto-delist](https://crossly.net/guides/auto-delist) on every other marketplace;
- creates the order in **Orders**, with the sale price, fees and buyer;
- sends you a sale notice naming the item, the marketplace, the price and the ship-by date (see [Your sale notice](#your-sale-notice));
- runs any [automation rules](https://crossly.net/guides/automation-rules) that start on a sale.

If the buyer's address came with the sale it is saved straight away. If it didn't, Crossly fetches it from the marketplace in the background, and it appears on the order shortly after.

### Your sale notice

Every detected sale sends you one notice: it lands in the bell at the top of your dashboard and, depending on what you've turned on, as an email, a browser push, a push to the Crossly seller app and a Telegram message. It names the item, the marketplace, the price and the deadline, for example "Ship by Tue, Nov 17, 5:00 PM ET". On Poshmark and Vinted, where an unshipped order can be cancelled, it also says when the buyer can cancel. Sales pulled in by a history import don't send a notice.

While the parcel hasn't been scanned by the carrier, Crossly reminds you about 48 hours and again about 24 hours before the ship-by date. Mute any of these in your notification settings (see [Notifications](https://crossly.net/guides/notifications)).

### Sales that say "Details pending"

Sometimes a marketplace tells Crossly an order exists but nothing else, most often eBay when its connection has expired. Instead of showing a $0.00 sale with no buyer, Crossly shows **Details pending: reconnect eBay to load price and buyer**, with a reconnect link. These sales are left out of your revenue, profit and tax totals until the details arrive, and totals note it ("3 sales pending details, not in these totals"). Reconnect the marketplace in **Settings → Platforms** and Crossly fills in the price, fees and buyer automatically.

### Items with more than one in stock

When you sell one of several, your stock goes down by one and the listing stays up everywhere with the new quantity. On marketplaces that can't hold a quantity (each listing is a single item), the listing ends when it sells, and Crossly republishes a fresh single listing there automatically as long as you still have stock. When the last one sells, every listing comes down.

## Sales of items Crossly doesn't know about

Sometimes a sale comes in for something you never listed through Crossly, such as an old listing you created directly on Poshmark.

What happens depends on **Settings → Detected events** (the rule for a sale of an item that isn't in Crossly; the **Sales from other marketplaces** section shows the current choice):

- **On (the default):** Crossly creates the inventory item and the sale anyway, so your profit and tax numbers stay complete. The listing is flagged **Unmatched sale.** with a **Link to listing** button.
- **Off:** orders for items Crossly doesn't already track are ignored.

### Linking an unmatched sale

An unmatched sale often means the same item is in Crossly under another listing that is still live elsewhere. Link it straight away:

:::stepper
::step{title="Open the order or the listing"}
Find the order in **Orders**, or the flagged listing in **Listings**. Both show **Unmatched sale.**
::
::step{title="Click Link to listing"}
Pick the Crossly listing this sale belongs to.
::
::step{title="Crossly finishes the job"}
The real listing is marked sold, your stock is corrected, and auto-delist runs on its other marketplaces.
::
:::

## Email sale detection

Email scanning is a safety net for marketplaces that can be slow to report. Crossly reads only marketplace sale-notification emails.

:::stepper
::step{title="Open Settings → Platforms"}
Scroll to **Email Connections** and click **Connect email**.
::
::step{title="Choose your provider"}
**Gmail** (one-click sign-in, recommended), **Outlook / Microsoft 365** (personal and work or school accounts), or **Custom IMAP** for Yahoo, iCloud, ProtonMail Bridge or your own mail server.
::
::step{title="For Custom IMAP, use an app password"}
Enter the server (for example `imap.mail.yahoo.com` or `imap.mail.me.com`), port `993`, your address and an **app password** from your email provider, not your normal password. Crossly tests the connection before saving and shows the server's reason if it fails. Outlook and Hotmail no longer accept passwords here: use **Connect Outlook** instead.
::
:::

You can connect more than one inbox if your marketplaces send to different addresses. **Disconnect**, **Edit** and **Delete** are next to each one.

## Importing past sales

**When you connect a marketplace account**, Crossly asks how far back to import its sold history so your analytics start complete: **None**, **30 days**, **90 days**, **1 year** or **All time**. The choice is per account. Change it later in **Settings → Platforms**, under the account's settings (the cog) → **Order-history import**. Nothing imports from an account until you choose, and changing the window never removes sales already imported. Some marketplaces don't report a sale date; their orders always import. The same window decides which of the account's active listings import automatically.

**At any time**, go to **Orders**, click **Import**, choose the marketplaces and **How far back** (**30 days**, **90 days**, **1 year** or **All time**). It is safe to run more than once: orders already in Crossly are skipped.

## Recording a sale yourself

For a sale Crossly can't see (a cash sale at a show, a sale to a friend), open the item in **Inventory** and click **Record Sale**. Choose the **Platform**, enter the **Sale Price**, and optionally the **Buyer Username**, **Notes** and **Documents**. Crossly lowers your stock by one and runs auto-delist on every marketplace the item is listed on, exactly as for a detected sale. **Record Sale** is greyed out when the item has no stock left.

## Troubleshooting

:::expandablegroup
:::expandable{title="A sale happened but isn't in Crossly"}
Check **Settings → Platforms**: if that marketplace's account is listed at the top as needing a reconnect, its sales are waiting on you. For extension-connected marketplaces allow up to about 30 minutes. If it's older than that, run **Orders → Import** for that marketplace, which picks up anything missed.
:::

:::expandable{title="The same order shows twice"}
It shouldn't: each marketplace order is recorded once per account. Two rows usually mean two genuinely different orders (for example two buyers bought one each of a multi-quantity item). Check the platform order IDs on each.
:::

:::expandable{title="An item sold but it's still live somewhere else"}
See [Auto-delist](https://crossly.net/guides/auto-delist). In **Listings**, the **Sold but Still Live** filter shows every sold item that is still buyable somewhere, with a **Retry delist** button.
:::

:::expandable{title="My sale came from an email and matched the wrong item"}
Title matching is only used for email sales with no order number. Fix it on the order by linking the right listing, and consider removing near-identical titles from your active listings.
:::
:::

## Related

- [Auto-delist](https://crossly.net/guides/auto-delist): what happens on every other marketplace after a sale
- [Orders and fulfillment](https://crossly.net/guides/orders-and-shipping): shipping the order
- [Notifications](https://crossly.net/guides/notifications): how you hear about a sale

---

<sub>Source: [https://crossly.net/guides/sale-detection](https://crossly.net/guides/sale-detection). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
