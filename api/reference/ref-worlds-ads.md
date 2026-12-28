<!-- Synced from https://crossly.net/docs/ref-worlds-ads.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Worlds ads

> Read this page on crossly.net: **[crossly.net/docs/ref-worlds-ads](https://crossly.net/docs/ref-worlds-ads)**, the always-current version.

Endpoints in Worlds ads.

- [The ads for a game's in-world ad surfaces (parts tagged CrosslyAdSurface), for the token's owner: Sponsored Listings labelled "Ad", served only to signed-in adults where the game's creator turned ads on, never to its team. A click is POST /api/public/shop/ads/click { token }.](https://crossly.net/docs/ref-getworldexperiencead) — GET /v1/worlds/experiences/{experienceId}/ads
- [Whether this game shows in-game ads (opt-in, default off) and the creator's share of Crossly's ad revenue in force.](https://crossly.net/docs/ref-getworldexperienceadsetting) — GET /v1/worlds/experiences/{experienceId}/ad-settings
- [Turn in-game ads on or off for this game. Ads fill the game's ad surfaces (parts tagged CrosslyAdSurface); nothing shows until it has one.](https://crossly.net/docs/ref-updateworldexperienceadsetting) — PUT /v1/worlds/experiences/{experienceId}/ad-settings
- [In-game ads over the last N days (default 30, max 90): impressions, clicks, charged clicks, advertiser spend and your earned share, per day.](https://crossly.net/docs/ref-getworldexperienceadreport) — GET /v1/worlds/experiences/{experienceId}/ads/report

---

<sub>Source: [https://crossly.net/docs/ref-worlds-ads](https://crossly.net/docs/ref-worlds-ads). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
