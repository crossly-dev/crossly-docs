<!-- Synced from https://crossly.net/guides/customers.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Customers

> Read this page on crossly.net: **[crossly.net/guides/customers](https://crossly.net/guides/customers)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Your buyers are spread across a dozen marketplaces, and none of them tells you that the person who just bought on Mercari also bought from you on Poshmark last month. **Customers** pulls every buyer from every order into one list, so you can see who your repeat buyers are, what they spend, and how they behave.

Open **Orders** in the sidebar and click the **Customers** tab: "Everyone who has bought from you, across every platform." Its address is /orders/customers (old links to /customers land here).

## How customers are built

There's nothing to set up. Crossly builds the list from your orders, grouping them by the buyer's username. A buyer appears as soon as their first order is recorded, and their totals update with every new order.

:::hint{style="info" title="Same username, same customer"}
Buyers are grouped by username, ignoring capitals, across marketplaces. Someone who is "vintagefan" on both Poshmark and Depop shows as one customer with both marketplaces. Two different people who happen to share a username on different marketplaces would also be combined.
:::

## The customer list

The list shows **Repeat** (marked for buyers with more than one order), **Buyer**, **Platforms**, **Orders**, **Spent** and **Last order**.

- Switch between **All** and **Repeat** buyers.
- Sort by **Most orders**, **Highest spend**, **Most recent** or **Handle (A → Z)**.
- **Search by handle…** to find a buyer.
- Open the filter panel to narrow by **Platforms**, **Min orders** (for example 2), **Min lifetime spend** (for example 100), and **Last order from** / **Last order to**. Click **Apply**, or **Reset**.

## A customer's profile

Click a buyer to open their profile. Each buyer has their own page at `/orders/customers/<username>`, so you can refresh it or share the link, and Back returns you to the list.

- **Header**: name, avatar, **Repeat buyer** and **Verified buyer** badges, and the marketplaces they buy on.
- **Lifetime** stats: **Orders**, **Total spent**, **Avg order**, **Platforms**, **First order**, **Last order**, plus how many orders were **Cancelled**, how many **Returns** and **Disputes** they've had, and how many **Messages** and **Offers** they've sent you.
- **Contact**: **Name**, **Email**, **Phone** and **Address** where available. Most marketplaces don't share a buyer's email or address with sellers. eBay does, and it appears once the order syncs.
- **Notes**: your private notes on the buyer. Type and click **Save notes**; only you see them, and one note covers the buyer on every marketplace. Clear the box and save to remove it.
- **Marketplace profiles**: each of the buyer's public profiles, with their **Feedback**, **Followers**, **Following**, **Listings**, **Sold** and **Purchases** where the marketplace shows them, and a link to open the profile. Crossly refreshes these in the background and tells you when new details arrive.
- **Order history**: every order from this buyer, with links to each order and to the buyer on the marketplace.

Use the profile before you answer a tricky message or a low offer: a buyer with many returns and disputes deserves a more careful answer than a loyal repeat buyer.

You can also jump to a buyer from any order: **View customer** on the order's **Buyer** card.

## Bulk actions

Tick buyers (or select all) to:

- **Export CSV**: download the selected buyers.
- **Export to CRM**: send them to a connected CRM (see below). Crossly confirms how many exports were queued.
- **Email lookbook**: send one of your lookbooks to them. See the lookbooks guide in the Crossly Hub section.
- **Delete**: remove them from the customer list. Their orders stay, so your analytics are unchanged.

## Connecting a CRM

To keep buyers in your own marketing tools, go to **Settings → Integrations** and click **Connect CRM**, then pick one. It then shows under **CRM** on the same page:

- **HubSpot**, **Salesforce**, **Pipedrive** and **Zoho CRM** connect with one click.
- **Mailchimp** adds buyers to an audience (with your Mailchimp API key).
- **Custom webhook** sends buyers to any address in any JSON shape you define.

Then use **Export to CRM** on the customer list, or automate it: the **Push buyer to CRM** action with **When a listing sells** or **When an order ships** adds every new buyer automatically. See [Automation rules](https://crossly.net/guides/automation-rules).

Deleting an integration keeps its past export logs, but new exports to it fail.

## On the mobile app

The seller app has **Customers** with a **Repeat** filter and **Search by username**. A customer shows **Orders**, **Total spent**, **Avg order**, **Platforms**, **First order**, **Last order**, **Days since last**, cancellations, returns, disputes, messages and their **Order history**.

## FAQ

:::expandablegroup
:::expandable{title="Why don't I have an email address for most buyers?"}
Marketplaces keep buyers' contact details private. Crossly shows what each marketplace shares, which for most is only the username.
:::

:::expandable{title="Can I message a customer from their profile?"}
Message buyers from the order (**Message buyer**, where the marketplace allows it) or from the [Inbox](https://crossly.net/guides/unified-inbox).
:::

:::expandable{title="I deleted a customer by mistake"}
Their orders are untouched. Deleting is reversible by Crossly support, so contact us.
:::
:::

## Related

- [Orders and fulfillment](https://crossly.net/guides/orders-and-shipping)
- [Unified inbox](https://crossly.net/guides/unified-inbox)
- [Offers](https://crossly.net/guides/offers)

---

<sub>Source: [https://crossly.net/guides/customers](https://crossly.net/guides/customers). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
