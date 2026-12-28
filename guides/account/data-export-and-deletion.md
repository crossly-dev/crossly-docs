<!-- Synced from https://crossly.net/guides/data-export-and-deletion.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Download your data or delete your account

> Read this page on crossly.net: **[crossly.net/guides/data-export-and-deletion](https://crossly.net/guides/data-export-and-deletion)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Both of these live at the bottom of **Settings → Security**, in the **Danger zone**.

## Download your data

**Download account data** gives you a copy of every listing, sale, message and connection Crossly has on file for your account, as a single JSON file.

- **Secrets are left out.** Passwords, marketplace session cookies and OAuth tokens are redacted, so the file is safe to keep in cloud storage or send to an accountant.
- **It's built on the spot.** Choose the button and wait while it shows _Preparing…_. For a large account this can take a little while.
- **It's limited to a few at a time.** If you try again straight away and it fails, wait a few minutes.

JSON is a standard data format. Spreadsheet apps and most programming tools can read it. For day-to-day exports, such as sales for your taxes or inventory for a spreadsheet, the purpose-built exports are easier:

- [Schedule C export](https://crossly.net/guides/schedule-c-tax) for taxes.
- [Dashboard analytics](https://crossly.net/guides/dashboard-analytics) for sales reports.

## Cookies and privacy requests

Also in the Danger zone, **Cookies and privacy requests** lets you change what this browser allows, or ask Crossly for your data, a correction or deletion through the privacy-rights page.

## Delete your account

Deleting your account **permanently** removes it and everything tied to it: inventory, listings, sales records, messages, connections, settings and team memberships. It can't be undone once it has run. That's why there's a 30-day grace period.

### Before you delete

When you choose **Delete account…**, Crossly shows a **Before you delete** checklist of what deleting would affect:

1. **Open orders and money block it.** Crossly won't schedule deletion while you have orders that are paid, shipping or in dispute, marketplace orders still to ship, or money in your wallet. The checklist names each one, for example _You still have 2 marketplace orders to ship._ Finish them (withdraw or spend any balance) and try again.
2. **Marketplace listings stay up.** Deleting your Crossly account doesn't end your listings on eBay, Poshmark or anywhere else. The checklist counts them, with a **Delist everywhere** button next to the count. Use it (or delist them yourself) first, or they stay up with nothing syncing them. Track the delist under **Jobs**.
3. **Automations pause.** Every automation rule, workflow and scheduled post pauses as soon as you schedule deletion.
4. **Your paid plan ends.** It's cancelled at the end of the current billing period: no further charges, and no refund for the time already paid. You don't need to cancel it separately.

Also:

- **Download your data**, if you want a copy.
- **Disconnect anything else** you set up: Telegram, connected apps, paired desktop machines.

### Schedule deletion

:::stepper
::step{title="Start"}
**Settings → Security → Danger zone → Delete account…**
::
::step{title="Confirm"}
Read the checklist, then type your **account email** in the box. Optionally say what made you decide to leave.
::
::step{title="Schedule it"}
Choose **Schedule deletion**. Deletion is scheduled for **30 days from now**.
::
:::

You stay signed in afterwards, in case you change your mind. The Danger zone then shows how many days are left, how many listings will be deleted, and the exact date and time.

### During the 30 days

- Your automations stay paused, and listings on other marketplaces stay live until you delist them.
- Crossly emails you **7 days** and **1 day** before the date, with a link to keep your account.
- **Keep my account** cancels the deletion at any time before the date. Your automations and plan turn back on. If your plan can't restart by itself, Crossly says so: resume it from **Settings → Billing**.
- **If you keep using your account**, the deletion pauses. The Danger zone shows _Deletion paused_, and nothing is deleted unless you type your email again and choose **Confirm deletion** (or **Keep my account**). Signing in alone never cancels it.

### When the 30 days are up

Crossly deletes the account and everything tied to it shortly after the scheduled time, once the final reminder has reached you. After that, there's nothing left to restore.

## Your buyers' data

Deleting your account also deletes your customer records, including buyers' names, addresses and message history. If you need any of it for your own records (returns, tax, a dispute that might come back), download your data first.

## FAQ

**Can I delete just my data from one marketplace?** Disconnect that marketplace in **Settings → Platforms** instead. Deleting the whole account is all-or-nothing.

**I scheduled deletion by mistake.** Choose **Keep my account** in **Settings → Security** (or use the link in the reminder email). Nothing is removed until the scheduled date.

**Why was my deletion blocked?** An open order, money still in your wallet, or marketplace orders still to ship. The checklist names which. Resolve it and try again.

**Does deleting my account delete my teammates' accounts?** No. Teammates have their own Crossly accounts. They lose access to your store.

## Related

- [Account and security](https://crossly.net/guides/account-security)
- [Billing and plans](https://crossly.net/guides/billing-and-plans)
- [Schedule C export](https://crossly.net/guides/schedule-c-tax)

---

<sub>Source: [https://crossly.net/guides/data-export-and-deletion](https://crossly.net/guides/data-export-and-deletion). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
