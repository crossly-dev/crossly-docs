<!-- Synced from https://crossly.net/guides/wholesale.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Wholesale

> Read this page on crossly.net: **[crossly.net/guides/wholesale](https://crossly.net/guides/wholesale)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Wholesale lets you sell your Crossly listings to **trade buyers**, such as shops, other resellers and businesses, at trade prices, through catalogs only they can open. You can also let trusted buyers **pay on account** with net terms, and track the invoices.

Everything is in **Crossly Hub → Wholesale**, in four tabs: **Setup**, **Catalogs**, **Buyers** and **Orders & invoices**.

## How it fits together

- A **catalog** decides what a buyer can _see_.
- What they _pay_ comes from the catalog's **trade prices** and **quantity breaks**, then their **customer group** or **account** discount. A buyer gets their best rate, group or account, never both added together.
- **Net terms** decide whether they can pay later, and how much they can owe you at once.

## Setup

The Setup tab shows how the store is doing: **Wholesale revenue, 30 days**, **Open orders**, outstanding invoices, **Active buyers** and **Access requests**. There's a setup checklist, and **Preview my wholesale page** shows what a trade buyer sees.

### Trade profile

What trade buyers see on your catalogs, line sheets and invoices:

| Field | Notes |
| --- | --- |
| **Company name** |  |
| **Wholesale contact email** | Invoices reply here |
| **Ships from** | For example Los Angeles, CA |
| **Lead time (days)** | 0–365 |
| **Opening order minimum ($)** | Shown to buyers. Each catalog can set its own. |
| **Payment terms offered** | **Card at checkout** and/or **Pay on account (net terms)**. At least one. Net terms are still granted buyer by buyer. |
| **Return policy for wholesale** |  |

Saving applies these to every active catalog. A catalog edited on its own keeps its values until the next save here.

### The wholesale directory

- **List in the wholesale directory**: buyers can find you. Prices and items are never shown there.
- **What you carry**: up to 12 descriptions in your own words, for example closeout apparel or graded slabs.
- **Directory blurb**: a short pitch.
- **Verified trade buyers only**: catalogs open only to accounts Crossly has verified as a business.

## Catalogs

**New catalog** opens the editor:

- **Name**, **Description**, **Cover image URL** (an https link).
- **Link**, with **Copy link**.
- **Who can open it**: **Private** (only buyers you approve), **Anyone with the link**, or **Public**.
- **Opening order minimum ($)**.
- **Verified trade buyers only**.
- **List in the wholesale directory**: advertised without prices or items. Private catalogs stay closed until you approve a request.
- **Active**: switched off, nobody but you can open it.

### Items and prices

**Manage items → Add items** picks from your live Crossly listings (search by title or SKU). For each item, set:

- **Trade price ($)**, shown next to **Retail**.
- **Min qty**: the smallest order for that item.
- **Case pack**: sold in multiples of this.
- **Breaks**: quantity discounts.

In the catalog's **Quantity breaks** section, edit one item's breaks in place with its pencil icon: each break is a **From quantity** and a **Unit price ($)**, saved with **Save breaks**. To set breaks on several items at once, tick them and set one ladder: each break is a **From quantity** and a percent off that item's own price. Quantities start at 2, and percents run from 0.01 to 90. Applying replaces those items' existing breaks.

These are the listing's own breaks, the same ones on its **Crossly** tab, and they apply to every buyer in every catalog. While an item has them, your **Buy more, save more** rules don't apply to it; the two never stack.

Reorder items with the arrows, and remove one with **Remove from catalog**.

### Line sheets

Each catalog can be downloaded as a **Line sheet (PDF)** or a **Price list (CSV)** to send to buyers who work from spreadsheets.

## Buyers

### Access requests

Buyers asking to open your private or trade-only catalogs. Each request shows whether they're a **Verified business** and their tax status (**Tax exempt** or **Exemption in review**). **Approve** them, optionally into a **Customer group**, or **Decline** with an optional reason. A declined buyer can ask again later.

### Invite a trade buyer

**Invite buyer**, then enter their **Email** and pick **Catalogs**. They can open those catalogs as soon as they sign in with that email, now or when they create their account.

### Trade buyers

Everyone with access to a catalog, a group rate or account terms, with their verification, catalogs and groups, **Terms**, what they **Owe** and their **Wholesale spend**. You can see a buyer's **Resale certificate** if they've provided one.

### Customer groups

**New group**, then set a **Name**, **Discount (%)** and **Active**. Everyone in the group pays that much less, on top of any trade price or quantity break. Add buyers by the email of their Crossly account. Someone without one needs a catalog invite first.

### Net terms

Open a buyer's **Terms**:

- **Net days**: 0–120.
- **Credit limit ($)**: the most they may owe you at once. Leave it blank for no limit.
- **Discount (%)**: up to 50%.
- **Terms active**.

Then **Save terms**. **Remove terms** switches them off.

**Crossly doesn't stand behind the debt.** If a buyer on net terms never pays, the goods are unpaid. Crossly isn't the lender, and nothing was paid at checkout. Grant terms to buyers you trust.

## Orders & invoices

When a buyer with net terms checks out and picks **Pay on account**, an invoice appears in **Invoices on account**. Filter by **Unpaid**, **Overdue**, **Paid**, **Void** or **All**.

Open an invoice to see its lines, **Subtotal**, **Shipping**, **Tax**, **Total**, **Paid** and **Balance due**. From there you can:

- **Resend** the invoice email.
- **Mark paid**: record a payment received outside Crossly. Choose a method (**ACH / bank transfer**, **Check**, **Wire**, **Card (taken yourself)** or **Other**), add a reference and the amount. Part payments are fine.
- **Void**: the buyer owes nothing on it, and it stops counting against their credit limit.
- **Open the order to ship it**.

### How the money moves

- **Buyer pays through Crossly** (card or bank): you receive the invoice less Crossly's fee on the items and the sales tax Crossly remits. Your postage is included in what you receive.
- **Buyer pays you directly** (check, wire, your own card terminal): you now hold the whole invoice, including Crossly's fee and the tax Crossly must remit. Once it's settled, that amount is charged to your billing card. Until it's paid, **Dues owed** shows a banner with **Settle Crossly dues**, and new pay-on-account orders are refused.

## Gotchas

- **Best rate, not stacked rates.** Group and account discounts don't add together. Trade prices and quantity breaks do still apply under either.
- **Directory listings never show prices.** Private catalogs stay private until you approve the buyer.
- **Settle dues promptly.** Unpaid dues block new on-account orders across your wholesale store.

## FAQ

**Can a retail buyer see my trade prices?** No. Trade prices show only inside a catalog the buyer can open.

**Can I use Crossly Funding to buy wholesale?** Yes, when you're buying. **Pay with Crossly Funding** appears at checkout on wholesale lots on Crossly. See [Crossly Funding](https://crossly.net/guides/crossly-funding).

**Does wholesale stock come out of my normal inventory?** Yes. Catalog items are your live Crossly listings, so a wholesale sale and a retail sale draw on the same stock.

## Related

- [Crossly Funding](https://crossly.net/guides/crossly-funding)
- [Selling on Crossly](https://crossly.net/guides/crossly-shop)
- [Customers](https://crossly.net/guides/customers)

---

<sub>Source: [https://crossly.net/guides/wholesale](https://crossly.net/guides/wholesale). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
