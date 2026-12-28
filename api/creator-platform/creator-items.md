<!-- Synced from https://crossly.net/docs/creator-items.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Items & decor

> Read this page on crossly.net: **[crossly.net/docs/creator-items](https://crossly.net/docs/creator-items)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

You can build two kinds of things for Crossly World and sell them through ops review: **interactive objects** (an MML document of markup and script that runs in a sandbox and stands in homes and boutiques like furniture), and **decor designs** (procedural meshes that unlock a decor slot). Both can be built on crossly.net, or from your own tools through the creator API described here.

## Access

Make a personal access token with the **`world:create`** scope (Settings → API). That scope authors designs and nothing else. It never spends, mints or moves money. A price you set is an **ask**: an operator reviews it with the design, and nothing is for sale until they approve it.

Resetting a piece that stands in a place you own uses `world:write`. Reading the interactive catalogue and your interactive design list uses `activity:read`; everything else here uses `world:create`.

The same calls are available as:

- **SDK:** `crossly.worldCreator.*`
- **MCP:** `*_world_interactive_*` and `*_world_decor_*` tools
- **CLI:** the generated `world-creator` commands

## Interactive objects

| Step | Call |
| --- | --- |
| List yours | `GET /api/v1/world/interactive/designs?archived=exclude\|include\|only` |
| Create | `POST /api/v1/world/interactive/designs` |
| Read one | `GET /api/v1/world/interactive/designs/:id` |
| Save the draft | `PUT /api/v1/world/interactive/designs/:id/draft` `{ source }` |
| Upload an asset | `POST /api/v1/world/interactive/assets` `{ kind, dataBase64 }` |
| Check | `POST /api/v1/world/interactive/designs/:id/check` |
| Preview | `POST /api/v1/world/interactive/designs/:id/preview` |
| Submit for review | `POST /api/v1/world/interactive/designs/:id/submit` |
| Delete or archive | `DELETE /api/v1/world/interactive/designs/:id` |

**Create** takes:

- `name`: up to 80 characters.
- `footprint`, the floor size:

  - `s` is 0.5 × 0.5 m
  - `m` is 0.8 × 0.6 m
  - `l` is 1.2 × 0.8 m
  - `f` is tall and slim, 0.44 × 0.44 m
- `priceBaseUnits`: the ask in COSM base units (six decimals), sent as a string. `"2500000"` is 2.5 COSM.
- Optional: `tint` (`#rrggbb`), `description`, `maxSupply` (null means open) and an initial `source`.

**The draft** is one MML document, up to 64 KB. Saving it returns its static check: allowed elements, script size and the like. Fix anything flagged before you spend a sandbox run.

**Assets** are `glb` (up to 4 MB), `wav` (4 MB) or `png` (1 MB), sent base64. The response gives the asset's sha256 and the path to reference from your MML. Each person may upload 40 assets a day.

**Check, preview and submit** each start a sandboxed process, so they are budgeted per person:

| Action | Limit |
| --- | --- |
| All three together | 6 a minute |
| Check (a dry run) | 30 an hour |
| Preview (a private room running your draft, up to 10 minutes) | 30 an hour |
| Submit (a new version into review; a person reads each one) | 10 a day |

Only one dry run per person can be in flight at a time. If you go over a budget you get a 429 with `Retry-After`.

**Preview** returns a token and a socket path. Only you can open it.

**Submit** freezes the draft as a new, **immutable** version. Every placed copy runs the latest _approved_ version: a fix, or a takedown, reaches every room, and nobody can pin an old one.

**Delete** removes a design that is still a draft. A submitted design is archived instead: it comes off sale, and copies people already own keep working.

### Resetting a placed piece

`POST /api/v1/world/interactive/reset` `{ instanceId }` wipes the stored state of a piece standing in a place you own, either your home or your boutique.

## Decor designs

| Step | Call |
| --- | --- |
| List yours | `GET /api/v1/world/decor/designs` |
| Author | `POST /api/v1/world/decor/designs` |
| Submit for review | `POST /api/v1/world/decor/designs/:id/submit` |

A decor design takes:

- `unlocksKey`: which decor slot it fills.
- `slug` and `name`.
- `meshProfile` and `meshParams`: the procedural mesh.
- `priceBaseUnits`: the ask, in COSM base units.
- Optional: `description`, `previewImageUrl` and `maxSupply`.

It is created **inactive** and stays that way until an operator approves it. Until COSM is provisioned the list answers `available: false` with a reason, and authoring is refused.

## Review

A person reviews every submitted version. A rejection always comes with a written note: the database refuses a rejection without one. Fix the draft and submit a new version. The content rules are the world's own, in WORLD-TRUST-AND-SAFETY.md.

---

<sub>Source: [https://crossly.net/docs/creator-items](https://crossly.net/docs/creator-items). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
