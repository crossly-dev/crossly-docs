<!-- Synced from https://crossly.net/docs/creator-studio.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Creator Studio from code

> Read this page on crossly.net: **[crossly.net/docs/creator-studio](https://crossly.net/docs/creator-studio)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

Everything you make in Creator Studio (`/studio/creator`) you can also make from your own tools: a personal access token, the `world-kit` CLI, the `@crossly/sdk` client, the MCP server and webhooks. They all run the same validators and reach the same pipeline as the dashboard: draft → in review → changes requested → live → paused.

## Three ways to make something

| Way | Where | Best for |
| --- | --- | --- |
| The dashboard | Creator Studio › Make something | One item or card set at a time, with live previews and the 3D budget check |
| Upload a template | Creator Studio › Make something › Upload a template (`/studio/creator/creations/import/<format>`) | Many items at once from a spreadsheet and a folder of files, no code |
| Code | The `world-kit` CLI, the SDK, the API or MCP (this page) | Pipelines, CI, generating colourways or card text, AI assistants |

All three end in the same place: a draft you can open in Creator Studio, fix in the editor and submit for review. A template you download from the dashboard, from `GET /api/v1/creator/templates/<format>` or from `world-kit creation init` is the same set of files, and an upload is checked by the same function everywhere, so a file that passes in one passes in all of them.

## 1. A token with creator scopes

Make a personal access token in **Settings › API & developers › Tokens › New token** (`/settings/api/tokens/new`): name it, tick the scopes below and copy the token once (it is shown only at creation; revoke it on the same page). Tokens act as you, under your plan: authoring needs a paid creator plan on the token's owner, the same gate as the dashboard.

```bash
export CROSSLY_TOKEN=crossly_pat_...        # the world-kit CLI reads CROSSLY_TOKEN
export CROSSLY_PAT=$CROSSLY_TOKEN           # the SDK examples and the MCP server read CROSSLY_PAT
curl -H "Authorization: Bearer $CROSSLY_TOKEN" https://crossly.net/api/v1/creator/overview
```

A typical creator token has `creator:read` + `world:create`; add `items:write` to upload templates and manage buyer reviews.

| Scope | What it allows |
| --- | --- |
| `creator:read` | Read your creations, their timelines, files, sales, buyer reviews, Minting rows, templates, uploads and earnings (`activity:read` also reads them) |
| `items:write` | Upload and commit templates, manage buyer reviews (reply needs the plan too), create wearables and models |
| `world:create` | Build and submit interactive objects, decor and Classic games (also accepted where `items:write` is) |
| `worlds:read` `worlds:write` `worlds:publish` | Carnival games through the world-kit CLI and Crossly Studio |

Nothing a token does spends money, mints, deploys a contract or submits to review unless you call the submit endpoint yourself. Deploying a collection is always signed in your own wallet on the web (Creator Studio › Minting).

## 2. The world-kit CLI

`npx @crossly/world-kit <command>`. Set `CROSSLY_TOKEN=<token>` for anything that talks to Crossly.

### Creations (items, decor, interactive objects, card sets)

```bash
npx @crossly/world-kit creation init wearable my-tees     # writes the template folder (same files as the web download)
npx @crossly/world-kit creation validate my-tees          # checks locally, prints file:line:column issues, exit 1 on errors
CROSSLY_TOKEN=<token> npx @crossly/world-kit creation import my-tees   # zips, uploads, shows issues, commits drafts
CROSSLY_TOKEN=<token> npx @crossly/world-kit creation submit wearable:<id> card:<setId>.<slug>
CROSSLY_TOKEN=<token> npx @crossly/world-kit creation status wearable:<id>
```

`init` formats: `wearable`, `model`, `decor`, `interactive`, `card_set`, `card_game` (card games composed from your card sets). A creation's **ref** is `<format>:<id>`; a card's id is `<setId>.<slug>` (the slug is permanent once the set is published).

### Card sets and games

```bash
npx @crossly/world-kit card init my-cards --set MG1       # a card set project
npx @crossly/world-kit card check my-cards
CROSSLY_TOKEN=<token> npx @crossly/world-kit card publish my-cards

npx @crossly/world-kit init my-game --template table      # a Classic game (table | arena | object | collection)
npx @crossly/world-kit dev my-game                        # play it locally with hot reload
CROSSLY_TOKEN=<token> npx @crossly/world-kit publish my-game
npx @crossly/world-kit budgets                            # the world budgets every .glb is measured against
```

Published games show up in Carnival Studio (`/studio/carnival`).

## 3. Templates (`crossly-creation/1`)

One template per format, generated from code (`packages/shared/src/creator/templates.ts`), so the web download (Creator Studio › Make something › Upload a template), `GET /api/v1/creator/templates/:format`, `world-kit creation init` and this page never drift.

```
my-creations/
  crossly-creation.json        the manifest (required)
  creations.csv                optional bulk rows instead of manifest "items" (wearable colourways, card-set cards)
  previews/<slug>.png          wearable / decor previews (a wearable needs one to be submitted)
  models/<name>.glb            model / interactive / wearable-model files
  mml/<name>.mml               interactive sources; reference files as ./assets/<file>
  assets/<file>.(glb|wav|png)  files an MML document uses
  art/<slug>.png               card art, one per card slug
  README.md                    what each field means, the limits and a link here
```

### Manifest

```jsonc
{
  "schema": "crossly-creation/1",
  "format": "wearable",            // wearable | model | decor | interactive | card_set | card_game
  "items": [
    // wearable:    { slug, name, description?, templateKey, colourways: [{ name, colors: { <panel>: "#rrggbb" } }],
    //                priceCosm, maxSupply?, preview: "previews/<slug>.png" }
    // model:       { name, use: "prop" | "wearable", file: "models/<name>.glb" }
    // decor:       { name, params: { …the decor designer's settings… }, priceCosm, preview? }
    // interactive: { name, source: "mml/<name>.mml", assets: ["assets/door.glb"], priceCosm? }
    // card_set:    { gameId, setCode, name, draft: { … }, cards: "creations.csv" | [ … ], art: "art/" }
  ]
}
```

- `slug`: 2–31 lowercase letters, digits and hyphens, permanent. `name`: up to 80 characters.
- `gameId`: 3–24 lowercase letters, digits and hyphens; `setCode`: 2–6 capital letters or digits. Both permanent.
- `priceCosm`: whole COSM, 1 to 1,000,000.

### CSV columns

| File | Columns |
| --- | --- |
| Card set `creations.csv` | `slug,name,type,rarity,text,flavor,power,draw,guard`. `rarity` is `common |
| Wearable `creations.csv` | `slug,name,description,templateKey,priceCosm,maxSupply,colourway,region,color`. One row per colourway and region; rows group by slug, then colourway. |

### Limits

- A zip of at most 50 MB and 200 items.
- Each .glb within the model size limit and the world budgets (`world-kit budgets`).
- Each PNG within the art / preview size limits. Text runs through the same moderation as the dashboard.
- Plan-gated like every create.

### Validation issues (exact lines)

Every upload is checked by one shared function (`validateCreationImport`), used by the web page, the API and `world-kit creation validate`, so a file that passes one passes all of them.

```ts
interface ImportIssue {
  file: string;            // "creations.csv", "crossly-creation.json", "models/door.glb"
  line?: number;           // 1-based (a CSV row counts its header; JSON lines from a position-tracking parse)
  column?: string;         // CSV column
  path?: string;           // "items[3].colourways[0].colors.body"
  code: 'required' | 'enum' | 'format' | 'too_large' | 'budget' | 'missing_file' | 'duplicate' | 'moderation' | 'plan';
  message: string;         // "rarity must be one of common, uncommon, rare, legendary"
  severity: 'error' | 'warning';
}
```

Committing creates **drafts only**. Wearables and card sets are created from the upload; models, decor and interactive objects are listed as "finish in the editor" (their file is attached there, with the same scans as any upload). Nothing is published until you submit it for review. A validated upload is kept for 24 hours.

## 4. The API (`/api/v1/creator`)

| Route | Scope |  |
| --- | --- | --- |
| `GET /v1/creator/creations?kind&format&status&collection&q` | `creator:read` | Every creation |
| `GET /v1/creator/creations/:format/:id` | `creator:read` | Timeline, files, where it sells, sales, buyer reviews, mint status |
| `GET /v1/creator/creations/:format/:id/reviews` | `creator:read` | Buyer reviews, newest first |
| `POST /v1/creator/reviews/:reviewId/reply` · `/hide` · `/unhide` · `/report` | `items:write` (reply + plan) | Manage a buyer review |
| `GET /v1/creator/minting` | `creator:read` | Collection rows: `gettingReady` and `launched`, each with a six-stage status |
| `GET /v1/creator/templates/:format` | `creator:read` | The template's files |
| `POST /v1/creator/imports` | `items:write` + plan | Validate an upload: issues and a preview |
| `GET /v1/creator/imports/:id` | `creator:read` | A stored validation |
| `POST /v1/creator/imports/:id/commit` | `items:write` + plan | Create the drafts |
| `POST /v1/creator/creations/:format/:id/submit` | `items:write` or `world:create` + plan | Send a draft for review |
| `GET /v1/creator/creations/:format/:id/status` | `creator:read` | Where a creation is in the pipeline, with the reviewer note |
| `GET /v1/creator/templates/:format/zip` | `creator:read` | The template as a zip |
| `GET /v1/creator/overview` | `creator:read` | Earnings this month and last by rail, live counts, the review queue, next steps |
| `GET /v1/creator/items?kind&status&rail` | `creator:read` | Every creation of your shop with status, price and what it earned |
| `GET /v1/creator/earnings?rail&source&group&from&to` | `creator:read` | The earnings ledger (`group` = `carnival`, `items`, `cards`, `collections`) |
| `GET /v1/creator/earnings/trend` · `/reconcile` · `/export` | `creator:read` | Earnings over time, every rail recomputed from its ledger, CSV / PDF statement |

### Items: wearables and models

| Route | Scope |  |
| --- | --- | --- |
| `GET /v1/creator/items/templates` | `creator:read` | Wearable templates (panels, defaults) and the budget |
| `GET` · `POST /v1/creator/items/wearables` | read · `items:write` or `world:create` | List or create a wearable draft |
| `GET` · `PATCH` · `DELETE /v1/creator/items/wearables/:id` | read · write | One wearable |
| `POST /v1/creator/items/wearables/:id/submit` | write + plan | Submit with its preview image URL |
| `POST /v1/creator/items/previews` | write | Upload a PNG preview (`pngBase64`), returns its URL |
| `POST /v1/creator/items/models/check` | write | Measure a .glb against the world budgets without saving it |
| `GET` · `POST /v1/creator/items/models` | read · write | List or upload models |
| `GET` · `DELETE /v1/creator/items/models/:id` · `POST …/:id/submit` | read · write | One model |

### Card sets and card games

| Route | Scope |  |
| --- | --- | --- |
| `GET` · `POST /v1/creator/cards/sets` | read · `items:write` or `world:create` | List or create a set (`gameId`, `setCode`, `name`) |
| `GET` · `PUT` · `DELETE /v1/creator/cards/sets/:id` | read · write | One set: cards, draft rules |
| `POST /v1/creator/cards/sets/:id/art/:slug` | write | A card's art (PNG) |
| `POST /v1/creator/cards/sets/:id/check` · `/publish` | write + plan | Check, then publish on COSM |
| `GET /v1/creator/cards/sets/:id/progress` | read | COSM → NFT → print progress |
| `GET` · `POST /v1/creator/cards/games` · `GET` · `PUT` · `DELETE …/:id` · `POST …/:id/check` · `…/:id/publish` | read · write | Card games composed from your sets |

Mint stages: Designed (COSM) → Eligible to mint → Drafted → Deploying → Live → Sold out / ended.

Responses use the v1 envelope (`{ data, meta? }`); errors are `{ error: { code, message, details } }` with the HTTP status. A missing scope is `403 insufficient_scope`; a missing creator plan is `403` with a link to Billing.

## 5. The SDK (`@crossly/sdk`)

```ts
import { createClient } from '@crossly/sdk';
const crossly = createClient({ pat: process.env.CROSSLY_PAT! });

const { data: drafts } = await crossly.creatorCreations.list({ status: 'draft' });
const { data: one } = await crossly.creatorCreations.get('wearable', drafts[0].id as string);

const { data: tpl } = await crossly.creatorCreations.template('card_set');
const { data: check } = await crossly.creatorCreations.validateImport({ manifest, texts: { 'creations.csv': csv }, paths });
if ((check.result as { ok: boolean }).ok) await crossly.creatorCreations.commitImport(check.id as string);

const { data: items } = await crossly.creatorStudio.items({ status: 'live', rail: 'cosm' });
const { meta } = await crossly.creatorStudio.earnings({ rail: 'cash', group: 'carnival' });
const reconcile = await crossly.creatorStudio.reconcile(); // reconcile.ok
const csv = await crossly.creatorStudio.exportCsv({ from: '2026-11-01' });
```

Make a wearable and submit it:

```ts
const { data: tpls } = await crossly.creatorItems.templates();
const { data: shirt } = await crossly.creatorItems.createWearable({
  templateKey: tpls.templates[0].key, slug: 'night-tee', name: 'Night tee', priceCosm: 40,
  colourways: [{ name: 'Ink', colors: { body: '#101820' } }],
});
const { data: preview } = await crossly.creatorItems.uploadPreview(pngBase64);
await crossly.creatorItems.submitWearable(shirt.id, preview.url);
```

A card set, from create to publish:

```ts
const { data: set } = await crossly.creatorCards.createSet({ gameId: 'moonlight', setCode: 'MG1', name: 'Moonlight' });
// the draft holds the cards (slug, name, type, rarity, text, power, draw, guard), pricing and frame
await crossly.creatorCards.saveSet(set.id, { ...set.draft, cards: [nightOwl, ...moreCards] });
await crossly.creatorCards.uploadArt(set.id, 'night-owl', owlPngBase64);
const { data: checked } = await crossly.creatorCards.check(set.id);
if (checked.check.ok) await crossly.creatorCards.publish(set.id);
```

Amounts are whole-unit strings: cents for cash, base units for COSM and CBX. Also `crossly.creatorCreations.submit` / `status` for any format, `crossly.worldCreator` (interactive objects, decor, Classic games) and `crossly.worldGames` (Carnival games).

## 6. MCP (Claude, Cursor)

```json
{
  "mcpServers": {
    "crossly": { "command": "npx", "args": ["-y", "@crossly/mcp"], "env": { "CROSSLY_PAT": "<token>" } }
  }
}
```

Creator tools: `creator_creations_list`, `creator_creations_get`, `creator_creations_reviews`, `creator_creations_review_reply`, `creator_creations_review_hide`, `creator_creations_review_report`, `creator_minting`, `creator_template`, `creator_import_validate`, `creator_import_get`, `creator_import_commit`, plus `creator_overview`, `creator_earnings` (with `group`), `creator_reconcile_earnings`, `creator_export_earnings`, the `creator_items_*` and `creator_cards_*` tools and the world creator tools.

## 7. Webhooks (`creator.*`)

Subscribe in **Settings › API & developers › Webhooks** (`/settings/api/webhooks`). Each event is also an Activity Log entry.

| Event | When |
| --- | --- |
| `creator.creation.submitted` | A creation was sent for review |
| `creator.creation.decided` | A reviewer decided: approved, changes requested or rejected (with the note) |
| `creator.creation.live` | A creation went live |
| `creator.creation.paused` | A creation was paused |
| `creator.creation.sold` | A creation sold (rail, amount, source) |
| `creator.review.created` | A buyer reviewed a creation |
| `creator.collection.stage_changed` | A collection moved stage (`from`, `to`, `collectionId`) |

---

<sub>Source: [https://crossly.net/docs/creator-studio](https://crossly.net/docs/creator-studio). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
