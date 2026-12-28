<!-- Synced from https://crossly.net/docs/creator-card-games.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Bring your own card game

> Read this page on crossly.net: **[crossly.net/docs/creator-card-games](https://crossly.net/docs/creator-card-games)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

Crossly runs card games on one framework: our own three (Grail Hunters, The Vault Heist, Living Relics) and any game a creator brings. You bring the whole game: the cards, their art, and the rules. Crossly runs the matches, the deck builder, the boosters and the shelf. Your cards are sold for COSM, minted as NFTs once the set is popular, and printed once NFT sales pay for a print run.

Design background: `docs/CROSSLY-TCG.md`. Contract: `packages/shared/src/tcg/game-module.ts`.

## Start

```bash
npx @crossly/world-kit card init my-game --set MG1   # a working game (Crate Clash) to make your own
npx @crossly/world-kit card check my-game            # what Crossly's review runs, on your machine
CROSSLY_TOKEN=<token with world:create> npx @crossly/world-kit card publish my-game
```

Get the token in Settings → Personal access tokens (scope `world:create`).

Card games are made in **Creator Studio**, where your cards are: design the card set in Creator Studio → Cards (`/studio/creator/cards`), then bring the whole game (rules, cards, art) to the **Card Game Studio** in Creator Studio → Card games (`/studio/creator/card-games`). Choose the folder there and it runs the same check as `card check` and submits it. The old addresses (`/studio/carnival/card-games`, `/shop/production/cards`) redirect there. Once it is live it is listed in Carnival Studio with your other games.

## A package

```
game.json       the manifest (below)
cards.json      every card
rules/game.js   the rules: one plain script
thumb.png       directory thumbnail, at most 1 MB
art/*.png       card art, at most 1 MB each, named by the cards that use it
README.md       optional
```

The limits: at most 500 cards and 40 MB in total, with rules up to 512 KB.

### game.json

```json
{
  "spec": "crossly.cardgame/1",
  "id": "my-game",
  "name": "My Game",
  "version": "1.0.0",
  "description": "What it is, in a sentence or two.",
  "set": { "code": "MG1", "name": "First Shipment" },
  "rules": "rules/game.js",
  "cards": "cards.json",
  "thumbnail": "thumb.png",
  "rating": "everyone",
  "minutes": 15,
  "frame": { "accent": "#c8742f", "ink": "#1d1a17" },
  "cosm": { "pack": 100, "singles": { "common": 5, "uncommon": 15, "rare": 60, "legendary": 250 }, "supply": { "legendary": 500 } },
  "chainAutoUnlock": true
}
```

- **`id`**: 3–24 characters from `a-z`, `0-9` and `-`. It is yours for good.
- **`set.code`**: 2–6 capitals or digits, starting with a letter, and unique on Crossly.

  - Every card id starts with it in lower case: `mg1-golden-crate`.
  - A card id also names the card's NFT, so the code never changes.
  - `GH1`, `VH1` and `LR1` are Crossly's.
- **`cosm.pack`**: a booster's price, in whole COSM.
- **`cosm.singles`**: one card's price, by rarity.
- **`cosm.supply`** (optional): an edition cap per card, by rarity. It is fixed at first release; scarcity you have promised never changes.
- **`chainAutoUnlock: false`** opts the set out of going on chain when it gets popular.
- **`version`**: bump it on every submission; each version is immutable.

### cards.json

```json
[
  { "id": "mg1-golden-crate", "set": "MG1", "no": 7, "name": "Golden Crate", "type": "crate",
    "rarity": "legendary", "text": ["Draw a card."], "flavor": "…", "art": "art/golden-crate.png",
    "data": { "power": 5, "draw": 1 } }
]
```

- `text` is what the card frame prints, up to 8 lines.
- Your game's own numbers go in `data` (2 KB at most). Your rules read it.
- A card a released version printed may be reworded or rebalanced, but never removed. People own it.

### rules/game.js

A plain script with no imports. It sets `module.exports` to the game's behaviour:

```js
module.exports = {
  rulesVersion: 1,
  seats: { min: 2, max: 2 },
  starters: [{ key: 'dock', name: 'Dockside', deck: { cards: [/* card ids */] } }],
  pack: { slots: ['common', 'common', 'common', 'uncommon', 'rare'], open(seed) { /* -> card ids */ } },
  validateDeck(deck) { /* -> [] or problems */ },
  setup({ seed, decks }) { /* -> state */ },
  legal(state, seat) { /* -> every move apply() accepts now */ },
  apply(state, seat, move) { /* -> NEW state, or throw new crossly.RulesError('why') */ },
  projectFor(state, seat) { /* -> what that seat may see; seat null = a spectator */ },
  toAct(state) { /* -> the seat to move, or null */ },
  outcome(state) { /* -> { ended, winner, reason } */ },
  bot(state, seat, rand) { /* -> one move from legal() */ },
};
```

Your rules get a `crossly` global with three things:

- **`crossly.cards`**: your `cards.json`, frozen.
- **`crossly.prng(seed)`**: the only randomness there is.
- **`crossly.RulesError`**: throw it to refuse an illegal move.

Rules the framework enforces:

- **Deterministic.**

  - There is no `Math.random` and no clock.
  - `setup` shuffles from `seed`, and the same seed plus the same moves gives the same game.
  - A match must replay from its log.
- **Pure, JSON in and JSON out.**

  - Return new state rather than changing the old one.
  - Nothing survives between calls except what is in the state.
- **`legal` is the truth.** It lists exactly what `apply` accepts for that seat.
- **No leaks.** `projectFor` hides what a seat must not see, such as the rival's hand and both decks.

## What happens when you submit

1. **The package check.** It covers the layout, the manifest, every card, and the rules lint. It is the same code `card check` runs.
2. **The conformance run.** Your rules run in a locked-down process with no network, no file system, no clock, and a heap and time cap on every call. Bot games are played from your own starters. The run checks that:

   - setup is deterministic;
   - the bot only plays listed moves;
   - every game ends;
   - replaying the move log reaches the same state;
   - packs draw real cards.
3. **Art is image-scanned** and held back until approval.
4. **A person reviews it** and always writes a note.
5. **Once approved, the game is live:**

   - its cards and booster go on the COSM shelf;
   - players claim your free starter;
   - your COSM sales pay you through the same royalty split as wearables.

## Owning cards: COSM first, NFT when popular, print when it pays

- **COSM.**

  - Players buy boosters or singles with COSM.
  - Opening a booster runs your `pack.open(seed)` with a fresh seed, and every opening is logged.
  - Each pull is a COSM copy, tradeable on the COSM auction house.
  - The free starter is account-bound and never tradeable.
- **NFT.**

  - When the set as a whole passes the bar, every card unlocks for chain together:

    - 50 collectors **and** 250 packs opened; or
    - 25 resales between players.
  - Holders then mint their copies as Metaplex Core NFTs into their own wallets. Your royalty is enforced on chain.
  - A minted copy leaves COSM: a copy is a COSM row or an NFT, never both.
- **Print.**

  - Crossly's flat fee on NFT resales funds the set's print pot.
  - When the pot covers a run, the set is offered to you as a production line in the Designer Studio:

    - the category is `trading_cards`: a collector box with the full set and six boosters;
    - the minimum run is 500 boxes;
    - the estimate is padded on purpose.
  - NFT holders get first claim.

## For agents

Every step has a v1 route, an SDK resource and an MCP tool:

|  | v1 | SDK (`client.tcgCreator`) | MCP |
| --- | --- | --- | --- |
| Browse games | `GET /api/v1/tcg/creator/games[/:id]` | `games()`, `game(id)` | `list_tcg_creator_games`, `get_tcg_creator_game` |
| The shelf | `GET …/games/:id/shelf` | `shelf(id)` | `get_tcg_creator_shelf` |
| Set progress | `GET …/games/:id/popularity` | `popularity(id)` | `get_tcg_creator_popularity` |
| Check a package | `POST …/games/check` | `check(files)` | `check_tcg_creator_game` |
| Submit a version | `POST …/games` | `submit(files)` | `submit_tcg_creator_game` |
| Your games | `GET …/mine` | `mine()` | `list_my_tcg_creator_games` |
| Withdraw a version | `POST …/games/:id/versions/:v/withdraw` | `withdraw(id, v)` | `withdraw_tcg_creator_version` |
| Starter | `POST …/games/:id/starter` | `claimStarter(id, key)` | `claim_tcg_creator_starter` |
| Collection | `GET …/games/:id/collection` | `collection(id)` | `get_tcg_creator_collection` |
| Boosters | `GET …/games/:id/packs` | `packs(id)` | `list_tcg_creator_packs` |
| Open a booster | `POST …/games/:id/packs/:packId/open` | `openPack(id, packId)` | `open_tcg_creator_pack` |

**Scopes:**

- Publishing needs `world:create`.
- The starter and opening a booster need `world:write`.
- Reads need `activity:read`.

**Buying spends COSM, which no user-token scope may do.** To buy, call `POST /api/v1/cosm/cosmetics/:id/buy` (merchant `spend` scope) with a design id from `shelf`.

---

<sub>Source: [https://crossly.net/docs/creator-card-games](https://crossly.net/docs/creator-card-games). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
