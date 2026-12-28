<!-- Synced from https://crossly.net/docs/api-automation.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Automation

> Read this page on crossly.net: **[crossly.net/docs/api-automation](https://crossly.net/docs/api-automation)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

Automation rules let your store run itself. Every rule is a **(trigger, optional condition, action)** triple — "when X happens, optionally filtered by Y, do Z." Rules run continuously in the background and don't require the dashboard to be open.

The user-facing concept is documented in [Automation rules](https://crossly.net/guides/automation-rules). This page is the API reference for the underlying CRUD.

Required scope: `automation:read` for reads, `automation:write` for create / delete.

## Rule shape

| Field | Type | Notes |
| --- | --- | --- |
| `id` | UUID |  |
| `userId` | UUID |  |
| `name` | string (1–120) | Human-readable label. Shown in the audit log. |
| `isActive` | boolean | If `false`, the rule is dormant — won't fire. Defaults to `true`. |
| `triggerType` | string | One of the catalog trigger IDs (see below). |
| `triggerConfig` | jsonb | Config object matching the trigger's schema. |
| `conditionType` | string \| null | One of the catalog condition IDs, or `none`. |
| `conditionConfig` | jsonb \| null |  |
| `actionType` | string | One of the catalog action IDs. |
| `actionConfig` | jsonb |  |
| `platforms` | string[] \| null | Optional platform filter applied at execution time. |
| `lastRunAt`, `nextRunAt` | ISO 8601 \| null | Bookkeeping. `nextRunAt` is null for non-scheduled triggers. |
| `runCount` | integer | How many times this rule has fired. |
| `createdAt`, `updatedAt` | ISO 8601 |  |

## Discover the catalog

The set of valid triggers / conditions / actions is **live data**, not hard-coded constants. Fetch it before constructing rules:

```
GET /api/v1/automation/catalog
```

```bash
curl -sS https://crossly.net/api/v1/automation/catalog \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "triggerTypes": [
    {
      "id": "schedule.cron",
      "label": "On a cron schedule",
      "description": "Fire the rule on a cron expression...",
      "configSchema": {
        "cron": { "type": "string", "description": "Standard 5-field cron expression.", "required": true },
        "timezone": { "type": "string", "description": "IANA timezone (default \"America/New_York\")." }
      }
    },
    /* ...the rest of the trigger catalog... */
  ],
  "actionTypes": [ /* action catalog */ ],
  "conditionTypes": [ /* condition catalog */ ]
}
```

Each entry includes a `configSchema` describing required and optional fields. This is the source of truth for the trigger/action/condition catalog documented in [Automation rules](https://crossly.net/guides/automation-rules) — if a new trigger ships, it appears here automatically.

### Current triggers

`schedule.cron`, `schedule.daily`, `schedule.interval`, `schedule.window`, `listing.created`, `listing.sold`, `listing.liked`, `listing.commented`, `inbox.offer_received`, `listing.price_dropped`, `listing.age_reached`, `listing.no_views_after`, `listing.metric_threshold`.

### Current actions

`listing.price_drop`, `listing.timed_discount`, `listing.share_closet`, `listing.community_share`, `listing.share`, `listing.send_offer_to_likers`, `listing.auto_relist`, `listing.delist`, `listing.expand_platforms`, `inbox.send_message`, `inbox.send_thank_you`, `inbox.auto_decline_low_offer`, `social.follow_back`.

### Current conditions

`listing.platform`, `listing.price_range`, `listing.price_above`, `listing.price_below`, `listing.age_range`, `listing.has_tags`, `listing.has_label`.

## List rules

```
GET /api/v1/automation/rules
```

Returns every rule on the account, newest-first. No pagination — accounts have at most a few hundred rules in practice.

```bash
curl -sS https://crossly.net/api/v1/automation/rules \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "rules": [
    {
      "id": "c1b2a3d4-e5f6-7890-1234-567890abcdef",
      "name": "Drop price 5% on listings older than 14 days",
      "isActive": true,
      "triggerType": "listing.age_reached",
      "triggerConfig": { "ageDays": 14 },
      "conditionType": "listing.price_above",
      "conditionConfig": { "threshold": 25 },
      "actionType": "listing.price_drop",
      "actionConfig": { "mode": "percent", "percent": 5, "floor": 18, "minDaysListed": 14 },
      "platforms": null,
      "lastRunAt": "2026-05-24T09:00:00.000Z",
      "nextRunAt": null,
      "runCount": 47,
      "createdAt": "2026-03-12T14:21:09.110Z"
    }
  ]
}
```

## Create a rule

```
POST /api/v1/automation/rules
Content-Type: application/json
Idempotency-Key: <uuid>
```

Body:

| Field | Required | Notes |
| --- | --- | --- |
| `name` | yes | 1–120 chars. |
| `triggerType` | yes | One of the catalog trigger IDs. |
| `triggerConfig` | yes | Object matching the trigger's `configSchema`. May be empty `{}` if the trigger has no required fields. |
| `actionType` | yes | One of the catalog action IDs. |
| `actionConfig` | yes | Object matching the action's `configSchema`. |
| `conditionType` | no | One of the catalog condition IDs. Omit / null to apply the action to every match. |
| `conditionConfig` | no | Required if `conditionType` is set. |
| `platforms` | no | Restrict execution to specific platforms. Some triggers / actions accept their own platform filters in config — prefer those when documented. |
| `isActive` | no | Defaults to `true`. |

The seller's plan caps how many rules they can have: Free 1, Starter 5, Pro 20, Business and Scale no limit. A create past it answers `402 plan_limit_reached` with `details` `{ limitKey: "automationRules", limit, used, currentTier, upgradeTier, upgradeUrl }`; delete a rule or upgrade to make room. Rules over the limit after a downgrade keep running, but no new one can be added. See [Plan limits](https://crossly.net/docs/api-errors#plan-limits).

### Share your closet on Poshmark every 30 minutes

```bash
curl -X POST https://crossly.net/api/v1/automation/rules \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 7f8e9d0c-1b2a-3c4d-5e6f-7a8b9c0d1e2f" \
  -d '{
    "name": "Self-share every 30 min during US peak hours",
    "triggerType": "schedule.interval",
    "triggerConfig": { "intervalMinutes": 30 },
    "actionType": "listing.share_closet",
    "actionConfig": { "maxItems": 50, "delayMs": 3000, "order": "newest" },
    "platforms": ["poshmark"]
  }'
```

Returns `201` with the inserted row.

### Drop price 5% on listings older than 14 days

```bash
curl -X POST https://crossly.net/api/v1/automation/rules \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 1a2b3c4d-5e6f-7890-abcd-ef0123456789" \
  -d '{
    "name": "Stale-listing reprice",
    "triggerType": "listing.age_reached",
    "triggerConfig": { "ageDays": 14 },
    "conditionType": "listing.price_above",
    "conditionConfig": { "threshold": 25 },
    "actionType": "listing.price_drop",
    "actionConfig": { "mode": "percent", "percent": 5, "floor": 18, "minDaysListed": 14 }
  }'
```

### Sitewide 20% off for a weekend

This uses the `schedule.window` trigger paired with the `listing.timed_discount` action. The action snapshots each listing's current price at window start, applies a discount, then reverts at window end. The snapshot survives worker restarts because it persists in `actionConfig.snapshotPrices`.

```bash
curl -X POST https://crossly.net/api/v1/automation/rules \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Memorial Day weekend 20% off",
    "triggerType": "schedule.window",
    "triggerConfig": {
      "startsAt": "2026-05-23T16:00:00.000Z",
      "endsAt":   "2026-05-26T05:00:00.000Z"
    },
    "actionType": "listing.timed_discount",
    "actionConfig": {
      "percentOff": 20,
      "startsAt":   "2026-05-23T16:00:00.000Z",
      "endsAt":     "2026-05-26T05:00:00.000Z"
    }
  }'
```

### Send a thank-you after every Poshmark sale

```bash
curl -X POST https://crossly.net/api/v1/automation/rules \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Posh thank-you",
    "triggerType": "listing.sold",
    "triggerConfig": { "platforms": ["poshmark"] },
    "actionType": "inbox.send_thank_you",
    "actionConfig": {
      "template": "Thanks for your purchase, {{buyerName}}! Your {{listingTitle}} ships tomorrow."
    }
  }'
```

The template supports `{{buyerName}}` / `{{listingTitle}}` / `{{price}}` / `{{platform}}`.

## Read, update, pause or run a rule

| Call | Scope | What it does |
| --- | --- | --- |
| `GET /api/v1/automation/rules/{id}` | `automation:read` | One rule. |
| `PUT /api/v1/automation/rules/{id}` | `automation:write` | Full replace: send the whole rule body, as on create. Returns `200 { "rule": … }`. |
| `POST /api/v1/automation/rules/{id}/toggle` | `automation:write` | Flips the rule between active and inactive (a schedule rule gets its next run time back when it turns on). Returns `200 { "rule": … }`. |
| `POST /api/v1/automation/rules/{id}/run-now` | `automation:write` | Fires the rule once, now. Returns `200 { "success": true, "jobId": "…" }`. |

There is no `PATCH`: to change one field, read the rule, change it and `PUT` the whole body back. Each answers `404 automation_rule_not_found` for a rule that isn't yours. Every write takes an `Idempotency-Key`.

## Delete a rule

```
DELETE /api/v1/automation/rules/{id}
Idempotency-Key: <uuid>
```

```bash
curl -X DELETE https://crossly.net/api/v1/automation/rules/c1b2a3d4-e5f6-7890-1234-567890abcdef \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

Returns `200 { "ok": true }`.

## SDK

```ts
import { createClient } from '@crossly/sdk';
const crossly = createClient({ pat: process.env.CROSSLY_PAT! });

// Discover the catalog first
const catalog = await crossly.automation.getCatalog() as {
  triggerTypes: Array<{ id: string; configSchema: Record<string, unknown> }>;
  actionTypes:  Array<{ id: string; configSchema: Record<string, unknown> }>;
};

// Create a rule
const rule = await crossly.automation.createRule(
  {
    name: 'Stale-listing reprice',
    triggerType: 'listing.age_reached',
    triggerConfig: { ageDays: 14 },
    conditionType: 'listing.price_above',
    conditionConfig: { threshold: 25 },
    actionType: 'listing.price_drop',
    actionConfig: { mode: 'percent', percent: 5, floor: 18, minDaysListed: 14 },
  },
  { idempotencyKey: crypto.randomUUID() },
) as { id: string };

// List
const { rules } = await crossly.automation.listRules() as { rules: Array<{ id: string; name: string }> };

// Pause or resume, run once now
await crossly.automation.toggleRule(rule.id);
await crossly.automation.runRuleNow(rule.id);

// Delete
await crossly.automation.deleteRule(rule.id);
```

## Recipe import / export

The community recipe library at [github.com/crossly-dev/crossly-automations](https://github.com/crossly-dev/crossly-automations) is built on four more endpoints, all on `/api/v1` with a personal access token:

- `GET /api/v1/automation/rules/{id}/export` (`automation:read`): one rule as a portable recipe
- `GET /api/v1/automation/rules/export` (`automation:read`): every rule as a recipe bundle
- `POST /api/v1/automation/rules/import` (`automation:write`): import a recipe or a bundle (set `?activate=true` to enable immediately)
- `POST /api/v1/automation/rules/validate-recipe` (`automation:read`): dry-run validation against the live catalog

These are wrapped by `crossly.automation.exportRule()` / `exportRules()` / `importRecipes()` / `validateRecipe()` in the SDK.

Exports download as `<rule-name>.crossly-recipe.json` (one recipe) and `crossly-automations-<date>.crossly-recipes.json` (a bundle). Keep those suffixes when you save or share recipes: the schemas are registered in [SchemaStore](https://www.schemastore.org/json/), so VS Code, JetBrains IDEs, Neovim, Zed and other editors validate and autocomplete these files with no setup. Each file also carries a `$schema` key ([recipe](https://crossly.net/schemas/automation-recipe-v1.json), [bundle](https://crossly.net/schemas/automation-recipe-bundle-v1.json)), and the [Crossly VS Code extension](https://github.com/crossly-dev/crossly-vscode) adds hover docs and snippets.

## Behavior notes

- **Vacation mode** pauses every rule for the user. Toggle it in Settings → Policies — there's no per-rule vacation override
- **Rate limiting per platform** is enforced under the hood. If a rule would exceed the platform cap, actions defer to the next window — you'll see this as a yellow "queued" indicator in the dashboard's automation timeline
- **Audit log** lives in the dashboard at `/automation?tab=runs` (the Runs tab), and over the API at `GET /api/v1/automation/runs` (`automation:read`; filter with `?ruleId=` or `?chainId=`, `limit` up to 500, default 100; SDK `crossly.automation.listRuns()`). Failed runs are kept for 90 days

## Related

- [Automation rules](https://crossly.net/guides/automation-rules) — user-facing trigger / action / condition reference
- [Webhooks](https://crossly.net/docs/api-webhooks) — subscribe to `automation.run` to mirror the audit log to your own infrastructure
- [Errors](https://crossly.net/docs/api-errors)

---

<sub>Source: [https://crossly.net/docs/api-automation](https://crossly.net/docs/api-automation). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
