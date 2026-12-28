<!-- Synced from https://crossly.net/docs/ref-profile.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Profile

> Read this page on crossly.net: **[crossly.net/docs/ref-profile](https://crossly.net/docs/ref-profile)**, the always-current version.

Endpoints in Profile.

- [Update the authenticated user's profile (display name, etc).](https://crossly.net/docs/ref-updateme) — PATCH /v1/me
- [Your seller profile: the @handle, the PUBLISHED document (what crossly.net/seller/<handle> shows), the DRAFT the editor is working on, when it was last published and whether the draft has unpublished changes. A profile never edited reads as the default profile built from your account.](https://crossly.net/docs/ref-getprofile) — GET /v1/profile
- [The accounts, stores and marketplace connections your profile may show: your own account, plus every team you belong to whose owner granted you profile:showcase. Toggle them in document.sources.](https://crossly.net/docs/ref-listprofilesources) — GET /v1/profile/sources
- [Profile stats in the OWNER view: exact values and coverage, whatever display mode the public page uses. keys is a comma list (gmv, items_sold, orders, avg_sale_price, best_sale, sell_through_rate, median_days_to_sale, rating, vault_value, …); timeframe is a rolling token (7d 30d 90d 6mo 12mo ytd all) or a custom range cYYYYMMDD-YYYYMMDD in your time zone. Money is USD cents, rates bps, durations days. verified is true only for numbers backed by marketplace-reported or Crossly-checkout sales.](https://crossly.net/docs/ref-listprofilestats) — GET /v1/profile/stats
- [Milestones you earned (first sale, $100k verified sales, 1-year streak, 10 countries…) with when, and whether each is verified. Earned only from verified data; each has its own share page and card.](https://crossly.net/docs/ref-listprofilemilestones) — GET /v1/profile/milestones
- [Any seller's public profile: the person, the published document, resolved stats (a rounded or tier stat never carries its exact value), shown marketplaces, stores, milestones and the share card URLs. 404 when the handle does not exist or the profile is private.](https://crossly.net/docs/ref-getsellerprofile) — GET /v1/sellers/{handle}/profile
- [Replace your profile DRAFT with a whole ProfileDocument (theme, hero, ordered sections, socials, sources, share card, privacy). Nothing public changes until you publish. Read the current draft from GET /v1/profile, change it, and send it back. A 400 lists every invalid field.](https://crossly.net/docs/ref-updateprofiledocument) — PUT /v1/profile/document
- [Publish the draft: crossly.net/seller/<handle>, its share cards and link previews switch to it, and a version is kept (label optional, up to 80 characters).](https://crossly.net/docs/ref-createprofilepublish) — POST /v1/profile/publish
- [Make a share card for your profile, one stat (ref.key + ref.timeframe) or one earned milestone (ref.key). Returns pageUrl (the link to post: Discord, X and iMessage unfurl it with the card), imageUrl (the 1200x630 PNG) and discordText (a ready line ending in the link). A stat you do not show, or a milestone you have not earned, is a 404. settings overrides the card design (template, background, accent…).](https://crossly.net/docs/ref-createprofilesharecard) — POST /v1/profile/share-cards
- [Celebrate an earned milestone with a storefront code: percentOff (default 10) off, ending hours (default 48) from now, with a storefront banner (bannerText, default like "We just hit 1,000 sales"). One code per milestone: a second call returns the same code (200, existing: true). A milestone you have not earned is a 404.](https://crossly.net/docs/ref-createprofilemilestonecelebrate) — POST /v1/profile/milestones/{key}/celebrate

---

<sub>Source: [https://crossly.net/docs/ref-profile](https://crossly.net/docs/ref-profile). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
