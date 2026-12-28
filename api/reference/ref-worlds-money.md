<!-- Synced from https://crossly.net/docs/ref-worlds-money.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Worlds money

> Read this page on crossly.net: **[crossly.net/docs/ref-worlds-money](https://crossly.net/docs/ref-worlds-money)**, the always-current version.

Endpoints in Worlds money.

- [What an experience sells: passes, developer products, subscriptions, private servers, paid access (?includeArchived=true).](https://crossly.net/docs/ref-listworldexperienceproducts) — GET /v1/worlds/experiences/{experienceId}/products
- [Create a product: price 50-100,000 cents (a private server may be free), optional per-country prices. Paid random items need an approved drop table and are never tradeable.](https://crossly.net/docs/ref-createworldexperienceproduct) — POST /v1/worlds/experiences/{experienceId}/products
- [Edit a product: name, description, icon, price, regional prices, hourly limit, on/off sale. Kind and place never change.](https://crossly.net/docs/ref-updateworldexperienceproduct) — PATCH /v1/worlds/experiences/{experienceId}/products/{productId}
- [Take a product off sale for good. Owned passes and running subscriptions keep working.](https://crossly.net/docs/ref-createworldexperienceproductarchive) — POST /v1/worlds/experiences/{experienceId}/products/{productId}/archive
- [Declared drop tables with their odds, simulation (10^6 draws) and hash.](https://crossly.net/docs/ref-listworldexperiencedroptables) — GET /v1/worlds/experiences/{experienceId}/drop-tables
- [Declare a drop table for a paid random item: cosmetic or in-experience outcomes only. Crossly pre-simulates and hashes it.](https://crossly.net/docs/ref-createworldexperiencedroptable) — POST /v1/worlds/experiences/{experienceId}/drop-tables
- [Every purchase: orderId, sub, product, price, net, state (paid/delivered/granted/refunded/revoked). Cursor-paged; ?since=.](https://crossly.net/docs/ref-listworldexperiencereceipts) — GET /v1/worlds/experiences/{experienceId}/receipts
- [Acknowledge a grant your back-end made off-server. Idempotent: a second ack reports duplicate.](https://crossly.net/docs/ref-createworldexperiencereceiptack) — POST /v1/worlds/experiences/{experienceId}/receipts/{orderId}/ack
- [Gross, tax, refunds, chargebacks, net and your share per product, plus pending / available / paid.](https://crossly.net/docs/ref-getworldexperiencerevenue) — GET /v1/worlds/experiences/{experienceId}/revenue
- [Your Crossly Carnival earnings: pending, available, held, paid; next payout; what cashing out still needs.](https://crossly.net/docs/ref-getworldearning) — GET /v1/worlds/earnings
- [Your creator ledger, newest first: every earning and reversal. Cursor-paged.](https://crossly.net/docs/ref-listworldearningledger) — GET /v1/worlds/earnings/ledger
- [Your monthly Crossly Carnival payouts.](https://crossly.net/docs/ref-listworldearningpayouts) — GET /v1/worlds/earnings/payouts
- [Your creator payout account (your own, separate from any store payout account): not_started, pending, restricted, active or payouts_unavailable.](https://crossly.net/docs/ref-getworldearningpayoutaccount) — GET /v1/worlds/earnings/payout-account
- [Start or resume Stripe onboarding for your creator payout account. Returns a one-time Stripe URL. Body: { country? } (fixed once the account exists).](https://crossly.net/docs/ref-createworldearningpayoutaccountonboard) — POST /v1/worlds/earnings/payout-account/onboard
- [Real-goods orders attributed to your games: the fee, your 20% share, and whether it is posted.](https://crossly.net/docs/ref-listworldearningaffiliate) — GET /v1/worlds/earnings/affiliate
- [The published payout formula: splits, thresholds, scheduled changes (90-day notice) and guarantees.](https://crossly.net/docs/ref-getworldeconomy) — GET /v1/worlds/economy
- [An experience's store as you see it: your regional price, odds for paid random items, what you own.](https://crossly.net/docs/ref-getworldexperiencestore) — GET /v1/worlds/experiences/{experienceId}/store
- [Open a purchase sheet for a product (paid access, a pass…). Returns checkoutPath: the player pays only in the Crossly checkout.](https://crossly.net/docs/ref-createworldexperiencepurchase) — POST /v1/worlds/experiences/{experienceId}/purchases
- [A purchase sheet: item, price, tax, total, odds, status.](https://crossly.net/docs/ref-getworldpurchase) — GET /v1/worlds/purchases/{intentId}
- [Cancel an unpaid purchase sheet.](https://crossly.net/docs/ref-createworldpurchasecancel) — POST /v1/worlds/purchases/{intentId}/cancel
- [Your experience subscriptions and private servers.](https://crossly.net/docs/ref-listworldmesubscriptions) — GET /v1/worlds/me/subscriptions
- [Cancel: no more charges; the benefit lasts to the end of the paid month.](https://crossly.net/docs/ref-createworldmesubscriptioncancel) — POST /v1/worlds/me/subscriptions/{id}/cancel
- [A fresh access code for your private server (the previous one stops working). Join with reservedCode.](https://crossly.net/docs/ref-createworldmesubscriptionprivateservercode) — POST /v1/worlds/me/subscriptions/{id}/private-server-code
- [Refund a developer product bought by mistake: within the self-refund window and before the experience granted it.](https://crossly.net/docs/ref-createworldmereceiptrefund) — POST /v1/worlds/me/receipts/{receiptId}/refund

---

<sub>Source: [https://crossly.net/docs/ref-worlds-money](https://crossly.net/docs/ref-worlds-money). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
