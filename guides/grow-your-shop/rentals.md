<!-- Synced from https://crossly.net/guides/rentals.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Rentals

> Read this page on crossly.net: **[crossly.net/guides/rentals](https://crossly.net/guides/rentals)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Some things earn more rented than sold: a designer bag for a wedding, a camera lens for a weekend, a costume for one party. On Crossly you make a listing rentable in its own listing form, and run the rentals from **Crossly Hub → Rentals**.

Rentals has five pages: **Overview** (what needs you now, then setup steps), **Rentable items**, **Calendar & bookings**, **Active & history** and **Settings**.

## How renting works on Crossly

- **Renters are ID-verified.** Every renter verifies their ID, and the item ships only to the name on it. New renters can hold one rental at a time unless you allow more.
- **A deposit is held.** Renters pay the rent and any fees, plus your refundable deposit, up front. The deposit is released after you check the item back in.
- **Both labels, bought for you.** One tap buys the outbound label and the prepaid return label. Or offer local pickup.
- **Condition on record, both ways.** At least **2 photos** when it ships: you can't mark it shipped without them. The renter is asked for photos on arrival and before sending it back. At least **2 photos** again when it comes back: you take them at inspection, and the inspection can't be saved without them. All the sets show side by side on the rental.
- **Claim if it comes back damaged.** You can claim part or all of the deposit within **3 days** of its return. If it never comes back, you can claim **14 days** after the end date.
- **Approve bookings, if you like.** With approval on, the renter's card is only held until you say yes. You have **24 hours**.
- **3 days' notice.** By default a rental can start no sooner than **3 days** after it's booked, so there's time to ship. Change it with **Notice**.

## What it costs

You receive the rent and fees less Crossly's fee: **5% + $0.30** per booking. The fee isn't charged on the deposit or the shipping.

**Example:** a 3-day rental at $25 a day is $75 rent. The fee is $3.75 + $0.30 = $4.05, so you receive $70.95.

**When you're paid** is set in **Rentals → Settings**:

- **After it comes back** is the default.
- **When the rental starts** becomes available after 3 rentals have come back and none was lost.

## Set up renting

The Overview opens with what needs you now: requests to approve, ships due, returns and overdue rentals, each with its actions. Below that, it walks you through the setup steps until they're done:

:::stepper
::step{title="Add the address rentals ship from"}
Rental labels ship from it. Use **Shipping settings**.
::
::step{title="Set your deposit and cancellation defaults"}
In **Rentals → Settings**. Every rentable item uses them unless it sets its own.
::
::step{title="Set turnaround and booking-window defaults"}
Set the buffers either side of each booking, the notice you need, and how far ahead renters can book.
::
::step{title="Make your first item rentable"}
Open a listing, go to the **Crossly** tab, and turn on **Rent this item**. To do several at once, use **Rentable items → Make items rentable**.
::
:::

## Rent this item (the listing form)

Each item's rental options live in its listing form, under **Crossly → Rent this item**. Clicking an item in **Rentable items** opens it there.

Turn on **Make rentable** and choose **For sale and for rent** or **For rent only**. Then set what you need. Anything you leave blank shows **Inherited from your store's rental settings** (or Crossly's default), and **Use the default** clears a value you set.

### Pricing

- **Per day**, plus optional **Per week**, **Per month** and **Weekend** (Friday–Sunday) rates. Renters pay the cheapest mix.
- **Long-rental discounts**: for example, 10% off from 7 days. The best tier the booking reaches applies.
- **Seasonal pricing**: date ranges priced up or down.
- **Last-minute discount**: money off bookings that start within a few days.
- **Early return refund**: none, half, or all of the unused days.

### Deposit and fees

- **Deposit**: a fixed amount, or a share of the item's price.
- **No deposit for repeat renters**: for renters who have returned a rental cleanly before.
- **Damage waiver**: the renter pays a fee (per rental or per day) and the deposit drops to a lower amount.
- **Cleaning fee**.
- **Late fee**: per day late, after a grace period, taken from the deposit.
- **Never returned costs**: what a lost item costs the renter.

