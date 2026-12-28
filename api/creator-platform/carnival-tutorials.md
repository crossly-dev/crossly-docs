<!-- Synced from https://crossly.net/docs/carnival-tutorials.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Crossly Carnival tutorials

> Read this page on crossly.net: **[crossly.net/docs/carnival-tutorials](https://crossly.net/docs/carnival-tutorials)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

One walkthrough per template, from **New game** to a published game. The templates are the ones Carnival Studio's "New game" offers, read from the same registry, so a new template appears here the day it ships.

| Template | What it is |
| --- | --- |
| [Baseplate](https://crossly.net/docs/carnival-tutorials) | A clean floor and a spawn point. Build anything. |
| [Obby](https://crossly.net/docs/carnival-tutorials) | Jumps, lava and checkpoints with a stage HUD — add stages without code. |
| [Hangout plaza](https://crossly.net/docs/carnival-tutorials) | A plaza that shows your listings on displays, with a try-on mirror and a checkout kiosk. |
| [Round arena](https://crossly.net/docs/carnival-tutorials) | King of the hill: rounds, a timer, scoring and a winner. |
| [Tycoon](https://crossly.net/docs/carnival-tutorials) | Claim a plot, droppers make cash, buttons buy upgrades — progress saves. |
| [Simulator](https://crossly.net/docs/carnival-tutorials) | Collect, sell, upgrade your bag, rebirth for a multiplier, top the leaderboard. |
| [Racing](https://crossly.net/docs/carnival-tutorials) | A looped track with checkpoints, boost pads, a lap timer and best-lap board. |
| [Tower defence](https://crossly.net/docs/carnival-tutorials) | Waves along a path, build towers on slots, defend your lives as a team. |
| [Card hall](https://crossly.net/docs/carnival-tutorials) | Tables for best-of-five card duels and a champions board; shows your card listings. |
| [Sneaker museum](https://crossly.net/docs/carnival-tutorials) | A gallery of your listings on lit plinths, with placards, try-on and checkout. |

## Baseplate

An empty world with a floor, a spawn point and daylight — the starting point for anything you build yourself.

1. Carnival Studio (crossly.net/studio/carnival) → Your games → New game, pick Baseplate and name it.
2. Open it in Carnival Studio (Edit). Use Insert to add Parts, Models and lights; move them with the transform tools.
3. Add a Script under ServerScripts for game logic, a LocalScript under StarterPlayer for client effects.
4. Press Play to playtest in the browser; Studio's Problems panel must be empty before you publish.
5. Publish: the checks run, the first publish goes to review, then you choose the rollout percentage.

**Take it further**

- DataStores for saves (worlds:data).
- Remotes between server and client scripts.
- Toolbox assets from the Asset store tab.

## Obby

An obstacle course: jumps, lava that sends you back, numbered checkpoints and a stage HUD — new stages without code.

1. New game → Obby. Studio opens the course: checkpoints, lava, a finish line and a restart button.
2. A checkpoint is any Part tagged Checkpoint with a numeric Stage attribute; copy one, move it along the course and give it the next number — the HUD ("Stage 3 / 8") counts them itself.
3. Tag any Part Lava (Properties → Tags) and touching it respawns the player above their last checkpoint; the Part tagged Finish ends the run and shows their time.
4. Playtest, then publish. No code changes are needed to add stages.
5. Prefer code? `crossly worlds init my-obby --template obby` writes the same project to disk; `crossly worlds dev` runs it locally.

**Take it further**

- A pass that skips a stage (worlds:monetize → a pass, checked with Marketplace.ownsPass).
- Save the best stage per player in a DataStore and show a leaderboard from an OrderedStore.

## Hangout plaza

A plaza that shows YOUR Crossly listings on displays, with a try-on mirror and a checkout kiosk.

1. New game → Hangout plaza, then choose the listings to show (up to the template's display ring).
2. Players open the Crossly item card, try wearables on, and buy at the kiosk — checkout is always Crossly's own sheet.
3. When a shown listing sells within 60 days of a touch in your game, you earn 20% of Crossly's fee on that order (the commerce affiliate).
4. Swap listings any time from Carnival Studio; a listing page shows "Try it in Crossly Carnival" while your published version displays it.
5. Publish, then open the experience to players.

**Take it further**

- Showroom lighting presets.
- A private-server product for invite-only shopping events.

## Round arena

A round-based king of the hill: intermission, a timed round, a scoring hill and a winner announced to everyone.

1. New game → Round arena. The Rounds server script runs the loop; ArenaHud shows the status and score.
2. Tune INTERMISSION_S (15 s) and ROUND_S (90 s) at the top of the Rounds script, or read them from live config so you can change them without publishing.
3. Add spawn pads under Spawns; the script uses all of them.
4. Playtest with several browser tabs to see a full round, then publish.

**Take it further**

- An experiment over round length (Analytics → Experiments).
- Rewards.grant for a pin when someone wins three rounds.

## Tycoon

A plot tycoon: claim a plot, droppers make ore that rides to the collector for Cash, floor buttons buy more droppers, an upgrader and walls — and progress comes back next visit.

1. New game → Tycoon. Each Model in Workspace.Plots is a plot; touching its Claim pad makes it yours (one plot per player).
2. A dropper is any Part tagged Dropper with Rate (seconds) and Value (cash) attributes; ore that reaches the plot’s Collector pays its Value to the owner.
3. A buy button is a Part tagged BuyButton with Cost and Unlocks attributes; Unlocks names a Model in ServerStorage.Unlocks that is cloned into the plot when bought. Add new upgrades by adding a Model and a button — no code.
4. Parts tagged Upgrader multiply the value of ore passing over them (Multiplier attribute).
5. Cash and purchases save per player in the "Tycoon" DataStore. Playtest, then publish.

**Take it further**

- A pass that doubles dropper output (Marketplace.ownsPass).
- An OrderedStore board of the richest plots.

## Simulator

A collect-sell-upgrade loop: orbs fill your bag, the sell pad turns it into Coins, upgrades grow the bag and orb value, and rebirth trades it all for a permanent multiplier.

1. New game → Simulator. Parts tagged Orb respawn a few seconds after they are collected; copy them around the map.
2. Stepping on the SellPad turns the bag into Coins (times the rebirth multiplier). The HUD’s Upgrades buttons buy capacity and orb value.
3. Rebirth resets coins and upgrades for +1× forever; the best lifetime coins go on the "Richest" leaderboard.
4. Tune BAG_STEP, ORB_RESPAWN_S and REBIRTH_COST at the top of the server script. Progress saves per player.
5. Playtest, then publish.

**Take it further**

- Zones that need a rebirth count to enter.
- Live config for orb value during a weekend event.

## Racing

A lap race: a looped track with ordered checkpoints, boost pads, a lap timer and an all-time best-lap board.

1. New game → Racing. Parts tagged Checkpoint carry an Index attribute (1, 2, 3…); the Part tagged FinishLine starts and ends a lap.
2. A lap counts only when every checkpoint was crossed in order, so reshape the track freely — renumber the checkpoints as you go.
3. Parts tagged Boost give a short burst of speed (BOOST_S, BOOST_SPEED in the server script).
4. Best laps (milliseconds, lower is better) go on the "BestLap" OrderedStore board. Playtest, then publish.

**Take it further**

- Ghost runs from the best lap saved in a DataStore.
- Timed events with a Rewards.grant for the week’s fastest lap.

## Tower defence

Co-op tower defence: waves walk a waypoint path, the team builds towers on slots, and leaks cost shared lives.

1. New game → Tower defence. Workspace.Path holds parts Waypoint1..N; enemies walk them in order.
2. Parts tagged TowerSlot are build spots: step on one (or call the PlaceTower Remote from your own UI) — the server checks the slot, its owner and the cost.
3. Gold is per player and every kill pays everyone; lives are shared. Tune START_GOLD, START_LIVES, TOWER_COST, TOWER_RANGE and the wave break at the top of the server script.
4. Playtest with friends in several tabs, then publish.

**Take it further**

- More tower types with their own cost and range attributes.
- Analytics funnels on how far teams get.

## Card hall

A card hall: tables where two players play best-of-five duels, a champions board — and your card listings on the walls.

1. New game → Card hall, then choose your card listings for the walls (Listing Displays and a checkout kiosk, like the hangout plaza).
2. Every Model in Workspace.Tables has SeatA and SeatB pads; when both are taken each player is dealt five cards on their HUD buttons, both pick, the higher card wins the round, five rounds make a match.
3. Wins go on the "CardWins" leaderboard. It is free to play — nothing is bought or won but bragging rights.
4. The duel is the template’s own script: start there to build your own card game. Playtest, then publish.

**Take it further**

- Your own rules and decks in the duel script.
- Seasonal champions boards from an OrderedStore per month.

## Sneaker museum

A sneaker museum: your listings on lit plinths with placards, a try-on mirror and a checkout kiosk at the exit.

1. New game → Sneaker museum, then choose the listings to exhibit — only your own live listings pass the publish check.
2. Every Listing Display is an exhibit: within a few studs its title and price show on the visitor’s placard, and the blue pad opens the Crossly item card.
3. The first view of an exhibit by a visitor counts toward the most-viewed board; visitors are numbered. Checkout is always Crossly’s own sheet, and you earn the affiliate share on orders.
4. Rearrange plinths and lights in Carnival Studio, playtest, then publish.

**Take it further**

- Themed rooms per brand.
- An Experience Event for a drop day, with RSVP reminders.

## Publish from code or CI

Every Carnival Studio step has an API twin. With an experience key (CI) or your own token:

```bash
crossly worlds init my-obby --template obby
cd my-obby && crossly worlds dev            # local server + browser clients
crossly worlds create-experience --name "My obby"
crossly worlds upload-place-folder --experience-id <id> --place-id <startPlaceId> --folder . --publish
```

```ts
import { createClient } from '@crossly/sdk';

const crossly = createClient({ pat: process.env.CROSSLY_EXPERIENCE_KEY! });
const { data: exp } = await crossly.worlds.create({ name: 'My obby' });
// …upload a version (uploadVersion) and publish it, then open it to players:
await crossly.worlds.open(exp.id);
```

Building your own client instead? Players reach your experiences only through clients Crossly has certified: see [client certification](https://crossly.net/docs/app-review#crossly-carnival-client-certification).

---

<sub>Source: [https://crossly.net/docs/carnival-tutorials](https://crossly.net/docs/carnival-tutorials). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
