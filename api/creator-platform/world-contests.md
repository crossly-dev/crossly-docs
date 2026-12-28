<!-- Synced from https://crossly.net/docs/world-contests.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Skill contests

> Read this page on crossly.net: **[crossly.net/docs/world-contests](https://crossly.net/docs/world-contests)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

A skill contest runs on a game placed in a place you own, for a window you set. The best score wins and ties go to whoever got there first. The score comes from the game's server-side logic, never from a player's client.

## Set one up

In build mode, select the game piece and press the trophy. Or call:

```http
POST /api/v1/world/contests      (world:create)
{
  "title": "Friday duel",
  "game": "home-you.decor_mml_m_0123456789ab@0_0",
  "entry": { "mode": "free" },
  "funder": "creator",
  "prizes": [{ "from": 1, "to": 1, "kind": "pin", "amount": 1, "ref": "duel-champ" }],
  "startsAt": "2026-10-10T18:00:00Z", "endsAt": "2026-10-10T22:00:00Z",
  "attempts": 3
}
```

Every choice is yours:

- **Entry:** `free`, `sponsored` or `paid`.
- **Who funds the prizes:** `crossly_events`, `creator`, `sponsor` (named) or `entry_fees`.
- **The prize ladder:** by place, in `cbx`, `cosm`, `cosm_design`, `item` or `pin`.
- **The window**, attempts, an entrant cap, and a minimum age.

The game must allow contests in its `game.json`.

## Paid entry

- **Skill only.** The outcome must come from the game's scoring.
- **Adults only.**
- **Allowed places only.** It runs where the operator lists both the player's country and the country they signed in from.

The fee is paid through Crossly checkout.

## Prizes

Prizes are allocated when the contest closes. A prize that can't move yet is recorded as owed: CBX until it launches, COSM until transfers open. Public standings show players' handles, never account ids.

Webhooks: `contest.entered` and `contest.settled` go to the organiser, and `contest.prize_won` goes to each winner ([Webhooks](https://crossly.net/docs/api-webhooks)). The SDK is `client.worldContests`, and MCP has `create_world_contest`, `join_world_contest` and the rest.

---

<sub>Source: [https://crossly.net/docs/world-contests](https://crossly.net/docs/world-contests). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
