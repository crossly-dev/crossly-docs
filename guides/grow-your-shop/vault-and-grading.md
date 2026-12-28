<!-- Synced from https://crossly.net/guides/vault-and-grading.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The vault, grading and the Market

> Read this page on crossly.net: **[crossly.net/guides/vault-and-grading](https://crossly.net/guides/vault-and-grading)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Crossly Market is an order book, like a stock exchange for collectibles and sneakers. Buyers post bids, sellers post asks, and a trade happens when they meet. The **vault** is where items can sit, stored and insured by Crossly, so a trade can settle instantly without you packing anything. **Grading** runs send raw cards to a grader and bring them back into the vault.

These are in two places:

- **Crossly Hub → Vault**: **Holdings**, **Send in** and **Grading**.
- **Inventory**: each item's page shows **Where it is** (warehouse and vault, per location) and **Send to vault**; the list filters by **Location**.
- **Crossly Hub → Market**: catalog products and your submissions.

:::hint{style="info" title="Some parts open in stages"}
Grading Runs, price widgets and some vault markets open over time. Where something isn't open yet, the page says so ("Grading Runs are not open yet", "Price widgets are not available yet"), and you can still prepare.
:::

## The Market: catalog products

The Market is keyed on **catalog products**: one product, many sellers. You don't create a listing page. You place an **ask** against the product, and buyers place bids.

**Crossly Hub → Market** has two tabs:

- **Products**: search the catalog by name, brand, style code or barcode. If a product is missing, **Add a product** (**Create a new product**). Once it's approved, you and every other seller can list against it. **Suggest an edit** fixes details on an existing one.
- **My submissions**: what happened to products and edits you submitted (**In review** or **Not accepted**, with the reason).

Asks are placed from the product's market page. When an ask meets a bid, it's a sale.

**Fee:** items you ship yourself pay the standard market fee of **9.5%** of the sale price. Vault items pay a lower fee, below.

## The vault

### Why vault something

In the vault, an item can sell **instantly into a bid**, or sit on the order book while your other listings stay live. Nothing waits on you to pack and ship. The vault ships it.

### Send items in

**Crossly Hub → Vault → Send in** walks you through four steps:

1. **Pick items**: search your inventory and tick what to send. Each item says whether it can go. The vault keys every unit on a catalog product, so an item without a match shows **Fix the match**: confirm the product it is and it can be picked.
2. **How to send**: **Ship one box** (Crossly buys one prepaid label for the whole shipment) or **Drop off at a partner**. The partner finder lists Vault Drop-off Partners by ZIP, with their hours, their services and a map link.
3. **Declared values**: each item starts at your insurance rule from the Vault overview (market value, what you paid, or your listing price). Change any of them, and choose whether to **Insure the shipment** for the declared total.
4. **Review and send**: you get the label to print (a PDF), or the drop-off code to show at the counter, and a link to the shipment.

**Shipments** lists everything you sent in. A shipment's page shows the tracking and each item's received status. If a label failed, **Buy the label again** there.

### Drop-off partners

Card shops can become **Vault Drop-off Partners** under **Crossly Hub → Vault → Drop-off partners**: apply (after the one-time ID check on your Vault Markets account), and once approved take walk-ins, photograph them and send them to the vault under your partner code. The partner area shows your batches, your earnings and the finder profile sellers see.

### Holdings

**Holdings** lists everything of yours in the vault: **Vault value**, how many are **In the vault**, what you **Declared** (and what it's insured for), and **Storage owed**.

For each unit:

- **Worth**: the current market value.
- **List** or **Change price**: put an ask on the order book. The minimum is $1.00. If it matches a bid straight away, it sells.
- **Take off the market**: it stays stored.
- **Auto-list at**: a percent of the market mark (50–300%). The unit lists itself at that level.
- **History**: every change of owner since it came in.
- **Ship it home…**: see below.

### Storage and fees

- **Storage** builds up while a unit sits in the vault. It's shown as **Storage owed** and paid when the unit sells or ships home.
- **Selling from the vault** costs at most **6%** of the price, plus any storage owed, taken from your proceeds.
- **Shipping it home** charges shipping (**Standard** or **Expedited**), the storage owed, and an **early withdrawal** charge if the unit arrived less than 90 days ago. The dialog shows every line and the **Total** before you confirm. Selling a unit never pays the early-withdrawal charge.

### Auto-buy with payouts

**Crossly Hub → Vault → Auto-buy with payouts** sets aside a share of each Crossly payout into a vault buying budget. When the budget covers an item on your want list at or below your max price, Crossly buys it into your vault. You can pause or stop it any time.

### Market Open invites

If Crossly is opening a new market and wants you to quote it as a dealer, the invite appears here. **Accept** or **Decline**, and quote from the market page.

## Grading

Send a raw card to be graded, and it comes back into your vault, ready to list at the grade it got.

:::stepper
::step{title="Pick the card"}
**Crossly Hub → Vault → Grading → Start with a card**. Choose a raw card **From your inventory** (you mail it to the hub), or one **Already on the grading hub shelf** in your vault. An inventory card needs a catalog match first: open the item and match it.
::
::step{title="Pick a Grading Run"}
Runs are pooled submissions to a grader. Pick one that's open, enter the card's declared value (used for the grader's tier limit and insurance), and optionally a **Price in mind**. Tick **Pre-screen first** to have a person check centering and surface first, for a fee.
::
::step{title="Book the slot"}
The slot is free. Your saved card is charged for grading only if the run **locks**. Choose **Save for later** if no run suits.
::
::step{title="Mail it"}
When the run locks, **Open the label (PDF)**, mail the card to the grading hub, add tracking if you like, and choose **I mailed it**.
::
::step{title="Confirm your price"}
When it's graded, it goes straight into your vault. Nothing is listed until you confirm a price. The page shows the **Mark** (market value), the **Best bid**, and what **You had in mind**. Enter **Your price** to list it, or **Keep it in my vault**.
::
:::

Until the run locks you can **Stop and give the slot back** at no charge.

The Grading tab lists flows **In progress** and **Finished**. Grading fees depend on the grader and tier, and are shown when you book.

## Where an item is

An item's page shows **Where it is**: how many units are in your own stock (**Warehouse**) and how many are in the vault, per vault location, with each unit's status (**In transit**, **Received**, **Authenticated**, **Graded**, **Listed**, **Shipping out**). In **Inventory**, filter by **Location** to see what is in the warehouse, in the vault or on its way there.

**Send to vault** is on the item's page and on the listing form's header. When an item can't go yet, the reason shows next to it (for example "Already in the vault" or that it needs a catalog match first).

### Sell from first

When an item has units in your own stock **and** in the vault, choose which ships first when it sells: **Vault first**, **Warehouse first** or **Cheapest to ship**. Your marketplaces keep showing the same quantity; this only decides who ships. Set your default on the Vault Overview; change it per item on its page.

## Price widgets

Price widgets (live vault prices on your own website) moved to the developer docs: see [Vault price widgets](https://crossly.net/docs/api-vault-price-widgets).

## FAQ

**Is my item insured in the vault?** It's insured for its declared value. See **Declared · insured** in Holdings.

**Can I sell a vault item on eBay too?** A vault item sells on Crossly's order book. To sell it elsewhere, ship it home first.

**Which graders do Grading Runs use?** Each run names its grader. Pick the run that matches the grader you want.

## Related

- [Selling on Crossly](https://crossly.net/guides/crossly-shop)
- [Card scanners](https://crossly.net/guides/card-scanners)
- [Payouts](https://crossly.net/guides/payouts)

---

<sub>Source: [https://crossly.net/guides/vault-and-grading](https://crossly.net/guides/vault-and-grading). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
