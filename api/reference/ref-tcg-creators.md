<!-- Synced from https://crossly.net/docs/ref-tcg-creators.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# TCG creators

> Read this page on crossly.net: **[crossly.net/docs/ref-tcg-creators](https://crossly.net/docs/ref-tcg-creators)**, the always-current version.

Endpoints in TCG creators.

- [Live creator card games: name, set, description, typical match length, frame colours, thumbnail.](https://crossly.net/docs/ref-listtcgcreatorgames) — GET /v1/tcg/creator/games
- [Submit a card-game package version for review: game.json, cards.json, rules/game.js, thumb.png, art/*.png as { path, base64 }. Checked, conformance-run, art quarantined, then reviewed by a person.](https://crossly.net/docs/ref-createtcgcreatorgame) — POST /v1/tcg/creator/games
- [One live creator card game: its set, every card (rules text, rarity, art URL, game data) and its COSM prices.](https://crossly.net/docs/ref-gettcgcreatorgame) — GET /v1/tcg/creator/games/{id}
- [The game's COSM shelf: the booster and every single, each with its COSM design id (buy via /api/v1/cosm/cosmetics/:id/buy), price, edition cap and copies issued.](https://crossly.net/docs/ref-gettcgcreatorgameshelf) — GET /v1/tcg/creator/games/{id}/shelf
- [The set's progress toward going on chain: distinct collectors, packs opened and resales against the bar; when it passes, every holder may mint their cards as NFTs.](https://crossly.net/docs/ref-gettcgcreatorgamepopularity) — GET /v1/tcg/creator/games/{id}/popularity
- [Your creator card games and every version with its review state and note.](https://crossly.net/docs/ref-listtcgcreatormine) — GET /v1/tcg/creator/mine
- [Check a card-game package exactly as a submission is checked -- the static report and bot games played against your rules in the sandbox -- storing nothing. Files as { path, base64 }.](https://crossly.net/docs/ref-createtcgcreatorgamecheck) — POST /v1/tcg/creator/games/check
- [Withdraw one of your versions that is still waiting for review.](https://crossly.net/docs/ref-createtcgcreatorgameversionwithdraw) — POST /v1/tcg/creator/games/{id}/versions/{v}/withdraw
- [Claim a creator game's free starter deck by its key (once per account; account-bound, never tradeable).](https://crossly.net/docs/ref-createtcgcreatorgamestarter) — POST /v1/tcg/creator/games/{id}/starter
- [Your playable copies of a creator game: card id -> copies (free starter plus every COSM copy you hold).](https://crossly.net/docs/ref-gettcgcreatorgamecollection) — GET /v1/tcg/creator/games/{id}/collection
- [Your unopened boosters of a creator game.](https://crossly.net/docs/ref-listtcgcreatorgamepacks) — GET /v1/tcg/creator/games/{id}/packs
- [Open a booster you hold: the game's rules pick the pulls, the pack is used up, and one COSM copy per card joins your collection (logged with its seed).](https://crossly.net/docs/ref-createtcgcreatorgamepackopen) — POST /v1/tcg/creator/games/{id}/packs/{packId}/open

---

<sub>Source: [https://crossly.net/docs/ref-tcg-creators](https://crossly.net/docs/ref-tcg-creators). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
