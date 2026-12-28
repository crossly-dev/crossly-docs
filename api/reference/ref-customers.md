<!-- Synced from https://crossly.net/docs/ref-customers.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Customers

> Read this page on crossly.net: **[crossly.net/docs/ref-customers](https://crossly.net/docs/ref-customers)**, the always-current version.

Endpoints in Customers.

- [List aggregated customers (group-by lower(buyer_username)), each with its best avatar, display name and star rating.](https://crossly.net/docs/ref-listcustomers) — GET /v1/customers
- [The buyer panel for one buyer handle: lifetime orders and spend across platforms, returns, disputes, last order, loyalty tier and points, open offers, notes and VIP / Problem flags.](https://crossly.net/docs/ref-getcustomerresolve) — GET /v1/customers/resolve
- [Get one customer: recent 50 orders, buyer profiles per platform, and stats over all of their orders.](https://crossly.net/docs/ref-getcustomer) — GET /v1/customers/{handle}
- [Your loyalty club: tiers and how many members are in each.](https://crossly.net/docs/ref-getloyaltyclub) — GET /v1/loyalty/club
- [Create or update your loyalty club: name, on/off, and up to 6 spend tiers each with a discount (≤ 30%) and perks.](https://crossly.net/docs/ref-updateloyaltyclub) — PUT /v1/loyalty/club
- [Your loyalty club’s members, by spend with you.](https://crossly.net/docs/ref-listloyaltymembers) — GET /v1/loyalty/members
- [Your loyalty program: qualification (spend, orders, points), window, joining, downgrade and grace, and its tiers with typed perks.](https://crossly.net/docs/ref-getloyaltyprogram) — GET /v1/loyalty/program
- [Create or update your loyalty program settings.](https://crossly.net/docs/ref-updateloyaltyprogram) — PUT /v1/loyalty/program
- [Add a tier: name, look, threshold and typed perks (% off, free shipping, early access, members-only listings, wholesale access, token gates, airdrops, Bucks, World items, event tickets, …).](https://crossly.net/docs/ref-createloyaltytier) — POST /v1/loyalty/tiers
- [Replace a tier. Members holding it get the edited perks.](https://crossly.net/docs/ref-updateloyaltytier) — PUT /v1/loyalty/tiers/{id}
- [Delete a tier; its members are re-evaluated.](https://crossly.net/docs/ref-deleteloyaltytier) — DELETE /v1/loyalty/tiers/{id}
- [Your loyalty members with tier, standing, grace and overrides; search, tier, status and sort filters.](https://crossly.net/docs/ref-listloyaltyprogrammembers) — GET /v1/loyalty/program/members
- [One member: standing, tier, progress, perks held, history and any override.](https://crossly.net/docs/ref-getloyaltyprogrammember) — GET /v1/loyalty/program/members/{id}
- [Pin a member to a tier (tierId null clears the pin), with a reason.](https://crossly.net/docs/ref-createloyaltyprogrammemberoverride) — POST /v1/loyalty/program/members/{id}/override
- [Crossly buyers who bought from you and are not loyalty members yet (q searches by name): who you can invite.](https://crossly.net/docs/ref-listloyaltyprograminvitecandidates) — GET /v1/loyalty/program/invite-candidates
- [Invite Crossly buyers to your loyalty program by user id (up to 500); returns how many were newly invited.](https://crossly.net/docs/ref-createloyaltyprograminvite) — POST /v1/loyalty/program/invite
- [Your loyalty rewards shelf: typed perks members buy with points, each with its cost, stock left, per-member limit and how many were redeemed.](https://crossly.net/docs/ref-listloyaltyrewards) — GET /v1/loyalty/rewards
- [Replace the rewards shelf (up to 50 rewards). A price perk (% off, $ off, free shipping) is redeemed as a single-use code.](https://crossly.net/docs/ref-updateloyaltyreward) — PUT /v1/loyalty/rewards
- [Add a reward to the shelf, or replace the one with this id.](https://crossly.net/docs/ref-updateloyaltyrewardbyrewardid) — PUT /v1/loyalty/rewards/{rewardId}
- [Take a reward off the shelf. Perks already redeemed stay with their buyers.](https://crossly.net/docs/ref-deleteloyaltyreward) — DELETE /v1/loyalty/rewards/{rewardId}
- [A member’s points history: purchases, hunts, event check-ins, photo reviews, group buys, manual grants and redeemed rewards.](https://crossly.net/docs/ref-listloyaltyprogrammemberpoints) — GET /v1/loyalty/program/members/{id}/points
- [Give a member points by hand (Idempotency-Key required: the same key awards once). Fires loyalty.points_awarded.](https://crossly.net/docs/ref-createloyaltyprogrammemberpoint) — POST /v1/loyalty/program/members/{id}/points
- [Your store’s buyers with store credit: balance, the soonest expiry, newest movement; biggest balance first. `meta.totalCents` is the credit outstanding.](https://crossly.net/docs/ref-liststorecredit) — GET /v1/store-credit
- [Issue store credit to a buyer who has bought from you: amountCents, reason (goodwill, return, loyalty_reward, gift_card), an optional note and expiry (else the store policy). Idempotency-Key makes a retry issue once.](https://crossly.net/docs/ref-createstorecredit) — POST /v1/store-credit
- [One buyer’s store credit account with its entry history: issued, spent at checkout, returned on refunds, expired and adjusted.](https://crossly.net/docs/ref-getstorecreditaccount) — GET /v1/store-credit/accounts/{id}
- [Adjust a store credit balance up or down (deltaCents, never below 0) with a note. Idempotency-Key makes a retry apply once.](https://crossly.net/docs/ref-createstorecreditaccountadjust) — POST /v1/store-credit/accounts/{id}/adjust
- [A customer’s store credit account at your store, or null when they hold none.](https://crossly.net/docs/ref-getstorecreditcustomer) — GET /v1/store-credit/customers/{buyerId}
- [The Crossly buyer behind a customer handle (from your Crossly orders under it) and their store credit account; nulls when the handle has no single Crossly buyer.](https://crossly.net/docs/ref-getstorecreditcustomerbyhandle) — GET /v1/store-credit/customers/by-handle/{handle}
- [Your store credit policy: how many days newly issued credit lasts (null = never expires) and the bonus on returns refunded as credit (basis points).](https://crossly.net/docs/ref-getstorecreditpolicy) — GET /v1/store-credit/policy
- [Replace the store credit policy: expiryDays (1-3650 or null) and returnBonusBps (0-5000). Applies to credit issued from now on.](https://crossly.net/docs/ref-updatestorecreditpolicy) — PUT /v1/store-credit/policy
- [NFT airdrops your loyalty tiers earned members: queued to send, submitted (waiting on the receipt), sent, failed (with why) or cancelled.](https://crossly.net/docs/ref-listloyaltyairdrops) — GET /v1/loyalty/airdrops
- [One loyalty NFT airdrop: member, collection, recipient wallet, transaction hash and status.](https://crossly.net/docs/ref-getloyaltyairdrop) — GET /v1/loyalty/airdrops/{id}
- [The mint transaction for your launch owner wallet to send: chain, from, to (your launch contract) and calldata, to the member’s verified wallet. Refused airdrop_not_sendable with a reason when it cannot be built.](https://crossly.net/docs/ref-createloyaltyairdropprepare) — POST /v1/loyalty/airdrops/{id}/prepare
- [Record the hash your wallet broadcast; Crossly reads the receipt (now, then on a schedule) and marks it sent or failed.](https://crossly.net/docs/ref-createloyaltyairdropsubmit) — POST /v1/loyalty/airdrops/{id}/submit
- [Read a submitted airdrop’s receipt again now.](https://crossly.net/docs/ref-createloyaltyairdropcheck) — POST /v1/loyalty/airdrops/{id}/check
- [Cancel a queued or failed airdrop (one already sent is the member’s).](https://crossly.net/docs/ref-createloyaltyairdropcancel) — POST /v1/loyalty/airdrops/{id}/cancel
- [Bulk blocklist customer handles.](https://crossly.net/docs/ref-createcustomerbulkdelete) — POST /v1/customers/bulk-delete
- [Queue a fresh read of a customer's buyer profiles on every platform they ordered on.](https://crossly.net/docs/ref-createcustomerrefreshprofile) — POST /v1/customers/{handle}/refresh-profile
- [Your private notes on a customer (empty when none). Works before their first order.](https://crossly.net/docs/ref-getcustomernote) — GET /v1/customers/{handle}/notes
- [Save your private notes on a customer (an empty string clears them).](https://crossly.net/docs/ref-updatecustomernote) — PUT /v1/customers/{handle}/notes
- [Flag a customer VIP and/or Problem buyer (one flag covers them on every marketplace).](https://crossly.net/docs/ref-updatecustomerflag) — PUT /v1/customers/{handle}/flags
- [Make a single-use coupon for a customer (a quick % off, or a copy of one of your codes) and send it in the buyer's thread.](https://crossly.net/docs/ref-createcustomersendcoupon) — POST /v1/customers/{handle}/send-coupon
- [Bulk export aggregated customers as CSV.](https://crossly.net/docs/ref-createcustomerbulkexport) — POST /v1/customers/bulk-export

---

<sub>Source: [https://crossly.net/docs/ref-customers](https://crossly.net/docs/ref-customers). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
