<!-- Synced from https://crossly.net/guides/teams-and-vas.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Teams and VAs

> Read this page on crossly.net: **[crossly.net/guides/teams-and-vas](https://crossly.net/guides/teams-and-vas)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

When the business outgrows one person, you need help without handing over your password. Crossly teams let a virtual assistant (VA) or partner sign in with **their own** Crossly login and work in your account, limited to the jobs you give them: listing, answering the inbox, shipping orders. You can change or remove their access at any time, and they never see your password or bank details.

Manage your team in **Settings → Team**. Inviting teammates needs the **Business** or **Scale** plan.

## Roles

| Role | What they can do |
| --- | --- |
| **Virtual assistant** | Only the kinds of change you tick under **Scopes**. |
| **Admin** | Every change except billing and deleting the account. |

Some things stay with you, the owner, whatever role you give someone: downgrading or cancelling your plan and the billing portal, your sign-in security (two-factor, sessions), data exports and deleting the account. A teammate who tries one of these is told to switch back to their own account.

## Inviting someone

:::stepper
::step{title="Click Invite teammate"}
In **Settings → Team**, click **Invite teammate**.
::
::step{title="Enter their email"}
Type their **Email**.
::
::step{title="Choose how to send it"}
Under **How to send it**, choose **Email the invite** (Crossly emails them an accept link) or **Share a link** (nothing is emailed: you get a link to send them yourself, shown once). Whoever opens the link can join with any Crossly account, so send it only to the person you mean.
::
::step{title="Choose their role"}
Under **Role**, choose **Virtual assistant** or **Admin**.
::
::step{title="Choose scopes (for VAs)"}
Under **Scopes**, tick what they may change. A VA needs at least one. See the table below.
::
::step{title="Restrict how they sign in (optional)"}
Under **Login method (optional)**, choose which sign-in methods they may use: **Password**, **Google**, **Apple**, **Discord** or **Email**. Leave it empty to allow any.
::
::step{title="Send"}
Click **Create invite**. A green card confirms _Invite sent to…_, or shows the link with **Copy link** if you chose **Share a link**. Pending invitations are listed on the Team page until accepted. Invitations expire after 7 days.
::
:::

### Accepting an invitation

The teammate opens the link. If they aren't signed in, the **Team invitation** page asks them to **Sign in** or **Create account** first, and brings them back to the invitation afterwards. Once accepted they see "You're in!" and land on the dashboard.

If an emailed invitation didn't go out, the confirmation card says so. Revoke it (the bin icon on its row) and invite again with **Share a link**.

In the Crossly seller app, **Settings → Team** also has **+ Invite teammate**, with the same **Email**, **Role** and **Scopes**.

## Scopes

Scopes decide what a VA can **change**. The ones most sellers use:

| Scope | Lets them |
| --- | --- |
| **Full access** | Change everything a VA can. |
| **Inventory — write** | Create, update and archive inventory items. |
| **Listings — write** | Create, crosspost, edit and delist listings on any marketplace. |
| **Orders — write** | Submit tracking, issue refunds, mark orders shipped or delivered. |
| **Inbox — write** | Send messages and accept, counter or decline offers. |
| **Sales — write** | Delete sales records. |
| **Customers — write** | Delete buyers from the list and export them to CRMs. |
| **Automation — write** | Create, edit and delete automation rules and workflows. |
| **Accounts — write** | Add and remove marketplace accounts (which may add billing for extra accounts). |
| **Policy presets — write** | Manage return, shipping and payment policy presets. |
| **Tax — write** | Add, edit and delete mileage entries. |
| **Billing — upgrade** | Upgrade your plan when a limit blocks them. They can never downgrade or cancel. |

There are more, matching every area of Crossly (storefronts, ads, wholesale, webhooks and so on); the invite form lists them all with a description.

:::hint{style="warning" title="Scopes limit changes, not viewing"}
Teammates can open and read every area of your account, including orders, customers and analytics. Scopes control what they can change. Invite people you trust to see your business.
:::

Typical setups:

- **Lister**: Inventory — write, Listings — write.
- **Inbox and offers**: Inbox — write.
- **Shipping**: Orders — write.
- **Operations manager**: Admin.

If a teammate tries something their scopes don't allow, Crossly refuses it with a message saying which permission is missing. Click **Edit scopes** on their row to add it.

## Limiting a teammate to some stores

If you run more than one Crossly store, each store's **Crossly Hub → Storefront → Team access** page chooses which teammates can work in it. **Settings → Team** shows each teammate's stores read-only (**Stores: A, B**); click a store to open its Team access. Until you set any, a teammate reaches every store with the permissions above. Once you set store access, they reach only the stores you grant, with permissions you choose per store (a write permission includes reading). **All stores** grants every store, now and later.

## Working in someone else's account

A teammate with access to several accounts (or several stores) switches between them from the account menu (click their avatar), under **Switch store** and **Your account**. Pending invitations also appear there under **Invitations**. While they're working in yours, a banner says **You're working in** your account, and that changes affect your store, not theirs. **Back to my account** returns them to their own.

## Removing access

On **Settings → Team**:

- **Edit scopes** to change what someone can do. It takes effect straight away.
- **Remove** a member with the bin icon on their row, then **Yes, remove**. They lose access immediately, and any personal access tokens they made while working in your account stop working too.
- **Revoke** a pending invitation with the bin icon on its row, then **Yes, revoke**, so the link stops working.

## The Activity Log

**Activity Log** in the sidebar records every action across your account and marketplaces: what happened, what was sent, and what went wrong. It's where you check what was done while you weren't looking, and why something failed.

Filter by **Platform**, **Category**, **Action**, **Status** and **Date range**, and page through with **Previous** and **Next**. Click an event to see:

- **What happened** and the **Outcome**;
- the **Platform** and **Target** (the listing, order or account it acted on);
- **What was sent** and the **Result**;
- the technical detail of each call to the marketplace, useful when you contact support.

## Plans and teams

Inviting teammates needs the Business or Scale plan. If you move to a lower plan, teammates you already have keep their access and pending invitations still work, but you can't send new ones. Teammates work on your plan and its limits. See [Billing and plans](https://crossly.net/guides/billing-and-plans).

## FAQ

:::expandablegroup
:::expandable{title="Does a teammate need their own Crossly plan?"}
No. They need a Crossly login, which is free to create. They work inside your account, on your plan.
:::

:::expandable{title="Can a VA see my bank details?"}
No. Payout bank details are held by Stripe and never shown in Crossly.
:::

:::expandable{title="Can a teammate connect marketplace accounts for me?"}
Yes, with **Accounts — write**. Adding accounts beyond your plan's allowance may add extra-account billing.
:::
:::

## Related

- [Billing and plans](https://crossly.net/guides/billing-and-plans)
- [Notifications](https://crossly.net/guides/notifications)
- [Personal access tokens](https://crossly.net/guides/personal-access-tokens): for tools and AI agents rather than people

---

<sub>Source: [https://crossly.net/guides/teams-and-vas](https://crossly.net/guides/teams-and-vas). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
