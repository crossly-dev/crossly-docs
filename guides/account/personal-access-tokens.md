<!-- Synced from https://crossly.net/guides/personal-access-tokens.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Personal access tokens

> Read this page on crossly.net: **[crossly.net/guides/personal-access-tokens](https://crossly.net/guides/personal-access-tokens)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Personal access tokens (PATs) authenticate API and MCP calls. They're long-lived, scoped credentials you mint from **Settings → API & developers**. PATs are how the MCP agent, your custom scripts, n8n / Zapier integrations, and any third-party tool talks to Crossly.

Crossly shows the full token **once**, when you create it, and can't show or recover it later. Treat it like a password.

## Token format

```
crossly_pat_<env>_<prefix8>_<secret32>
```

- `crossly_pat` — literal prefix that lets log scanners and secret-detectors recognize it
- `<env>` — `live` or `test` (see [Live and test tokens](#live-and-test-tokens))
- `<prefix8>` — 8-character public prefix. The token list shows it as `crossly_pat_live_ab12cd34…` so you can tell tokens apart
- `<secret32>` — 32-character random secret

## Minting a token

**Settings → API & developers → Personal Access Tokens → New Token**:

1. **Name** it (something descriptive — "Claude Desktop on laptop", "n8n staging", "Andre's MCP client")
2. Pick the **Environment** (**live** on crossly.net)
3. Tick the **Scopes** it needs
4. Click **Create Token**
5. **Copy the full token immediately** from _Save your token now — it will not be shown again_, then click **I saved it**

The token list shows each token's name, scopes, when it was last used and, if it has one, when it expires.

You can also mint a token over the API while signed in to Crossly (a token can't mint another token). The request accepts an optional `expiresAt`:

```bash
curl -X POST https://crossly.net/api/pat \
  -H "Content-Type: application/json" \
  -d '{
    "name": "n8n production",
    "scopes": ["inventory:read", "orders:read", "analytics:read"],
    "expiresAt": "2027-06-30T23:59:59Z"
  }'

# response (only time the token is shown):
# {
#   "id": "...",
#   "prefix": "abcd1234",
#   "token": "crossly_pat_live_abcd1234_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
#   "name": "n8n production",
#   "scopes": ["inventory:read","orders:read","analytics:read"],
#   "environment": "live"
# }
```

## Using a token

Every API request needs the token in the `Authorization` header as a Bearer:

```bash
curl https://crossly.net/api/v1/inventory?page=1 \
  -H "Authorization: Bearer crossly_pat_live_..."
```

Crossly checks that the token is real, not revoked or expired, and for the right environment, then acts as you with the token's scopes.

A token that fails returns `401` with an opaque message — Crossly doesn't tell an attacker which part was wrong. If Crossly briefly can't check tokens, it answers `503` with code `atlas_unavailable`: retry after a minute.

A token works within your plan, like you do. Past a plan limit (items or crossposts this month, for example) a request gets `402` with code `plan_limit_reached`, plus the limit, how much is used and when it resets. Retrying won't help until the month resets or you upgrade. See [Billing and plans](https://crossly.net/guides/billing-and-plans).

## Scope catalog

The scopes most tokens use:

| Scope | What it allows |
| --- | --- |
| `*` | Full read + write on everything (use sparingly) |
| `inventory:read` | List + get inventory items |
| `inventory:write` | Create / update / archive items |
| `listings:read` | List + get listings |
| `listings:write` | Create / crosspost / edit / delist |
| `orders:read` | List + get orders, addresses, tracking |
| `orders:write` | Submit tracking, issue refunds, mark shipped |
| `inbox:read` | List conversations + read messages |
| `inbox:write` | Send messages, accept/counter/decline offers |
| `sales:read` | View sales history |
| `analytics:read` | KPIs, breakdowns, bookkeeping exports |
| `accounts:read` | List connected platform accounts |
| `accounts:write` | Add / remove platform accounts (triggers overage billing) |
| `automation:read` | List rules |
| `automation:write` | Create / edit / delete rules |
| `webhooks:read` | List webhook endpoints |
| `webhooks:write` | Register / edit / delete webhook subscriptions |

There are many more, one per area of Crossly (customers, tax, ads, storefronts, wholesale, policy presets and so on). The **New Token** form lists every scope with a description, and that list is the same one the API checks against.

## PAT for an AI agent vs a human

Different use cases want different tokens:

| Audience | Token approach |
| --- | --- |
| Claude Desktop / Cursor MCP agent | One PAT with the scopes you actively want the agent to have. Set an expiry (e.g. 90 days) so you rotate regularly |
| Read-only analytics dashboard | One PAT with `analytics:read`, `sales:read`, `inventory:read` — no writes |
| n8n / Zapier automation | One PAT per automation, scoped to exactly what that automation needs |
| Custom script (your own code) | One PAT per environment (dev, staging, prod) |
| Human teammate | **Don't issue a PAT — invite them to your team instead.** PATs don't have a "who is this" identity beyond the token name; teams give you per-person audit logs. See [Teams and VAs](https://crossly.net/guides/teams-and-vas) |

The MCP agent in particular benefits from the `*` scope because it might do anything from inventory creation to repricing to sending DMs. The trade-off: any compromise of a `*`-scoped token is total. Mitigate with a 30-90 day expiry.

## Rotation

Rotation is "delete old, mint new":

1. Mint the new PAT
2. Roll it out to wherever the old PAT was being used (Claude Desktop config, n8n credential, etc.)
3. Verify the new PAT works
4. Revoke the old PAT in **Settings → API & developers** (the bin icon on its row)

Revocation takes effect within about a minute. Click the bin icon on its row and confirm **Yes, revoke**: any agent using the token stops working.

Best practice: rotate every 90 days. Mint over the API with an `expiresAt` if you want rotation forced when you forget.

**Teammates' tokens.** A token a teammate creates while working in your account belongs to that teammate. Remove them from your team and their tokens stop working with it.

## Live and test tokens

The environment is enforced:

- **Live** tokens work on crossly.net, against your real account.
- **Test** tokens act only on a sandbox seller: mint one on the seller under **Settings → API & developers → your app → Sandbox**. A test token never acts on your real account, and a live token never acts on a sandbox seller (`403 credential_environment_mismatch`). Both go to `https://crossly.net/api`.

See [Sandbox](https://crossly.net/docs/api-app-sandbox).

## Rate limits

Requests are counted per token, per minute:

| Plan | Writes per minute | Reads per minute |
| --- | --- | --- |
| Free | 15 | 1,200 |
| Starter | 60 | 1,200 |
| Pro | 240 | 1,200 |
| Business | 1,000 | 1,200 |
| Scale | 2,000 | 1,200 |

Each token has its own allowance, so one busy integration doesn't slow down another. Every response carries `X-Quota-Limit`, `X-Quota-Remaining` and `X-Quota-Reset`. Hitting a limit returns `429` with a `Retry-After` header. The client SDKs (`@crossly/sdk`, `@crossly/mcp`) respect Retry-After automatically.

**Repeating a refused request.** If a token sends the same failing request over and over (for example, retrying past a plan limit), Crossly starts answering `429` with code `retry_storm` for that route, from a minute up to an hour, with a message naming the error being repeated. Any successful request on the route ends it. Fix the request rather than retrying it.

## Idempotency

PAT-authenticated write requests support an `Idempotency-Key` header. Retries with the same key return the cached response from the first call. Critical for AI agents that retry on transient errors. Keys are scoped by `(userId, key, method, path)` and cached for 24 hours in `idempotency_keys`.

## Audit log

The **Activity Log** in the sidebar records what was done on your account and marketplaces, including actions taken through tokens, with what was sent and what came back. Useful for:

- Spotting compromised tokens (unusual activity)
- Debugging agent behavior (what exactly did Claude do at 2am)
- Confirming a third-party integration is calling what you expect

## What to do if a token leaks

1. Revoke it immediately (one click)
2. Check the **Activity Log** — confirm what was done while it was out
3. If a `*`-scoped token was leaked, do a quick scan of recent listings and prices to confirm nothing was tampered with
4. Mint a new token with a narrower scope if possible

PATs cannot bypass the destructive-operation confirm-token workflow exposed via MCP — an attacker with a leaked token can still preview a mass-delist but has to call confirm with a single-use token to execute. Limits the worst-case blast radius.

## Related docs

- [MCP agent](https://crossly.net/docs/mcp-agent) — the primary PAT consumer
- [Teams and VAs](https://crossly.net/guides/teams-and-vas) — when to use teams instead of PATs
- [Public API](https://crossly.net/docs/api-quickstart) — the REST API PATs authenticate against

---

<sub>Source: [https://crossly.net/guides/personal-access-tokens](https://crossly.net/guides/personal-access-tokens). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
