<!-- Synced from https://crossly.net/docs/ref-branding.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Branding

> Read this page on crossly.net: **[crossly.net/docs/ref-branding](https://crossly.net/docs/ref-branding)**, the always-current version.

Endpoints in Branding.

- [Your drops, newest first, with config, waves, counts (entries, holding, sold, buyers) and phase. ?scope=upcoming|live|past|drafts|all.](https://crossly.net/docs/ref-listbrandingdrops) — GET /v1/branding/drops
- [Create a drop as a draft. `config` is the full drop config (what, where: shop|world|live|storefront|featured, format, access, limits, pricing, schedule, promotion, fulfilment, release {platforms, crosslyLeadMinutes, endRule delist|keep|reprice, repriceCents}: drop everywhere). Returns rule problems to fix before publishing. The drop carries releasePlatforms; one drop read also carries releases (per-marketplace state).](https://crossly.net/docs/ref-createbrandingdrop) — POST /v1/branding/drops
- [One of your drops.](https://crossly.net/docs/ref-getbrandingdrop) — GET /v1/branding/drops/{id}
- [Delete a draft, or cancel a scheduled drop. A live drop is ended with the end control.](https://crossly.net/docs/ref-deletebrandingdrop) — DELETE /v1/branding/drops/{id}
- [Edit a drop that is not live yet. A published drop refuses rule problems (400 drop_config_problems).](https://crossly.net/docs/ref-updatebrandingdrop) — PATCH /v1/branding/drops/{id}
- [A drop's buyers: public username, units claimed, order id and when, oldest first.](https://crossly.net/docs/ref-listbrandingdropbuyers) — GET /v1/branding/drops/{id}/buyers
- [A vault-held drop's sales the Crossly vault ships, oldest first: each order, whether the vault is shipping it (vault_ships), waits for its ship fee (awaiting_payment) or shipped it, with the tracking.](https://crossly.net/docs/ref-listbrandingdropvaultfulfilment) — GET /v1/branding/drops/{id}/vault-fulfilment
- [Publish: scheduled, or pending_review for a brand partner without self-publish. Brand partners need a verified business on Stripe (403 business_verification_required).](https://crossly.net/docs/ref-createbrandingdroppublish) — POST /v1/branding/drops/{id}/publish
- [Live controls: pause, resume, extend (body endsAt), release-wave, end, draw (raffle).](https://crossly.net/docs/ref-createbrandingdropcontrol) — POST /v1/branding/drops/{id}/controls/{control}
- [Drop everywhere: resend one marketplace's failed publishes of a released drop (config.release.platforms). Only listings not already selling there are sent. The drop's `releases` rows show each marketplace's state. 409 before the marketplaces' turn or after the drop is over.](https://crossly.net/docs/ref-createbrandingdropreleaseretry) — POST /v1/branding/drops/{id}/releases/{platform}/retry
- [Restock run for a sold-out or ended drop: a link-only group buy on one of its restocked listings ({ platformListingId?, tiers, goalQty?, minQtyToProceed?, perBuyerMax?, days?, paymentMode?, priorityHours?, title?, description?, shareCopy? }). Waitlisted, raffle-losing and notify entrants of the drop are told and join first for priorityHours. One run per drop (409 after).](https://crossly.net/docs/ref-createbrandingdroprestockrun) — POST /v1/branding/drops/{id}/restock-run
- [Your events: upcoming grouped by date (today, this_week, later), or past.](https://crossly.net/docs/ref-getbrandingevent) — GET /v1/branding/events
- [Save an event's full settings (where, access, reminders, check-in, recording, linked drops) and ticket tiers.](https://crossly.net/docs/ref-updatebrandingeventsetting) — PUT /v1/branding/events/{id}/settings
- [Check a ticket in at the door by its QR token.](https://crossly.net/docs/ref-createbrandingeventcheckin) — POST /v1/branding/events/{id}/check-in
- [Message the event's attendees: all, going, or ticketed.](https://crossly.net/docs/ref-createbrandingeventmessage) — POST /v1/branding/events/{id}/messages
- [Cancel a published event with the reason attendees see.](https://crossly.net/docs/ref-createbrandingeventcancel) — POST /v1/branding/events/{id}/cancel
- [Your brand profile (approved brand partners).](https://crossly.net/docs/ref-getbrandingbrand) — GET /v1/branding/brand
- [Edit your brand profile: logoUrl, bannerUrl, story, links.](https://crossly.net/docs/ref-updatebrandingbrand) — PATCH /v1/branding/brand
- [Your authorised sellers (approved brand partners), each with its store name and status.](https://crossly.net/docs/ref-listbrandingbrandsellers) — GET /v1/branding/brand/sellers
- [Authorise a seller to sell your brand, or revoke them: { sellerUserId, status: active|revoked, note? }.](https://crossly.net/docs/ref-updatebrandingbrandseller) — PUT /v1/branding/brand/sellers
- [Find a store to authorise by its name or slug (?q=, at least 2 characters).](https://crossly.net/docs/ref-listbrandingbrandsellersearch) — GET /v1/branding/brand/sellers/search
- [Your partner terms (fee, drops per month, units per drop, self-publish, pre-bids, promotion tier), this month's drop usage and the terms history.](https://crossly.net/docs/ref-getbrandingbrandterm) — GET /v1/branding/brand/terms
- [Whether your Stripe account is a verified business (company, EIN/tax id verified, payouts on), with reasons and the page to fix it.](https://crossly.net/docs/ref-getbrandingbusinessverification) — GET /v1/branding/business-verification
- [The store’s Branding defaults new drops start from: timezone, notifyFollowers, botQueue, botCaptcha, cartHoldMinutes, leftovers.](https://crossly.net/docs/ref-getbrandingsetting) — GET /v1/branding/settings
- [Change the store’s Branding defaults (any subset of the fields).](https://crossly.net/docs/ref-updatebrandingsetting) — PATCH /v1/branding/settings

---

<sub>Source: [https://crossly.net/docs/ref-branding](https://crossly.net/docs/ref-branding). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
