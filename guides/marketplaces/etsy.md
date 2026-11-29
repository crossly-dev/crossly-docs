<!-- Synced from https://crossly.net/guides/etsy.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Etsy

> Read this page on crossly.net: **[crossly.net/guides/etsy](https://crossly.net/guides/etsy)**, the always-current version.

Etsy is the marketplace for handmade goods, vintage items (20 years or older) and craft supplies. Buyers trust its categories and attributes, and Etsy charges a small fee every time a listing is created or renewed, which matters when you crosspost.

Etsy connects through Etsy's official API. It is currently **by request**: Crossly's Etsy app is waiting on Etsy's review. You can either request access, or connect today with an Etsy app registered to your own shop (Etsy approves those automatically).

## At a glance

|  | Etsy in Crossly |
| --- | --- |
| How it connects | Sign in with Etsy (official authorization), via Crossly's app when available or your own Etsy app |
| Status | By request, or connect now with **Use my own app** |
| Listings | Create, edit, end, reactivate in place |
| Sale detection | Checked about every 5 minutes |
| Orders | Add tracking, cancel (Etsy cancels by refunding), refund, message the buyer |
| Shipping labels | Crossly Shipping labels, or buy postage in Etsy |
| Video | Sent with the listing |
| Fee estimate | 6.5% + $0.20 listing fee |

## Connect Etsy

The Etsy card in **Settings → Platforms** shows either **Connect** (Etsy access is open for your account) or **Request** with a **Use my own app** link.

### Option 1: Request access

Click **Request**, then **Request access**. Crossly's team gets back to you within one business day.

### Option 2: Use your own Etsy app (works today)

:::stepper
::step{title="Register an app on Etsy"}
Go to Etsy's developer page (etsy.com/developers/your-apps) and register an app for your shop. Etsy's Seller App tier is approved automatically and only covers your own shop.
::
::step{title="Open Use my own app"}
On the Etsy card, click **Use my own app**. The **Register an app** link takes you to Etsy's developer page. Paste the app's **Keystring** as **App ID / client ID** and its **Shared Secret** as **App secret**. They're stored encrypted and never shown again.
::
::step{title="Connect"}
You'll see "Credentials saved — Now hit Connect on Etsy to authorize your app." Click **Connect**, approve on Etsy, and you're back in Crossly.
::
::step{title="Import history"}
Choose how far back to import (**None** to **All time**).
::
:::

To stop using your own app, open **Use my own app** and click **Remove**. Any connection made with that app is disconnected.

## Listing on Etsy

Open the **Etsy** tab. Required:

- **Category** (Etsy taxonomy): **Select category → Select subcategory → Select sub-subcategory**
- **Who Made It?**: **I did**, **A member of my shop** or **Another company or person**
- **When Was It Made?**: **Made to Order** or a date range (2020-2026, 2010-2019, 2004-2009, Before 2004, 1990s, 1980s, 1970s, Before 1970). Vintage must be 20+ years old.
- **Price**

A package weight is optional on Etsy. Crossly sends it when the listing has one, but Etsy publishes without it: the shipping profile Crossly creates for the listing is a flat price from your Crossly shipping policy, shipped from the country on your seller address.

Optional:

- **Is this a craft supply?** Choose **Yes — it's a craft supply** or **No — it's a finished item** (default no).
- **Auto-renew on expiry**: Etsy listings expire after a set period. **On — auto-relist** renews automatically, and Etsy charges a fresh listing fee each renewal. **Off — manual relist** lets it expire.
- **Recipients**: who the item is for (women, men, kids…).

Videos added to the listing are sent to Etsy.

**Dropshipping isn't allowed on Etsy.** If an item is recorded as sourced from a supplier who ships to the buyer (an item from a dropshipping app), Crossly won't publish it to Etsy.

## Keeping fees in check

Every Etsy listing, renewal and multi-quantity sale costs a listing fee. Crossly shows **Etsy — listing fees this month** in **Settings → Platforms → Etsy → cog**, so you can see what crossposting to Etsy is costing you. Think twice before relisting on Etsy for visibility: unlike Poshmark or Mercari, each relist costs money.

## Sales and orders

Crossly checks Etsy for new orders about every 5 minutes, marks the item sold and delists it everywhere else ([Auto-delist](https://crossly.net/guides/auto-delist)). From the order you can add tracking, refund, message the buyer, and cancel. Etsy has no separate cancel, so cancelling refunds the buyer; Crossly's confirm dialog says so before any money moves.

## Troubleshooting

:::expandablegroup
:::expandable{title="My own app won't authorize"}
Check you pasted the Keystring (not the app name) and the Shared Secret in full. Then click **Connect** again.
:::

:::expandable{title="Etsy rejected the listing"}
Usually **Who Made It?**, **When Was It Made?** or the category is missing, or the item isn't eligible (Etsy only allows handmade, vintage or craft supplies). See [Fixing failed listings](https://crossly.net/guides/fixing-failed-listings).
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Shopify" href="/guides/shopify" icon="layout"} Your own online store.
::card{title="Crossposting" href="/guides/crossposting" icon="share-2"} Publish one listing everywhere.
::card{title="Connecting marketplaces" href="/guides/platform-overview" icon="plug"} Every marketplace and how it connects.
::card{title="Relisting and refreshing" href="/guides/relisting-and-refreshing" icon="repeat"} When relisting pays off.
:::

---

<sub>Source: [https://crossly.net/guides/etsy](https://crossly.net/guides/etsy). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
