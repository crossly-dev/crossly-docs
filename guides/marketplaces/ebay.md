<!-- Synced from https://crossly.net/guides/ebay.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# eBay

> Read this page on crossly.net: **[crossly.net/guides/ebay](https://crossly.net/guides/ebay)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

eBay is the biggest general marketplace Crossly supports and the one with the most knobs: categories with required item specifics, business policies, auctions, Best Offer, eBay Stores, and sites in many countries. It's also Crossly's most complete integration. Everything below works through eBay's official seller API, so there is no browser extension involved.

eBay is **live** in Crossly.

## At a glance

|  | eBay in Crossly |
| --- | --- |
| How it connects | Sign in with eBay (official eBay authorization) |
| Sites | eBay US, eBay Motors, Canada, UK, Australia, Austria, Belgium, France, Germany, Italy, Netherlands, Spain, Switzerland, Ireland, Poland, Hong Kong, Singapore, Malaysia, Philippines |
| Listings | Create, edit, end, relist |
| Sale modes | Fixed price (with Best Offer) and auctions |
| Sale detection | eBay pushes sales to Crossly within moments, with a backup check every 30 minutes |
| Orders | Add tracking, cancel, refund, message the buyer |
| Shipping labels | Crossly Shipping labels, or ship your own way and add tracking |
| Offers | See, accept, decline and counter Best Offers; send offers to interested buyers |
| Inbox | eBay member messages sync into your Crossly inbox |
| Video | Sent with the listing |
| Multiple accounts | Yes: **Add Account** on the eBay card |
| Fee estimate | 13.25% + $0.30 |

The fee estimate is only used where eBay hasn't told Crossly the real fee yet; Crossly reads eBay's actual charged fees onto your sales.

## Connect eBay

:::stepper
::step{title="Open Platforms"}
Go to **Settings → Platforms**. eBay sits near the top of the list.
::
::step{title="Click Connect"}
Click **Connect** on the eBay card. You're sent to eBay's own sign-in and consent page.
::
::step{title="Approve Crossly on eBay"}
Sign in to the eBay account you sell from and agree to let Crossly manage your listings and orders. eBay sends you back to Crossly.
::
::step{title="Import history"}
Crossly asks **How far back should we import?** Pick **None**, **30 days**, **90 days**, **1 year** or **All time** to bring in past sales, so analytics and buyer records start complete. Your active eBay listings are imported too.
::
::step{title="Set your store tier"}
Click the cog on your eBay account chip and choose **Your eBay store tier** (see "Free listings and the selling cap" below). Until you do, Crossly assumes 250 free listings a month.
::
:::

**A second eBay account.** Click **Add Account** on the eBay card. Crossly forces eBay's login screen, so you can sign in as the other account instead of being waved through as the first one. Each account has its own chip with its own settings cog; the star on a chip makes it the default account for new listings.

## Listing on eBay

Open the **eBay** tab on the listing form. Required before publishing:

- **eBay category**: pick it with **Select category → Select subcategory → Select sub-subcategory**, or click **Change** to search. Crossly suggests a category from your title but doesn't trust eBay's top suggestion blindly. Check it. You can also enter an eBay category number with **Other (custom ID)**.
- **Brand**
- **Condition**: Crossly maps your condition to the conditions eBay allows in that category. Some categories (trading cards, for example) also ask for **Condition descriptors** such as the grader and grade.
- **Price**
- **Weight** in Package details, **only when the listing uses a calculated shipping policy**. eBay prices calculated shipping from the package, so Crossly asks for it then. Flat-rate and free-shipping policies publish without a weight, and so does an eBay business policy you picked on the eBay tab (eBay rates that itself).

### Item specifics

When you pick a category, Crossly loads eBay's item specifics for it ("Loading eBay item specifics for this category…"). Specifics marked **Required by eBay for this category** must be filled before eBay accepts the listing. Crossly pre-fills what it can from your main form (brand, size, colour, material and so on). Recommended specifics are optional, but filled specifics rank better in eBay search. You can add your own with a custom key such as "Set".

### Business policies

eBay listings use your eBay **business policies** for payment, returns and shipping. The eBay tab lists the policies on your eBay account. Pick one of each, click **Refresh** if you just created a policy on eBay, and **Save as default** to have Crossly apply it to every future eBay listing ("Applied automatically to future eBay listings."). See also [Policy presets](https://crossly.net/guides/policy-presets).

**Store category (optional)** routes the listing into a folder in your eBay Store. Leave it blank if you don't have a Store.

### Listing details and advanced options

Under **Listing details (subtitle, condition notes, identifiers)**:

- **Subtitle (eBay paid feature)**: an extra search-result line of up to 55 characters. eBay charges per listing for it.
- **Condition description**: notes on wear, e.g. "minor scuff on left toe; otherwise pristine".
- **Secondary category (dual-list)**: list in two categories for extra visibility (eBay may charge for this).
- **Lot size**: sell several identical units as one lot.
- **EPID (eBay Product ID)**: pins the listing to an exact eBay catalog product and fills its specifics and images. Usually left blank; Crossly resolves catalog matches at publish.

Under **Advanced (tax, MAP, hide buyer details, videos)**: **Apply tax table**, **MAP — Min advertised price ($)** with **Pricing visibility**, **Hide buyer details (restricted sellers)**, and **Video IDs** for videos already on eBay. A video you add to the listing in Crossly is uploaded to eBay for you.

Under **Niche / invite-only**: **Auto-fill from eBay catalog match** and **Opt in to eBay Authenticity Guarantee** (the toggle does nothing unless eBay has enrolled your account for that category).

**EU compliance** fields (manufacturer and responsible-person details, product safety, Extended Producer Responsibility) appear when you sell on European eBay sites. Most of it comes from the listing's main EU compliance section; only eBay's own **Product compliance policies** IDs live in the eBay tab.

### Dropshipped items

eBay allows dropshipping only from a **wholesale** supplier. If an item's supplier is recorded as a retailer (another store that ships straight to your buyer), Crossly won't publish it to eBay. This applies to items listed through a dropshipping app that records the supplier.

## Auctions and Best Offer

eBay is one of the marketplaces where Crossly can run a timed **Auction**. Choose **Auction** under **Sale mode** on the listing form, then set the **Start price ($)**, an optional **Reserve ($, optional)**, and a **Listing duration** of 3, 5, 7, 10 or 30 days. Marketplaces that can't run auctions are switched off for that listing. See [Sale modes](https://crossly.net/guides/sale-modes).

For fixed-price listings, turn on best offers on the main form and buyers can send eBay Best Offers. In Crossly you can accept, decline or **counter** them (eBay and Poshmark are the two marketplaces with counter-offers), or let automations do it: **eBay Best Offer auto-respond**, **Auto-respond to offers (any platform, on net payout)**, and **eBay: send Best Offer to interested buyers**, which offers a discount to watchers. See [Automation rules](https://crossly.net/guides/automation-rules). eBay offers expire after a while; Crossly stops showing Accept and Counter once an offer has expired.

## Free listings and the selling cap

Two different eBay limits can stop a listing:

- **Free listings.** Each month eBay gives you free listings according to your Store subscription. In **Settings → Platforms → eBay → cog**, set **Your eBay store tier**: **250 (No store)**, **1,000 (Starter)**, **10,000 (Basic)**, **25,000 (Premium)** or **100,000 (Anchor / Enterprise)**. The panel shows **eBay — free listings this month** with how many you've used. Turn on **Block crossposts past free tier** and Crossly stops publishing to eBay once you hit the free allowance, so you never pay insertion fees by accident.
- **Selling cap.** Newer or flagged eBay accounts have a hard monthly limit ("You can list up to 10 items this month"). Crossly reads it, shows **eBay selling cap (hard limit)** in the settings panel and a warning on the eBay card when you're at the cap, and checks it before publishing, relisting or even updating, because eBay counts quantity updates against the cap too. Past the cap, only eBay can raise it.

## One account, several eBay sites

An eBay account can list the same item on several eBay sites, each copy with its own item number and currency. Crossly keeps all copies on one listing:

- The listing's price applies to your account's home site. Every other site's copy keeps its own price in its own currency. Change a single copy's price from the eBay tab, where each site copy is listed with **View** and its own price ("only this copy changes").
- You can end one site's copy without touching the others ("Only this site's listing ends. Your other sites and marketplaces stay live.").
- When importing, Crossly asks which sites to bring in if you list on more than one.
- A sale on any copy ends every other copy and delists the item everywhere else.

## Sales, orders and shipping

eBay notifies Crossly the moment an item sells, and a backup check runs every 30 minutes to catch anything eBay didn't deliver. The item is marked sold and delisted everywhere else ([Auto-delist](https://crossly.net/guides/auto-delist)). If eBay reports a sale while your eBay connection needs reconnecting, Crossly still records it, but shows **Details pending: reconnect eBay to load price and buyer** instead of a $0.00 sale. Reconnect eBay and the price and buyer fill in.

From the order you can add tracking (it's sent to eBay), buy a **Crossly Shipping** label, **cancel** the order with one of eBay's cancel reasons, **refund** the buyer, and **message the buyer** even if they've never written to you. See [Orders and shipping](https://crossly.net/guides/orders-and-shipping).

## Troubleshooting

:::expandablegroup
:::expandable{title="eBay says a required item specific is missing"}
Open the eBay tab, scroll to item specifics, and fill everything marked **Required by eBay for this category**. If you changed the category, the required list changed with it.
:::

:::expandable{title="Publishing stopped at my free-listing limit"}
That's **Block crossposts past free tier** doing its job. Raise your Store tier on eBay, wait for next month, or turn the block off if you're happy to pay insertion fees.
:::

:::expandable{title="\"You've reached the number of items you can list\""}
That's eBay's selling cap. Contact eBay to raise it; nothing in Crossly can.
:::

:::expandable{title="Which business policy will Crossly use?"}
The one you pick in the eBay tab, else your saved default. If none is set, eBay may refuse the listing, so save defaults once.
:::

:::expandable{title="I connected the wrong eBay account"}
Remove it from its chip, then use **Add Account**, which forces eBay's login screen so you can choose the right account.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Creating listings" href="/guides/creating-listings" icon="pencil"} The listing form end to end.
::card{title="Sale modes" href="/guides/sale-modes" icon="tag"} Auctions, Best Offer, pre-order and more.
::card{title="Categories and sizes" href="/guides/categories-and-sizes" icon="list"} How categories and specifics map.
::card{title="Connecting marketplaces" href="/guides/platform-overview" icon="plug"} All marketplaces and how they connect.
:::

---

<sub>Source: [https://crossly.net/guides/ebay](https://crossly.net/guides/ebay). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
