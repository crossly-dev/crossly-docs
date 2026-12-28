<!-- Synced from https://crossly.net/guides/storefront.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your storefront

> Read this page on crossly.net: **[crossly.net/guides/storefront](https://crossly.net/guides/storefront)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Your storefront is your own shop page on Crossly: your banner, your logo, your shelves of listings, your policies. Buyers reach it from your listings, your profile, a link you share, or your own domain if you connect one.

You can run more than one store from one account. Each has its own name, URL, design and ship-from address. Your shipping and return policies, your payout account and your profile are shared across all of them.

Everything on this page lives under **Crossly Hub** in the sidebar, in two tabs: **Storefront** (the store you're working in) and **Stores** (all of them).

## The Storefront tab

**Crossly Hub → Storefront** has four pages: **Design**, **Settings**, **Checkout** and **Team access**, linked under the Storefront tile on the Hub home. If you have more than one store, it shows the one you're working in. Switch stores from the store switcher or from **Crossly Hub → Stores**.

Changes save when you choose save. If you try to leave with edits pending, a bar warns _You have unsaved changes to [store]_.

## Design: the builder

The builder has three panels on the left, **Sections**, **Theme** and **Brand**, and a **Live preview** on the right that updates as you type. Switch the preview between **Desktop** and **Mobile** to check both.

### Sections

A new storefront has no sections. Choose **Use the starter layout** for a ready-made page, or add sections one at a time with **Add section**.

| Section | What it shows |
| --- | --- |
| **Hero banner** | A big image with a headline and a button |
| **Featured listings** | A named shelf of your listings |
| **Collections** | Tiles that jump to your shelves |
| **About** | Your story, in your words |
| **Policies** | Returns, shipping and payment at a glance |
| **Social links** | Where else buyers can find you |
| **Announcement bar** | One line pinned to the top of your shop |
| **FAQ** | Answers to what buyers always ask |
| **Made by this shop** | Your live Creator Studio items, card games and worlds |

In the section list:

- **Drag** a section to reorder it.
- **The eye** hides a section from buyers without deleting it.
- **Click** a section to edit it.
- **Delete** removes it. Deleting a listings shelf removes the shelf only. The listings on it stay live.

### Theme

- **Presets**: a starting palette to pick from.
- **Brand colour**, **Accent**, **Background**, **Text**: each takes a 6-digit hex colour like #1a2b3c, or **Use the default**.
- **Font**: Clean (system), Classic serif, Typewriter, Friendly rounded or Editorial display.
- **Layout density**: Compact, Comfortable or Spacious.
- **Buttons & corners**: Rounded, Pill or Square.

### Brand

- **Logo**: square, at least 256×256.
- **Banner**: wide images look best, around 1600×400. The Hero banner section uses it.
- **Tagline**: one line, for example "Vintage denim, sourced weekly".
- **Bio**: who you are, what you sell, why buyers come back.
- **Social links**: Instagram, TikTok, X, YouTube, Facebook, Pinterest and your website.

### Publishing the design

A design is a draft until you publish it. In **Settings**, the **Design** card has a switch. While it's off, buyers see the standard storefront of your listings ("Your design is a draft"). Turn it on and buyers see your designed storefront.

Publishing the design is separate from publishing the store, which is covered next.

## Settings

### Store

The **Store** card shows the store's name and URL, with **Copy**, **Rename**, **Change URL** and **Open store**. A store's URL is crossly.net/shop/s/your-url. If Crossly generated the name for you, the card says so. Rename it whenever you like.

### Store status

| Status | What buyers see |
| --- | --- |
| **Draft** | Nothing. Publishing makes it visible once it has a live listing. Listing something publishes it too. |
| **Live** | The store, whenever it has at least one live listing |
| **Paused** | Nothing. Your listings stay put until you resume. |
| **Archived** | Nothing. Restore it to sell from it again. |

The buttons are **Publish store**, **Pause**, **Resume** and **Restore**. If something required is missing, **Publish store** shows _Finish setup to publish_ and lists what's left. That's the ship-from address, shipping, returns and payouts. See [Selling on Crossly](https://crossly.net/guides/crossly-shop).

### Ships from, Returns go to, Shipping, Returns

- **Ships from**: where this store's items leave from. Buyers see the city, and shipping is quoted from it. Pick an address from your address book (**Settings → Shipping → Ship-From Addresses**), and the store follows it when you edit that address, or choose **Custom location (this store only)** and type one.
- **Returns go to**: the address on this store's prepaid return labels. Pick one from the address book, type a **Custom address (this store only)**, or choose **No return address**.
- **Shipping** and **Returns**: a read-only summary of your shared default policies, which every store uses. Choose **Edit in Settings → Policies** (or **Set up in Settings → Policies** if you haven't made one yet) to change handling time, services, how buyers pay for shipping, international shipping and your returns. An **Incomplete** badge means a required part is missing; buyers keep seeing your last complete version until you finish it.

A store created before policies were shared may still carry **its own policy** ("This store uses its own policy. Buyers see it instead of your shared policies."). Choose **Use my shared policies** to switch it back to your defaults.

### Search & sharing

**Title** and **Description** control what Google shows and what a link to your store looks like when it's shared. Leave the description empty to use your tagline. A preview shows how it will look in search results.

## Checkout

**Crossly Hub → Storefront → Checkout** sets what buyers get at this store's checkout. Each store keeps its own:

- **Crossly checkout extras**: free shipping (sitewide or over an amount), local pickup, custom orders, same-day courier and a bundle discount. Choose **Save extras**.
- **Offer layaway**: a deposit now, the rest in installments.
- **Match my own lower prices**: sell at your lower price from another marketplace, shown as **Lowest price anywhere**.
- **Protections**: signature on delivery, identity-verified buyers and more, each with what it costs you in sales. See [Buyer protection and cases](https://crossly.net/guides/buyer-protection).
- **Ask buyers to photograph parcels on arrival**, and how long the prompt stays open.

The page header says which store you're changing (**Applies to:** the store name); pick another store there.

## Custom domain

You can put your storefront on your own domain, such as shop.yourbrand.com. The certificate for it is issued automatically on the first visit.

Use a subdomain (shop., store., etc.). The connection is a CNAME record, and most DNS providers don't allow one on a bare domain.

:::stepper
::step{title="Enter the domain"}
In **Crossly Hub → Storefront → Settings**, find **Custom domain**, type the domain (for example shop.yourbrand.com) and choose **Connect**.
::
::step{title="Let your DNS provider do it, if it can"}
Some DNS providers support one-click setup. If yours does, Crossly offers **Connect with one click**. Approve the record on your DNS provider's screen and Crossly verifies it when you come back.
::
::step{title="Otherwise, add the record yourself"}
The card shows **Pending verification** and the record to add. **Type:** CNAME. **Host:** your subdomain. **Value:** domains.crossly.net.
::
::step{title="Verify"}
Give DNS a minute to propagate, then choose **Verify DNS**. If it isn't there yet you'll see "No CNAME record found yet". If it points somewhere else you'll see what was found and what was expected.
::
:::

To stop using the domain, choose **Remove domain**. The storefront stops answering on it straight away. **Try a different domain** replaces a pending one.

## Team access

**Crossly Hub → Storefront → Team access** decides which teammates can work in this store and what they can do there. It is the only place store access is set: **Settings → Team** invites teammates and shows each one's stores read-only (**Stores: A, B**), linking here. Use **All stores** to give a teammate every store, now and future. See [Teams and VAs](https://crossly.net/guides/teams-and-vas).

For each teammate, choose **Edit** and pick what they can do:

| Permission | Covers |
| --- | --- |
| **Full access** | Everything in the store, including its settings |
| **Store settings** | Rename, design, policies, sections and publishing |
| **View store settings** | See the store and its settings without changing them |
| **Listings** | Create, edit, publish and move listings |
| **Orders** / **View orders** | Fulfil orders, buy labels and refund, or only look |
| **Messages** | Answer buyers and offers |
| **Customers** | See who bought from the store |
| **Analytics** | Sales and performance numbers |
| **Ads** | Sponsored Listings and Boost |
| **Wholesale** | Catalogs, trade buyers and invoices |

Once a teammate has access set for any store, they can reach **only** the stores you grant. Teammates with no per-store settings keep their normal team permissions across every store. Only the store's owner can see and change this tab.

## The Stores tab

**Crossly Hub → Stores** lists every store with its status and live listing count. The store you're in is marked **Working in**, and your main one is marked **Default**.

From a store's menu you can **View store**, **Rename**, **Change URL**, make it the default, **Pause**, **Resume**, **Archive** or **Restore**. **New store** creates another one. **Show archived** brings archived stores back into the list.

Archiving a store hides it from buyers and from your store switcher. Its listings stay on your account, and you can restore the store any time.

## Gotchas

- **Old links keep working.** If you change a store's URL, Crossly remembers the old one and still finds the store from it.
- **The design and the store publish separately.** A live store with an unpublished design shows buyers a standard grid of your listings.
- **Profile and store are not the same thing.** Your @handle, your name and your photo are in **Settings → Public profile**. They appear on your public profile, not on the store.

## FAQ

**How many stores can I have?** There's no store limit in the product. Each store needs its own listings to be visible.

**Can different stores have different return policies?** No. Shipping and return policies are yours, set once in **Settings → Policies** and shared by every store. Each store has its own ship-from address.

**Does a custom domain cost anything?** Crossly doesn't charge for it. You pay your registrar for the domain itself.

## Related

- [Selling on Crossly](https://crossly.net/guides/crossly-shop)
- [Discounts, group buys and loyalty](https://crossly.net/guides/discounts-and-loyalty)
- [Stories, events and lookbooks](https://crossly.net/guides/stories-events-lookbooks)
- [Teams and VAs](https://crossly.net/guides/teams-and-vas)

---

<sub>Source: [https://crossly.net/guides/storefront](https://crossly.net/guides/storefront). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
