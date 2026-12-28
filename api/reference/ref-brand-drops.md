<!-- Synced from https://crossly.net/docs/ref-brand-drops.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Brand drops

> Read this page on crossly.net: **[crossly.net/docs/ref-brand-drops](https://crossly.net/docs/ref-brand-drops)**, the always-current version.

Endpoints in Brand drops.

- [Your drop-partner terms (fee, promotion tier, monthly allowance, whether you may schedule without review) and how many drops you have created this month. partner is null when you are not an approved partner — apply at crossly.net/drops/apply.](https://crossly.net/docs/ref-getbranddroppartner) — GET /v1/brand-drops/partner
- [Your brand drops, newest start time first. Filter with ?status=draft|pending_review|scheduled|live|sold_out|ended|cancelled. Empty when you are not a partner.](https://crossly.net/docs/ref-listbranddrops) — GET /v1/brand-drops
- [Create a brand drop as a draft (name, dropAt in the future, optional description, cover image and Crossly platform-listing ids). Approved partners only (403 drop_partner_required); counts against your monthly allowance (403 drop_quota_exhausted).](https://crossly.net/docs/ref-createbranddrop) — POST /v1/brand-drops
- [One of your brand drops, with its status and any note from Crossly’s review.](https://crossly.net/docs/ref-getbranddrop) — GET /v1/brand-drops/{id}
- [Edit a brand drop and/or change its status: draft (withdraw / unschedule), pending_review (submit for review), scheduled (only with canSelfPublish — 403 drop_review_required otherwise), cancelled. Editing name, time or description of a reviewed drop sends it back to review. Live and finished drops cannot be changed.](https://crossly.net/docs/ref-updatebranddrop) — PATCH /v1/brand-drops/{id}
- [The listings a brand drop releases when it goes live.](https://crossly.net/docs/ref-listbranddroplistings) — GET /v1/brand-drops/{id}/listings
- [Replace the listings a brand drop releases, by master listing id (up to 100). Each must already be listed on Crossly — otherwise 400 listing_not_on_crossly naming them. Not allowed once the drop is live or finished.](https://crossly.net/docs/ref-updatebranddroplisting) — PUT /v1/brand-drops/{id}/listings

---

<sub>Source: [https://crossly.net/docs/ref-brand-drops](https://crossly.net/docs/ref-brand-drops). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
