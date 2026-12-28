<!-- Synced from https://crossly.net/guides/policy-presets.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Policy presets

> Read this page on crossly.net: **[crossly.net/guides/policy-presets](https://crossly.net/guides/policy-presets)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Every listing carries terms: how fast you ship, with which services and where to, whether you accept returns, and how buyers can pay. Rather than typing them into every listing, you save them as **policies** in **Settings → Policies**. One policy of each kind is your **Default**, and every listing that doesn't pick something else uses it. For the exceptions (say "No returns, final sale" for clearance, or "Heavy item, calculated shipping") you save more policies and pick them on the listing.

Your Crossly policies are the source of truth. Each marketplace gets the closest thing it supports, and each policy's page shows, per marketplace, which fields are sent, which use the marketplace's own setting, and which are enforced at Crossly checkout instead.

## The Policies page

**Settings → Policies** has five tabs: **Shipping**, **Returns**, **Payment** and **Pricing**, each a list of policies, and **General** for [vacation mode](https://crossly.net/guides/vacation-mode). Each tab has its own address (for example `/settings/policies/returns`), and clicking a policy opens its own page. The default sits at the top with a **Default** badge, and the line above the list says which one applies: "'Standard' applies to every listing that doesn't pick one."

Each policy row shows:

- A one-line summary of its terms.
- **Incomplete** if something it needs is missing. On your default this reads "Incomplete — buyers still see your last complete version", so fix it before relying on it.
- **Used by N listings**.
- **Set as default** (on any policy that isn't the default) and a **⋯** menu with **Open**, **Duplicate** and **Delete**.

Until you create a shipping policy, buyers on Crossly get the $5 standard rate. Until you create a return or payment policy, each marketplace uses its own default.

:::hint{style="info" title="A blue notice at the top?"}
If a notice says "'…' was your default, but listings without a policy were getting the $5 standard rate", click **Set as default** on it to apply that policy to those listings. Nothing changes for buyers until you do.
:::

## Create or edit a policy

:::stepper
::step{title="Open the page"}
On the tab you want, click **New** (or **Create one** on an empty list). A new policy starts as a copy of your current default, so you only change what's different. To change an existing one, click it in the list.
::
::step{title="Name it"}
Give it a **Name**, e.g. "Standard 30-day returns".
::
::step{title="Decide if it's the default"}
Turn on **Default** to make it the one every listing that doesn't pick a policy uses. The first policy you create of each kind becomes the default automatically.
::
::step{title="Fill the terms and save"}
Fill the fields. On a new policy click **Create policy**; on an existing one, the **Save** bar appears as soon as you change something. If a field is invalid, the page names it.
::
:::

### Shipping policy

"Handling time, where you ship, and the services buyers choose between."

- **Handling time**: 1 to 30 business days.
- **Ship-to rules**: where this policy ships. See [Where a policy ships](#where-a-policy-ships) below.
- **Domestic services**, with **How buyers pay for shipping**:

  - **Flat or free: the services I set**: list the **Shipping services buyers can choose (the cheapest is the default)** with their prices (0 for free).
  - **Buyer pays: calculated at checkout**: tick the **Carrier services buyers can choose** and add an optional **Handling fee (optional, once per order)**. Buyers pay the live rate of the label Crossly buys for the parcel, and the label is paid from the buyer's shipping payment, not your shipping balance. **How each marketplace gets this** shows what each marketplace receives (marketplaces without calculated shipping get a flat rate).
- **Carriers**: USPS, UPS, FedEx and DHL.
- **International services**: turn on **Ship internationally**, add services, pick **International carriers**, and optionally **Tell buyers import duties and taxes may be charged on delivery**.
- **Default package (optional)**: **Weight (oz)** and **Length / Width / Height (in)**. "Quotes calculated shipping for listings that have no package weight and dimensions of their own."
- **Offer local pickup**.

### Return policy

| Setting | Options |
| --- | --- |
| **Accept returns** | On or off |
| **Return window** | 14, 30, 60 or 180 days |
| **Return shipping paid by** | **Buyer** or **Seller** |
| **Refund method** | **Money back** or **Store credit** |
| **Return method** | **Money back only**, **Replacement**, **Exchange** or **None** |
| **Restocking fee** | A fee you deduct from returns (where allowed) |
| **Custom details (optional)** | "Any extra return instructions for buyers" |

### Payment policy

- **Accepted methods**: Credit / debit card, Apple Pay, Google Pay, PayPal, Crypto (Coinbase Commerce), Bank transfer / ACH. These apply where the marketplace lets you choose; most marketplaces run their own checkout.
- **Require immediate payment**.
- **Payment instructions (optional)**, e.g. "Combined invoices issued within 24h".

### Duplicate and delete

**Duplicate** makes a copy named "… (copy)" for you to edit. **Delete** tells you what happens before it does anything: "3 listings use this policy; they will switch to …". Listings on a deleted policy move to your default, and if you delete the default, the most recently updated remaining policy becomes the default.

## Where a policy ships

Each shipping policy has **Ship-to rules** with two lists, **Ship to** and **Never ship to**. An empty **Ship to** list means "Everywhere your shipping services reach."

Click **Add** on either list to add a **Country / region…**, **State / province…**, **Metro area…** or **ZIP / postal codes…** rule, or one of the **Quick rules**: **Alaska + Hawaii**, **US territories**, **APO/FPO/DPO**, **Lower 48** (Ship to only) and **PO boxes** (Never ship to only).

The most specific rule wins: a ZIP beats a metro area, a metro beats a state, a state beats a country. On a tie, **Never ship to** wins. For example, you can ship to the Lower 48 but never to one ZIP code.

- **Test an address**: type a buyer's state and ZIP (and optionally the street) to see **Ships here** or **Does not ship here**. Tick **Via ship-together hub** to test an order that goes through a ship-together hub.
- **Metro areas** come from US Census data. About 1 in 5 US ZIP codes (PO-box-only and single-business ZIPs) isn't in any metro, so a buyer there matches neither a metro "Ship to" nor a metro "Never ship to". Crossly warns you when you use a metro rule; add ZIP or state rules to cover those buyers.
- A policy saved before ship-to rules existed shows "Converted from your earlier ship-to settings." Edit any rule to take them over.

### How each marketplace gets your rules

Under the rules, **How each marketplace gets this** lists what each marketplace will receive:

| Marketplace | What it can follow |
| --- | --- |
| Crossly | Every rule, enforced at checkout. Buyers outside the policy can't check out, and the listing says where it doesn't ship. |
| eBay | Countries, plus Alaska/Hawaii, US Protectorates, APO/FPO and PO boxes. |
| Etsy | Countries only. |
| Grailed | Regions: US, Canada, UK, Europe, Asia, Australia/NZ, other. |
| Depop | International shipping on or off. |
| Poshmark, Mercari | Not applicable: they ship domestically on their own label. |
| Shopify, Amazon, Walmart and others | Not synced: set shipping zones on the marketplace itself. |

Then choose **When a marketplace can't follow a rule**:

- **Publish the closest it supports**: the marketplace gets the nearest thing it can do, and the difference is listed.
- **Don't publish there**: Crossly won't publish a listing on this policy to a marketplace that can't follow every rule. Those marketplaces are marked "won't publish".

## Using policies on a listing

In the Crosslister form's **Shipping & policies** section, **Return policy**, **Shipping policy** and **Payment policy** each have a picker:

- Leave it on your default (marked **· Default**), choose another policy, or pick **Use platform default** to leave it to each marketplace's own default.
- On eBay, the picker also lists the business policies already on your eBay account under **Import from eBay**.
- **Save current as preset** turns what you've set on this listing into a new policy (name it, then **Save**).
- The line under each picker summarises the choice, and the **Settings → Policies** link shows what each marketplace supports.

A new listing doesn't pin a policy: it follows your default, so if you change the default later, the listing follows. Pick a policy on the listing only when it should differ.

**Buyer pays for shipping**, in the same section, switches the listing between **A flat rate**, **Nothing: free shipping** and **Buyer pays: calculated at checkout**. Choosing calculated picks your calculated shipping policy, or creates one ("Buyer pays: calculated": USPS Ground Advantage and UPS Ground, no handling fee) if you don't have one yet.

:::hint{style="success" kind="tip" title="Do I need a package weight?"}
Only when a label will be priced from the package. A flat-rate, free-shipping or ship-on-your-own-label listing publishes without a weight. A calculated policy needs the item's weight and dimensions, or a **Default package** on the policy. A few marketplaces (Whatnot, Vinted, and Mercari or Depop on their prepaid labels) price their label by weight or package size. See [Creating listings](https://crossly.net/guides/creating-listings#package-details).
:::

## A policy's page

Each policy's page has, under its fields:

- **Used by N listings**, a link to Listings filtered to that policy.
- **Where this applies**: one row per connected marketplace account. Choose **Use this policy** (Crossly sends it, mapped to the closest thing that marketplace supports) or **Use the marketplace's own setting** (Crossly leaves the marketplace alone). On eBay you can also pick one of your own business policies. Turn on **Default for this marketplace** to make it the policy a listing on that account gets when it picks none. Click **Save** in the section to keep the changes.
- **What each marketplace receives**: per account, each field and how it gets there: **Sent**, **Marketplace setting**, **Enforced at Crossly checkout** or **Not sent**. The last two are flagged.
- **History**: every edit, rename, default change and "where it applies" change.
- **Duplicate** and **Delete** at the top.

eBay and Etsy keep policies of their own (eBay business policies, Etsy shipping profiles). Leaving an eBay or Etsy account on **Use the marketplace's own setting** means Crossly never overwrites them; **Use this policy** makes Crossly write this policy there. You can also pick eBay business policies directly in a listing's eBay tab. See [eBay](https://crossly.net/guides/ebay).

## Pricing policies

A **Pricing** policy prices a marketplace from your main price (these were the channel price rules). Set **Adjust by** (a percent, negative for a markdown), **Then add** (a fixed amount), a **Price ending** (exact, .99, .95 or a whole amount), **Never below** and **Never above**, and optionally **List in** another currency with a **Buffer on the rate**. **Category overrides** set a different adjustment for one category branch; blank fields there use the main adjustment. Turn off **Every category** to price only the overridden categories.

A pricing policy has no default. Under **Where this applies**, pick **Use this policy** on each account it should price, or **Don't apply**. One account can only be priced by one pricing policy for the same categories; if two would overlap, saving says which policy already prices it. A price you set on a listing's marketplace tab always wins.

## How other marketplaces use your policies

- **Etsy** uses your handling time as its processing time; **Walmart** and **Amazon** use it for ship-by dates.
- **Mercari** and **Etsy** read your returns choice.
- Marketplaces with fixed policies of their own (Poshmark, Depop, Vinted and others) ignore return and payment policies; their own rules apply.

## Crossly checkout extras

The **Crossly checkout extras** card holds cart rules for your own Crossly shop only: **Offer free shipping (sitewide)**, **Free shipping over ($, blank = always free)**, **Offer local pickup**, **Take custom orders**, **Offer same-day courier delivery** and **Bundle discount (%)**. No other marketplace has these, so they don't fan out. Click **Save extras** to keep your changes.

If you run more than one store, every store follows these shared policies. A store that still has its own older copy says "This store uses its own policy" in its settings and offers **Use my shared policies** to switch back.

## Vacation mode

Vacation mode has its own tab, **General**, rather than sitting under each policy kind. See [Vacation mode](https://crossly.net/guides/vacation-mode).

## Related guides

:::cards{columns="2"}
::card{title="Creating listings" href="/guides/creating-listings" icon="pencil"} Where policies are applied.
::card{title="Crossly Shipping" href="/guides/crossly-shipping" icon="package"} Buying labels for your orders.
::card{title="eBay" href="/guides/ebay" icon="tag"} Business policies on eBay.
::card{title="Returns" href="/guides/returns" icon="rotate-ccw"} Handling return requests.
:::

---

<sub>Source: [https://crossly.net/guides/policy-presets](https://crossly.net/guides/policy-presets). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
