<!-- Synced from https://crossly.net/docs/ref-tcg.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# TCG

> Read this page on crossly.net: **[crossly.net/docs/ref-tcg](https://crossly.net/docs/ref-tcg)**, the always-current version.

Endpoints in TCG.

- [The game's card pool: every card with its rules text, stats, rarity and collector number.](https://crossly.net/docs/ref-listtcgcards) — GET /v1/tcg/{game}/cards
- [Your starter faction, collection (card id -> copies), decks and earned packs.](https://crossly.net/docs/ref-gettcgme) — GET /v1/tcg/{game}/me
- [Claim the free starter deck for a game, choosing its faction (once per account; account-bound, untradeable).](https://crossly.net/docs/ref-createtcgstarter) — POST /v1/tcg/{game}/starter
- [Create (no id) or update a deck: its lead (Crew Boss, Mastermind or Keeper) and 40 cards you own, checked against the deck rules of its game.](https://crossly.net/docs/ref-createtcgdeck) — POST /v1/tcg/{game}/decks
- [Delete one of your decks.](https://crossly.net/docs/ref-deletetcgdeck) — DELETE /v1/tcg/decks/{id}
- [Sit at a table with your free starter deck (claimed now if you never did: starter names it, else one is picked for you): joins the oldest open 1v1 challenge, or opens one; already waiting, your own seat back.](https://crossly.net/docs/ref-createtcgtable) — POST /v1/tcg/{game}/table
- [Start a practice match against the house bot with one of your decks.](https://crossly.net/docs/ref-createtcgpractice) — POST /v1/tcg/{game}/practice
- [Open a 1v1 challenge with one of your decks; another player joins it.](https://crossly.net/docs/ref-createtcgchallenge) — POST /v1/tcg/{game}/challenges
- [Join an open 1v1 challenge with one of your decks.](https://crossly.net/docs/ref-createtcgmatchjoin) — POST /v1/tcg/matches/{id}/join
- [Your recent matches, and open challenges you could join.](https://crossly.net/docs/ref-gettcgmatch) — GET /v1/tcg/{game}/matches
- [Your view of a match (no hidden information) and, on your turn, every legal move.](https://crossly.net/docs/ref-gettcgmatchbyid) — GET /v1/tcg/matches/{id}
- [Make one move: { action } as listed in the match's legal moves. The engine checks it.](https://crossly.net/docs/ref-createtcgmatchact) — POST /v1/tcg/matches/{id}/act
- [Open one of your earned packs: its eight cards join your collection.](https://crossly.net/docs/ref-createtcgpackopen) — POST /v1/tcg/packs/{id}/open
- [Crossly's own card games: id, name, seats and card count.](https://crossly.net/docs/ref-listtcggames) — GET /v1/tcg/games
- [The season's ranked leaderboard for a game: place, rating, tier and record (named only where the player chose to be).](https://crossly.net/docs/ref-gettcgladder) — GET /v1/tcg/{game}/ladder
- [Your ranked rating, tier, place and record this season, and whether you are queued.](https://crossly.net/docs/ref-gettcgladderme) — GET /v1/tcg/{game}/ladder/me
- [Join the ranked queue with an owned, legal deck (free). Returns the match at once when an opponent fits.](https://crossly.net/docs/ref-createtcgqueue) — POST /v1/tcg/{game}/queue
- [Leave the ranked queue.](https://crossly.net/docs/ref-deletetcgqueue) — DELETE /v1/tcg/{game}/queue
- [A game's recent and upcoming Swiss tournaments (free to enter; prizes are earned packs).](https://crossly.net/docs/ref-listtcgtournaments) — GET /v1/tcg/{game}/tournaments
- [Host a Swiss tournament: name, optional top cut (4 or 8), round length, player cap and start time.](https://crossly.net/docs/ref-createtcgtournament) — POST /v1/tcg/{game}/tournaments
- [A tournament's standings (points, opponents' and game win %), this round's pairings and your seat.](https://crossly.net/docs/ref-gettcgtournament) — GET /v1/tcg/tournaments/{id}
- [Enter a tournament with an owned, legal deck before it starts.](https://crossly.net/docs/ref-createtcgtournamentregister) — POST /v1/tcg/tournaments/{id}/register
- [Leave a tournament before it starts, or drop from it (your results stand).](https://crossly.net/docs/ref-createtcgtournamentdrop) — POST /v1/tcg/tournaments/{id}/drop
- [As the host, start the tournament: Swiss rounds are sized to the field and round 1 is dealt.](https://crossly.net/docs/ref-createtcgtournamentstart) — POST /v1/tcg/tournaments/{id}/start
- [Print files for one of Crossly's own card games: a card proof (template), 3 x 3 Letter/A4 home sheets with crop marks, and the set's print file (63 x 88 mm, 3 mm bleed).](https://crossly.net/docs/ref-gettcgprint) — GET /v1/tcg/{game}/print
- [Print file links for your own creator card game (owner only): the set's print file, home sheets and a proof, for its newest version.](https://crossly.net/docs/ref-gettcgcreatorgameprint) — GET /v1/tcg/creator/games/{id}/print
- [A PDF of your own creator card game (owner only): kind set | sheet | proof; ?version=, ?paper=letter|a4, ?card= for a proof. Binary (application/pdf).](https://crossly.net/docs/ref-gettcgcreatorgameprintbykind) — GET /v1/tcg/creator/games/{id}/print/{kind}

---

<sub>Source: [https://crossly.net/docs/ref-tcg](https://crossly.net/docs/ref-tcg). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
