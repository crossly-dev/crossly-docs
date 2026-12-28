<!-- Synced from https://crossly.net/guides/grailed.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Grailed

> Read this page on crossly.net: **[crossly.net/guides/grailed](https://crossly.net/guides/grailed)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Grailed is the marketplace for menswear, streetwear and designer fashion. Buyers search by designer first, so the designer field matters more here than anywhere else, and Grailed enforces a few rules (closed style lists, one-way price drops) that catch sellers out.

Grailed is **live** in Crossly and connects through the Crossly browser extension with your own Grailed login. Publishing, edits, delisting and sale checks run on Crossly's servers once you're connected.

## At a glance

|  | Grailed in Crossly |
| --- | --- |
| How it connects | Browser extension, using your logged-in Grailed session |
| Listings | Create, edit (with Grailed's price rule), delist. Relist through **Auto-relist** |
| Sale detection | Checked about every 30 minutes; other marketplaces are delisted automatically |
| Orders | Buyer address is fetched; tracking can be added from Crossly |
| Offers | Send a buyer an offer from the Grailed conversation in your Crossly inbox; Grailed's own **Auto-decline below ($)** floor can be set per listing |
| Inbox | Grailed messages sync into your Crossly inbox, and you can reply |
| Shipping | You ship; set shipping zones and a ship-from address per listing |
| Video | Not sent |
| Vacation mode | Supported |
| Fee estimate | 9% plus payment processing |

The fee estimate is used for profit figures only; Grailed's real fees appear on the sale.

## Connect Grailed

:::stepper
::step{title="Get the extension ready"}
Install and sign in to the Crossly browser extension on a desktop Chrome-based browser ([Browser extension](https://crossly.net/guides/browser-extension)).
::
::step{title="Connect from Settings"}
Go to **Settings → Platforms**, find **Grailed** and click **Connect**.
::
::step{title="Sign in to Grailed"}
Log in to Grailed in the tab the extension opens. The card turns **Connected**.
::
::step{title="Import history"}
Choose how far back to import your sales (**None** to **All time**).
::
:::

Extra Grailed accounts are added with **+ → Add a different Grailed account**. A second account needs its own connection address: your plan includes 1 on Free and Starter, 3 on Pro, 5 on Business and 10 on Scale, and each extra is $5/month, confirmed before you're charged.

## Listing on Grailed

Open the **Grailed** tab. Required before publishing:

- **Department** and **Category** / **Subcategory** from Grailed's own tree
- **Designer**: search Grailed's designer list ("Type to search Grailed designers…"). If Crossly can match your brand to a Grailed designer it does so automatically; otherwise pick one, or the listing goes out under a generic designer and buyers won't find it.
- **Condition**
- **Size** from Grailed's sizes for that category
- **Price**

Grailed doesn't need a package weight: shipping is a flat price per zone and you buy your own label.

Optional fields worth filling:

- **Styles (pick a few)**: Grailed only accepts styles from its own list, so Crossly offers exactly those.
- **Retail price / MSRP ($)** and **Country of origin**, which default to the values on your main form.
- **Auto-decline below ($)**: Grailed declines offers under this amount for you.
- **Shipping zones**: where you ship and what each zone costs.
- **Ship from / return address**: leave as **Default (your account's default address)** or choose another saved address. Grailed needs a ship-from address on every listing, so make sure at least one is saved on your Grailed account.

Fields left as **Inherit from master** use the value from the main form.

### Exact sizes on menswear

Grailed allows an exact size on some categories but refuses it on menswear. Crossly only offers exact sizes where Grailed's category supports them, so you won't hit that rejection.

## Grailed's one-way price rule

Once a Grailed listing has had a price drop, **Grailed won't let that listing's price go back up**. This is Grailed's rule and nothing lifts it. If you raise the price in Crossly after a drop, the Grailed update fails and Crossly explains why, with the two real options:

1. Match the lower live price, or
2. Delist and relist on Grailed (a new listing starts with no price history).

Keep this in mind before running price-drop automations on Grailed. See [Pricing tools](https://crossly.net/guides/pricing-tools).

## Sales, orders and shipping

Crossly checks Grailed for sales about every 30 minutes, marks the item sold and delists it everywhere else ([Auto-delist](https://crossly.net/guides/auto-delist)). The buyer's address and avatar come onto the order, and you can add tracking from the order page. You ship Grailed orders yourself; Grailed doesn't issue a prepaid label.

## Messages and more

- **Messages** sync into the [Unified inbox](https://crossly.net/guides/unified-inbox) and replies go back to Grailed.
- **Offers from the inbox.** In a Grailed conversation, **Send offer** makes the buyer an offer on the item the thread is about. The amount must be below the listing price and in whole dollars. Offers show in the thread with their status, which updates as the buyer accepts or declines.
- **Relisting** refreshes Grailed listings and also clears the one-way price rule ([Relisting and refreshing](https://crossly.net/guides/relisting-and-refreshing)).
- **Vacation mode** works on Grailed ([Vacation mode](https://crossly.net/guides/vacation-mode)).
- **Field rules** (account cog) rewrite titles or attributes for Grailed only.

## Troubleshooting

:::expandablegroup
:::expandable{title="My listing shows designer \"Other\""}
The brand on the form didn't match a Grailed designer. Open the Grailed tab, pick the designer from the search, and save to update the live listing.
:::

:::expandable{title="Price update failed with \"Price cannot be increased after a price drop\""}
That's Grailed's one-way price rule above. Match the live price, or delist and relist.
:::

:::expandable{title="Grailed rejected a style or colour"}
Grailed only accepts values from its own lists. Re-pick from the options in the Grailed tab.
:::

:::expandable{title="The card asks me to Reconnect"}
Your Grailed session ended. Click **Reconnect** and sign in again; the account keeps its slot.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Depop" href="/guides/depop" icon="shopping-cart"} Streetwear and vintage for younger buyers.
::card{title="Vestiaire Collective" href="/guides/vestiaire" icon="shopping-cart"} Authenticated luxury fashion.
::card{title="Categories and sizes" href="/guides/categories-and-sizes" icon="list"} How Crossly maps categories and sizes.
::card{title="Relisting and refreshing" href="/guides/relisting-and-refreshing" icon="repeat"} When and how to relist.
:::

---

<sub>Source: [https://crossly.net/guides/grailed](https://crossly.net/guides/grailed). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
