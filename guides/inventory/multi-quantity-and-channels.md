<!-- Synced from https://crossly.net/guides/multi-quantity-and-channels.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Multi-quantity and channels

> Read this page on crossly.net: **[crossly.net/guides/multi-quantity-and-channels](https://crossly.net/guides/multi-quantity-and-channels)**, the always-current version.

If you have ten of the same shirt, you want all ten for sale everywhere, and you never want to sell an eleventh. Crossly does this with one stock count per inventory item, shared by every marketplace you list on. When a unit sells anywhere, the count drops everywhere. When it reaches zero, every listing comes down.

This guide explains how that works on different kinds of marketplaces, what happens when you change stock or restock, and the per-channel controls in **Settings → Channels**: caps, reserves, sell-out behaviour and category exclusions. It also covers **Channel price rules**, which price each marketplace from your main price, and **Match my own lower prices** for the Crossly marketplace (set per store in **Crossly Hub → Storefront → Checkout**).

A **channel** is one connected marketplace account. If you've connected two eBay accounts, each one is a separate channel with its own settings.

## How shared stock works

Crossly uses **multi-channel sync**. Each listing shows your real available stock; listing on more marketplaces doesn't use up a unit per listing.

1. You set an item's **Available** count, for example 8.
2. Every marketplace you list it on shows 8. Some marketplaces can only show one at a time; see below.
3. A sale anywhere drops the count to 7, and Crossly updates the other marketplaces.
4. When the count reaches 0, Crossly delists the item everywhere so you can't oversell. See [Auto-delist](https://crossly.net/guides/auto-delist).

### Marketplaces that hold a count vs one at a time

Marketplaces handle quantity differently, and Crossly adapts to each one:

| How it works | Marketplaces | What Crossly does |
| --- | --- | --- |
| **Shows a live count** | eBay, Etsy, Shopify, Poshmark, Whatnot, Depop, the Crossly marketplace, Lightspeed Retail (R-Series and X-Series) | Sends the real available number and updates it after every sale or stock change. |
| **One at a time** | Facebook Marketplace, Mercari, Grailed, Vinted, Vestiaire Collective, Curtsy, OfferUp and any other marketplace not listed above | Lists one unit. When it sells and you still have stock, Crossly automatically puts up a fresh listing there. |

If you sell in a shop on a Lightspeed register, connect it like a marketplace. Crossly keeps the count at one shop or outlet you choose (**Sync stock at** on the Lightspeed connection), a sale at the till comes down from your stock and delists the item elsewhere when it sells out, and stock you receive or count at the register is added or taken off as a change, so a counter sale is never counted twice.

You don't need to manage this yourself. Whenever you change stock, the confirmation dialog shows which of your marketplaces get the new count and which relist on their next sale.

:::hint{style="info" title="Imports respect real counts"}
When you import listings, only the marketplaces that show a live count are used to work out stock. If two of them disagree, Crossly takes the lower number and tells you. See [Bulk import](https://crossly.net/guides/inventory-bulk-import#what-happens-to-stock-on-import).
:::

## Changing stock by hand

Open the item from **Inventory**, use **−** and **+** on the Stock card, then click **Save stock**. If the item is live anywhere, Crossly asks once:

- **Update marketplaces to N?** lists the marketplaces under **Get the new count (N)** and **Relist on next sale**. Click **Update to N** to push the new count, or **Not now — inventory only** to change Crossly's number without touching live listings.
- **Set stock to 0?** appears when you set the count to zero. **Delist everywhere** takes the item down on every marketplace. **Not now — inventory only** leaves the listings up.

To change many items at once, select them on **Inventory** and use **Stock** in the toolbar: **Set to**, **Add** or **Subtract**. Live listings update to match, and anything that drops to 0 is delisted.

:::hint{style="warning" title="'Inventory only' can leave a marketplace out of step"}
If you choose **Not now — inventory only**, your marketplaces keep showing the old number. Use it only when you'll update them some other way. If a marketplace's count drifts from Crossly's, a **Quantity** warning appears on the item page with **Retry sync**.
:::

## Restocking

When an item that sold out is back in stock, Crossly brings its listings back:

- **eBay, Etsy, Shopify and Whatnot** come back automatically, as the same listing with the same link. On eBay, a sold-out listing stays in place and comes back with its watchers and history, without using up another listing from your monthly allowance.
- **Every other marketplace** needs a brand-new listing. With **Republish automatically** on (Settings → Channels, the default), Crossly relists it there by itself. Turn it off and Crossly asks first: the item's page shows **Back in stock** with **Republish**. Choose the marketplaces, or **Select all**, then click **Republish to N platforms**.

Crossly only republishes automatically where the listing came down because the item sold out or sold elsewhere. Listings you ended yourself are never relisted without asking; they wait on the item's page.

## Per-channel controls (Settings → Channels)

Go to **Settings → Channels**. Under **Channel inventory** there's one card for each connected channel. A card may show **Slot 2** (or higher) for a second account, **Disconnected**, or **Default**. If you haven't connected anything yet, connect a marketplace under **Settings → Platforms** first.

:::stepper
::step{title="Choose whether Crossly manages the count"}
**Sync quantity to this channel** is on by default. Turn it off and Crossly never changes the count on this channel. Selling out still ends the listing there.
::
::step{title="Set a cap (optional)"}
**Quantity cap** means "show at most this many". Leave it blank to show your real stock. Use it to make stock look scarcer, or to stop one marketplace selling through everything.
::
::step{title="Set a buffer (optional)"}
**Buffer (hold back)** keeps that many units off this channel as a reserve, for example for your own shop or in-person sales.
::
::step{title="Choose what happens at sell-out"}
Under **When it sells out here**, pick one of:

- **End the listing** (default, available everywhere).
- **Keep it up at quantity 0**, on eBay and Shopify. The listing stays up as sold out and comes back as the same listing when you restock.
- **Delete the listing**, on Whatnot.

If a marketplace only supports ending, the card says so.
::
::step{title="Exclude categories (optional)"}
Under **Never sync these categories**, type category names separated by commas, for example "Electronics, Trading Cards". Crossly stops managing the count for listings in those categories on this channel. The card also counts listing and set exclusions you've set elsewhere.
::
::step{title="Save"}
Click **Save**. To undo everything on a card, click the reset icon (**Reset to defaults**).
::
:::

### How cap and buffer combine

Crossly takes off the buffer first, then applies the cap, and never shows less than zero:

| Real stock | Buffer | Cap | Channel shows |
| --- | --- | --- | --- |
| 10 | 2 | 5 | 5 |
| 4 | 2 | 5 | 2 |
| 2 | 2 | none | 0, so the listing comes down |
| 10 | 0 | none | 10 |

When you **publish** a new listing to a channel, Crossly always lists at least 1, even if the buffer would hold everything back. A listing taken down because the buffer is holding back the last units comes back through the normal restock flow once you have more stock.

:::hint{style="success" title="Selling out always ends listings"}
Turning off sync, or excluding a category, stops Crossly managing that channel's count. It never stops Crossly ending listings when the item has really sold out. A channel you've told Crossly to leave alone still can't sell stock you no longer have.
:::

## Channel price rules

Channel price rules price each marketplace from your main listing price, so you can cover a higher fee on one marketplace or round prices automatically. Go to **Settings → Channels**, find **Channel price rules** under the channel cards, and click **Add rule**.

| Field | What it does |
| --- | --- |
| **Marketplace** | The marketplace the rule applies to. |
| **Account** | **All accounts**, or one account (Account 1–5). |
| **Category (optional)** | Applies only to listings in this category and below it, for example `Women > Shoes`. |
| **Markup / markdown %** | For example `10` to add 10%, or `-5` to take off 5%. |
| **Fixed amount** | Added after the percentage, for example `2.50`. |
| **Price ending** | **No rounding**, **Up to .99**, **Up to .95** or **Up to a whole number**. |
| **List in currency** | **The listing's own currency**, or a currency to convert into at the daily exchange rate. |
| **Exchange-rate buffer %** | Appears when you convert. Adds a margin against exchange-rate swings. |
| **Minimum price** / **Maximum price** | A floor and a ceiling. |

Crossly applies the steps in this order: convert the currency (with buffer), apply the percentage, add the fixed amount, round up, then apply the maximum and minimum. Amounts are in the marketplace's currency. Click **Save rule**.

Each saved rule shows a one-line summary, an on/off switch and **Delete rule**. Rules apply whenever Crossly publishes a listing or updates its main price. The listing form shows each marketplace tab's price after the rule.

:::hint{style="success" kind="tip" title="Your own price wins"}
A price you type on a listing's marketplace tab always overrides the rule for that listing. Use rules for the general case and type a price for the exceptions. For more pricing options, see [Pricing tools](https://crossly.net/guides/pricing-tools).
:::

## Match my own lower prices (Crossly marketplace)

**Crossly Hub → Storefront → Checkout → Match my own lower prices** is on by default, and set per store. If an item is cheaper on another marketplace you sell on, Crossly sells it at that lower price on the Crossly marketplace, and buyers there see "Lowest price anywhere". Only dollar-priced listings are compared.

Turn it off if you price one marketplace low on purpose, for example during a promotion there, and want the Crossly marketplace to keep its own price.

## FAQ

:::expandablegroup
:::expandable{title="I listed 5 of something on eBay and Mercari. Why does Mercari show 1?"}
Mercari only sells one at a time. Crossly lists one there and puts up a fresh listing after each sale while you still have stock. eBay shows all 5.
:::

:::expandable{title="Will listing on more marketplaces reduce my stock?"}
No. Every marketplace shows the same real stock. Stock only drops when something sells, or when you change it.
:::

:::expandable{title="Can I keep 2 units for my own website and let marketplaces sell the rest?"}
Yes. Set **Buffer (hold back)** to 2 on each marketplace channel in **Settings → Channels**. Your own store's channel keeps showing the full count.
:::

:::expandable{title="Why didn't my eBay listing end when it sold out?"}
Check **When it sells out here** for that eBay channel. With **Keep it up at quantity 0**, the listing stays up as sold out and comes back when you restock.
:::

:::expandable{title="I changed a marketplace's quantity on the marketplace itself. What happens?"}
Crossly treats its own stock count as the truth. If it notices the marketplace showing a different number, the item page shows a **Quantity** warning. Click **Retry sync** to put Crossly's number back, or change the count in Crossly.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Inventory basics" href="/guides/inventory-model" icon="package"} Items, the Stock card and SKUs.
::card{title="Auto-delist" href="/guides/auto-delist" icon="refresh-cw"} How listings come down when something sells.
::card{title="Sale detection" href="/guides/sale-detection" icon="bell"} How Crossly spots sales on each marketplace.
::card{title="Pricing tools" href="/guides/pricing-tools" icon="dollar-sign"} Bulk repricing and price suggestions.
:::

---

<sub>Source: [https://crossly.net/guides/multi-quantity-and-channels](https://crossly.net/guides/multi-quantity-and-channels). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
