<!-- Synced from https://crossly.net/guides/seller-101.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Seller 101: set up and start selling

> Read this page on crossly.net: **[crossly.net/guides/seller-101](https://crossly.net/guides/seller-101)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

This guide takes you from a brand-new account to a shop that's ready to sell. It's written for resellers who are new to Crossly, especially those coming from eBay. Work through it top to bottom. Most sellers finish setup in under an hour, and most of that time goes on Stripe and importing.

## What Crossly is

- **Your own shop on the Crossly marketplace.** Buyers find and buy your items on crossly.net, and Crossly pays you through Stripe.
- **One place to list everywhere.** You list an item once and crosspost it to eBay, Poshmark, Mercari, Depop and the other marketplaces you sell on.
- **One stock count.** When an item sells anywhere, Crossly takes it down everywhere else, so you don't sell the same item twice.

You can use either half on its own. Plenty of sellers crosspost to eBay and Poshmark and never open a Crossly shop. Others sell only on Crossly. Setup steps 3 to 8 below are needed only for selling **on Crossly itself**. If you only want to crosspost, you can skip them.

## Coming from eBay?

Most of what you know carries over. Here's where to find it.

| On eBay | On Crossly | Where |
| --- | --- | --- |
| Seller Hub | Dashboard | **Dashboard** (first icon in the left sidebar) |
| Business policies (shipping, returns, payment) | Policies | **Settings → Policies**. Each policy can be saved as a reusable preset, and one is your default |
| Managed Payments | Crossly payouts, powered by Stripe | **Crossly Hub → Payouts** |
| Item specifics | Item specifics | The **Item specifics** section of the listing form |
| Best Offer | Offers | Turn on **Accept best offers** on a listing; set auto-accept and auto-decline amounts; answer offers in **Inbox → Offers** |
| Auctions | Auctions | **Sale mode → Auction** on the listing form (eBay and Crossly) |
| Promoted Listings (general) | Boost | **Crossly Hub → Ads → Boost**. You pick a rate from 1% to 20% and pay it only when a boosted item sells on Crossly |
| Feedback | Reviews | Buyers leave 1 to 5 stars on Crossly orders; you can post one public reply from the order page |
| eBay shipping labels | Crossly labels | **Get rates** on any order's Shipping card, paid from your shipping balance |
| Markdown Manager / sales events | Timed markdowns and discounts | **Automation → Sales** for timed markdowns; **Crossly Hub → Discounts** for codes, multi-buy and loyalty |
| Handling time | Handling time | In your shipping policy (**Settings → Policies → Shipping**) |
| Time away | Vacation mode | **Settings → Policies → Vacation mode** |
| Terapeak | Sourcing and comparable sales | **Sourcing** in the sidebar; **Comparable sales** on the listing form |
| Messages | Inbox | **Inbox**, with buyer messages from your connected marketplaces in one place |
| Returns and cases | Returns & disputes | **Orders → Returns** |
| eBay Store subscription | No store fee | A Crossly shop has no monthly fee. A Crossly plan pays for crossposting and automation (see **Getting paid** below) |

Your eBay account keeps working exactly as before. Crossly connects to it, so eBay sales, fees and messages also show up in Crossly.

## The setup checklist

Do these in order. Each step says exactly where to click.

### Step 1: Create your account and verify your email

1. Go to [crossly.net/register](https://crossly.net/register).
2. Choose **Continue with Google**, **Continue with Apple** or Discord, or enter an **Email** and **Password** (at least 10 characters, with upper case, lower case and a number) and click **Create account**.
3. With email and password, Crossly emails you a 6-digit code. Enter it and click **Verify and create account**. **Send a new code** sends another.

**You can't create listings or crosspost until your email is verified.** Signing up with a code verifies it. If it ever isn't, a yellow banner at the top of every page says so: click **Send code**, enter the code from the email and click **Verify**.

**The welcome tour.** The first time you sign in, a short setup tour opens. It covers verifying your email, picking your marketplaces, connecting them, choosing a plan (pick a paid plan, or choose **Maybe later — continue on free**), importing your listings and turning on starter automations. Everything in it is also covered below, and you can close it at any time with the **X**.

### Step 2: Turn on two-factor authentication

Your Crossly account controls your marketplaces and your money, so protect it.

1. Go to **Settings → Security**.
2. On **Settings → Security**, choose one of the **Authenticator app** or **Passkeys** cards:

   - **Authenticator app:** click **Set up TOTP**, scan the QR code with Google Authenticator, 1Password, Authy or similar, enter the 6-digit code and click **Verify**.
   - **Passkey:** name it (for example "MacBook Touch ID") and click **Add**. Your device will ask for Touch ID, Windows Hello or your security key.
3. Save your **backup codes** somewhere safe. They're shown only once. If you lose your phone, they get you back in.

Crossly may ask you to **Confirm it's you** (your password, a code or a passkey) before a change like this. At sign-in, tick **Trust this device for 30 days** on your own computer to skip the second step there.

On the same page, **Sessions** shows every device that's signed in, so you can sign out any you don't recognise. More in [Account security](https://crossly.net/guides/account-security).

### Step 3: Set up your shop profile

Your Crossly shop has its own name, address, logo and banner. Set them up under **Crossly Hub → Storefront**.

1. Open the **Design** tab and choose **Brand**. Add:

   - a **Logo**, square and at least 256×256;
   - a **Banner**, about 1600×400;
   - a **Tagline** and **Bio**, which is your "About" text;
   - your social links, if you want them shown.
2. Open the **Settings** tab. Under **Store**, use **Rename** to set the shop name and **Change URL** to choose its address. Your shop lives at `crossly.net/shop/s/your-shop-name`.
3. Save from the bar at the bottom of the page.

Your **personal profile** (your name, username, avatar and public page at `crossly.net/seller/your-username`) is separate and lives in **Settings → Public profile**. Buyers see your shop; your profile is about you. More in [Your storefront](https://crossly.net/guides/storefront).

### Step 4: Add your ship-from address

Buyers see your city, and shipping is quoted from this address.

- **Quickest:** **Crossly Hub → Storefront → Settings → Ships from**. Enter **City**, **State / region**, **ZIP / postcode** and **Country**, then save.
- **For labels too:** **Settings → Shipping → Ship-From Addresses**. Add your full address and make it the default. Crossly uses the default for every listing's location and for the labels you buy.

Doing both is best. Your ship-from country also becomes the suggested country for your payout account in Step 7.

### Step 5: Create your shipping policy

1. Go to **Settings → Policies** and open the **Shipping** tab.
2. Create a policy (or edit the default) and give it a **Name**, for example "Standard shipping".
3. Set your **Handling time**: how many business days you need to ship (1, 2, 3, 5, 10, 15 or 30).
4. Under domestic services, choose **How buyers pay for shipping**:

   - **Flat or free: the services I set.** You add the services and prices buyers can choose between.
   - **Buyer pays: calculated at checkout.** The buyer pays the live label price at checkout, and you print that already-paid label from the order.
5. Optionally add international services, a **Default package** size and weight, and **Offer local pickup**.
6. Turn on **Default** so every listing that doesn't pick a policy uses this one, then click **Save**.

### Step 6: Create your return policy

1. Still in **Settings → Policies**, open the **Returns** tab.
2. Choose whether to **Accept returns**. "No returns" is allowed.
3. If you accept returns, set:

   - the **Return window** (14, 30, 60 or 180 days);
   - who pays return shipping (**Buyer** or **Seller**);
   - the **Refund method**, **Return method** and any **Restocking fee**.
4. Make it the **Default** and **Save**.

Your Crossly policies are the source of truth. Each marketplace you crosspost to gets the closest match it supports. When you choose a policy on a listing, you can also bring in one of the policies you already use on a connected marketplace, such as your eBay business policies. More in [Policy presets](https://crossly.net/guides/policy-presets).

### Step 7: Set up payouts with Stripe

Crossly pays you through Stripe. Stripe handles your bank details and identity checks; Crossly never sees your bank information.

1. Go to **Crossly Hub → Payouts**.
2. Choose the **Country of your bank account**. **This can't be changed later.**
3. Click **Connect with Stripe** and complete Stripe's form: your personal details, identity check and bank account. If you leave part-way through, the button becomes **Finish payout setup**.
4. When the badge shows **Active — accepting payouts**, you're done.

**Where payouts work.** You can get paid in the **United States, Canada, the United Kingdom, Switzerland, the EU, Norway and Liechtenstein**. In other countries you can still crosspost to other marketplaces, but you can't sell on Crossly yet. Outside the US, Stripe pays you in your bank's local currency.

**Payout schedule.** Under **Payout schedule**, choose **Daily**, **Weekly**, **Monthly** or **Manual — only when I ask**. Standard payouts are free. **Pay out instantly** sends your available balance in minutes for 1.5% (minimum $0.50); it's for US dollar payouts only.

**When money becomes available.** Crossly holds each sale's money for a short time after delivery so a buyer can raise a problem. New sellers start on the shortest track history allows, and it gets faster as you sell:

| Your level | Released after delivery is confirmed | Released if tracking never confirms delivery | Most money waiting at once |
| --- | --- | --- | --- |
| New seller | 5 days | 21 days after the sale | $2,000 |
| Building history | 3 days | 21 days after the sale | $10,000 |
| Established | 2 days | 14 days after the sale | $50,000 |
| Trusted | 1 day | 10 days after the sale | No limit |

A few things can add a short wait:

- **Large orders and limits.** An order of $500 or more, or money above your level's limit, is released by the Crossly team after a check.
- **Open disputes.** A dispute pauses that order's payout until it's resolved.
- **Identity check.** Once your total payouts pass $500, you need to verify your identity (a photo ID and a selfie) before the next payout. Click **Verify identity** under **Identity verification** on **Crossly Hub → Payouts**. It's one check for your whole Crossly account.
- **Price cap.** Until Stripe finishes verifying your account, you can list items priced up to $2,000.

More in [Payouts](https://crossly.net/guides/payouts).

### Step 8: Taxes

- **US sales tax:** Crossly collects it from the buyer at checkout as the marketplace facilitator, but only in the states where it's registered to collect. Where it collects, the tax goes to the state and is never part of your payout. Where it doesn't, the buyer pays no sales tax, and if you're required to collect sales tax there you may owe it. Each Crossly order says which, and **Crossly Hub → Payouts → Sales tax** lists the sales Crossly didn't collect on. See [Sales tax on Crossly sales](https://crossly.net/guides/crossly-sales-tax).
- **Tax forms (US):** Stripe issues your 1099-K once your Crossly sales pass $600 in a year. If you see an **Add tax info for 1099-K** badge on the Payouts page, finish your tax details in Stripe. **Marketplace earnings** on the Payouts page shows your progress toward the threshold.
- **Your own records:** **Analytics → Tax** builds a Schedule C summary and a transactions CSV.

Crossly doesn't give tax advice. If you're unsure what you owe, ask a tax professional.

### Why your shop can't publish until steps 4 to 7 are done

Crossly asks for the same basics eBay does before a buyer can pay you:

1. a ship-from address;
2. a shipping policy (a handling time and at least one way to ship);
3. a return policy (even if it's "no returns");
4. an active payout account.

Until all four are done, a new listing can't go live on Crossly and your store can't be published. Crossly shows a **Finish setup to list on Crossly** checklist with a link to fix each missing item. Click **Check again** once you've fixed one. Crossposting to other marketplaces isn't affected.

When everything is ready, your store goes live by itself with your first Crossly listing, or you can click **Publish store** under **Crossly Hub → Storefront → Settings → Store status**.

## Connect your marketplaces

Go to **Settings → Platforms**. Every marketplace has a card with a **Connect** button.

### eBay (one click)

1. On the eBay card, click **Connect**.
2. Sign in to eBay and approve Crossly.
3. Back in Crossly, choose **How far back should we import?** (None, 30 days, 90 days, 1 year or All time) for your order history.

Your eBay account must have business policies turned on (a one-time switch in eBay Seller Hub). If you don't have any, Crossly creates three defaults named "Crosslister Default Shipping", "Crosslister Default Payment" and "Crosslister Default Returns". Shopify, WooCommerce, Reverb, Discogs and the other stores connect the same way, or by pasting a key the card asks for. More in [eBay](https://crossly.net/guides/ebay).

### Poshmark, Mercari, Depop and other marketplaces (with the browser extension)

Poshmark, Mercari, Depop, Facebook Marketplace, Grailed, Vinted, Whatnot, Vestiaire Collective, OfferUp and Curtsy connect through the Crossly browser extension. It works on a computer, in Chrome, Edge, Brave, Opera and other Chromium browsers, not on a phone.

**Install the extension:**

1. Go to [crossly.net/downloads](https://crossly.net/downloads) and download the browser extension. While the Chrome Web Store listing is in review, it comes as a .zip file.
2. Unzip it, open `chrome://extensions`, turn on **Developer mode** and click **Load unpacked**. Select the unzipped folder.
3. Pin Crossly from the puzzle-piece menu in your toolbar.
4. If you're signed in to crossly.net in the same browser, the extension signs in by itself. If not, open the extension and click **Sign in to Crossly**.

**Connect a marketplace:**

1. On the marketplace's card in **Settings → Platforms**, click **Connect**. If asked, pick your region.
2. The marketplace opens in a new tab. If you're already signed in there, you're done. If not, sign in as usual.
3. Crossly shows **Connected** and the account name.

Crossly never sees your marketplace password. You only sign in on the marketplace's own website. Listing, delisting and syncing then run in the background: you don't need to keep the marketplace tab, or the browser, open.

### Keeping connections healthy

- Marketplaces sign you out from time to time. When that happens, the card says **Needs reconnect** or **Session expired**, and you'll get an alert in the bell, by email and as a push notification.
- **Reconnect** means signing in to that marketplace again so Crossly can carry on. Click **Reconnect** on the card. For extension marketplaces, it opens the marketplace so you can sign in. For eBay and other one-click stores, it takes you back through the approval.
- While an account needs reconnecting, its sales and listing changes don't sync. Reconnect promptly. Delists that failed in the meantime are sent again automatically when you reconnect.
- **Disconnect** on Crossly also signs you out of that marketplace in this browser.
- Each marketplace account can be connected to only one Crossly account.
- Your plan includes 1 account per marketplace (3 on Pro, 5 on Business, 10 on Scale). On a paid plan, extra accounts are $5 a month each.

More in [Browser extension](https://crossly.net/guides/browser-extension) and [Marketplaces that connect through the extension](https://crossly.net/guides/cookie-platforms).

## Bring your inventory

You don't need to retype anything you already have listed.

1. Go to **Listings** (or **Inventory**) and click **Import**.
2. Pick the marketplaces to import from (for eBay, also pick the eBay site).
3. Under **What do you want to import?**, keep **Both** (inventory items and their listings), or choose **Inventory only** or **Listings only**.
4. Leave **Also list on Crossly** ticked to put each item in your Crossly shop as well. Tick **Include sold & delisted** if you want your history too.
5. Optionally open **Advanced filters** to import only some listings, by date, price, condition or a maximum count.
6. Click **Start Import**. Progress shows in the bottom-right corner, and you can keep working.

**How matching works.** If the same item is listed on two marketplaces, Crossly merges it into one inventory item when the SKUs match or the photos clearly match. Anything it isn't sure about appears under **Possible duplicates from this import**, where you choose **Same item** or **Different**. Nothing is merged without your say-so.

**Check the results.** Each import has a summary page under [crossly.net/jobs](https://crossly.net/jobs) showing what was imported, skipped and failed, per marketplace.

**Add your costs.** Imports bring in prices, not what you paid. For accurate profit, add each item's cost: the **Cost of Goods** field on the listing, or **Invoices → Cost of Goods (Landed)** on the inventory item. More in [Net profit and cost of goods](https://crossly.net/guides/net-profit-and-cogs).

## Your first listing

Click **+** in the sidebar and choose **Manual listing**, or go to [crossly.net/listings/new](https://crossly.net/listings/new).

1. **Item Photos & Video:** up to 10 photos (JPG, PNG or WebP, 15 MB each). The first photo is the cover.
2. **Item Details:**

   - **Title** (required);
   - **Description**;
   - **Brand**, **Condition**, colours and **Size**;
   - **Category**;
   - **SKU**.
3. **Sale mode:** **Fixed price**, **Auction** and others.
4. **Price:**

   - **Listing Price** (required). Use the per-marketplace buttons if you want a different price somewhere.
   - **Cost of Goods**, which is private.
   - **Listable Units**: how many you have.
5. **Shipping & policies:** pick your shipping, return and payment policies, or leave them on your defaults.
6. **Package Details:** weight and dimensions, for calculated shipping and labels.
7. **Item specifics:** brand, size, style and the other details each marketplace's search uses.

Each marketplace also has its own tab for anything that should differ there, such as a shorter eBay title or a Poshmark category. Leave a field blank on a tab and it uses the main form's value.

**Publish.** Click **Create & List**. Under **Where should this list?**, every eligible marketplace is ticked. Untick any you don't want and click **List to N platforms**. Each marketplace turns green when the listing is live. If one is missing information, Crossly tells you exactly which fields to fill in. If a marketplace rejects the listing, you'll see **{Marketplace} publish failed** with its reason. Fix it on that marketplace's tab and click **List on {Marketplace}** again. More in [Fixing failed listings](https://crossly.net/guides/fixing-failed-listings).

### How stock stays in sync

- **When an item sells anywhere, Crossly takes it down everywhere else** once none are left. This is always on.
- **If you have more than one,** Crossly lowers the quantity on marketplaces that support quantities (eBay, Etsy, Shopify, Poshmark, Whatnot, Depop and Crossly). On single-item marketplaces (Mercari, Grailed, Vinted, Facebook and others), it ends the sold listing and posts a fresh one while stock remains.
- **Per-marketplace control:** in each account's settings on **Settings → Platforms** (the cog), set whether to **Sync quantity to this account**, a **Quantity cap**, a **Buffer (hold back)**, and what happens **When it sells out here**.
- **Speed:** eBay tells Crossly about a sale straight away. Extension marketplaces are checked about every 30 minutes, so a sale there can take up to roughly half an hour to clear elsewhere.

More in [Auto-delist](https://crossly.net/guides/auto-delist) and [Multi-quantity and channels](https://crossly.net/guides/multi-quantity-and-channels).

## Orders and shipping

Every order, from Crossly and from your connected marketplaces, is in **Orders**. The pills along the top pick the view: **All**, **To ship**, **In transit** and **Delivered**. Every other status (label ready, shipped, completed, disputed, cancelled, late, refunded) is in **Filters**, where you can pick several at once. Click an order to open it.

You can ship each order in one of three ways from its **Shipping** card:

| Option | When to use it | What you do |
| --- | --- | --- |
| **Buyer-paid label** | A Crossly order where the buyer paid calculated shipping | Click **Buy label**. It's already paid for, and nothing comes out of your balance |
| **Crossly labels** | You want a discounted USPS or UPS label | Click **Get rates**, check the address and package, pick a rate and click **Purchase Label**. Print as a 4×6 thermal or 8.5×11 sheet |
| **Enter tracking manually** | You bought a label elsewhere | Click **Enter tracking**, paste the **Tracking number**, pick the carrier (or **Auto-detect**) and click **Save** |

Some notes on each:

- **Crossly labels** are paid from your **Shipping balance**: top it up with **Add funds** ($5 minimum). Labels cost the carrier rate plus 5%. You can **Void label** within 30 days if it hasn't been scanned, and the full amount goes back to your balance.
- **Marketplace orders:** eBay orders can use eBay's own labels, and Poshmark and Whatnot labels are pulled into Crossly for you.
- **Tracking is sent for you.** When you buy a label or enter tracking, Crossly sends the tracking to the marketplace the order came from, so you don't also have to mark it shipped there.
- **Status follows the carrier.** A new label shows **Label ready**. The order becomes **In Transit** at the carrier's first scan, then **Delivered**.
- **Ship-by dates.** Marketplace orders show **Ship by {date}** with the days left. You get reminders about 48 and 24 hours before the deadline.
- **Crossly orders:** ship within your handling time. **A Crossly order that isn't shipped within 7 days is cancelled and refunded to the buyer automatically.**

More in [Orders and shipping](https://crossly.net/guides/orders-and-shipping) and [Crossly Shipping](https://crossly.net/guides/crossly-shipping).

## Returns, cancellations, disputes and messages

**Returns under your policy (Crossly orders).** When a buyer starts a return within your return window, it appears on the order as a **Buyer return** card. If you pay return shipping, the buyer gets a prepaid label; otherwise they add their own tracking. When the item is back, click **Mark received & refund**.

**Problems with an order (disputes).** A buyer can open a case for **Item not received** (only after the expected delivery date), **Not as described**, **Arrived damaged**, **Wrong item**, **Counterfeit** or **Other**. You'll find it under **Returns → Disputes**.

- **You have 72 hours to respond.** If nobody responds in time, the Crossly team reviews the case.
- Under **Resolve this dispute**, you can:

  - give a **Full refund**;
  - give a **Partial refund** (the buyer keeps the item);
  - **Approve return**, which sends the buyer a prepaid label to your return address;
  - **Decline** with a reason;
  - accept the buyer's counter-offer.
- Reply to the buyer with **Send reply**. For not-received claims, the **Proof of delivery (PDF)** link on the order helps.
- The payout for that order waits until the case is closed. Card chargebacks also show up here as cases.

**Cancellations.** On a Crossly order, the buyer can cancel instantly for a full refund until you buy a label. If you can't fulfil a Crossly order (for example it sold elsewhere at the same moment), message the buyer and ask them to cancel from their order before you buy a label. For marketplace orders such as eBay, use **Cancel order** on the order page.

**Buyer messages.** **Inbox** collects buyer messages from Crossly, eBay, Poshmark, Mercari, Depop, Grailed, Vinted, Facebook Marketplace, Whatnot, OfferUp, Reverb and Cardmarket. Reply right in Crossly instead of opening each app. Offers appear under **Offers**, with **Accept**, **Counter** and **Decline**. **Saved replies** keeps your common answers one click away.

More in [Returns](https://crossly.net/guides/returns), [Buyer protection and cases](https://crossly.net/guides/buyer-protection) and [Inbox](https://crossly.net/guides/unified-inbox).

## Getting paid

### Crossly's fee

Selling in your Crossly shop costs **5% + $0.30 per item sold**:

- It's charged on the item price, not on shipping or tax.
- Card processing is included.
- There's no listing fee and no store fee, and the rate is the same on every plan.

**Worked example.** You sell a $50.00 jacket and charge $8.00 flat shipping.

|  | Amount |
| --- | --- |
| Item price | $50.00 |
| Shipping the buyer paid | $8.00 |
| Crossly fee: 5% of $50.00 + $0.30 | −$2.80 |
| **Paid out to you** | **$55.20** |

From that, you pay for your label. A $7.50 Crossly label, for example, costs about $7.88 with the 5% label fee, which leaves you $47.32 before your cost of goods. If you used **Buyer pays: calculated at checkout**, the buyer's shipping pays for the label directly instead. If you boosted the item, the Boost rate you chose (for example 5%, or $2.50 on $50) is also taken when it sells.

**If you use an app.** An app you connect to Crossly (a dropshipping or listing tool, for example) can charge a revenue share on the listings it manages or creates for you, **only when they sell on your Crossly shop**. Sales on eBay or any other marketplace never carry an app fee. You agree to that share when you connect the app, and on a Crossly shop sale it is taken as well as Crossly's fee, from your take-home after Crossly's fee, before the payout reaches you. For example, with an app that takes 3%, a $50.00 sale works out like this:

|  | Amount |
| --- | --- |
| Item price | $50.00 |
| Crossly fee: 5% of $50.00 + $0.30 | −$2.80 |
| Your take-home | $47.20 |
| App share: 3% of $47.20 | −$1.42 |
| **Left before shipping** | **$45.78** |

The share is worked out when the item sells, from the item price less Crossly's fee; a refund gives back the matching part of it. Listings you create yourself never pay an app share, and pressing **Unlink** on a listing ends the app's share on its future sales. You can see which apps take a share in **Settings → API & developers** (Connected apps), on the listing itself ("Managed by …" or "Created by …"), and as an **App share** line on the order.

Sales on eBay, Poshmark and other marketplaces pay those marketplaces' own fees. **Crossly takes nothing from them.** Crossly records each marketplace's fee on the order so your profit is accurate.

### Crossly plans

Your plan covers crossposting and automation. You don't need a paid plan to sell in your Crossly shop.

|  | Free | Starter | Pro | Business | Scale |
| --- | --- | --- | --- | --- | --- |
| Price per month | $0 | $29 | $59 | $99 | $300 |
| Price per year | $0 | $290 | $590 | $990 | $3000 |
| New items per month | 25 | 150 | 500 | 10,000 | 100,000 |
| Crossposts per month | 50 | 500 | 2,000 | 100,000 | 1,000,000 |
| Automation rules | 1 | 5 | 20 | Unlimited | Unlimited |
| Accounts per marketplace included | 1 | 1 | 3 | 5 | 10 |
| Team members (VAs) | — | — | — | Yes | Yes |

Start on Free and upgrade when you outgrow it. Manage your plan in **Settings → Billing**. More in [Billing and plans](https://crossly.net/guides/billing-and-plans).

### Timing and reports

- **When the money arrives:** see the release table in Step 7 of the setup checklist. The Payouts page shows **Available** (ready to pay out) and **Pending** (settling from recent sales).
- **Profit:** **Analytics** shows sales, fees and net profit across every marketplace. Net profit is the sale price minus marketplace fees, any app share, your cost of goods and shipping you paid.
- **Exports:** **Analytics → Bookkeeping** has **Export CSV**; **Analytics → Tax** has your Schedule C summary.

## The browser extension and the mobile app

- **Browser extension:** needed only for Poshmark, Mercari, Depop and the other marketplaces listed under **Connect your marketplaces**. Install it once on the computer you use, keep it signed in, and leave it installed. You don't need it for eBay, Shopify or selling on Crossly.
- **Mobile app:** the Crossly seller app is coming soon, and it isn't in the App Store or Google Play yet. Until then, crossly.net works in your phone's browser for orders, messages and listings. Connecting extension marketplaces needs a computer, and the **Connect on desktop** button explains this.
- **Notifications:** turn on browser notifications in **Settings → Account & notifications → Where alerts reach you** (under **This browser**), and choose which events alert you (sales, ship-by reminders, disputes, offers, messages) in **Settings → Account & notifications → Alerts**.

## Troubleshooting

**"My listing didn't publish on Crossly."** Your shop setup isn't finished. Crossly shows **Finish setup to list on Crossly** with what's missing: ship-from address, shipping policy, return policy or payouts. Fix each one (the links take you to the right page) and click **Check again**. If payouts show **Restricted — Stripe needs more info**, open **Crossly Hub → Payouts** and finish what Stripe asks for.

**"My listing didn't publish on another marketplace."** Open the listing and look at that marketplace's tab. Crossly lists the missing fields, or shows the marketplace's own error. Fix it there and click **List on {Marketplace}**. If Crossly asks you to verify your email, click **Send code** on the yellow banner at the top of the page and enter the code from the email.

**"A marketplace disconnected."** Go to **Settings → Platforms** and click **Reconnect** on the card that says **Needs reconnect** or **Session expired**. Sign in to the marketplace when it opens. If the card says **Install Extension** or **Sign in to extension**, the extension isn't installed or isn't signed in in this browser: see **Connect your marketplaces** above.

**"My payout is pending."** **Pending** money is waiting for its release date: after delivery is confirmed, by your seller level (see the table in Step 7). It can also be waiting because:

- the order has an open dispute;
- the order is $500 or more, or over your level's limit;
- you need to **Verify identity** on **Crossly Hub → Payouts**;
- your payout account isn't **Active**.

**"An item sold on two channels."** The second order shows a red **Oversold** badge. Cancel or refund that order: **Cancel order** for marketplace orders, or ask the buyer to cancel a Crossly order before you buy a label. Then message the buyer. To make this less likely, keep connections healthy (an expired connection can't delist). For your last few units, consider a **Buffer (hold back)** in the account's settings on **Settings → Platforms**.

**"An item is still live after it sold."** The listing shows **Still live on {Marketplace}** with the reason. If it says **reconnect**, reconnect that marketplace and Crossly retries for you. Otherwise click **Retry delist**.

**"I can't connect Poshmark (or Mercari, Depop…) on my phone."** Extension marketplaces connect from a computer. Once connected, everything else works from any device.

## Where to get help

- **In Crossly:** press **?** on any page, or use the help button, to search the guides or ask a question about the page you're on.
- **Guides:** [crossly.net/guides](https://crossly.net/guides) covers every feature in detail.
- **Community:** [crossly.net/community](https://crossly.net/community). Resellers and the Crossly team answer questions every day.
- **FAQ:** [crossly.net/faq](https://crossly.net/faq).
- **Status:** [crossly.net/status](https://crossly.net/status). Check here first if something stops working for everyone.
- **Email:** [support@crossly.net](mailto:support@crossly.net) for account and billing problems.

---

<sub>Source: [https://crossly.net/guides/seller-101](https://crossly.net/guides/seller-101). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
