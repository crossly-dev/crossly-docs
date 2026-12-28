<!-- Synced from https://crossly.net/docs/ref-worlds-badges.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Worlds badges

> Read this page on crossly.net: **[crossly.net/docs/ref-worlds-badges](https://crossly.net/docs/ref-worlds-badges)**, the always-current version.

Endpoints in Worlds badges.

- [A game's badges, oldest first: name, description, icon and its review state, on/off, how many players hold each; plus the player count (the rarity denominator) and the limits. Scripts award them with BadgeService.AwardBadge(player, badgeId).](https://crossly.net/docs/ref-getworldexperiencebadge) — GET /v1/worlds/experiences/{experienceId}/badges
- [Add a badge (at most 100 per game). name 1-50 characters, description up to 1000, iconSha256 = the sha256 a png upload answered (POST /v1/world/interactive/assets, kind png); a new icon is shown once a person approved it.](https://crossly.net/docs/ref-createworldexperiencebadge) — POST /v1/worlds/experiences/{experienceId}/badges
- [Edit a badge: name, description, icon (null removes it), enabled. Badges are never deleted (players keep what they earned); turn one off to hide it and stop AwardBadge.](https://crossly.net/docs/ref-updateworldexperiencebadge) — PATCH /v1/worlds/experiences/{experienceId}/badges/{badgeId}
- [A Crossly Carnival game's badges as players see them: name, description, approved icon, how many hold it, rarity (% of the game's players) and, for you, when you earned it. :game is a Worlds experience id or key.](https://crossly.net/docs/ref-getworldgamebadge) — GET /v1/worlds/games/{game}/badges
- [The game badges a person shows on their person page (only when they switched it on; Mature and non-public games never appear).](https://crossly.net/docs/ref-getworldplayerbadge) — GET /v1/worlds/players/{username}/badges
- [Every game badge you hold, newest first, and whether your person page shows them.](https://crossly.net/docs/ref-getworldbadgemine) — GET /v1/worlds/badges/mine
- [Show (or hide) the game badges you hold on your person page. Off by default.](https://crossly.net/docs/ref-updateworldbadgeprofile) — PUT /v1/worlds/badges/profile

---

<sub>Source: [https://crossly.net/docs/ref-worlds-badges](https://crossly.net/docs/ref-worlds-badges). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
