<!-- Synced from https://crossly.net/guides/auto-delist.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Auto-delist

> Read this page on crossly.net: **[crossly.net/guides/auto-delist](https://crossly.net/guides/auto-delist)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

If the same item is listed on five marketplaces, the moment it sells on one of them the other four are a problem: another buyer can pay for something you no longer have. Auto-delist is Crossly's answer. As soon as a sale is recorded, Crossly ends the item's other listings for you, on every marketplace, without you opening any of them.

Auto-delist is always on. There is no switch to turn it off, because an item that has sold should never stay buyable.

## What happens after a sale

:::stepper
::step{title="The sale is recorded"}
Crossly learns about the sale (see [Sale detection](https://crossly.net/guides/sale-detection)) and lowers your stock.
::
::step{title="Crossly checks what you can still sell"}
For every inventory item the sale used, Crossly works out how many more you could still fulfil. If the answer is zero, every listing that uses that item has to come down. If you still have stock, the other listings stay up and their quantities are updated instead.
::
::step{title="Delists go out to every other marketplace"}
Each marketplace gets its own delist, so a slow or failing marketplace never holds up the others. Delists after a sale jump ahead of routine work such as sharing or stats syncing.
::
::step{title="The marketplace confirms"}
Each listing shows as ended once its marketplace confirms it is down.
::
:::

### Bundles and kits

Crossly delists by what you can actually still make, not just by the listing that sold. If a "6-pack" listing sells and uses six of an item, any other listing that needs those items (say a "2-pack" of the same thing) comes down too if there aren't enough left to fill it.

### Items with quantity

When you sell one of several, nothing is delisted. Instead, Crossly updates the quantity on your other marketplaces. On marketplaces that only hold single items, the sold listing ends and Crossly publishes a fresh one there while you still have stock. See [Sale detection](https://crossly.net/guides/sale-detection#items-with-more-than-one-in-stock).

### Manual sales count too

A sale you enter yourself with **Record Sale** on an inventory item runs auto-delist in exactly the same way.

## How fast is it?

Marketplaces with an official connection (eBay, Etsy, Shopify, Amazon, Walmart and the like) usually confirm within seconds to a few minutes. Marketplaces connected through the browser extension (Poshmark, Mercari, Depop and the like) are delisted from Crossly's servers the moment the sale is recorded, and you don't need a browser tab open. How quickly a marketplace then shows the listing as gone varies by marketplace.

The biggest delay is usually not the delist itself but how quickly the sale was detected. Marketplaces that notify Crossly instantly (eBay, Shopify) give you the shortest window.

## When a listing doesn't come down

Sometimes a marketplace refuses a delist, most often because the account's session has expired. Crossly never hides this. Wherever that listing's marketplaces are shown (the listings grid, the item page and the order page), you'll see a line such as:

- **Still live on Mercari — delist failed: reconnect Mercari**: the session expired. Reconnect the account and Crossly re-sends the delist automatically, so you don't have to.
- **Still live on Depop — delist failed: Depop account not connected**: the account that holds the listing isn't connected to Crossly any more.
- **Still live on eBay — delist failed:** followed by the marketplace's own reason.
- **Still live on Poshmark — delist pending**: the delist has been sent and is waiting for confirmation.
- **Still live on Grailed — not delisted**: the item has sold or run out but this listing is still up and no delist has been sent yet.

You don't have to catch every one of these yourself. About once an hour Crossly looks for sold items that are still live somewhere with no delist on record and sends the delist. If that marketplace's account needs reconnecting, Crossly records it as **delist failed: reconnect …** and sends it again the moment you reconnect.

Next to each line is a **Retry delist** (or **Delist**) button. Clicking it re-sends the delist; you'll see **Delist re-sent to …** and the line clears once the marketplace confirms.

:::hint{style="warning" title="Check the Sold but Still Live filter"}
In **Listings**, open the filters and turn on **Sold but Still Live** under **Issues to surface**. It lists every sold item that is still buyable somewhere because a delist failed, is pending or never ran. The Crossly seller app shows the same lines under each listing, with a **Sold, still live** filter. Make it part of your daily routine if you sell on many marketplaces.
:::

### If the delist keeps failing

1. Go to **Settings → Platforms**. Accounts that need reconnecting are listed at the top with a **Reconnect** button.
2. Click **Retry delist** again.
3. If the marketplace's own reason says the listing is already gone or can't be changed, end it on the marketplace directly. Crossly picks up the change on its next status check.

## Unmatched sales and auto-delist

If a sale arrives for a listing Crossly didn't recognise, Crossly records it as an **Unmatched sale.** Until you click **Link to listing** and pick the right Crossly listing, that listing isn't marked sold, so its other marketplaces stay live. Link unmatched sales as soon as you see them. See [Sale detection](https://crossly.net/guides/sale-detection#linking-an-unmatched-sale).

## When stock comes back

If you restock an item that sold out (for example a return goes back on the shelf, or you add quantity), eBay, Etsy, Shopify and Whatnot listings come back in place automatically. Other marketplaces need a new listing. With **Republish automatically when stock returns** on for an account (the default; it's in the account's settings on **Settings → Platforms**), Crossly relists it there by itself. Turn it off and Crossly asks first: **Inventory** shows **Waiting for you (N)** with **Review**, and a **Back in stock** card on the item's page offers **Republish**; tick the marketplaces you want (**Select all** is there too) and confirm, or **Dismiss** it. Listings you ended yourself are never republished automatically; they show on that card instead.

## Related settings

- **Settings → Detected events → Delete listings with their inventory item**: when you delete an inventory item, Crossly offers to end its live listings on every marketplace first. Off by default; the delete always asks you to confirm and shows how many listings will end on each marketplace.
- **Automations → Templates → After a sale, bump similar brand+category listings**: see [Smart actions](https://crossly.net/guides/smart-actions).

## FAQ

:::expandablegroup
:::expandable{title="Can I keep an item live on one marketplace after it sells?"}
Not for the same unit. If you have more stock, raise the quantity on the inventory item and the listings stay up with the new count.
:::

:::expandable{title="I relisted the item by hand on a marketplace. Will Crossly take it down too?"}
Only listings Crossly knows about. A listing you created directly on a marketplace is unknown to Crossly until you import it, so import your marketplace listings (see [Bulk import](https://crossly.net/guides/inventory-bulk-import)) to bring them under auto-delist.
:::
:::

## Related

- [Sale detection](https://crossly.net/guides/sale-detection)
- [Orders and fulfillment](https://crossly.net/guides/orders-and-shipping)
- [Browser extension](https://crossly.net/guides/browser-extension): keeping extension-connected accounts signed in

---

<sub>Source: [https://crossly.net/guides/auto-delist](https://crossly.net/guides/auto-delist). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