### Availability

- **Units**: how many can be out at once. Each unit gets its own row on the calendar.
- **Buffer before** and **Buffer after**: turnaround days blocked around each booking.
- **Notice**: how many days between the booking and its start. **3 days** unless you change it.
- **Book ahead up to**: the furthest ahead a rental can start.
- **Start days**: limit which weekdays a rental can start on.
- **Blocked dates**: days it can't be rented. It still sells on those days.

### Shipping and pickup

- **Ship both ways**.
- **Shipping paid by**: you or the renter.
- **Insure both legs**.
- **Local pickup**: give an address and pickup times.

### Renters, condition and extras

- **Bookings**: instant, or you approve each one.
- **Minimum renter rating**.
- **New renters can hold**: how many rentals at once.
- **Photos before it ships**.
- **Arrival and return photos** from the renter.
- **Return checklist**: you tick it at inspection.
- **Renters can extend**: at the day rate or a rate you set. Auto-approve extensions if you like.
- **Rent-to-own**: the renter can buy it during the rental, and a share of the rent they've paid counts toward the price.
- **Cancellation policy**: Flexible, Moderate, Strict or your own tiers.
- **Rental terms**: shown to renters before they book.

## Rentals → Settings

These are your store's defaults, and every rentable item inherits them. Rates, units and blocked dates are set per item, so they aren't here. Settings also holds **payout timing**.

## Calendar & bookings

Two pills:

- **Calendar** shows a month with one row per unit. Bookings are coloured by state, turnaround buffers are shaded and blocked days are hatched. Click a booking to open it, or click an item's name to edit its rental options.
- **Bookings** groups bookings by what they need from you:

| Group | What to do |
| --- | --- |
| **Needs approval** | Answer within 24 hours, or the request lapses. **Approve** or **Decline**. |
| **Upcoming** | **Get both labels**, add **Condition photos**, then **Mark shipped**. |
| **Out now** | With the renter, or on its way back. Choose **It's back** when it arrives. |
| **Back** | Inspect it. **Release deposit**, or claim from it within 3 days. |
| **Closed** | Finished, bought out, lost, cancelled, declined or lapsed. |

## Active & history

**Active** lists every rental in flight with its status, and flags overdue ones. **History** lists every rental before. Filter by status, item, dates or a search, and **Export CSV**.

Open a rental to see:

- the **timeline**: requested, approved, shipped, delivered, due back, return shipped, returned, inspected, closed
- the three sets of condition photos
- every payment
- extension requests to approve or decline
- the full history

From there you can act on it: inspect, release the deposit, claim from it, or **Report not returned**.

Rentals also show in **Orders** with a **Rental** badge, and their conversations carry a **rental** label in the inbox. The numbers are in **Analytics → Programs → Rentals**: utilisation, average length, late returns, late fees, extensions and buy-outs.

Rental events are available to **webhooks** (`rental.booked`, `rental.returned` and the rest) and to **workflows** (**When a rental changes status**).

## Gotchas

- **Photograph before it ships, every time.** Your outbound photos are your evidence in a deposit claim.
- **Set the deposit to the real replacement cost.** The deposit is the most you can claim.
- **The 3-day claim window is short.** Inspect items the day they come back.
- **Buffers apply per unit.** With 3 units, a booking only blocks its own unit's calendar.

## FAQ

**What if the renter never sends it back?** Late fees follow your policy. After 14 days past the end date, **Report not returned** keeps the deposit toward the item.

**Can I rent out something that isn't listed on Crossly?** No. List it on Crossly first. **Rent this item** is on the listing's Crossly tab.

**Who pays the shipping?** You choose in **Shipping paid by**. The renter pays both ways by default.

## Related

- [Selling on Crossly](https://crossly.net/guides/crossly-shop)
- [Orders and shipping](https://crossly.net/guides/orders-and-shipping)
- [Buyer protection and cases](https://crossly.net/guides/buyer-protection)

---

<sub>Source: [https://crossly.net/guides/rentals](https://crossly.net/guides/rentals). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
