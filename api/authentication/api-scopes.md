<!-- Synced from https://crossly.net/docs/api-scopes.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Scopes

> Read this page on crossly.net: **[crossly.net/docs/api-scopes](https://crossly.net/docs/api-scopes)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

A scope is one permission on a token. Personal access tokens, OAuth apps, the CLI and the MCP servers all use the same vocabulary of 119 scopes, and every table on this page is generated from `packages/api-kit/src/lib/scopes.ts`: the registry the consent screen draws and every route checks. A scope that is not listed here does not exist.

| Principal | Scopes | Acts on |
| --- | --- | --- |
| Seller | 85 | A seller's store: inventory, listings, orders, the Hub, Crossly World, TCG and wallets. |
| Buyer | 30 | A shopper's own cart, orders, wishlists, offers and cashback. Never a store. |
| First-party | 4 | Crossly's own clients only. |

Two APIs, two principals: a seller token does not authenticate `/v1/buyer/*`, and a buyer token reaches nothing else.

## Choosing scopes

Follow least privilege. Ask for what the feature needs today, not what it might need later; the consent screen lists every scope, and people read it.

- A bookkeeping export needs `analytics:read`, maybe `sales:read`, and nothing else.
- A crossposter needs `inventory:read` and `listings:write`.
- An AI lister, a sourcing or a photo app that prepares listings for the seller to review needs `listings:draft`: create drafts (no `platforms`) and edit them while they are drafts. It can never publish, crosspost, relist, delist, delete or change a live listing, and it carries `listings:read`. `listings:write` does everything `listings:draft` does. See [Drafts-only apps](https://crossly.net/docs/api-listings#drafts-only-apps-listingsdraft).
- A shipping or dropshipping integration needs `orders:read` and `fulfillment:write` (tracking, carrier, mark shipped or delivered; never refunds or cancellations). Add `inventory:write` + `listings:write` to push products and stock, and `inventory:read` for `inventory.quantity_changed`. `orders:write` also works for fulfilment, but it can refund and cancel too.
- `*` is for an agent that genuinely runs your whole store, on your own token. No third-party app can ask for it.

A call without the scope it needs answers `403 insufficient_scope`, and the body names the scope it wanted and the ones the token has, so an agent can ask for a wider token instead of guessing. See [Authentication](https://crossly.net/docs/api-authentication#401-vs-403).

## Seller scopes

The **Third-party apps** column says whether an OAuth app may request the scope. A "No" scope works on your own tokens only.

| Scope | Name | Grants | Third-party apps |
| --- | --- | --- | --- |
| `*` | Full access | All read + write on every resource. Use for trusted "run my store" agents. _Your own tokens only — never grantable to a third-party app._ | No |
| `inventory:read` | Inventory — read | List items, get item details, view activity. | Yes |
| `inventory:write` | Inventory — write | Create/update/archive inventory items. | Yes |
| `listings:read` | Listings — read | List + inspect listings on every connected platform. | Yes |
| `listings:write` | Listings — write | Create, crosspost, edit, delist on any platform. | Yes |
| `listings:draft` | Listings — drafts only | Create and edit draft listings. Can never publish, crosspost, relist, delist, delete, or change a live listing. | Yes |
| `listings:manage` | Listings — managed by this app | Link marketplace listings this app already manages into Crossly, report their changes and sales, and receive delist/update requests for them. | Yes |
| `orders:read` | Orders — read | List + view orders, addresses, tracking, refund history. | Yes |
| `orders:write` | Orders — write | Submit tracking, issue refunds, mark shipped/delivered. | Yes |
| `fulfillment:write` | Fulfillment — ship orders | Add tracking numbers and carriers, and mark orders shipped or delivered. Cannot refund, cancel or otherwise change an order. | Yes |
| `inbox:read` | Inbox — read | List conversations + read messages. | Yes |
| `inbox:write` | Inbox — write | Send messages, accept/counter/decline offers. | Yes |
| `orders:refund` | Orders — refund | Refund your orders in full or in part, and cancel Crossly-marketplace orders (which refunds the buyer). Never more than the buyer paid, and each refund only once. | Yes |
| `orders:manage` | Orders — managed by this app | Act on the orders this app reported for its managed listings: receive tracking, cancel, refund and buyer-message requests for marketplaces only the app reaches, and report shipped, cancelled, refunded and delivered. | Yes |
| `messages:read` | Buyer messages — read | Read your conversations with buyers and their messages, by order or listing. Cannot see or answer offers. | Yes |
| `messages:write` | Buyer messages — reply | Reply to buyers in your existing conversations, on the marketplace they wrote on. Cannot accept, counter or make offers. | Yes |
| `sales:read` | Sales — read | View sales history + per-platform performance. | Yes |
| `sales:write` | Sales — write | Bulk-delete (soft-delete) sales rows. Doesn't un-fire payouts. | Yes |
| `analytics:read` | Analytics — read | KPIs, breakdowns, bookkeeping exports. | Yes |
| `analytics:write` | Analytics — experiments | Start, edit, stop, conclude and delete listing A/B experiments. A price experiment can change the price of the listing under test. | Yes |
| `books:write` | Books — write | Log, edit and delete business expenses, record 1099-K amounts, and update your tax profile (including business name, EIN and address). | Yes |
| `activity:read` | Activity — read | Read the action log — what happened / what was sent / what went wrong across marketplaces. | Yes |
| `vault-markets:read` | Vault Markets — read | Your vault portfolio at market prices, your positions, loans, stakes and alerts, and market pages. Read only. | Yes |
| `vault-markets:trade` | Vault Markets — trade | Act on Vault Markets as you: lend vault units, open and close shorts and leveraged longs, stake into the market pool, set alerts. Money moves only inside your own custodian account, within your limits. | Yes |
| `world:write` | World — write | Act as you in Crossly World: wear a pin, start, join or leave a crew and talk in its chat, message friends, invite a friend, equip what you own and save outfits, and name your home co-builders. Never spends or moves money. | Yes |
| `world:create` | World — create | Build for Crossly World as you: interactive objects (draft, check, preview, upload assets, submit for review, archive) and decor designs. Kept as an alias of Items — write (and of Crossly Carnival — write for Classic games). Sets an asking price in COSM for ops review; never spends, mints or moves money. | Yes |
| `world:read` | World — read | Read your Crossly World data: your look, homes, quests, pins, friends and presence summaries. Read only; replaces reading the world through activity/inventory scopes. | Yes |
| `worlds:read` | Crossly Carnival — read | Read your games (experiences), places, versions, servers, collaborators and review status. Read only. | Yes |
| `worlds:write` | Crossly Carnival — write | Create and edit your experiences, places, settings, unpublished products and collaborators, and Classic game packages. Needs a Starter plan or higher; never publishes and never moves money. | Yes |
| `worlds:publish` | Crossly Carnival — publish | Publish and roll back versions of your experiences, change rollout percentage, open or close an experience to players. What it publishes is live to everyone. | Yes |
| `worlds:data` | Crossly Carnival — data | Read and write your experiences' DataStores, MemoryStores and cross-server messages — player progress keyed by per-experience ids, never account ids. | Yes |
| `worlds:analytics` | Crossly Carnival — analytics | Query analytics, events and experiment results for your experiences. Read only. | Yes |
| `worlds:monetize` | Crossly Carnival — monetize | Create and price passes, developer products, subscriptions and private servers; read receipts and payout estimates. Never moves money — purchases go through Crossly checkout and payouts stay with you. | Yes |
| `worlds:play` | Crossly Carnival — play | Join games on Crossly Carnival as you from this app: get a join ticket for a server and appear there under your per-experience player id and display name. Only apps whose client Crossly has certified (reporting, filtered chat, your Policy, rate limits) can ask anyone but their own developer for it. Never spends or moves money; purchases still open Crossly checkout. | Yes |
| `worlds:stats:read` | Crossly Carnival — read game stats | Read a game's analytics reports and query its custom events. Read only; nothing else about the game. _Your own tokens only — never grantable to a third-party app._ | No |
| `worlds:versions:publish` | Crossly Carnival — publish game versions | Upload version bundles of a game and make a version current (publish or roll back), for CI. What it publishes is live to everyone. _Your own tokens only — never grantable to a third-party app._ | No |
| `worlds:badges:write` | Crossly Carnival — manage game badges | List, add and edit a game's badges. Badges are never deleted; players keep what they earned. _Your own tokens only — never grantable to a third-party app._ | No |
| `worlds:messaging:publish` | Crossly Carnival — message game servers | Publish a message (up to 1 KB) to every live server of a game subscribed to a topic. Reads no player data. _Your own tokens only — never grantable to a third-party app._ | No |
| `profile:showcase` | Profile — showcase this account | Show this account's marketplaces and verified sales stats on the teammate's own public profile, credited to this account. | Yes |
| `profile:read` | Seller profile — read | Read your seller profile (published and draft), the stats it can show with their exact values, your milestones and which accounts it can showcase, and read any seller’s public profile. | Yes |
| `profile:write` | Seller profile — edit and share | Edit your seller profile draft, publish it to your public page, and make share cards for it. Never changes a store, a listing or your account. | Yes |
| `items:write` | Items — write | Author wearables, decor, interactive objects, .glb models and card-designer sets as you: drafts, checks, previews, uploads and submissions for review. Needs a Starter plan or higher; sets COSM asking prices for review and never spends, mints or moves money. Supersedes World — create. | Yes |
| `toolbox:read` | Toolbox — read | Search the Toolbox asset store, insert assets into your experiences, see your library and sales, and open a purchase or refund for a paid asset. Paying always happens on Crossly checkout, by you. | Yes |
| `toolbox:write` | Toolbox — write | Publish, update and retire your own Toolbox assets (every version is reviewed). Needs a Starter plan; paid assets need Pro and a verified identity. | Yes |
| `apps:read` | Developer apps — read | Read your OAuth apps: their public directory listing and their revenue-share earnings (summary + ledger), plus Crossly Carnival client certification, conformance runs and app verification with every review decision. Read only. _Your own tokens only — never grantable to a third-party app._ | No |
| `apps:write` | Developer apps — profile and reviews | Edit the public directory profile and listing of your OAuth apps, and apply them for Crossly Carnival certification and app verification. Never approves anything itself and never grants a scope. _Your own tokens only — never grantable to a third-party app._ | No |
| `creator:read` | Creator Studio — read | Your creations and their review state, and what they earned across every rail (cash share, COSM royalties, CBX production royalties, creator codes) with the reconciliation against each ledger. Read only: never authors, prices, publishes or moves money. | Yes |
| `accounts:read` | Accounts — read | List your connected platform accounts. | Yes |
| `accounts:write` | Accounts — write | Add/remove platform accounts (may incur overage billing). | Yes |
| `automation:read` | Automation — read | List workflows, runs, approvals, the node catalog and templates (and the legacy rules/chains facades). | Yes |
| `automation:write` | Automation — write | Create/edit/activate/run/delete workflows, decide workflow approvals, rotate workflow webhook URLs; legacy rules/chains; Crossly Network pool membership. | Yes |
| `billing:write` | Billing — upgrade | Upgrade the plan when a limit blocks you. Never downgrade or cancel — those stay with the account owner. Honours the per-member spending cap. _Your own tokens only — never grantable to a third-party app._ | No |
| `team:read` | Team — read | The team roster: members, pending invitations and each member's per-store permissions. _Your own tokens only — never grantable to a third-party app._ | No |
| `team:manage` | Team — manage | Invite people to, and change permissions in, the stores you manage, never above your own level. _Your own tokens only — never grantable to a third-party app._ | No |
| `payouts:write` | Payouts — set up | Start or resume Stripe payout-account onboarding in a chosen country. Returns a Stripe-hosted link a person completes; your own tokens only, never a third-party app. _Your own tokens only — never grantable to a third-party app._ | No |
| `funding:read` | Crossly Funding — read | Your Crossly Funding offer and checklist, your line (limit, outstanding, schedule, APR), draws, repayments and monthly statements. Read only. | Yes |
| `funding:write` | Crossly Funding — borrow and repay | Apply for Crossly Funding, draw on your line for a supplier order (a debt you repay with interest), repay it, and set the share of each payout that auto-repays. Your own tokens only, never a third-party app. _Your own tokens only — never grantable to a third-party app._ | No |
| `funding:approve` | Crossly Funding — approve draws | Approve or reject Crossly Funding draws your spend controls hold (never your own). Not borrowing or the controls. Your own tokens only, never a third-party app. _Your own tokens only — never grantable to a third-party app._ | No |
| `webhooks:read` | Webhooks — read | List your registered webhook endpoints. | Yes |
| `webhooks:write` | API & webhooks | Manage API tokens and webhook endpoints: register, edit and delete webhook subscriptions and send test fires. On a team seat it also lets the member create and revoke their own API tokens. | Yes |
| `integrations:read` | Integrations — read | List notification destinations (Slack / Discord / Webhook) for notify.* automation actions. | Yes |
| `integrations:write` | Integrations — write | Add/edit/delete notification destinations. | Yes |
| `customers:read` | Customers — read | List buyers + read their per-platform aggregate history. | Yes |
| `customers:write` | Customers — write | Bulk-delete (soft-archive) buyers; bulk-export to CRMs. | Yes |
| `tax:read` | Tax — read | Mileage entries + Schedule C summaries + 1099 hints. | Yes |
| `tax:write` | Tax — write | Create/edit/delete mileage entries. | Yes |
| `catalog:read` | Catalog — read | Look up live Crossly offers by barcode, style code or LEGO set number. Read-only, and scoped to the marketplace catalog — it exposes nothing about YOUR account. | Yes |
| `policy-presets:read` | Policy presets — read | List your saved return / shipping / payment policy presets. | Yes |
| `policy-presets:write` | Policy presets — write | Create/edit/delete return / shipping / payment policy presets. | Yes |
| `channel-inventory:read` | Channel inventory — read | Read per-channel inventory controls: quantity cap, buffer, sync on/off, out-of-stock action and exclusions. | Yes |
| `channel-inventory:write` | Channel inventory — write | Set a channel's quantity cap, buffer, sync toggle, out-of-stock action and exclusion lists. | Yes |
| `product-sets:read` | Product sets — read | List your saved product sets and evaluate their current members. | Yes |
| `product-sets:write` | Product sets — write | Create/edit/delete product sets, manage their picks, and run bulk actions against a set. | Yes |
| `source-sync:read` | Source sync — read | Read source-store sync settings and status (Shopify, WooCommerce, BigCommerce, Wix, Squarespace) and the sync activity log. | Yes |
| `source-sync:write` | Source sync — write | Turn continuous source-store sync on/off, choose which fields the store owns, set deletion handling and auto-export channels, and trigger a sync now. | Yes |
| `field-rules:read` | Field rules — read | List your per-channel field rules (title / description / attribute transforms applied when publishing to a platform). | Yes |
| `field-rules:write` | Field rules — write | Create/edit/reorder/delete per-channel field rules, and preview their output for a listing. | Yes |
| `ads:read` | Ads — read | Sponsored Listings campaigns, performance reports and billing, and your Boost (pay-on-sale) listings. | Yes |
| `ads:write` | Ads — write | Create, edit, pause, resume, end and duplicate Sponsored Listings campaigns, and boost or unboost listings. Ad spend is charged from your CBX balance. | Yes |
| `wholesale:read` | Wholesale — read | Read your wholesale store: trade profile, catalogs and their items, trade buyers and access requests, customer groups, account terms, wholesale orders and invoices. | Yes |
| `wholesale:write` | Wholesale — write | Run your wholesale store: edit catalogs and trade prices, approve buyers, set groups and net terms, and record invoice payments. | Yes |
| `storefronts:read` | Storefronts — read | List your Crossly storefronts (stores), read one by id, its settings and sections, and your onboarding state. Never the person profile. | Yes |
| `storefronts:write` | Storefronts — write | Create, rename, change the slug of, publish, pause, archive and set the default among your Crossly storefronts, and edit a storefront's settings and sections. Never renames your @handle or person profile. | Yes |
| `vault-markets:shares` | Vault Shares — invest and trade | Act on Vault Shares as you: open your investor account, subscribe to offerings, place and cancel share-book orders, bid for whole items, vote on buyouts and practise on paper. Money and shares move only at the registered venue, in your own name. | Yes |
| `vault-markets:options` | Vault Markets — options | Trade fractional options on Crossly prices as you: place and cancel options orders (quoted in price or implied volatility), write covered calls against your vault units, and trade the practice book. Orders route to the partner exchange or the Crossly venue under your own margin; money moves only inside your own custodian account. | Yes |

## Buyer scopes

Buyer scopes start with `buyer:`, and the prefix is how Crossly classifies a permission as shopping rather than selling. How to use them, with the consent screen's own wording grouped by what each one lets an app do, is in the [buyer API docs](https://crossly.net/shop/docs/scopes).

| Scope | Name | Grants | Third-party apps |
| --- | --- | --- | --- |
| `buyer:profile:read` | Your profile — read | Your name, email and saved delivery address. | Yes |
| `buyer:orders:read` | Your orders — read | What you have bought on Crossly, what it cost, and where it is. | Yes |
| `buyer:cart:read` | Your cart — read | What is in your cart and what it would cost delivered. | Yes |
| `buyer:cart:write` | Your cart — write | Add and remove items, and start a checkout. Cannot complete a payment — that always happens on Crossly, with you present. | Yes |
| `buyer:wishlist:read` | Your wishlists — read | List your wishlists and what is on them. | Yes |
| `buyer:wishlist:write` | Your wishlists — write | Create wishlists and add or remove items. | Yes |
| `buyer:cashback:read` | Your cashback — read | What you have earned through Scout: pending, confirmed and paid. Separate from your orders, because an app that reads what you bought has no automatic business knowing what you earned. | Yes |
| `buyer:offers:write` | Offers — make | Send offers to sellers on your behalf. Spends nothing on its own; a seller accepting still leaves you to pay. | Yes |
| `buyer:cashback:write` | Your cashback — activate | Start a cashback click at a store on your behalf. Pays into YOUR balance and nowhere else, and cannot spend or withdraw anything. | Yes |
| `buyer:activity:write` | Your shopping activity — remember | Remember the items you compare while shopping: the product identifier, the store domain and its price. Never the page address or its contents. The link to you is dropped after 180 days. | Yes |
| `buyer:activity:read` | Your shopping activity — read | Read back what you compared, what we now have in stock that you had looked for, and the shopping profile derived from it. | Yes |
| `buyer:catalog:read` | Browse the Crossly catalogue | Search listings, read an item and check whether it is still in stock. Public information about other people’s shops — nothing about you, and nothing only you can see. | Yes |
| `buyer:monitors:read` | Your monitors — read | List the searches you are watching and what they have matched. | Yes |
| `buyer:monitors:write` | Your monitors — manage | Create and delete saved searches that notify you when something lists, drops in price or comes back in stock. Spends nothing. | Yes |
| `buyer:home:read` | Your home in Crossly World — read | Your home: who may come in, its look and layout, your co-builders, your guestbook and what you could place. | Yes |
| `buyer:home:write` | Your home in Crossly World — manage | Change who may come in and how your home looks, arrange it with what you own, choose co-builders from your friends and hide guestbook lines. Spends nothing. | Yes |
| `buyer:agent:write` | Your shopping agent — talk to it | Start and continue conversations with your Crossly shopping agent: it finds real listings for what you describe and refines them as you critique. Anything it does for you (saving, carting, offers, buying) needs that action’s own permission too. Spends nothing by itself. | Yes |
| `buyer:giftcards:read` | Your gift cards — read | The gift cards you bought (status and delivery — never another person’s code) and the gift card credit on your account, with when it expires. | Yes |
| `buyer:giftcards:write` | Your gift cards — buy and redeem | Start a gift card purchase (you still confirm the payment) and redeem gift card codes into your own Crossly balance. | Yes |
| `buyer:payment-methods:read` | Your saved cards — read | See the cards you saved on Crossly: brand, last 4 digits, expiry and which is your default. Never the card number. | Yes |
| `buyer:payment-methods:write` | Your saved cards — choose the default | Choose which of your saved cards is the default. Cannot add a card, and spends nothing. | Yes |
| `buyer:wallet:read` | Your wallet perks — read | See the discounts the NFTs in your linked wallets and Crossly wallet unlock at Crossly shops: the collection, the shop and the percent off. Never your keys, and spends nothing. | Yes |
| `buyer:offers:read` | Your offers — read | See the offers you have made, what sellers countered, and which accepted offers are waiting for you to pay. | Yes |
| `buyer:auctions:read` | Your auctions — read | See the auctions you are bidding in, have won or lost, your maximum bids, and an auction’s anonymised bid history. | Yes |
| `buyer:orders:write` | Your orders — act on them | Cancel an order before it ships, confirm you received it, open an item-not-received case, answer or escalate a case, and report a seller. Never spends money; a cancellation refunds you. | Yes |
| `buyer:feedback:write` | Your feedback — leave and revise | Leave feedback and detailed seller ratings on orders you received, and revise feedback you left in the last 60 days. | Yes |
| `buyer:history:write` | Your recently viewed — clear | Remove items from your recently viewed list or clear it. Cannot read what you viewed. | Yes |
| `buyer:follows:read` | Sellers you follow — read | List the sellers you follow and how many new listings each has put up since you last looked. | Yes |
| `buyer:follows:write` | Sellers you follow — mark seen | Clear the "new listings" count on sellers you follow. Cannot follow or unfollow anyone. | Yes |
| `buyer:checkout:write` | Buy on your behalf — spends money | Complete a purchase without you present, using a payment method you have already saved. Never accepts a card. Only works up to the spending limit you set on this specific key, and only if you switch that key on. | Yes |

## First-party scopes

Granted only to Crossly's own clients, such as the native apps.

| Scope | Name | Grants | Third-party apps |
| --- | --- | --- | --- |
| `world` | Crossly World — be you in rooms | Enter rooms as yourself: be seen by name if you choose to, wear what you own, bid in room auctions and talk to a shop’s attendant. Cannot see or change your store. _First-party Crossly clients only._ | No |
| `world:rooms` | Crossly World — arrange your own rooms | Open your own rooms and move what is on the shelves between slots. Nothing else about your rooms or your store — sharing, prices and settings stay on crossly.net. _First-party Crossly clients only._ | No |
| `world:spend` | Crossly World — buy in the World | Buy decor and cosmetics with your COSM or CBX, and buy, rent or pay upkeep on World land on your payment rails; a card that needs you opens crossly.net. Cannot see or change your store. _First-party Crossly clients only._ | No |
| `session:handoff` | Continue in your browser, signed in | Open crossly.net in your browser already signed in as you — used to check out. Your browser gets your normal account session. _First-party Crossly clients only._ | No |

## Scopes that need review

`worlds:play`, `worlds:publish` and `worlds:monetize` are too easy to misuse to hand out on registration alone. Your app can always ask **you** for them, so you can build and test; anyone else can grant them once Crossly has reviewed the app. See [App review](https://crossly.net/docs/app-review).

## Related

- [Authentication](https://crossly.net/docs/api-authentication)
- [App review](https://crossly.net/docs/app-review)
- [Buyer API scopes](https://crossly.net/shop/docs/scopes)

---

<sub>Source: [https://crossly.net/docs/api-scopes](https://crossly.net/docs/api-scopes). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
