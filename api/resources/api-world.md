<!-- Synced from https://crossly.net/docs/api-world.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Crossly World

> Read this page on crossly.net: **[crossly.net/docs/api-world](https://crossly.net/docs/api-world)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

Crossly World is the 3D side of Crossly: shops as rooms, the Commons, streets, homes and Spaces. `/v1/world/*` lets an integration read what is on the shelves, see how your rooms are doing and act as you socially. It never moves money: buying happens through the normal cart on crossly.net, and a token can never spend COSM or CBX.

Scopes: `activity:read` for reads, `world:write` for writes, `world:create` for building. Every route is also in the TypeScript SDK (`client.world`, `client.worldPlaces`, `client.worldSpaces`, `client.worldParties`, `client.worldHomes`, `client.worldStreets`, `client.worldAccount`, `client.spatialRooms`, `client.worldCreator`, `client.worldHunt`, `client.worldTrials`) and as MCP tools.

## Finding things

| Route | What it answers |
| --- | --- |
| `GET /v1/world/items/search?q=` | Items on a shelf in any public room, by title or catalogue name (2+ characters). Each hit names the room (`roomSlug`) and item; `/c/<roomSlug>?item=<itemId>` opens it there. |
| `GET /v1/world/shelf/:listingSlug` | Where a listing sits in the world. |
| `GET /v1/world/skus/:skuId/cheapest` | The cheapest copy of a catalogue piece for sale, and the room it is in. |

## Your rooms

| Route | What it answers |
| --- | --- |
| `GET /v1/world/rooms/:sceneId/funnel?days=30` | Viewers, looks, inspects, checkouts the room started, paid sales and revenue. |
| `GET /v1/world/rooms/:sceneId/wants` | Items visitors said they would buy that the room shows but does not sell. |

The daily `room.visit_digest` webhook pushes yesterday's numbers; `world.sale` fires for each order line that started in the world. See [Webhooks](https://crossly.net/docs/api-webhooks).

## Crew

| Route | Scope |  |
| --- | --- | --- |
| `GET /v1/world/crew` | read | Your crew, its members and where they are (when named), and `homeSlug`, the crew's hangout. |
| `POST /v1/world/crews`, `/crews/join`, `/crews/leave` | write | Start (name + 2–5 character tag), join by code, leave (the owner disbands). |
| `GET /v1/world/crew/chat` · `POST /v1/world/crew/chat` | read · write | The last 50 lines; say one (`{ "text" }`, 400 characters). |
| `GET /v1/world/crew/leaderboards` | read | The game boards ranked among your crew. |

## Friends and messages

| Route | Scope |  |
| --- | --- | --- |
| `GET /v1/world/friends` | read | Mutual follows and where they are. |
| `POST /v1/world/friends/:userId/invite` | write | "Join me" to a public room. |
| `GET /v1/world/dms` | read | Friends you can message, last line and unread count each. |
| `GET /v1/world/dms/:userId` | read | The thread (last 100 lines); marks theirs read. |
| `POST /v1/world/dms/:userId` | write | Send a line. Friends only, never across a block; `403` otherwise, `429` when too quick. |

Messages and chat go through the world's chat guard; see the trust and safety notes below.

## Your avatar and home

Loadout, closet, outfits (`/v1/world/outfits*`), equip / unequip, pins (`PUT /v1/world/quests/pin`) and your home's co-builders (`PUT /v1/world/home/builders`) — the same actions you take in the world.

| Route | Scope |  |
| --- | --- | --- |
| `PATCH /v1/world/home` · `PUT /v1/world/home/layout` | write | Privacy, theme and decor; arrange your pieces. |
| `GET /v1/world/home/placeable` · `/home/building` | read | What you can place; homes you co-build. |
| `POST /v1/world/homes/:slug/guestbook` | write | Sign a guestbook. The owner hides entries; anyone can report one. |
| `GET` · `PUT /v1/world/avatar/identity` | read · write | Named or anonymous in rooms. |

## The Great Hunt

A seasonal hunt for three keys (Copper, Jade, Crystal) across the Commons, the Main Stage and the Cares Center, each behind a riddle. A key is picked up by walking to it in the world: the server sees you standing there, so there is no route that takes one. The third key opens the Gate in the Commons and puts you on the Scoreboard. Prizes are pins: one per key, and a title for the first few through the Gate each season.

| Route | Scope |  |
| --- | --- | --- |
| `GET /v1/world/hunt` | read | The season, whether you started, keys held (always in order), each riddle once it is yours to read, and your rank through the Gate. |
| `POST /v1/world/hunt/start` | write | Read the first riddle: the hunt starts for you. Idempotent; `409` between seasons. |
| `GET /v1/world/hunt/scoreboard` | read | The first ten through the Gate this season, in order (named only by choice), and how many have cleared it. |

The `world.hunt_finished` webhook fires when you clear the Gate.

## Hoverboard Time Trials

Ring courses raced on the hoverboard. Course 1 is the Commons Loop (`commons-loop`): ride through the arch north of the tournament stage on a board, through all nine rings in order, and back through the arch. A lap is timed by Crossly from where it saw you ride -- on the board, rings in order, at a speed a board can go -- so there is no route that records one. Best times are kept per course per week (weeks start Monday, UTC). Prizes are pins: Rookie Rider, Sub-25 (beat par) and Weekly #1.

| Route | Scope |  |
| --- | --- | --- |
| `GET /v1/world/trials/mine` | read | Your best lap on each course this week (time, place on the weekly board, laps, the split at each ring) and ever (time, place on the all-time board). |
| `GET /v1/world/trials/:course/leaderboard` | read | This week's ten fastest laps and the ten fastest ever (each person once), named only by choice. `404` for an unknown course. |

The `world.trial_record` webhook fires when you set a personal best (ever, or this week).

## The Arcade

An indoor hall with a cabinet for every game the world already has: the first-party pieces (Light Chase, Connect Four, Trivia Buzzers, Hoop Shot, the claw machine, chess), Price Guess practice, and creators' games from the Game Directory that may stand in the Commons and are rated for everyone. Its High Score wall reads the scores those games already keep. Games are played in the world; nothing here plays one or moves money. SDK `worldArcade.get()`, MCP `get_world_arcade`.

| Route | Scope |  |
| --- | --- | --- |
| `GET /v1/world/arcade` | read | Every cabinet (where it stands, which game it hosts and where that game's piece stands) and the High Score wall: per game up to five lines, named only by choice. |

## Rooms by their public slug

`/v1/world/places/:slug/*` reads what a visitor sees in a room:

- `offers`, `seller`, `bundles`, `drop`, `trades`, `live` and `shop-pet`;
- `collections`;
- `items/:itemId/interest`;
- your have/want `radar`;
- `trade-tables` and the Trade Floor `boards`.

`POST …/items/:itemId/want` tells the owner you would buy an item.

If you own the place, `GET` and `DELETE …/bans` read and lift bans.

Your own rooms are managed under `/v1/spatial/scenes/:id/*`:

- invites (shown once) and grants;
- pins;
- warehouse racks and stock;
- cosmetics;
- the shop layout;
- per-item `attention`.

## Spaces, parties, streets and jobs

| Area | Routes |
| --- | --- |
| Spaces | `/v1/world/spaces*`: the directory, what's on, join or leave, hosting, requests, roles and events with RSVPs. Free; sellers host. |
| Parties | `/v1/world/parties*`: start, invite a friend, accept or decline, lead, kick, the shared wishlist with votes, and chat. |
| Streets | `/v1/spatial/streets/*`: admissions, apply, invite, leases and street decor. `/v1/world/decor/*` covers stall booths and retracting decor. |
| Jobs | Claim and release shifts, cancel your own, and answer price checks. Posting a shift commits pay, so it stays on crossly.net. |

## Building for the world

The `world:create` scope authors interactive objects, decor designs and wearables, from draft to ops review. See [Items & decor](https://crossly.net/docs/creator-items) and `client.worldCreator`.

## Rules every route keeps

- **Blocks hold both ways.** Somebody who blocked you, or whom you blocked, cannot be messaged, invited or reached by any world write.
- **Chat guard.** A banned term never goes out; the full moderation pass can retract a line afterwards.
- **Rate limits.** World writes share 120 a minute per account; crew chat and messages are one line per 700 ms.
- **No money.** Anything that costs money, COSM or CBX happens on crossly.net with the person there.

---

<sub>Source: [https://crossly.net/docs/api-world](https://crossly.net/docs/api-world). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
