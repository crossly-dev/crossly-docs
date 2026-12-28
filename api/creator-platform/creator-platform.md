<!-- Synced from https://crossly.net/docs/creator-platform.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The Crossly creator platform

> Read this page on crossly.net: **[crossly.net/docs/creator-platform](https://crossly.net/docs/creator-platform)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

Make wearables, decor and card sets in Creator Studio and games on Crossly Carnival in Carnival Studio, sell them through the same marketplace that sells sneakers and slabs, and reach every player on the web, the phone apps and the native client.

## What you can make today

| Make | What it is | Start here |
| --- | --- | --- |
| Items & decor | Interactive MML objects and procedural decor for homes and boutiques. COSM-priced: 50% COSM royalty; cash-priced: 70% of net. | [Items & decor](https://crossly.net/docs/creator-items) |
| Card games | Bring the cards, art and rules; Crossly runs matches, the deck builder, boosters and the shelf. Sold for COSM, minted once popular, printed once NFT sales pay for a run. | [Bring your own card game](https://crossly.net/docs/creator-card-games) |
| Classic games | MML mini-games playable in Crossly World on the web and the native app today, built and checked with the world kit. | [Build a game](https://crossly.net/docs/world-build-games) |
| Crossly Carnival games | Multi-place, multiplayer games (obbies, tycoons, arenas, showrooms) scripted in TypeScript. | [Carnival tutorials](https://crossly.net/docs/carnival-tutorials) |

## Creator Studio and Carnival Studio

Products to sell (items, card sets, card games, assets) are made in Creator Studio, a tab of the seller Hub (`/studio/creator`). Card games are built there from your own card sets. Games are made and run in Carnival Studio (`/studio/carnival`): the editor, your games, publishing, Team Create, the Toolbox, analytics and live ops. Player data is not browsed on the site: open it in Crossly Studio's Data dock, or from a terminal with `crossly worlds data`. Earnings from every rail, games included, are in one view in Creator Studio.

Everything Creator Studio does in the dashboard you can also do from your own tools, or by filling in a template and uploading it: tokens, the world kit, template formats, the SDK, the API and MCP are in [Creator Studio from code](https://crossly.net/docs/creator-studio).

Both need a paid seller plan (Starter and up). The gate is server-side: every creator write route and its `/v1` twin refuses a free plan with a clear upgrade path, so an API integration and the web app always agree on who can publish. Buyers play and buy; they never need a creator plan.

## Crossly Carnival

Multi-place, multiplayer games, scripted in TypeScript against `@crossly/worlds`, simulated with deterministic physics on an authoritative experience server, and played with each player's real Crossly avatar. Inside an experience, scripts reach the rest of Crossly: what a player owns, live market prices, the checkout sheet for a real listing, their TCG collection, quests and pins. Players are pairwise ids per experience; account ids never reach creator code.

The REST families (`/v1/worlds/experiences`, places, versions, DataStores, receipts…), the realtime API at `/v1/realtime` and the `crossly worlds` CLI are in the [Seller API reference](https://crossly.net/docs/ref-crossly-seller-api), and the [API changelog](https://crossly.net/docs/api-changelog) records them as they land. A client of your own needs [certification](https://crossly.net/docs/app-review#crossly-carnival-client-certification) before other players can use it.

## One toolchain

```bash
npx @crossly/world-kit card init my-game --set MG1   # a working card game to make your own
npx @crossly/world-kit card check my-game            # what Crossly's review runs, on your machine
npx @crossly/world-kit init my-classic-game --template arena   # a Classic MML game from a template
npx @crossly/world-kit validate my-classic-game
npx @crossly/world-kit dev my-classic-game                     # play it locally with hot reload
```

The world kit checks a package with exactly the rules Crossly's intake runs (the same code, bundled), so a package that passes locally passes review's automated stage. It folds into `crossly worlds|items|cards` in the [CLI](https://crossly.net/docs/api-cli); the kit keeps working as an alias for a full major version.

## How creators earn

| Rail | Creator share |
| --- | --- |
| Cash products (passes, consumables, subscriptions, private servers) | 70% of net |
| UGC items priced in COSM | 50% COSM royalty |
| Toolbox assets sold for cash | 80% of net |
| Real goods sold inside your game | 20% of Crossly's marketplace fee on the order, 60-day attribution |
| [Creator Rewards](https://crossly.net/docs/creator-rewards) | A monthly pool split by the engaged minutes of real players |
| Payouts | Stripe Connect; $25 minimum carries forward; balances never expire; 90-day notice of any change |

The splits in force, every scheduled change and its effective date are published at [crossly.net/shop/worlds/economy](https://crossly.net/shop/worlds/economy), rendered from the same rows the ledger settles on.

Games on Crossly Carnival never take payment themselves: purchases open Crossly's checkout and are delivered to your experience as an exactly-once receipt. No real-money wagering, and nothing won by chance is ever redeemable for cash or real goods.

---

<sub>Source: [https://crossly.net/docs/creator-platform](https://crossly.net/docs/creator-platform). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
