<!-- Synced from https://crossly.net/docs/carnival-game-api-keys.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Carnival game API keys

> Read this page on crossly.net: **[crossly.net/docs/carnival-game-api-keys](https://crossly.net/docs/carnival-game-api-keys)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

A game API key works on **one** Carnival game and only for what you tick. Use one for a CI job that publishes versions, a dashboard that reads stats, or a back end that tells your live servers about an event. It is the Carnival version of Roblox Open Cloud API keys.

## Create a key

1. Open the game in Carnival Studio, then **Settings › API keys** (`/studio/carnival/games/<game id>/settings/api-keys`).
2. Choose **New key**, name it, tick what it may do, and optionally list the IPs it may be used from and an expiry (1 to 730 days).
3. Copy the key. **It is shown once.** Crossly keeps only a hash of it; a lost key is revoked and replaced, never recovered.

Only the game's owner can create and revoke its keys. Creating and revoking a key are both in your Activity Log and the game's team activity.

## What a key can do

| Permission | Scope | Endpoints |
| --- | --- | --- |
| Read stats | `worlds:stats:read` | `GET /v1/worlds/experiences/{experienceId}/analytics/{report}`, `POST /v1/worlds/experiences/{experienceId}/analytics/query` |
| Publish versions | `worlds:versions:publish` | `POST /v1/worlds/experiences/{experienceId}/places/{placeId}/versions`, `POST /v1/worlds/experiences/{experienceId}/places/{placeId}/versions/{versionId}/publish` |
| Manage badges | `worlds:badges:write` | `GET`, `POST /v1/worlds/experiences/{experienceId}/badges`, `PATCH /v1/worlds/experiences/{experienceId}/badges/{badgeId}` |
| Message servers | `worlds:messaging:publish` | `POST /v1/worlds/experiences/{experienceId}/messaging/{topic}` |

Each endpoint also accepts the broader scope a personal access token carries (`worlds:analytics`, `worlds:write`, `worlds:publish`, `worlds:read`, `worlds:data`), so existing integrations keep working. There is no leaderboard permission: Carnival has no leaderboard API outside DataStores, and DataStores need `worlds:data`.

A key used on another game is refused with `403 experience_not_allowed`. Called from an address outside its allowlist, it is refused with `403`. Publishing still goes through the Creator Studio plan check, the same as when you publish yourself.

## Use a key

Send it as a bearer token:

```bash
curl -X POST https://crossly.net/api/v1/worlds/experiences/$GAME_ID/messaging/events \
  -H "Authorization: Bearer $CROSSLY_GAME_KEY" \
  -H "Content-Type: application/json" \
  -d '{"message":"double-xp"}'
```

With the SDK, pass the key as the token: `const client = createClient({ pat: process.env.CROSSLY_GAME_KEY! })`, then for example `client.worldsBadges.list(gameId)`.

## Keep keys safe

- Give each job its own key, with only the permissions it needs.
- List an IP allowlist for keys that run from fixed servers.
- Check **Last used** on the keys page. Revoke a key you do not recognise: it stops working at once.
- Keys can also be listed through the API: `GET /v1/creator/experience-keys?experienceId={experienceId}` (SDK `client.experienceKeys.list({ experienceId })`, MCP `list_experience_keys`).

---

<sub>Source: [https://crossly.net/docs/carnival-game-api-keys](https://crossly.net/docs/carnival-game-api-keys). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
