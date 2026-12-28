<!-- Synced from https://crossly.net/guides/billing-and-plans.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Billing and plans

> Read this page on crossly.net: **[crossly.net/guides/billing-and-plans](https://crossly.net/guides/billing-and-plans)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Crossly has five plans: **Free**, **Starter**, **Pro**, **Business** and **Scale**. They differ in how much you can add and crosspost each month, how many automation rules you can run, and how many accounts you can connect on each marketplace. Manage your plan in **Settings → Billing**.

## What each plan includes

|  | Free | Starter | Pro | Business | Scale |
| --- | --- | --- | --- | --- | --- |
| Price per month | $0 | $29 | $59 | $99 | $300 |
| Price per year | $0 | $290 | $590 | $990 | $3000 |
| New inventory items per month | 25 | 150 | 500 | 10,000 | 100,000 |
| Crossposts per month | 50 | 500 | 2,000 | 100,000 | 1,000,000 |
| Automation rules | 1 | 5 | 20 | Unlimited | Unlimited |
| Email sale detection | No | Yes | Yes | Yes | Yes |
| Bulk actions | No | Yes | Yes | Yes | Yes |
| AI enhancements per month | 5 | 50 | 200 | 10,000 | 100,000 |
| Magic List extra-photo reads per month | 10 | 100 | 500 | 10,000 | 100,000 |
| Accounts included per marketplace | 1 | 1 | 3 | 5 | 10 |
| VA / team mode | No | No | No | Yes | Yes |

Every paid plan can also create in Creator Studio (see the Crossly Hub guides). Business and Scale are the plans sold with VA and team mode; see [Teams and VAs](https://crossly.net/guides/teams-and-vas).

These are the prices checkout charges, also shown under **Compare Plans**. Paying yearly costs ten months' worth.

## How the limits are counted

- **Months are calendar months**, counted in UTC. Counts reset on the 1st.
- **New inventory items**: items you create, however you create them (the inventory form, a listing, Magic List, an import). Items Crossly creates automatically because a sale arrived for something it didn't know about don't count, so your records stay complete.
- **Crossposts** are counted per marketplace, each time Crossly sends a listing to a marketplace and it goes live. Publishing one item to nine marketplaces is nine crossposts. A publish that fails doesn't use your allowance. Every way Crossly publishes counts the same: the listing form, bulk crosspost and relist, scheduled listings, automation rules, relisting after a sale, restock republishes, listing imported items on another marketplace, variation groups, and the app, desktop app, API and AI tools. A relist (taking a listing down and listing it again) is a new crosspost. Importing listings you already have on a marketplace doesn't count, and neither does a restock that turns a listing back on where it already is (eBay, Etsy, Shopify, Whatnot).
- **Bulk actions** means acting on more than one item at a time with crosspost, relist, update, label buying or field edits. Deleting, archiving and delisting in bulk are always allowed on every plan, so you can always clean up or stop a problem.
- **Magic List extra-photo reads**: the first photo of a Magic List scan never counts; each extra photo Crossly reads counts as one.
- **Automation rules** are counted as the rules you have, active or paused.
- **AI enhancements**: each AI listing assist that succeeds (rewrite a title or description, write a listing from photos, fill a form section) counts as one. One that fails doesn't count.
- **Everything working for you shares your plan.** Teammates, paired desktop machines, personal access tokens and connected apps all count toward your limits and get your plan's allowance, not a smaller one.

## What happens at a limit

Crossly stops the action and tells you why, for example:

- "You've reached your monthly limit of 25 items on the "free" plan (25 used). Upgrade to add more this month."
- "This would put you at 52/50 crossposts this month on the "free" plan (2 left). Upgrade to publish more."
- "Bulk actions aren't included on the "free" plan — you selected 12 items. Upgrade to act on more than one at a time, or do them individually."

When something publishes on its own (a scheduled listing, an automation, a relist after a sale) and you're out of crossposts, Crossly skips that marketplace instead of publishing it, shows why on the job and the listing, and sends you one notification for the month. It picks up again by itself when the month resets.

A limit only stops something new. Nothing already listed is taken down, and nothing you already have is switched off:

- **Automation rules** over your plan's limit (after a downgrade, say) keep running. The Automation page says you're over the limit, and you can't add another until you're under it or upgrade.
- **AI enhancements** stop for the rest of the month once they're used up.
- **Email sale detection** isn't on Free, so you can't connect a mailbox there. Mailboxes you connected on a paid plan keep scanning.
- **Team invites** need the Business or Scale plan. Teammates you already have keep their access.

When something is refused you'll see an upgrade prompt naming the plan that raises the limit. Upgrade and carry on straight away, or wait for the next month.

Tools on the API get the same refusal as a `402` response with code `plan_limit_reached`, saying the limit, how much is used and when it resets. Retrying won't help until then. See [Personal access tokens](https://crossly.net/guides/personal-access-tokens).

## Changing plan

:::stepper
::step{title="Open Settings → Billing"}
**Compare Plans** shows every plan, with **Current Plan** marking yours. Switch between **Monthly** and **Yearly**.
::
::step{title="Choose a plan"}
Pick the plan. A new subscription goes through secure checkout. If you already pay, the change is applied straight away and the difference is prorated on your next invoice.
::
::step{title="Confirm"}
You'll see **Plan changed** and your new limits apply immediately.
::
:::

**No free trial**: paid plans are billed from the day you subscribe. To try Crossly first, stay on the Free plan as long as you like and upgrade when you need more.

## Cancelling and resuming

On the **Current Plan** card, click **Cancel** and confirm **Cancel your subscription?**. You keep your plan until the end of the billing period you've paid for. Until then, a banner offers **Resume subscription** if you change your mind. If you're on a free trial you haven't paid for, cancelling (here or in the billing portal) ends the trial right away and your plan becomes Free.

**Manage Subscription** opens the billing portal, where you can update your card and see your subscription.

## Failed payments

If a payment fails, Crossly shows **Your last payment failed.** with **Update payment method**, and a banner across the app with **Update payment**. Update your card to keep your plan. The **Current Plan** card shows **(Past due)** until it's paid.

## Extra marketplace accounts

Each plan includes a number of accounts per marketplace (see the table). To connect more, for example a second Poshmark closet, add them on the **Extra marketplace accounts** card: use **Increase** and **Decrease** to set how many, then confirm. You need an active paid plan to add extra accounts. Each extra account costs $5.00 a month, prorated on your next invoice. You can have at most 20 accounts on any one marketplace.

## Invoices

**Billing history** lists every charge with its **Date**, **Invoice**, **Amount** and **Status** (**Paid**, **Open**, **Void**, **Uncollectible** or **Draft**). Click **View** to open an invoice or **PDF** to download it.

## Paying with CBX

If you've earned CBX (Crossly's cashback rewards), **Pay your next invoice in CBX** uses it for a discount on your plan. You'll see how much was credited to your next invoice.

## Referral credit

**Settings → Refer** has your referral code. Share it (**Copy code**, **Copy link** or **Share invite**); when someone signs up with it you earn **20% of what they pay for their Crossly plan in their first 3 months**, as subscription credit (each payment's share is added 7 days after they pay). Credits stack and come off your next Crossly subscription invoice automatically. They aren't a discount at a shop checkout and are never paid out as cash, and the friend who signs up doesn't get a credit. The page shows your **Credit balance** and **Referral history**; sign-up counts and credit earned over time are in **Analytics → Programs → Referrals**.

## Team members and billing

Teammates can't downgrade, cancel or open the billing portal. With the **Billing — upgrade** scope, a teammate can upgrade your plan when a limit blocks their work. See [Teams and VAs](https://crossly.net/guides/teams-and-vas).

## Marketplace account limits

Some marketplaces set their own limits, separate from your Crossly plan. Crossly tracks the two that matter most, in **Settings → Platforms** on the marketplace's card:

- **eBay — free listings this month**: choose your eBay store **Tier** (**250 (No store)**, **1,000 (Starter)**, **10,000 (Basic)**, **25,000 (Premium)** or **100,000 (Anchor / Enterprise)**) so Crossly counts your free listings correctly. Turn on **Block crossposts past free tier** and Crossly asks you to confirm before publishing the listing that would take you past it. The card also shows the **eBay selling cap (hard limit)** that eBay sets on newer or flagged accounts; past it, eBay refuses to publish until you ask eBay to raise it.
- **Etsy — listing fees this month**: a running total of Etsy listing fees.

## On the mobile app

**Settings → Subscription** in the seller app shows your **Plan**, **Status**, **Renews** date and card. Plan changes and payment updates open the billing portal (**Open billing portal**), and everything else is in **Settings → Billing** on the web.

## FAQ

:::expandablegroup
:::expandable{title="Do unused items or crossposts roll over?"}
No. Counts start again at the beginning of each calendar month.
:::

:::expandable{title="If I downgrade, do my listings come down?"}
No. Existing listings stay. The lower limits apply to new items and crossposts from then on.
:::

:::expandable{title="Do sales I import count as new items?"}
Items created automatically from detected sales don't count. Listings you import from a marketplace into Crossly are new items you've created, so they do.
:::
:::

## Related

- [Teams and VAs](https://crossly.net/guides/teams-and-vas)
- [Automation rules](https://crossly.net/guides/automation-rules)
- [Sale detection](https://crossly.net/guides/sale-detection)

---

<sub>Source: [https://crossly.net/guides/billing-and-plans](https://crossly.net/guides/billing-and-plans). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
