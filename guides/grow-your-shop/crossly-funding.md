<!-- Synced from https://crossly.net/guides/crossly-funding.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Crossly Funding

> Read this page on crossly.net: **[crossly.net/guides/crossly-funding](https://crossly.net/guides/crossly-funding)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Crossly Funding is inventory financing for sellers on Crossly's own marketplace. It's a credit line sized from what Crossly has already paid you, so it grows with your sales. Use it to buy wholesale lots on Crossly or to pay an outside supplier, and repay it automatically from your payouts.

Everything is in **Crossly Hub → Funding**: the **Overview**, then a page each for **Apply**, **Your line**, **Draws**, **Repayments**, **Statements**, **Where it can be spent**, **Team access** and **Approvals**. The legal terms are the [Crossly Funding Terms](https://crossly.net/legal/terms#crossly-funding-terms) section of the Terms of Service.

:::hint{style="info" title="For businesses, from the funding pool"}
Crossly Funding is for **registered businesses**, and lines are funded from the **Crossly funding pool**. While the pool isn't live, every Funding page says so, and an application that passes every rule is **approved and waitlisted**: your line opens, in the order approved, when the pool can fund it.
:::

## How a draw is paid

A draw is issued to your Crossly wallet as **restricted CBX** at the 24-hour floor rate. It can only be spent on your **approved uses** (and only with the suppliers you allow), and it's never withdrawable. What you owe stays in **US dollars**. Your wallet shows it as **Funding (restricted)**.

## The terms at a glance

|  |  |
| --- | --- |
| **Your limit** | 25% of what Crossly paid out to you over the last 90 days |
| **Smallest line** | $100. Below that, no line is opened. |
| **APR** | 12% by default. Staking CBX can lower it by up to 4 points. |
| **Interest** | Simple interest, accrued daily on what you still owe, posted monthly and on payoff |
| **Fees** | None: no sign-up fee, no draw fee, no prepayment penalty |
| **Term** | Each draw is due 30 days after you make it |
| **Repayment** | 20% of every Crossly payout by default (you choose 10–100%), plus pay any time |

**Example:** you draw $1,000 at 12% APR. Interest for the full 30 days is about $1,000 × 12% × 30 ÷ 365 ≈ $9.86, so about $1,009.86 is due. Repay it early and you pay less interest. The exact figures are shown before every draw.

## Who can apply

| Requirement |  |
| --- | --- |
| **A registered business** | Your Stripe payout account must be a business (company or non-profit). An individual account gets **Switch your Stripe account to a business**. |
| **EIN on file with Stripe** | Added on **Payouts → Identity**; Crossly never asks you to type it |
| **Account at least 60 days old** |  |
| **10+ completed Crossly sales in 90 days** | Delivered and past the buyer-protection window. One big sale isn't a track record. |
| **Identity verified** | Through your payout account |
| **Stripe payouts connected** | See [Payouts](https://crossly.net/guides/payouts) |
| **Disputes and chargebacks in good standing** | Two open cases send your application to a person. Four open cases, or two chargebacks in the last 180 days, decline it. |
| **No frozen or defaulted line** |  |
| **A limit of at least $100** |  |

**Apply** shows each requirement with a tick, a warning or a cross, and a link to fix it where you can.

## Apply

:::stepper
::step{title="Check your standing"}
**Crossly Hub → Funding → Apply**. The **Eligibility checklist** shows where you stand, and your **Pre-qualified limit**.
::
::step{title="Your business"}
The **Legal business name**, **Entity type**, **Years operating** and monthly revenue on and off Crossly. Your EIN shows as **EIN on file with Stripe**.
::
::step{title="What it's for and how you'll repay"}
The total you'd like, every **approved use** you plan to spend it on (with an amount for each if you like), your **Auto-repay share** and **Preferred term**. Add **Documents (optional)**, such as bank statements or a supplier quote.
::
::step{title="Confirm and apply"}
Attest that the information is accurate, agree to the Crossly Funding Terms and choose **Apply**. It's decided straight away: **Approved**, **Approved, opens when funded**, **In review** or **Not approved this time**. Your limit is set by the formula.
::
:::

Once open, **Your line** shows the **Credit limit** and how it's made up: **From your sales history** and **From your CBX stake**. It also shows the **APR**, **Term per draw**, when the **Limit last recalculated**, and **Open since**.

### How your limit moves

Your limit is recalculated **daily** from your recent payouts, so it can go up or down. A lower limit only affects new draws. What you already drew keeps its terms, and **it is never called early**.

### The CBX stake bonus

Staking CBX can raise your limit and lower your APR by up to 4 points. The stake bonus can be at most half of your sales-history limit, so with no sales history, staking can't create a line on its own.

:::hint{style="info" title="CBX isn't live yet"}
Staking needs CBX, which isn't live on Crossly yet. Until it is, every line is sized from sales history at the standard APR.
:::

## Draw

Two ways to use your line:

- **Buy wholesale with Funding**: at checkout on wholesale lots on Crossly, choose **Pay with Crossly Funding**.
- **New draw**: **Draws → New draw** (its own page). Enter the **Amount**, pick **What it is for**, the **Supplier** when it pays one, **Who it is for** on your team, and an optional reference and note.

Before every draw, **Before you draw** shows the **Amount**, **APR**, **Estimated interest for 30 days**, the **Total to repay** and the **Due** date.

**A draw is restricted CBX, spendable only on its use. It's never paid out as cash.**

A draw over your approval threshold waits on **Approvals** for an approver (two with the two-person rule); its term starts when it's paid out. **Draws** lists every draw, and each opens its own page with a **Timeline**: Requested, Approved, Disbursed, Spent, Repaid.

## Spend controls

- **Where it can be spent**: switch approved uses on or off, and limit or block suppliers.
- **Team access**: give a team member a limit (per draw or a month) to let them draw; set the approval threshold and the two-person rule. Approving needs the **funding:approve** permission on Hub → Team, and nobody approves their own draw.

## Repay

### Automatically

**Repayments → Auto-repay from payouts** sets the share of each Crossly payout that goes to what you owe: 20% by default, anywhere from 10% to 100%. It never takes more than you owe. Each payout shows what was withheld, and **Crossly Hub → Payouts** has a **Crossly Funding** card with the history.

### Any time

**Pay now** (on Overview or Repayments) lets you pay from your **Payout balance**, by **Card or bank**, or in **CBX** you've earned (never staked or restricted CBX). A bank payment shows as pending until it clears. Payments always clear the oldest amount due first.

### Schedule and history

**Repayments** shows the **Schedule** of what's due, anything **Overdue**, and the **History** (**All activity**, **From payouts**, **Payments**).

## Statements

One statement per month: **Opening balance**, **Draws**, **Interest**, **Payments**, **Refunds and credits**, and **Closing balance**, with your limit, APR and terms. **Download PDF** for your books.

## If you pay late

- Crossly reminds you **7 days** and **1 day** before each due date.
- If a payment is late, **new draws pause** until it's paid.
- Your existing balance **keeps its original terms**. It's never called early, and the rate doesn't go up.
- After **30 days overdue**, Crossly's team contacts you to agree a plan.

## Refunds

If an order you paid for with Funding is refunded, the refunded amount comes off what you owe. If you'd already repaid it, the difference is sent back to your payout account.

## FAQ

**Is this a loan against my CBX?** No. It's trade credit sized from your sales. CBX can improve the terms, but the line stands on your payouts.

**Will my limit drop if I have a slow month?** It can, because it follows your last 90 days. Nothing you already drew changes.

**Can I use Funding on eBay purchases?** No. Draws pay only for the approved uses on **Where it can be spent**, and are spendable on Crossly.

**Can I earn from the funding pool?** Yes, by staking CBX into the pool on **Wallet → Funding pool**. Staking is not a deposit and is not insured; read the risk disclosure there before you stake.

## Related

- [Payouts](https://crossly.net/guides/payouts)
- [Wholesale](https://crossly.net/guides/wholesale)
- [CBX for sellers](https://crossly.net/guides/cbx-for-sellers)

---

<sub>Source: [https://crossly.net/guides/crossly-funding](https://crossly.net/guides/crossly-funding). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
