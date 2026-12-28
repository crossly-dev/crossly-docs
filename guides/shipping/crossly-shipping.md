<!-- Synced from https://crossly.net/guides/crossly-shipping.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Crossly Shipping

> Read this page on crossly.net: **[crossly.net/guides/crossly-shipping](https://crossly.net/guides/crossly-shipping)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Crossly Shipping lets you buy postage for your orders without leaving Crossly, at Crossly's negotiated rates. You don't need a shipping account of your own: you add money to a prepaid shipping balance, pick a rate, and print the label. The tracking number goes back to the marketplace automatically where the marketplace accepts it.

Use Crossly Shipping for orders where you supply your own label: eBay (as an alternative to eBay's labels), Etsy, Shopify, Depop, Grailed, Mercari, Reverb, your own store channels and the Crossly marketplace, among others. Marketplaces that always send you a prepaid label, such as Poshmark, Vinted or OfferUp, don't need it. See [Orders and fulfillment](https://crossly.net/guides/orders-and-shipping#shipping-an-order) for which option each marketplace offers.

## Before your first label

:::stepper
::step{title="Add a ship-from address"}
Go to **Settings → Shipping → Ship-From Addresses** and click **Add Address**. Fill in **Full Name**, **Street Address**, **City**, state, ZIP and **Phone**. Carriers require a phone number to print a label. Mark one address as **Default**.
::
::step{title="Save your boxes"}
Under **Package Presets**, click **Add Preset** for each box or mailer you use. See [Package presets](#package-presets) below.
::
::step{title="Add funds"}
The first time you buy a label, Crossly asks you to top up your shipping balance if it's empty.
::
:::

## Buying a label for one order

:::stepper
::step{title="Open the order"}
In **Orders**, click the order, or click **Ship** on its row.
::
::step{title="Choose Crossly labels"}
In the **Shipping** card, click **Get rates** next to **Crossly labels**.
::
::step{title="Enter the parcel"}
Enter the **Weight** in **lb** and **oz**. It's filled in from the item when the item has one; a listing on flat-rate or free shipping can be published without a weight, so you may need to weigh the parcel now. Pick a **Package Preset**, or choose **Custom dimensions** and type length, width and height in inches. Crossly suggests a box for you: the smallest of your saved presets the item fits in (marked **suggested box**), or the item's own size (**from item size**). Leave dimensions blank to let Crossly pick a box automatically.
::
::step{title="Check the ship-from address"}
**Shipping from** shows your default address. Click **Change** to use a different **Return address** for this label.
::
::step{title="Get rates and pick one"}
Click **Get Rates**. Rates are listed cheapest first and tagged **Cheapest**, **Fastest**, **Best value** (lowest price per delivery day) and **Cubic** (a cheaper pricing tier for small, heavy parcels, when yours qualifies). Pick one and click **Continue**.
::
::step{title="Confirm and pay"}
The **Confirm Label Purchase** screen shows the **Carrier**, **Service** and **Cost**. Choose the **Label size**: **4×6 label (thermal)** or **8.5×11 (home printer)**. Your **Shipping balance** is shown; click **Add funds** if it's short. Confirm to buy.
::
:::

The order moves to **Label Purchased**, the tracking number is saved and sent to the marketplace, and the label is ready to print.

### Crossly marketplace orders with no weight

Crossly can buy the label for a Crossly marketplace order for you. If the item was listed on flat-rate or free shipping without a weight, Crossly doesn't guess one (carriers re-bill an under-declared parcel). Instead the order says "This item has no weight, so Crossly did not guess a label for it. Enter the package weight under Get rates to buy the label." Weigh the parcel and buy the label with **Get rates** as above.

On a listing with **Buyer pays: calculated at checkout**, the buyer already paid for the label, so it's paid from their shipping payment rather than your shipping balance. Those listings always carry a weight (or use the policy's default package), because the buyer's quote needs one.

### Insurance and international parcels

Sales of **$100 or more** are insured automatically for the sale price. The insurance is included in the rate you see, so there are no surprises after purchase. International labels get a customs declaration automatically, with the declared value set to what the buyer paid.

### The name on the label

The sender name on the label is your shop name on the marketplace where the item sold, so the buyer recognises the parcel. If Crossly doesn't know it, the name on your ship-from address is used.

## Buying labels in bulk

In **Orders**, tick several orders and click **Buy labels**. Crossly picks the box and weight for each order from its items and buys the cheapest rate. You confirm first (**Buy labels for 12 orders?**); orders that fail are skipped and not charged, and a results window shows what happened to each. An order whose items have no weight is skipped with "No item weight set — add it to rate this order", because Crossly never buys a label on a guessed weight. Buy that one from the order with **Get rates**.

## Printing

Click **Print label** on the order. Crossly turns the label into a PDF that fits your paper: cropped, upright and true to size. Choose the **Paper size**:

- **4 × 6 in**: thermal label printers.
- **Letter — 8.5 × 11 in**: an ordinary office printer or adhesive sheets.
- **A4 — 210 × 297 mm**: an ordinary office printer outside the US.
- **As cut — no resize**: the label at its exact original dimensions.

If it comes out upside down, click **Upside down? Turn it around**. The same print tool works for prepaid labels Crossly fetches from Poshmark and Whatnot.

## Your shipping balance

Labels are paid from a prepaid shipping balance. To top up, click **Add funds** when buying a label. The **Add shipping funds** window offers **$10**, **$25**, **$50** or **$100**, or type any amount from $5 to $10,000 under **Or enter an amount**, paid by card. If a label costs more than your balance, Crossly suggests an amount that covers the shortfall.

The balance only pays for labels. Each label costs exactly the rate you picked, which already includes Crossly's 5% service fee. A voided label's full charge goes back into the balance. If a label purchase fails after you've been charged, the money is returned automatically.

## Voiding a label

Bought the wrong label or the wrong size? Click **Void label** on the order. The label stops working and the **full charge goes back to your shipping balance**. Only void a label you haven't used: once the carrier scans the parcel, it can no longer be voided.

### What happens to the tracking number on the marketplace

If the voided label's tracking number had already been sent to the marketplace, Crossly deals with it in one of three ways, and the order tells you which:

| What you see | Marketplaces | What it means |
| --- | --- | --- |
| **Removing the voided label's tracking from Shopify.** | Shopify | Crossly removes the old number automatically. |
| **… still shows the voided label's tracking. It is replaced automatically when you buy a new label for this order.** | BigCommerce, Mana Pool, BrickLink, POIZON | Buy the replacement label in Crossly and the new number overwrites the old one. |
| **… still shows the voided label's tracking, and Crossly can't change it there. Update the tracking on …** | All other marketplaces | Click **Open the order on …** and correct the tracking yourself. |

If the tracking number never reached the marketplace, there's nothing to correct.

## Pickups and SCAN forms

Two ways to avoid queuing at the counter, both for orders with Crossly Shipping labels. Select the orders in **Orders**, then:

**Schedule pickup** books the carrier to collect the parcels from the address on the labels. Enter the **Date**, a **From** and **To** time window (at least an hour) and optional **Instructions** such as "Side door, ring twice". One carrier per pickup. You'll get a confirmation number: keep it in case the courier doesn't come. Your recent pickups are listed in the same window.

**SCAN form** creates one barcode the counter scans once, so every parcel gets its acceptance scan immediately. That matters: a parcel without an acceptance scan can look "not shipped" to a marketplace's late-shipment metrics for days. Crossly makes one form per carrier account and ship-from address, so a mixed selection can produce several forms. Parcels the carrier has already scanned, or that are already on a form, are left off. Forms are built in the background; when one says **Building**, check back and click **Print** once it's ready.

On the mobile app, both are under **Pickup & SCAN form** at the top of **Orders**.

## Tracking

After you buy a label, Crossly follows the parcel and moves the order through **Shipped**, **In Transit** and **Delivered** as the carrier scans it. The carrier's first scan marks the order shipped even if you never clicked **Mark shipped**. The order's **Shipping** card shows **Tracking Progress** and the **Latest update**, with a **Track on carrier site** link. When the carrier provides it, you'll also see **Carrier delivery evidence** and a **Proof of delivery (PDF)**, which helps if a buyer later says the parcel never arrived.

Crossly also follows tracking for labels that marketplaces issue (Poshmark, Mercari, Vinted and others). The first 100 of those tracking numbers each calendar month are free; after that, each one costs $0.02 from your shipping balance.

If tracking for a number you entered by hand shows no updates, Crossly says so and lets you check again. Double-check the carrier and the number.

## Settings → Shipping

| Setting | What it does |
| --- | --- |
| **Ship-From Addresses** | Your addresses. The **Default** one is used on every label and listing, and on the Crossly marketplace its country decides which buyers count as domestic. |
| **Package Presets** | Your saved boxes. See below. |
| **Who Pays Shipping?** | The default for new listings on Mercari, Depop, Vinted, OfferUp, Grailed and your Crossly storefront: **No default (decide per listing)**, **I'll pay shipping (free for buyer)** or **Buyer pays calculated rate**. Each listing can override it. eBay, Etsy, Poshmark, Whatnot and Facebook use their own shipping policies instead (**Settings → Policies**). |
| **Carrier Priority** | Your preferred carriers in order (USPS, UPS, FedEx, DHL). When a listing needs a carrier, Crossly uses the first one the marketplace supports. |

### Package presets

Each preset has a **Preset Name**, a type (**Box**, **Poly Mailer**, **Flat Rate Envelope**, **Padded Envelope** or **Tube**), **Length (in)**, **Width (in)**, **Height (in)** and **Weight (oz)** (the empty packaging). Tick **Set as default** for the one you use most. Presets feed the box suggestion when you buy a label, bulk label buying, and the shipping estimates buyers see, so they all agree.

## FAQ

:::expandablegroup
:::expandable{title="Can I use my own carrier account?"}
No. Crossly Shipping labels are bought on Crossly's account at Crossly's rates. If you buy postage elsewhere, use **Enter tracking manually** on the order.
:::

:::expandable{title="Why is there no Crossly labels option on my order?"}
The marketplace issues its own prepaid label (Poshmark, Vinted, OfferUp and others), it's a local-pickup sale, or the order is cancelled or refunded.
:::

:::expandable{title="Can I get a refund on an unused label after it was scanned?"}
No. Once the carrier has scanned the parcel, the label can't be voided.
:::

:::expandable{title="Is there a fee for using Crossly Shipping?"}
Each rate you see is the all-in price: the carrier's cost plus a 5% Crossly service fee, shown as one number. That's exactly what comes out of your shipping balance. Crossly One members don't pay the 5% fee. Voiding a label refunds the whole amount, fee included.
:::
:::

## Related

- [Orders and fulfillment](https://crossly.net/guides/orders-and-shipping)
- [Returns and disputes](https://crossly.net/guides/returns)
- [Net profit and cost of goods](https://crossly.net/guides/net-profit-and-cogs): label costs come out of each sale's profit

---

<sub>Source: [https://crossly.net/guides/crossly-shipping](https://crossly.net/guides/crossly-shipping). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
