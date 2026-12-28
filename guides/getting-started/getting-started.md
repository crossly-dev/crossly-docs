<!-- Synced from https://crossly.net/guides/getting-started.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Getting started

> Read this page on crossly.net: **[crossly.net/guides/getting-started](https://crossly.net/guides/getting-started)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

This guide takes you from a blank account to your first successful crosspost. It assumes you have at least one active marketplace account (eBay, Poshmark, whatever) and a real item to list. We'll use a pair of vintage Nike Air Max 90s as the running example.

## Step 1 — Create an account

Sign up at `https://crossly.net/register`. Choose **Continue with Google**, **Continue with Apple** or Discord, or enter an email and password (at least 10 characters, with upper case, lower case and a number) and click **Create account**. With email and password, Crossly emails you a 6-digit code: enter it and click **Verify and create account**.

If you're ever shown a yellow banner asking you to confirm your email, click **Send code** and enter the code from the email. You can't create listings or crosspost until your email is confirmed.

After signing in, a short setup tour opens once. It walks you through picking the marketplaces you sell on, connecting them, choosing a plan (pick a paid plan, or choose **Maybe later — continue on free**), importing your existing listings and turning on starter automations. Close it with the **X** any time if you'd rather poke around first: everything in it is also in this guide.

Then turn on two-factor sign-in in **Settings → Security**. See [Account and security](https://crossly.net/guides/account-security).

## Step 2 — Install the browser extension

The extension is required if you sell on any cookie-track marketplace (Poshmark, Mercari, Facebook Marketplace, Depop, Grailed, Vinted, Whatnot, Vestiaire, OfferUp, Curtsy). It's optional if you only sell on API-track platforms (eBay, Etsy, Shopify, Amazon, etc.).

1. Install it from [Downloads](https://crossly.net/downloads) (or **Install Extension** on any marketplace card in **Platforms**). Our Chrome Web Store listing is in review, so for now you download the zip and load it unpacked; the page walks you through it. It works in Chrome, Edge, Brave and other Chromium browsers
2. Pin it to the toolbar (the puzzle-piece icon → pin)
3. If you're signed in on crossly.net in the same browser, the extension signs itself in. If not, open the extension and click **Sign in to Crossly**. The extension gets its own Crossly session, never your password. It shows up under **Settings → Security → Sessions**, where you can sign it out like any other

The extension never sees your marketplace passwords. It reads the session cookies the marketplace already set in your browser and uses them to call the marketplace's own internal endpoints. Details in [Browser extension](https://crossly.net/guides/browser-extension).

## Step 3 — Connect a platform

From the dashboard, go to **Settings → Platforms**. You'll see every supported marketplace as a card with a single connect button.

For our example, connect eBay first because it's the cleanest demo.

1. Click **eBay → Connect**
2. You're redirected to `auth.ebay.com` for OAuth
3. Authorize the app — eBay sends you back to Crossly and the connection is live. Crossly asks **How far back should we import?** for your order history
4. If you didn't already have business policies on your eBay account, Crossly creates three defaults named "Crosslister Default Shipping / Returns / Payment". You can edit these in eBay Seller Hub later — Crossly respects your changes on the next listing

If you're connecting a cookie platform (Poshmark, for instance), the connect button opens a Poshmark tab. If you're already signed in, Crossly's extension picks up your session and the dashboard flips to "connected". If you aren't signed in, sign in normally — Crossly inherits the session as soon as it's established.

Each plan includes some accounts per marketplace (1 on Free and Starter, 3 on Pro, 5 on Business, 10 on Scale). On a paid plan you can add more (a second Poshmark closet, say) for $5 a month each — see [Billing and plans](https://crossly.net/guides/billing-and-plans).

## Step 4 — Create your first listing

Click **+** in the sidebar and choose **Manual listing**, or go to `https://crossly.net/listings/new`. Fill in:

| Field | Example | Notes |
| --- | --- | --- |
| Item Photos & Video | 3+ images | Up to 10 photos (JPG, PNG or WebP). The first is the cover; the same photos go to every marketplace |
| Title | `Nike Air Max 90 — Vintage 2003 White/Grey US10` | Used on every marketplace unless you override it on that marketplace's tab |
| Description | _(your boilerplate)_ | Supports [description templates](https://crossly.net/guides/listing-templates) with `{{variables}}` |
| Brand, Condition, Size, colours | `Nike`, `Pre-owned — good`, `US 10`, `White, Grey` | Crossly maps condition and size to each marketplace's own options |
| Category | `Shoes → Sneakers` | Mapped to each marketplace's category tree on publish |
| SKU | `NIKE-AM90-V03-W10-001` | Optional but recommended for bookkeeping |
| Listing Price | `$185.00` | Use the per-marketplace buttons for a different price somewhere |
| Cost of Goods | `$45.00` | Private. Flows into your profit and Schedule C |
| Listable Units | `1` | How many you have |

Each marketplace also has its own tab for anything that should differ there: a shorter eBay title, a Poshmark category. Leave a field blank on a tab and it uses the main form's value. Crossly fills eBay item specifics, Poshmark's brand field and Depop's tags from what you entered.

## Step 5 — Crosspost

Click **Create & List**. Under **Where should this list?**, every eligible connected marketplace is ticked. Untick any you don't want and click **List to N platforms**.

- Every marketplace publishes from Crossly's servers — API marketplaces through their seller APIs, extension marketplaces using the session the extension shared when you connected. No marketplace tab needs to stay open
- Each marketplace turns green when the listing is live, with a link to it
- If a marketplace is missing information, Crossly tells you which fields to fill in. If it rejects the listing, you'll see **{Marketplace} publish failed** with its reason: fix it on that marketplace's tab and click **List on {Marketplace}** again. See [Fixing failed listings](https://crossly.net/guides/fixing-failed-listings)

## Step 6 — Wait for a sale

When a buyer pays:

1. The sale is detected through whichever channel fires first (Shopify webhook, eBay/Etsy poller, the server-side cookie-platform check, or IMAP fallback)
2. The inventory item's `quantityAvailable` drops by 1; if it hits 0 the item's status flips to `sold_out`
3. Every _other_ active platform listing for that inventory item gets a delist job, run on Crossly's servers for API and cookie platforms alike
4. The order lands in **Orders → Needs fulfillment** with the platform fee already calculated
5. A WebSocket event pushes to your open tabs so the inventory page updates without a refresh

Buy a shipping label through Crossly in one click — Crossly Shipping fetches discounted carrier rates across carriers and charges the label to your prepaid shipping wallet. Tracking is auto-submitted back to the source marketplace once the label is purchased.

## What to do next

- [Core concepts](https://crossly.net/guides/core-concepts) — the data model in detail
- [Inventory model](https://crossly.net/guides/inventory-model) — how SKUs, quantities, and the sold-out cascade work
- [Crossposting](https://crossly.net/guides/crossposting) — per-platform field mapping
- [Automation rules](https://crossly.net/guides/automation-rules) — auto-share, auto-offer, auto-relist
- [The MCP agent](https://crossly.net/docs/mcp-agent) — drive your store from Claude Desktop

---

<sub>Source: [https://crossly.net/guides/getting-started](https://crossly.net/guides/getting-started). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
