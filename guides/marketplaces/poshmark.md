<!-- Synced from https://crossly.net/guides/poshmark.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Poshmark

> Read this page on crossly.net: **[crossly.net/guides/poshmark](https://crossly.net/guides/poshmark)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Poshmark is a social fashion marketplace: buyers follow closets, sellers share listings to keep them at the top of feeds, and every sale ships on a prepaid label that Poshmark provides. It rewards activity more than almost any other marketplace, which is why Crossly supports more of its day-to-day chores than anywhere else.

Poshmark is **live** in Crossly. It connects through the Crossly browser extension using your own Poshmark login, and once connected, all the work (publishing, edits, delisting, sale checks) runs on Crossly's servers. You don't need to keep a tab open.

## At a glance

|  | Poshmark in Crossly |
| --- | --- |
| How it connects | Browser extension, using your logged-in Poshmark session |
| Regions | United States (poshmark.com), Canada (poshmark.ca), Australia (poshmark.com.au) |
| Listings | Create, edit, delist. Relist through the **Auto-relist (delist + republish to refresh)** automation |
| Sale detection | Checked about every 30 minutes; other marketplaces are delisted automatically |
| Orders | Add tracking, download the prepaid label, buy a bigger label, cancel an order, message the buyer |
| Offers | See offers and accept, decline or counter them |
| Sharing | Closet sharing and Posh Party sharing as automation rules |
| Inbox | Bundle comments appear in your Crossly inbox |
| Shipping labels | Poshmark's own prepaid label (Crossly Shipping is not offered on Poshmark orders) |
| Video | Sent with the listing |
| Bundles | Native Poshmark bundles are supported |
| Vacation mode | Supported |
| Fee estimate | $2.95 on sales under $15, otherwise 20% |

Crossly uses the fee estimate for profit figures in Analytics. Poshmark's actual fee on a sale can differ (for example under promotions), and the real amount is what counts on the order.

## Connect Poshmark

:::stepper
::step{title="Install and sign in to the extension"}
Install the Crossly browser extension on a desktop Chrome-based browser and sign in to it with your Crossly account. See [Browser extension](https://crossly.net/guides/browser-extension).
::
::step{title="Open the Platforms settings"}
In Crossly, go to **Settings → Platforms** and find the **Poshmark** card.
::
::step{title="Click Connect and choose your country"}
Click **Connect**. Poshmark has three regional sites, so you pick **United States**, **Canada** or **Australia**. Choose the site your closet lives on; a US account will not work on the Canadian site.
::
::step{title="Sign in to Poshmark"}
The extension opens Poshmark's sign-in page. Log in as usual (including any code Poshmark sends you). When the extension sees you're signed in, the card flips to **Connected** and a toast confirms "Poshmark connected — Signed in as …".
::
::step{title="Choose how far back to import"}
Crossly asks **How far back should we import?** Choose **None**, **30 days**, **90 days**, **1 year** or **All time**. This brings in your existing sales history so analytics and buyer records start complete.
::
:::

On a phone, browser extensions don't exist, so the Poshmark card shows **Connect on desktop**. Open crossly.net in a desktop browser to install the extension and connect. (Connecting from the Crossly seller app is coming soon.)

### Multiple closets

Use the **+** button on the Poshmark card to **Add a different Poshmark account** or **Sign in again to an existing account**. Each account keeps its own slot and its own connection address. Your plan includes a number of connection addresses (Free and Starter 1, Pro 3, Business 5, Scale 10), shared by all your browser-connected marketplaces in the same country, so one Poshmark, one Mercari and one Depop account in the US use just one. A second Poshmark closet, or an account in another country, needs another address; beyond your plan's allowance each extra one is $5/month, and Crossly asks (**Continue for $5/mo** or **Upgrade plan**) before anything is charged. The cap is 20 accounts per marketplace.

## Listing on Poshmark

Poshmark has the strictest form of any fashion marketplace. On the listing form, open the **Poshmark** tab and make sure these are filled before you publish (Crossly flags anything missing):

- **Department**, **Category** and **Subcategory** (Poshmark's three-level catalog)
- **Size** from Poshmark's own size list for that category
- **Brand**
- **Condition**: Poshmark only distinguishes _New With Tags_ from everything else
- **Price**

Weight is optional on Poshmark: every sale ships on Poshmark's flat 5 lb prepaid label, so Crossly never blocks a Poshmark publish for a missing weight. Adding one is still worth it, because it powers the heavy-item warning and the automatic label upgrade below.

### Things Poshmark does differently

- **Whole-dollar prices only.** Poshmark rejects cents. Crossly rounds your Poshmark price to the nearest dollar, and never below $3, Poshmark's minimum. If you want a specific number, set a whole-dollar price in the Poshmark tab.
- **Multi-quantity listings** work: Crossly publishes the quantity you set, with sizes, as a multi-item Poshmark listing.
- **Edits** (price, title, description, photos, condition) sync to the live listing when you save. See [Crossposting](https://crossly.net/guides/crossposting).
- **No dropshipping.** Poshmark doesn't allow items shipped straight from a supplier, so Crossly won't publish an inventory item that has a supplier source to Poshmark.
- **Delist vs delete.** Crossly's delist removes the listing from your closet. Poshmark has no way to bring the same listing back, so relisting creates a fresh one.

:::hint{style="warning" title="Heavy items and Poshmark's 5 lb label"}
Poshmark's prepaid label covers up to 5 lb and never asks the weight. If your item weighs more, the Poshmark tab warns you ("Heads up — this is over 5 lb."). Over 10 lb, Poshmark sells no label at all, so the form tells you that too and you'll need another way to ship.
:::

## Sales, orders and shipping

Crossly checks your Poshmark sales about every 30 minutes. When a sale lands, the item is marked sold, its quantity is reduced, and Crossly delists it from every other marketplace it's on ([Auto-delist](https://crossly.net/guides/auto-delist)). If you've connected an email inbox, sale emails act as a backup signal ([Sale detection](https://crossly.net/guides/sale-detection)).

From the order in **Orders** you can:

- **Download the prepaid label.** Poshmark is the one marketplace where Crossly can pull the label PDF for you.
- **Buy a bigger label** if the item is over 5 lb. Poshmark charges this to your earnings.
- **Add tracking** if you shipped another way.
- **Cancel the order.** Crossly offers Poshmark's own cancel reasons. "The buyer asked me to cancel" is deliberately not in the list, because Poshmark only accepts it after the buyer has asked through order messages.
- **Message the buyer** in the order's chat.

### Auto-upgrade overweight labels

Open the cog on your Poshmark account chip (**Settings → Platforms → Poshmark → cog**) to find **Auto-upgrade overweight labels**. With **Buy the correct label automatically when a heavy item sells** turned on, Crossly buys the right label tier the moment a heavy item sells, so the parcel is never refused. It costs you money: Poshmark deducts each upgrade from your earnings, on this ladder:

| Label | Extra cost |
| --- | --- |
| Up to 6 lb | $4.50 |
| Up to 7 lb | $9.00 |
| Up to 8 lb | $13.50 |
| Up to 9 lb | $18.00 |
| Up to 10 lb | $22.50 |

## Offers, sharing and other closet chores

- **Offers.** Poshmark offers show up in Crossly, where you can accept, decline or counter. Poshmark and eBay are the two marketplaces where Crossly can send a counter-offer. The automations **Auto-counter offers in messages (eBay + Poshmark)** and **Auto-respond to offers (any platform, on net payout)** can handle them for you.
- **Closet sharing.** Automation rules include **Share your closet (Poshmark)**, **Share to a Posh Party / community**, **Share a single listing**, **Share listings of people who shared yours**, **Send offer to likers**, **Follow back new followers** and **Follow users who post a brand (Poshmark)**. See [Automation rules](https://crossly.net/guides/automation-rules).
- **Relisting.** Poshmark rewards fresh listings. The **Auto-relist (delist + republish to refresh)** automation delists and republishes stale items. See [Relisting and refreshing](https://crossly.net/guides/relisting-and-refreshing).
- **Vacation mode** can be switched on for Poshmark from Crossly. See [Vacation mode](https://crossly.net/guides/vacation-mode).
- **Field rules.** The account cog also holds **Field rules**, which rewrite titles, descriptions or attributes for Poshmark only (for example, adding the brand to the front of every title). Your master listing is never changed.

## Troubleshooting

:::expandablegroup
:::expandable{title="The card says Disconnected or asks me to Reconnect"}
Poshmark signed your session out (a password change, a new device check, or simply time). Click **Reconnect** on the card, or **+ → Sign in again to an existing account**, and log in again. Reconnecting keeps the same account slot, so nothing is lost.
:::

:::expandable{title="My listing published as a draft or failed"}
Poshmark answers "OK" even when it rejects part of a listing. Crossly reads the real answer and shows the reason. The usual causes are a missing subcategory, a size that isn't in Poshmark's list for that category, or a condition that isn't New With Tags or not. Fix it in the Poshmark tab and publish again. See [Fixing failed listings](https://crossly.net/guides/fixing-failed-listings).
:::

:::expandable{title="My price changed by a few cents"}
That's the whole-dollar rule. Set a whole-dollar price in the Poshmark tab if you want control over which way it rounds.
:::

:::expandable{title="Can I add a second label for a multi-box order?"}
Not from Crossly. Poshmark sends additional labels by email only.
:::

:::expandable{title="The Connect button is greyed out"}
Either the extension isn't installed and signed in, or Crossly briefly has no connection capacity. Check the extension first; if it's signed in, try again shortly.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Crossposting" href="/guides/crossposting" icon="share-2"} Publish one listing to many marketplaces.
::card{title="Browser-connected marketplaces" href="/guides/cookie-platforms" icon="plug"} How extension-based connections work.
::card{title="Auto-delist" href="/guides/auto-delist" icon="refresh-cw"} What happens on other marketplaces when an item sells.
::card{title="Mercari" href="/guides/mercari" icon="shopping-cart"} The other big US fashion resale marketplace.
:::

---

<sub>Source: [https://crossly.net/guides/poshmark](https://crossly.net/guides/poshmark). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
