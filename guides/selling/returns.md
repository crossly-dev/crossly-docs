<!-- Synced from https://crossly.net/guides/returns.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Returns and disputes

> Read this page on crossly.net: **[crossly.net/guides/returns](https://crossly.net/guides/returns)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Some sales come back. When they do there are two separate things to look after: the **money** (a refund to the buyer) and the **item** (getting it back, checking it and putting it back on sale). Crossly tracks both, and keeps disputes and chargebacks in the same place.

Open **Orders** in the sidebar and click the **Returns** tab (/orders/returns; old links to /returns land here). It has two views: **Returns** (physical returns from buyers) and **Disputes** (chargebacks and cases opened on Crossly marketplace orders, at /orders/returns/disputes).

## Refunds and returns are separate

- A **refund** sends money back to the buyer. You issue it from the order (**Issue refund**). See [Orders and fulfillment](https://crossly.net/guides/orders-and-shipping#refunds).
- A **return** tracks the item's journey back to you and onto your shelf. You start it from the order (**Start return**).

You can have one without the other: a partial refund for a scuffed item that the buyer keeps, or a return you accept before deciding on the refund.

## Starting a return

:::stepper
::step{title="Open the order"}
Find it in **Orders** and open it. **Start return** is available once an order is delivered, completed, refunded or disputed.
::
::step{title="Start the return"}
Click **Start return**. Add a **Reason (optional)** and confirm. You'll see **Return opened.**
::
:::

An order can only have one open return at a time. If you try to start a second, Crossly tells you: **This order already has a return in progress.** The order's **Returns** card shows the return's status, with **Manage** to open it.

Return records are created in Crossly by you. When a marketplace handles a return on its side, start the matching return in Crossly so your stock and records follow.

## Moving a return along

Click a return in **Returns** to open **Return details**. It shows the **Status**, **Sale price**, **Item** and **Reason**, a **Notes** box, and buttons for the next step:

| Status | Next step buttons |
| --- | --- |
| Requested | **Mark in transit**, **Mark received**, **Mark damaged** |
| In transit | **Mark received**, **Mark damaged** |
| Received | **Mark inspected**, **Restock**, **Mark damaged** |
| Inspected | **Restock**, **Mark damaged** |
| Restocked or damaged | Closed |

Use **Notes** for your inspection: condition, photos taken, what was missing. Click **Save notes** to keep them.

### Restocking

When a returned item is fit to sell again:

1. Under **Restock into inventory item**, search by title or SKU and pick the inventory item it goes back into.
2. Click **Restock**.

Crossly adds one to that item's available quantity. If the item had sold out, Crossly republishes it to the marketplaces it came off (or, with **Republish automatically** off, asks first on the item's page). See [Auto-delist](https://crossly.net/guides/auto-delist#when-stock-comes-back). You can also automate this with the trigger **A return is restocked** plus **Cross-post to more platforms**.

If the item came back unsellable, click **Mark damaged**. Nothing goes back into stock.

### Checking it's the same item

For items with serial numbers, the return shows **Unit identity**: what shipped on this order. **Scan or type the serial on the returned item** and Crossly tells you whether it matches. If no serial was recorded before shipping, there's nothing to compare against, and the panel says so. A mismatch is evidence of a swapped return: don't restock it, and raise it with the marketplace.

## Filtering returns

The **Returns** tab filters by **All**, **Open** and **Closed**, and searches by **Order #, buyer, reason…**. The list shows **Status**, **Order**, **Buyer**, **Sale**, **Reason** and **Age**.

## Disputes

### Disputes on marketplace orders

When a buyer opens a case or payment dispute on a marketplace (eBay payment disputes are picked up automatically), the order's status becomes **Disputed** and the order shows a **Dispute** card with the **Reason** and **Case ID**. Respond on the marketplace. You also get a **Dispute opened** notification, and you can automate alerts with the **When a buyer opens a dispute** trigger.

A parcel the carrier reports as returned to sender or undeliverable also moves the order to **Disputed**, so you notice it.

### Disputes on Crossly marketplace orders

The **Disputes** tab lists cases buyers open on orders from the Crossly marketplace. Click one to open it. The page shows the buyer's reason, when it was opened and the date you need to **respond by**, **The buyer's claim** (their description and photos) and a **Timeline** of every message.

Under **Resolve this dispute** you can:

- **Full refund**: the buyer gets everything they paid back and the case closes. They keep the item unless you approve a return instead.
- **Partial refund**: enter an **Amount ($)** and, if you like, a **Note to the buyer**, then **Send offer**. The buyer accepts or rejects it.
- **Accept** the buyer's counter-offer, when they've made one.
- **Approve return**: the buyer gets a prepaid return label.
- **Decline**: write **Why you're declining** (for example, tracking shows it was delivered) and click **Decline with this reason**. Your reason goes to the buyer; if they neither accept it nor withdraw, Crossly reviews the case once the response window passes.

To add evidence without resolving, type in the reply box under **Timeline** and click **Send reply**. Respond before the due date. Once Crossly is reviewing a case, you can still reply and add evidence.

## Evidence that wins disputes

The best evidence is collected before anything goes wrong.

- **Tracking and proof of delivery.** Labels bought with [Crossly Shipping](https://crossly.net/guides/crossly-shipping) record every carrier scan, and the order shows **Carrier delivery evidence** and a **Proof of delivery (PDF)** when the carrier provides one.
- **Packing video.** In the Crossly seller app, film the item going into the box and the label going on. The order's **Evidence** card shows the clip. Film before the parcel ships: a clip made afterwards shows a parcel that has already gone and proves nothing, and Crossly says so.
- **Notes.** Record condition and serial numbers in the order's notes before you ship.

### Seller protections

**Crossly Hub → Storefront → Checkout → Protections** lets you choose extra safeguards for each store's sales. Each one shows what it protects against and what it costs you in sales, because every safeguard turns some buyers away.

**Conditions of sale** (binding, because they're disclosed before purchase):

- **Require a signature on delivery**: the strongest answer to "it never arrived". Adds cost to the label.
- **Only sell to identity-verified buyers**: applies to orders of $500 or more.
- **Ship only to the address that was paid from**: blocks the "reroute then claim it never came" trick.
- **Shorten the return window to the legal minimum**
- **Charge a restocking fee on returns**

**Things we ask the buyer to do** (requests, not conditions of a refund; a buyer can decline and still return):

- **Ask the buyer to film the unboxing**
- **Ask the buyer to confirm the serial on arrival**

## On the mobile app

The seller app has **Returns** with **All**, **Open** and **Closed** filters. A return shows its **Timeline** (requested, received, inspected, restocked), a **Next step** button, notes and restocking. On an order you can **Issue refund** (leave the amount blank for a full refund) and **Open dispute** to record a dispute with an optional **Platform case ID**.

## Related

- [Orders and fulfillment](https://crossly.net/guides/orders-and-shipping)
- [Crossly Shipping](https://crossly.net/guides/crossly-shipping)
- [Auto-delist](https://crossly.net/guides/auto-delist)

---

<sub>Source: [https://crossly.net/guides/returns](https://crossly.net/guides/returns). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
