<!-- Synced from https://crossly.net/docs/ref-discounts.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Discounts

> Read this page on crossly.net: **[crossly.net/docs/ref-discounts](https://crossly.net/docs/ref-discounts)**, the always-current version.

Endpoints in Discounts.

- [Your discount codes: kind, status (active, scheduled, paused, expired, exhausted, archived), every rule, and usage.](https://crossly.net/docs/ref-listdiscountcodes) — GET /v1/discount-codes
- [Create a discount code: percent, fixed, free shipping, buy X get Y, spend tiers or a set price, with requirements, item scope, limits (total, per buyer, per day, budget, regions), schedule and stacking.](https://crossly.net/docs/ref-creatediscountcode) — POST /v1/discount-codes
- [One discount code with its rules and usage.](https://crossly.net/docs/ref-getdiscountcode) — GET /v1/discount-codes/{id}
- [Update a discount code. The code itself can be renamed only until it is first used.](https://crossly.net/docs/ref-updatediscountcode) — PATCH /v1/discount-codes/{id}
- [Pause, resume (active) or archive a discount code.](https://crossly.net/docs/ref-creatediscountcodestatus) — POST /v1/discount-codes/{id}/status
- [Pause every active discount code of the store at once (paused: true), or resume every paused one (paused: false). Archived codes are left alone; returns how many changed.](https://crossly.net/docs/ref-creatediscountcodepauseall) — POST /v1/discount-codes/pause-all
- [Generate up to 5,000 unique single-use codes with this code’s rules (their uses count toward its limits).](https://crossly.net/docs/ref-creatediscountcodegenerate) — POST /v1/discount-codes/{id}/generate
- [The share link that pre-applies the code at checkout (the store page with ?code=) and a QR code of it as a PNG data URL.](https://crossly.net/docs/ref-getdiscountcodeshare) — GET /v1/discount-codes/{id}/share
- [A code’s usage history: orders, masked buyers, region, channel and the amount given, newest first.](https://crossly.net/docs/ref-listdiscountcoderedemptions) — GET /v1/discount-codes/{id}/redemptions
- [Your automatic discounts (buy more, save more): quantity and mixed-item tiers, scope, channels and schedule.](https://crossly.net/docs/ref-listautomaticdiscounts) — GET /v1/automatic-discounts
- [Create an automatic discount.](https://crossly.net/docs/ref-createautomaticdiscount) — POST /v1/automatic-discounts
- [Replace an automatic discount.](https://crossly.net/docs/ref-updateautomaticdiscount) — PUT /v1/automatic-discounts/{id}
- [Delete an automatic discount.](https://crossly.net/docs/ref-deleteautomaticdiscount) — DELETE /v1/automatic-discounts/{id}
- [Preview a hypothetical cart of your listings against your automatic discounts (or an unsaved draft): what each line gets.](https://crossly.net/docs/ref-createautomaticdiscountpreview) — POST /v1/automatic-discounts/preview
- [Your store promo rules: tiered bundles, buy one get one, free gifts, spend thresholds and free shipping over a threshold, with conditions, reward, schedule, priority and stacking.](https://crossly.net/docs/ref-listpromorules) — GET /v1/promo-rules
- [Create a store promo rule.](https://crossly.net/docs/ref-createpromorule) — POST /v1/promo-rules
- [Preview a hypothetical cart of your listings against your promo rules (or one unsaved draft): what each line gets, free shipping, and why each rule did or did not apply.](https://crossly.net/docs/ref-createpromorulepreview) — POST /v1/promo-rules/preview
- [One store promo rule.](https://crossly.net/docs/ref-getpromorule) — GET /v1/promo-rules/{id}
- [Replace a store promo rule.](https://crossly.net/docs/ref-updatepromorule) — PUT /v1/promo-rules/{id}
- [Delete a store promo rule; carts stop getting it at once.](https://crossly.net/docs/ref-deletepromorule) — DELETE /v1/promo-rules/{id}
- [Pause, resume or archive a store promo rule.](https://crossly.net/docs/ref-createpromorulestatus) — POST /v1/promo-rules/{id}/status
- [Your timed sales, newest first: live, scheduled or ended (`status` filters), with the workflow that runs each.](https://crossly.net/docs/ref-listdiscountsales) — GET /v1/discounts/sales
- [Start a timed sale: percent off or one sale price, a window, marketplaces, a listing filter and a floor.](https://crossly.net/docs/ref-creatediscountsale) — POST /v1/discounts/sales
- [End a sale now: a scheduled one is cancelled, a live one has every price put back on the spot.](https://crossly.net/docs/ref-creatediscountsaleend) — POST /v1/discounts/sales/{id}/end
- [Your "send offers to interested buyers" rules: price bands, exclusions, per-marketplace switches and minimums, follow-ups.](https://crossly.net/docs/ref-getdiscountofferrule) — GET /v1/discounts/offer-rules
- [Save the offer rules.](https://crossly.net/docs/ref-updatediscountofferrule) — PUT /v1/discounts/offer-rules
- [Run history of the offer-rule workflows (`page`, `pageSize`).](https://crossly.net/docs/ref-listdiscountofferruleactivity) — GET /v1/discounts/offer-rules/activity
- [Crossly shop: send a percent-off offer to the watchers of every watched live listing (or `listingIds`).](https://crossly.net/docs/ref-creatediscountofferrulesendnow) — POST /v1/discounts/offer-rules/send-now
- [The store’s Collection holders deals: a percent off for buyers holding any token of a collection (by chain + contract), with scope, channels, schedule, stacking and limits.](https://crossly.net/docs/ref-listdiscountholders) — GET /v1/discounts/holders
- [Create a Collection holders deal in the store (X-Storefront-Id; default store when omitted).](https://crossly.net/docs/ref-creatediscountholder) — POST /v1/discounts/holders
- [One Collection holders deal with its usage (uses, cents given).](https://crossly.net/docs/ref-getdiscountholder) — GET /v1/discounts/holders/{id}
- [Replace a Collection holders deal.](https://crossly.net/docs/ref-updatediscountholder) — PUT /v1/discounts/holders/{id}
- [Delete a Collection holders deal. Returns `{ ok }`.](https://crossly.net/docs/ref-deletediscountholder) — DELETE /v1/discounts/holders/{id}
- [The store’s own gift cards (sold on its site, issued, or live-show prizes), newest first, with `meta.summary`: sold, issued, redeemed and the balance outstanding. Codes are never returned.](https://crossly.net/docs/ref-listdiscountgiftcards) — GET /v1/discounts/gift-cards
- [Issue a store gift card (no payment): `{ amountCents, recipientEmail, recipientName?, message?, deliverAt? }`. The code is emailed to the recipient and redeems to credit at the store.](https://crossly.net/docs/ref-creatediscountgiftcard) — POST /v1/discounts/gift-cards
- [The store’s gift card settings: whether it sells them, preset amounts, custom min/max and expiry (null = never).](https://crossly.net/docs/ref-getdiscountgiftcardsetting) — GET /v1/discounts/gift-cards/settings
- [Patch the store’s gift card settings: `{ enabled?, presetsCents?, allowCustom?, minCents?, maxCents?, expiryMonths? (60|84|120|null), headline? }`.](https://crossly.net/docs/ref-updatediscountgiftcardsetting) — PUT /v1/discounts/gift-cards/settings
- [Void an unredeemed store gift card: its code stops working. A redeemed card cannot be voided.](https://crossly.net/docs/ref-creatediscountgiftcardvoid) — POST /v1/discounts/gift-cards/{id}/void
- [Re-send a delivered, unredeemed store gift card to its recipient with a NEW code; the old code stops working.](https://crossly.net/docs/ref-creatediscountgiftcardresend) — POST /v1/discounts/gift-cards/{id}/resend

---

<sub>Source: [https://crossly.net/docs/ref-discounts](https://crossly.net/docs/ref-discounts). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
