<!-- Synced from https://crossly.net/guides/offerup.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# OfferUp

> Read this page on crossly.net: **[crossly.net/guides/offerup](https://crossly.net/guides/offerup)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

OfferUp is a US local marketplace: buyers search near them, chat, make offers and usually meet up. It's strong for furniture, electronics, tools, sporting goods and anything bulky.

OfferUp is **live** in Crossly and connects through the Crossly browser extension with your OfferUp login. Once connected, publishing, edits, delisting and sale checks run on Crossly's servers.

## At a glance

|  | OfferUp in Crossly |
| --- | --- |
| How it connects | Browser extension, using your logged-in OfferUp session |
| Listings | Create, edit, delist |
| Sale detection | Checked about every 30 minutes; other marketplaces are delisted automatically |
| Orders | Cancel a shipped order from Crossly; buyer address fetched |
| Offers | Handled in OfferUp (offers arrive in chats) |
| Inbox | OfferUp chats sync into your Crossly inbox, and you can reply |
| Delivery | Local pickup. Shipping: see the note below |
| Video | Not sent |
| Vacation mode | Not available on OfferUp |
| Fee estimate | 12.9% on shipped items (local cash sales carry no OfferUp fee) |

## Connect OfferUp

:::stepper
::step{title="Get the extension ready"}
Install and sign in to the Crossly browser extension on a desktop Chrome-based browser ([Browser extension](https://crossly.net/guides/browser-extension)).
::
::step{title="Connect"}
Go to **Settings → Platforms**, find **OfferUp** and click **Connect**.
::
::step{title="Sign in"}
Log in to OfferUp in the tab the extension opens. The card turns **Connected**.
::
::step{title="Set your defaults"}
Click the cog on your OfferUp account to open **Local pickup default**: turn on **Allow local pickup on this platform**, set a **Default radius (miles)**, and decide **Default fulfillment** with **Also offer shipping on OfferUp** (off means every new OfferUp listing is pickup only).
::
:::

Extra OfferUp accounts: **+ → Add a different OfferUp account**. A second account needs its own connection address: your plan includes 1 on Free and Starter, 3 on Pro, 5 on Business and 10 on Scale, and each extra is $5/month, confirmed first.

## Listing on OfferUp

Open the **OfferUp** tab. Required: **Condition** and **Price**. OfferUp never asks for a package weight.

- **Category**: pick OfferUp's category at up to three levels. If you leave it empty, Crossly suggests one from your title and shows that it was matched automatically.
- **Category attributes**: many OfferUp categories have required attributes (brand, model, size and so on). Crossly fills them from your main form where it can, and marks any that will still be blank at publish as required, so you only fill the gaps. Setting one attribute yourself replaces just that attribute, not the rest.
- **Local pickup**, **Shipping** and **Buy It Now** checkboxes.
- **Accepting offers** follows the main form's best-offer setting.
- **Location**: OfferUp places the listing on its map from your item-location ZIP. Your account's public location is shown for reference, and there's an optional **ZIP override** if this item is somewhere else.

:::hint{style="warning" title="Shipping on OfferUp publishes as local pickup only for now"}
OfferUp needs a package size before it will accept a shipped listing, and Crossly can't send one yet. If you tick **Shipping**, the tab says so: "this will publish as local pickup only". Turn on shipping in the OfferUp app after publishing if you want it.
:::

## Sales, offers and messages

- **Sales.** Crossly checks OfferUp about every 30 minutes. Many OfferUp sales happen in person and never register as a sale on OfferUp, so when you sell locally, **delist the item in Crossly** so it comes down from OfferUp and every other marketplace it's on, and update the inventory item so your stock stays right ([Managing listings](https://crossly.net/guides/managing-listings)).
- **Offers** are answered in OfferUp; offer chats show up in your synced conversations.
- **Messages** sync into the [Unified inbox](https://crossly.net/guides/unified-inbox).
- **Cancelling** a shipped OfferUp order is available from the order page.
- **Relisting** refreshes an item's position in local search ([Relisting and refreshing](https://crossly.net/guides/relisting-and-refreshing)).

## Troubleshooting

:::expandablegroup
:::expandable{title="OfferUp rejected the listing"}
Usually a required category attribute is blank. Open the OfferUp tab, fill the attributes marked required, and publish again ([Fixing failed listings](https://crossly.net/guides/fixing-failed-listings)).
:::

:::expandable{title="The listing shows in the wrong place on the map"}
Check the item-location ZIP on the main form, or set the **ZIP override** in the OfferUp tab.
:::

:::expandable{title="I ticked Shipping but it's pickup only"}
That's the shipping limitation above.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Facebook Marketplace" href="/guides/facebook" icon="map-pin"} The other big local marketplace.
::card{title="Sale modes" href="/guides/sale-modes" icon="tag"} Local pickup, best offer and more.
::card{title="Unified inbox" href="/guides/unified-inbox" icon="inbox"} Every buyer chat in one place.
::card{title="Browser-connected marketplaces" href="/guides/cookie-platforms" icon="plug"} How extension connections work.
:::

---

<sub>Source: [https://crossly.net/guides/offerup](https://crossly.net/guides/offerup). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
