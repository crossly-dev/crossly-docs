<!-- Synced from https://crossly.net/guides/mercari.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Mercari

> Read this page on crossly.net: **[crossly.net/guides/mercari](https://crossly.net/guides/mercari)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Mercari is a general resale marketplace in the US (and Japan). Almost anything sells there, from clothes and sneakers to electronics and home goods, and buyers expect a prepaid shipping label chosen by weight. It's one of the best "second marketplaces" to add next to Poshmark or eBay.

Mercari is **live** in Crossly. It connects through the Crossly browser extension with your own Mercari login; publishing, edits, delisting and sale checks then run on Crossly's servers, with no tab needing to stay open.

## At a glance

|  | Mercari in Crossly |
| --- | --- |
| How it connects | Browser extension, using your logged-in Mercari session |
| Regions | United States (mercari.com) and Japan (jp.mercari.com) |
| Listings | Create, edit, delist. Relist through the **Auto-relist (delist + republish to refresh)** automation |
| Sale detection | Checked about every 30 minutes; other marketplaces are delisted automatically |
| Orders | Crossly reads the buyer's address. Tracking, cancelling and order messages are done in Mercari |
| Offers | Offers are visible in Crossly; you answer them in Mercari |
| Inbox | Mercari conversations appear in your Crossly inbox, and you can reply from Crossly |
| Shipping | Mercari prepaid label (auto or a specific carrier) or ship on your own |
| Local pickup | Supported |
| Bundles | Native Mercari bundles are supported |
| Video | Not sent: Mercari listings go out with photos only |
| Vacation mode | Supported |
| Fee estimate | 10% |

The fee estimate feeds profit figures in Analytics; Mercari's actual fees on an order can differ.

## Connect Mercari

:::stepper
::step{title="Install and sign in to the extension"}
Install the Crossly browser extension on a desktop Chrome-based browser and sign in to it. See [Browser extension](https://crossly.net/guides/browser-extension).
::
::step{title="Sign in to Mercari in the same browser"}
Make sure you're signed in to Mercari as a member in that browser. A browser that has only visited Mercari without signing in holds a "guest" session, which Crossly can't use.
::
::step{title="Connect from Settings"}
Go to **Settings → Platforms**, find **Mercari** and click **Connect**. Pick **United States** or **Japan** when asked.
::
::step{title="Finish sign-in"}
If Mercari asks you to log in, do so in the tab the extension opens. The card flips to **Connected**.
::
::step{title="Import history"}
Answer **How far back should we import?** (None, 30 days, 90 days, 1 year or All time) to bring in past sales.
::
:::

Extra Mercari accounts are added with the **+** button on the card (**Add a different Mercari account**); the same menu has **Sign in again to an existing account** for a session that expired. Each account gets its own connection address. Your plan includes 1 address on Free and Starter, 3 on Pro, 5 on Business and 10 on Scale, shared by all your browser-connected marketplaces in the same country; extras are $5/month each, and you confirm (**Continue for $5/mo**) before anything is charged.

On a phone the Mercari card shows **Connect on desktop**: connecting needs the extension, so use a desktop browser. (Connecting from the Crossly seller app is coming soon.)

## Listing on Mercari

Open the **Mercari** tab on the listing form. Required before publishing:

- **Mercari category**: pick category, subcategory and the detail level (**Select category → Select subcategory → Select detail**). Crossly loads Mercari's live category tree.
- **Size**, where the category has sizes
- **Condition**
- **Price**
- **Who pays shipping**: set once on the main form; it applies to Mercari as either free shipping (you pay) or buyer-paid
- **Weight** in Package details, only when you use Mercari's **Auto** prepaid label (see below)

### Choosing shipping

The **Shipping** dropdown mirrors Mercari's own choice:

- **Mercari prepaid label — Auto (picks by weight)**: Mercari picks the carrier and service from the package weight. This is the default.
- **A specific carrier and service**: once the listing has a category and a package weight, Crossly loads the live list of Mercari's shipping options with their price and delivery estimate ("• live from Mercari"). Add package dimensions in Package details to unlock UPS and FedEx ground options.
- **Ship on your own (you provide the label)**: you buy postage yourself.

A package weight is required only for **Auto**, because Mercari picks the label from it. Picking a specific carrier and service, or **Ship on your own**, publishes without one; Crossly's pre-flight tells you which of the three gets you past a missing weight.

**Ship-from ZIP** is optional. Leave it blank and Crossly uses the default address saved in your Mercari account.

### Local pickup

Mercari is one of the marketplaces where local pickup can be offered. Set a default once in **Settings → Platforms → Mercari → cog → Local pickup default** (**Allow local pickup on this platform**, plus a **Default radius (miles)**), and override it per listing on the form.

## Sales, orders and shipping

Crossly checks Mercari for sales about every 30 minutes. A sale marks the item sold, reduces its quantity and delists it everywhere else ([Auto-delist](https://crossly.net/guides/auto-delist)). Crossly also fetches the buyer's shipping address onto the order.

Some order steps still happen inside Mercari: printing Mercari's prepaid label, adding tracking, cancelling an order and order-level messages. Crossly doesn't do those on Mercari yet, and won't show buttons that would fail.

## Offers, messages and closet chores

- **Offers.** Mercari sends offers as messages in chat. Crossly picks them up, so you can see them alongside your other offers, but you accept, decline or counter them in Mercari.
- **Messages.** Mercari conversations sync into the [Unified inbox](https://crossly.net/guides/unified-inbox) about every 30 minutes, and replies you send from Crossly go out as Mercari messages.
- **Relisting.** Mercari favours fresh listings, so Crossly suggests relisting stale ones. Use **Auto-relist (delist + republish to refresh)** in [Automation rules](https://crossly.net/guides/automation-rules) or the relist action on the listing. See [Relisting and refreshing](https://crossly.net/guides/relisting-and-refreshing).
- **Vacation mode** for Mercari can be turned on from Crossly ([Vacation mode](https://crossly.net/guides/vacation-mode)).
- **Field rules** in the account cog rewrite titles, descriptions or attributes for Mercari only.
- **No dropshipping.** Mercari doesn't allow items shipped straight from a supplier, so Crossly won't publish an inventory item that has a supplier source to Mercari.

## Troubleshooting

:::expandablegroup
:::expandable{title="Mercari shows Connected but nothing publishes"}
Most often the browser that synced was signed out of Mercari, so it held a guest session. Sign in to Mercari in that browser, then **Reconnect** the account on the Mercari card.
:::

:::expandable{title="Mercari rejected the listing with a generic validation error"}
Check the category goes all the way to the detail level, that the size is one Mercari offers for that category, and that a weight is set if you use the Auto prepaid label. If you picked a specific carrier, make sure it's still offered for the weight. See [Fixing failed listings](https://crossly.net/guides/fixing-failed-listings).
:::

:::expandable{title="I don't see UPS or FedEx in the shipping list"}
Those options need package dimensions. Add length, width and height in Package details.
:::

:::expandable{title="Why can't I add tracking to a Mercari order from Crossly?"}
That action isn't available for Mercari in Crossly yet. Add tracking in Mercari, which is also where its prepaid labels live.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Crossposting" href="/guides/crossposting" icon="share-2"} One listing, many marketplaces.
::card{title="Poshmark" href="/guides/poshmark" icon="shopping-cart"} Mercari's closest neighbour for fashion.
::card{title="Sale detection" href="/guides/sale-detection" icon="bell"} How Crossly notices a sale.
::card{title="Browser-connected marketplaces" href="/guides/cookie-platforms" icon="plug"} How extension connections work.
:::

---

<sub>Source: [https://crossly.net/guides/mercari](https://crossly.net/guides/mercari). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
