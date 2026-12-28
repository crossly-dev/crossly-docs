<!-- Synced from https://crossly.net/docs/world-game-packages.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Classic game packages: the spec

> Read this page on crossly.net: **[crossly.net/docs/world-game-packages](https://crossly.net/docs/world-game-packages)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

How anyone builds a mini-game that runs in Crossly World, on the web and in the native app, from 3D files and a little logic in a shape we define.

Machine-readable source of truth: `packages/shared/src/world-kit/game-package.ts` (`validateGameManifest`) and `packages/shared/src/world-kit/budgets.ts` (`GAME_BUDGETS`, `checkGlbBudget`). When this page and the code disagree, the code is right. Plan: WORLD-ECOSYSTEM-PLAN.md Waves E2–E4.

---

## 1. What a game is here

A **package**: a folder (zipped to publish) with a manifest, 3D scenes, and logic. The logic runs **on our servers** in the MML sandbox (`packages/mml-runner`): a process per running game, no network, no file system, no code generation, CPU and memory watchdogs. Players' clients only draw what the logic puts in the scene (networked DOM) and send back what players do. A client is never asked who won.

This is the same engine that runs today's interactive objects (claw machine, connect-four, the trivia buzzer); a package lifts its limits from "one 48 KB document" to "a game", inside the budgets below.

## 2. Layout

```
my-game/
  game.json            the manifest (§3)
  logic/main.mml       entry document: scene + <script>
  logic/*.mml          more documents, listed in game.json `modules` (loaded in order, before the entry)
  scene/*.glb          3D: boards, pieces, arenas (budgets §5)
  audio/*.wav          short sounds
  images/*.png         labels, cards, thumbnails
  thumb.png            512×512 directory thumbnail
```

Only those folders and file types. Every asset is referenced by its package path in source (`/scene/board.glb`); publishing rewrites them to content addresses.

## 3. `game.json`

```jsonc
{
  "spec": "crossly.game/1",
  "id": "connect-four",                 // [a-z0-9-], 3–40; published as @handle/id
  "name": "Connect Four",
  "version": "1.0.0",                   // semver; every published version is immutable
  "description": "Four in a row wins.", // ≤ 280 chars
  "mode": "table",                      // table | arena | object
  "players": { "min": 2, "max": 2 },    // 1–16
  "spectators": true,
  "places": ["commons", "space", "home"],   // commons | space | home | boutique | own
  "footprint": "m",                     // s | m | l | room
  "entry": "logic/main.mml",
  "modules": ["logic/rules.mml"],       // optional, up to 8: loaded in this order, before the entry, as one document
  "inputs": ["click"],                  // click | move | hold | key:<a-z|space|enter> | gamepad:<a|b|x|y>
  "maxMinutes": 20,                     // 1–60: the runner ends the round this long after its first player joins (end reason "time")
  "scoring": { "kind": "wins", "order": "desc", "leaderboard": true },
  "rewards": [
    { "id": "four-in-a-row", "grant": "pin", "when": "win", "perPlayerPerDay": 1 },
    { "id": "gold", "grant": "item", "item": "gold-counters", "when": "score", "min": 500, "perPlayerPerDay": 1 },
    { "id": "streak", "grant": "cbx", "amount": 5, "when": "win", "perPlayerPerDay": 3 }
  ],
  "store": [                            // optional: sold through Crossly checkout
    { "id": "gold-counters", "kind": "item", "name": "Gold counters", "priceCents": 199 },
    { "id": "season-pass", "kind": "pass", "name": "Season pass", "priceCents": 999 }
  ],
  "contests": { "skill": true, "entry": ["free", "sponsored", "paid"] },
  "nft": [                              // optional: NFT capabilities this game reads
    { "kind": "game_pass", "grant": "item", "item": "gold-counters" }
  ],
  "rating": "everyone",                 // everyone | teen
  "thumbnail": "thumb.png"
}
```

## 4. The runtime: `crossly.game`

Available to the package's script (inside the sandbox, beside `crossly.store`). **All live** (packages/mml-runner `sandbox-runner.ts`, tested end to end in a real sandboxed child; caps in `config.ts`).

| Call | Does |
| --- | --- |
| `crossly.game.on('join' \| 'leave', fn)` | a player arrives / leaves: `fn({ key, name, seat, team })` |
| `crossly.game.on('input', fn)` | a player's input: `fn({ key, input, phase, x?, z? })` -- `input` is `move`, `hold`, `key:<a-z\|space\|enter>` or `gamepad:<a\|b\|x\|y>`; `phase` `down` / `up` / `move`; `x`/`z` in -1..1 for `move`. Sent by clients as a `crossly-input` event, from players only, rate-limited per player |
| `crossly.game.on('tick', fn)` | every 100 ms |
| `crossly.game.on('end', fn)` | a round ended: `fn({ reason, winners })` -- `reason` is `done` (the game called `end`) or `time` (the runner's `maxMinutes` clock). The next round starts right after, on a fresh seed; reset your round state here |
| `crossly.game.after(ms, fn)` / `every(ms, fn)` | timers, >= 100 ms |
| `crossly.game.players()` | `[{ key, name, sub, seat, team }]` -- `key` is the PUBLIC presence id (never the private key a client proves itself with, never an account id); `sub` is the player's pairwise subject for THIS game (stable across sessions and rooms, different in every other game; `null` when signed out) -- key opt-in persistence on it |
| `crossly.game.seat(key, n)` / `team(key, t)` | seating (0-15) and teams (1-24 characters); `null` clears |
| `crossly.game.playerState(key[, value])` | JSON per player, 4 KB, cleared when they leave |
| `crossly.game.state([value])` | JSON for the round, 64 KB (persistent state is `crossly.store`) |
| `crossly.game.rng()` | seeded per round from a server seed (logged with the round, so a disputed round can be replayed); `Math.random` in the document is the same seeded stream |
| `crossly.game.score(key, n)` | report a score (it counts toward contests) |
| `crossly.game.reward(key, id)` | ask for a reward from `game.json`; granted against the live version's table, `when` and daily caps |
| `crossly.game.owns(key, id)` | does this player hold a store item / pass of this game (bought, won, or an NFT `game_pass`) |
| `crossly.game.end({ winners })` | close the round; scores go to the leaderboard |
| click `event.detail.player` | the key of the player who clicked, set by the runner from the connection after the client's params -- a client cannot claim to be somebody; `null` for a viewer who is not playing |

No money moves through the runtime (store and contest fees go through checkout). No call reveals an account, a wallet, or another player's position beyond what the scene shows.

### Rewards, store, contests (decided 2026-10-06)

- **Rewards** (`REWARD_GRANTS`): `pin` · `emote` · `decor` · `item` (a `store` item) · `cosm` · `cbx`. `cosm` and `cbx` name an `amount` and are paid **only from a funded prize pool**, never minted out of nothing. `perPlayerPerDay` is 1–`MAX_REWARD_PER_DAY` (20). A reward is granted only when the server's own record bears it out: `play` (they played), `score` (a recorded score at or past `min` — higher for `order: desc`, lower for `asc`), `win` (a recorded end naming them), within the round.
- **Store** (`STORE_KINDS`: `item` · `pass`): sold through normal Crossly checkout. The creator gets a revenue share, and the world itself never takes payment.
- **Contests** (`shared/world-kit/contests.ts`, `/v1/world/contests`): a place owner runs a contest on a placed game that declares `contests`. All of it is configurable:

  - **Entry** (`free` · `sponsored` · `paid`).
  - **Funder** (`crossly_events` · `creator` · `sponsor` · `entry_fees`).
  - **Prize ladder** by rank (`cbx` · `cosm` · `cosm_design` · `item` · `pin`).
  - **Window, attempts and minimum age.**

  Ranking is best score, and a tie goes to whoever got there first.

  Paid entry:

  - It is a skill contest only: the outcome must be decided by `scoring`.
  - It is adults only.
  - It runs only where `SKILL_CONTEST_PAID_JURISDICTIONS` lists both the person's country and their sign-in country.
  - With no list it is refused, and the refusal names the setting.

  Prizes that cannot move yet are recorded as owed: CBX until the mint, COSM until transfers open.

## 5. Budgets

Per **tier**; a package must fit **phone** to be listed for phones, and every package must fit **desktop**. Numbers live in `budgets.ts`.

| Per package | phone | desktop / headset |
| --- | --- | --- |
| Triangles in view (all scenes loaded) | 60 000 | 200 000 |
| Draw calls (meshes × materials) | 60 | 180 |
| Largest texture edge | 1024 px | 2048 px |
| Total package size | 15 MB | 25 MB |
| One GLB file (`ASSET_MAX_BYTES`; a .wav 4 MB, a .png 1 MB) | 4 MB | 4 MB |
| Nodes / meshes / images / animations per GLB | 2000 / 500 / 16 / 32 | same |
| Live elements in the networked scene (and written in the markup) | 1500 | 1500 |

At intake every GLB also gets a **wire copy** with its geometry encoded as EXT_meshopt_compression (api `games/compress.ts`, about a third smaller before HTTP compression) and its PNG/JPEG textures as WebP where that is smaller (EXT_texture_webp, `games/webp.ts`; normal maps lossless); the web client loads it in place of the original. A package over the phone budget but within desktop's gets **phone copies** too (meshoptimizer simplify, `games/simplify.ts`), which a phone loads. The Godot app loads the same copies: its importer lacks meshopt, so `scripts/meshopt_glb.gd` decodes it first (checked stream-for-stream against meshoptimizer by `tools/meshopt-conformance.mjs`). You upload plain GLBs either way: Draco, meshopt and KTX2 in an upload are refused. Texture sizes in pixels are kept, so keep them within the edge limit above. Frame time is measured on reference devices during review.

## 6. From folder to world

**Live** (`packages/world-kit`, api `services/spatial/classic/`):

1. `npx @crossly/world-kit init <dir> --template table|arena|object` -- a working game of skill that passes every check as written.
2. `world-kit validate` -- the SAME code the api runs at intake (bundled from shared): manifest, layout, one document, budgets, upload sizes, then the entry document with its package paths rewritten to the content addresses intake will give them, through the MML allowlist + script lint.
3. `world-kit publish` (or `POST /v1/world/games/packages`, SDK `worldGames.submit`, MCP `submit_world_game_package` with a folder path) -- the package becomes an interactive design: assets quarantined, the document dry-run in the sandbox, then reviewed by a person (a rejection always says why). Every version is immutable; bump `version` to resubmit.
4. On approval it is in the Game Directory (`GET /v1/world/games`) and the Carnival Plaza launcher (`GET /v1/worlds/launcher`), its store goes on sale, and people place the piece where its `places` allow.

   The lifecycle after that (docs/creator/02-CREATOR-STUDIO.md, CLI `crossly worlds classic <verb>`, MCP `worlds_classic_*`, SDK `worldGames.*`): upload with `submit: false` to keep a checked **draft**, then `POST /v1/world/games/packages/:id/versions/:semver/submit`; `GET .../versions` (states, which is live); `POST .../publish { version }` to make any approved version the live one (rollback, roll-forward -- running copies restart on it); `POST .../unpublish` (off the Directory and the launcher, store off sale, placed copies keep running); `GET .../stats`. Writes need the Starter seller plan or higher.

   **On the web** a Classic game is in the same list as your 3D games: Carnival Studio (`/studio/carnival?engine=classic`) → the game's page shows its review state and reviewer note (Overview), every version (Versions), its store and rewards, and Settings → Danger zone (Delete game: a tombstone you can restore for 30 days; `DELETE /v1/world/games/packages/:id { confirmName }`, MCP `carnival_delete_game`). There is no separate Classic games page any more (`/studio/carnival/classic` redirects to the filtered list). Its numbers are in Analytics → Personal → Carnival games; its earnings in Personal → Creator payouts.

   The token `world-kit publish` reads (`CROSSLY_TOKEN`) is a personal access token with `world:create` from Settings → Personal access tokens.
5. `world-kit dev` -- the game in Crossly's own runtime on your machine (mml-runner's SandboxRunner, bundled): a 3D viewer per tab, each tab a player, keys to `on('input')`, hot reload with the store kept, and the score / reward / end stream in the terminal.

## 7. Never allowed

Wagers or games of chance for prizes (paid entry is for skill contests only, under the rules above) · purchases outside Crossly checkout · collecting personal data · links out · reading other players' chat · anything the MML allowlist refuses · content above its rating.

---

<sub>Source: [https://crossly.net/docs/world-game-packages](https://crossly.net/docs/world-game-packages). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
