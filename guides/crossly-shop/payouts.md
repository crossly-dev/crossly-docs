<!-- Synced from https://crossly.net/guides/payouts.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Payouts

> Read this page on crossly.net: **[crossly.net/guides/payouts](https://crossly.net/guides/payouts)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

When something sells on Crossly's own marketplace, the money goes to your **Crossly balance** and from there to your bank. This page covers setting that up and every control you have over it.

It applies to **Crossly sales only**. Sales on eBay, Poshmark, Mercari and the other marketplaces are paid by those marketplaces, on their own schedules.

Everything here is in **Crossly Hub → Payouts**.

## How it works

Crossly pays sellers through **Stripe Connect**. Stripe holds your balance, keeps your bank details and runs the identity checks banks require. Crossly never sees your bank account number. When a buyer pays, Crossly's fee is taken and the rest lands in your balance. It's then paid out to your bank on your schedule, or when you ask.

## Where Crossly can pay you

| Your bank account is in | Payouts | Currency |
| --- | --- | --- |
| **United States** | Yes | US dollars. Stripe collects your tax details for 1099-K reporting. |
| **United Kingdom, the EU, Norway, Liechtenstein, Canada, Switzerland** | Yes | Your bank's local currency. Stripe converts from US dollars when it pays you. |
| **Anywhere else** (including Iceland, Australia, Japan, Singapore and Mexico) | Not yet | Crossly can't pay out to sellers in other countries yet. The country menu lists these under **Payouts not available yet**. |

The setup screen tells you which applies as soon as you pick your country.

**The country can't be changed after setup.** Pick the country your bank account is in, not where you happen to be.

## Set up payouts

:::stepper
::step{title="Open Payouts"}
Go to **Crossly Hub → Payouts**. Before you've connected anything, the page shows **Set up payouts**.
::
::step{title="Pick your bank's country"}
Choose **Country of your bank account**. The card shows **Payouts available** or **Payouts not available yet** for that country.
::
::step{title="Connect with Stripe"}
Choose **Connect with Stripe**. Stripe's own form asks for your identity, business type and bank account. Crossly never collects these itself.
::
::step{title="Finish verification"}
Back in Crossly, the **Account & verification** card shows where you stand: **Verified**, **Checking** or **Not verified**. If Stripe needs more, choose **Finish payout setup** or **Continue verification**.
::
:::

Until this is done, buyers can browse your Crossly listings, but nobody can pay you, and new Crossly listings can't be published. See [Selling on Crossly](https://crossly.net/guides/crossly-shop).

US sellers also see **Add tax info for 1099-K**, which goes to Stripe's tax form.

## Your balance

The **Crossly balance** card shows the total held for you, and the currency.

|  | Meaning |
| --- | --- |
| **Available** | Ready to pay out |
| **Pending** | Settling from recent sales. It moves to Available on its own. |
| **Instant available** | What you can pay out instantly right now, and the fee |

Under the figures you'll see your next scheduled payout and its estimated amount. If you're on a manual schedule, it says _No automatic payouts — you start each one_.

The buttons:

- **Pay out instantly**: see [Instant payouts](#instant-payouts) below.
- **Pay out (free)**: shown when your schedule is manual. Sends your available balance to your bank.
- **Stripe dashboard**: opens your payout account at Stripe.

## Payout methods

The **Payout methods** card lists where money can land: bank accounts and debit cards. Your default is marked **Default**, and methods that accept instant payouts are marked **Instant**. Choose **Add or change** to manage them on Stripe. Bank details never pass through Crossly.

## Payout schedule

The **Payout schedule** card sets how often your available balance is sent to your default payout method. Standard payouts are free.

| Frequency | Extra setting |
| --- | --- |
| **Daily** | none |
| **Weekly** | **Day of the week** |
| **Monthly** | **Day of the month** |
| **Manual — only when I ask** | Nothing is sent automatically. Use **Pay out** whenever you want your money. |

## Paying out by hand

**Pay out (free)** opens a dialog. Choose where it goes, check the **Amount** (you can't send more than is available), and confirm with **Pay out $X**. A standard payout is free and arrives in 1–2 business days.

## Instant payouts

**Pay out instantly** sends money to an instant-eligible debit card or bank in minutes.

- **Fee:** 1.5% of the amount, minimum $0.50, taken from the amount. The dialog shows **You receive** before you confirm. Paying out $100 instantly costs $1.50, so $98.50 arrives.
- **US dollars only.** Instant payouts aren't offered on non-US payout accounts.
- **Needs an instant-eligible method.** If the button is greyed out, the page gives the reason under _Instant payouts:_.

## Payouts & holds

The **Payouts & holds** section controls _how the money from a sale reaches you, and what delays it_.

**How the money moves**

| Option | What it means |
| --- | --- |
| **Hold on the platform, transfer on release (default)** | Crossly takes the charge and transfers it to your balance when your hold ends. The money is genuinely held until then, so a refund or dispute is paid from it rather than clawed back from you. |
| **Paid at charge time** | The charge lands in your balance straight away. Holds are then bookkeeping only. They decide when an order counts as complete and when a transfer can be reversed, but they don't stop you spending the money. |
| **Authorize now, capture on release** | The buyer's card is authorized at checkout and only charged when the hold ends. A card authorization expires in about a week, so this can't back a longer or open-ended hold. |

**What holds a payout** (tick any):

- **A waiting period after delivery**, set by your seller tier. The section shows your tier and the whole ladder: New seller 5 days after delivery, Building history 3, Established 2, Trusted 1. If tracking never confirms delivery, the payout still releases at a backstop after the sale: 21 days for New seller and Building history, 14 for Established, 10 for Trusted. The tier rises as you complete orders on time without disputes.
- **Manual review above a set order value**, set in **Review orders at or above ($)**.
- **Manual review on every order**.
- **Freeze while a dispute is open**.
- **Hold until authentication passes**.

As you change these, the section previews what happens **On a $100 order, right now**. If you pick a combination the money flow can't honour, for example a long hold with _Authorize now_, it says _This combination cannot be honoured_ and explains why.

## History

The **History** section has two views. **Payouts** lists every payout, with instant ones marked. **Activity** lists every movement on your balance, including sales, fees and refunds. Until money has reached your balance, it reads _No payouts yet_.

## Crossly Funding

If you've drawn on Crossly Funding, the **Crossly Funding** card on this page shows what's been withheld from payouts to repay it. See [Crossly Funding](https://crossly.net/guides/crossly-funding).

## Gotchas

- **Refunds come out of your balance.** If a buyer is refunded after you've been paid, the amount is taken from your Crossly balance.
- **Wrong country is permanent.** The payout account's country is fixed at setup.
- **Instant is not free.** The free option is the standard payout, on schedule or by hand.

## FAQ

**Why does my money show as Pending?** Card payments take time to settle. Pending money moves to Available on its own.

**Can I be paid by PayPal?** No. Crossly pays through your Stripe payout account, to a bank account or debit card.

**I'm outside the supported countries. Can I still sell on Crossly?** You can create an account and list elsewhere, but Crossly sales need a payout account in the US, UK, EU, Norway, Liechtenstein, Canada or Switzerland.

**Where do I see the fee taken from a sale?** In **Sales**, on the sale, and in **History → Activity** here.

## Related

- [Selling on Crossly](https://crossly.net/guides/crossly-shop)
- [Buyer protection and cases](https://crossly.net/guides/buyer-protection)
- [Crossly Funding](https://crossly.net/guides/crossly-funding)
- [Selling internationally](https://crossly.net/guides/international-selling)

---

<sub>Source: [https://crossly.net/guides/payouts](https://crossly.net/guides/payouts). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
