<!-- Synced from https://crossly.net/docs/world-build-games.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Build a game for Crossly World

> Read this page on crossly.net: **[crossly.net/docs/world-build-games](https://crossly.net/docs/world-build-games)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

A Crossly World game is a small folder: a `game.json`, one MML document with a script, and your models, sounds and images. People place it in their home, a Space or the Commons and play it together. It can have a store, give rewards and host skill contests.

## Start

```bash
npx @crossly/world-kit init my-game --template table    # table | arena | object
npx @crossly/world-kit dev my-game                       # play it at http://localhost:7070
npx @crossly/world-kit validate my-game                  # the checks Crossly runs
CROSSLY_TOKEN=<token with world:create> npx @crossly/world-kit publish my-game
```

- **init** writes a working game of skill: Tap Duel (table), Target Rush (arena) or Reflex Lamp (object).
- **dev** runs your game in Crossly's own game runtime on your machine.

  - Open two tabs for two players. Your keys go to the game.
  - Saving a file reloads it.
  - Scores, rewards and round ends print in the terminal.
- **validate** is the same code Crossly runs when you upload. It checks the manifest, the layout, 3D budgets, upload sizes and the document's allowlist and script rules.
- **publish** uploads the package. Crossly quarantines your files, test-runs the document in its sandbox, and a person reviews it. A rejection always says why. Once it's approved, it's in the [Game Directory](https://crossly.net/world/games).

Agents can do the same with MCP: `submit_world_game_package` takes a folder path. In the SDK it is `client.worldGames.submit({ files })`.

## The folder

```
game.json         the manifest
thumb.png         512x512 directory thumbnail
logic/main.mml    the game: MML elements plus one inline <script>
scene/*.glb       models, 4 MB each
audio/*.wav       sounds, 4 MB each
images/*.png      images, 1 MB each
```

Name your files by their path (`<m-model src="scene/board.glb">`); Crossly rewrites them to its CDN when you publish. Wrap your script in `(function () { ... })();` — a top-level variable called `status` or `name` is a property of the browser window, not yours.

## game.json

```json
{
  "spec": "crossly.game/1",
  "id": "tap-duel", "name": "Tap Duel", "version": "1.0.0",
  "description": "Wait for green, then hit your pad first.",
  "mode": "table", "players": { "min": 2, "max": 2 }, "spectators": true,
  "places": ["commons", "space", "home"], "footprint": "m",
  "entry": "logic/main.mml", "inputs": ["click", "key:space"], "maxMinutes": 10,
  "scoring": { "kind": "wins", "order": "desc", "leaderboard": true },
  "rewards": [{ "id": "duel-winner", "grant": "pin", "when": "win", "perPlayerPerDay": 1 }],
  "store": [{ "id": "gold-pads", "kind": "item", "name": "Gold pads", "priceCents": 199 }],
  "contests": { "skill": true, "entry": ["free", "sponsored", "paid"] },
  "rating": "everyone", "thumbnail": "thumb.png"
}
```

Bump `version` for every submission; published versions never change.

## The game API

Your script has `crossly.game` (and `crossly.store`, which persists):

| Call | Does |
| --- | --- |
| `on('join' / 'leave', fn)` | a player arrives or leaves: `{ key, name, seat, team }` |
| `on('input', fn)` | a player's key, gamepad or stick: `{ key, input, phase, x?, z? }`. Inputs are the ones in `game.json`: `key:<a-z/space/enter>`, `gamepad:<a/b/x/y>`, `move`, `hold` |
| `on('tick', fn)`, `after(ms, fn)`, `every(ms, fn)` | time, 100 ms at the finest |
| `players()` | who is playing |
| `seat(key, n)`, `team(key, t)` | seating and teams |
| `playerState(key, value?)`, `state(value?)` | JSON per player (4 KB) and per round (64 KB) |
| `rng()` | seeded random, a fresh server seed every round (`Math.random` is the same stream) |
| `score(key, n)` | report a score (contests count it) |
| `reward(key, id)` | ask for a reward from your table |
| `owns(key, id)` | does this player own a store item or pass of yours |
| `end({ winners })` | close the round |
| `on('end', fn)` | a round ended: `{ reason: 'done' \| 'time', winners }` (time = `maxMinutes` ran out) |

A click's `event.detail.player` tells you who clicked. The server sets it, so a player cannot claim to be someone else. Clicking your game gives it the player's keys and gamepad until they press Esc.

## Rewards, store, contests

- **Rewards** are granted only when Crossly's own record agrees. That means they `play`ed, reached a `score` (higher, or lower for time games) or `win`. Each reward has a daily cap per player. A game cannot hand out COSM or CBX on its own.
- **Store** items and passes sell through Crossly checkout, and you get the creator share. `owns()` tells your game who has them.
- **Contests**: anyone who owns the place your game is in can run a skill contest on it. See [Skill contests](https://crossly.net/docs/world-contests).

Webhooks `game.reviewed` and `game.reward_granted` tell your server what happened ([Webhooks](https://crossly.net/docs/api-webhooks)).

---

<sub>Source: [https://crossly.net/docs/world-build-games](https://crossly.net/docs/world-build-games). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
