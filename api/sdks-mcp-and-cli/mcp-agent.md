<!-- Synced from https://crossly.net/docs/mcp-agent.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# MCP servers

> Read this page on crossly.net: **[crossly.net/docs/mcp-agent](https://crossly.net/docs/mcp-agent)**, the always-current version.

Crossly ships two Model Context Protocol (MCP) servers. `@crossly/mcp` has 2,346 tools, one for every seller endpoint: inventory, listings, orders, automation, inbox, analytics, the Hub, Crossly World, TCG and wallets. `@crossly/buyer-mcp` has 59 tools over a shopper's own cart, orders, wishlists and offers, and is documented with the [buyer API](https://crossly.net/shop/docs/mcp). Plug either into Claude Desktop, Cursor or any MCP-compatible client; the token's scopes decide what the agent can do.

## The quick way

```bash
crossly mcp install    # detects Claude Desktop, Cursor or Claude Code, mints a scoped token, writes the config
```

It mints a token of its own rather than reusing your session (an MCP client holds its config for weeks), `--client claude|cursor|claude-code` picks the client, `--token` uses one you already have and `--print` shows the config without writing it. See the [CLI](https://crossly.net/docs/api-cli). The rest of this page is the same set-up by hand.

## What MCP is

MCP is Anthropic's open spec for letting an LLM call your private tools — read your inventory, post a listing, drop a price — through a structured RPC channel. Crossly implements the server side. You bring any MCP client.

The seller server is published as `@crossly/mcp` on npm (source: [github.com/crossly-dev/crossly-mcp](https://github.com/crossly-dev/crossly-mcp)). It runs locally on your machine (stdio transport) or remotely as an HTTP service. Authentication is by Personal Access Token.

## Setting it up in Claude Desktop

Open Claude Desktop → **Settings → Developer → Edit Config**. Add a `crossly` server:

```json
{
  "mcpServers": {
    "crossly": {
      "command": "npx",
      "args": ["-y", "@crossly/mcp"],
      "env": {
        "CROSSLY_PAT": "crossly_pat_live_abcd1234_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "CROSSLY_API_BASE_URL": "https://crossly.net/api"
      }
    }
  }
}
```

Save and restart Claude Desktop. The hammer icon next to the chat input should now show the loaded Crossly tools. Try a probe: _"how many sales did I have this week, and what was my net profit?"_

## Setting it up in Cursor

Cursor's MCP support uses the same config shape. Add to `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "crossly": {
      "command": "npx",
      "args": ["-y", "@crossly/mcp"],
      "env": {
        "CROSSLY_PAT": "crossly_pat_live_...",
        "CROSSLY_API_BASE_URL": "https://crossly.net/api"
      }
    }
  }
}
```

Restart Cursor. The tools appear in the Composer's tool list.

## Minting a PAT

The MCP server authenticates with a Personal Access Token. From **Settings → API & webhooks → Create token**:

1. Give it a name (e.g. "Claude Desktop on laptop")
2. Pick the scopes you want — be deliberate
3. Optionally set an expiry
4. Copy the token immediately — Crossly only shows it once

For a "run my whole store" agent, the `*` (full-access) scope is fine. For more constrained agents, pick narrow scopes — `inventory:read` + `analytics:read` for a read-only assistant; add `listings:write` + `inbox:write` for one that can actually do things.

Every scope is on [Scopes](https://crossly.net/docs/api-scopes); rotation and storage are in [Personal access tokens](https://crossly.net/guides/personal-access-tokens). A `test` token points the server at the [sandbox](https://crossly.net/docs/api-sandbox).

## What the agent can do

The MCP server exposes a tool per logical endpoint. The full list is queryable via `tools/list` — what follows is a sampling.

| Tool | What it does |
| --- | --- |
| `list_inventory` | Paginated inventory with filters (status, brand, search, etc.) |
| `get_inventory_item` | Single item with all fields |
| `create_inventory_item` | Create a new inventory item |
| `update_inventory_item` | Update fields on an item |
| `archive_inventory_item` | Archive (soft-delete) an item; it stays in your history and analytics |
| `list_listings` | Paginated listings |
| `crosspost_listing` | Create + crosspost a listing |
| `update_listing` | Edit a live listing on one or more platforms (price drop, title fix, photos) |
| `delist` | End a listing on one or more platforms |
| `list_orders` | Orders with filters (status, platform, date range) |
| `get_order` | Single order with shipping + buyer info |
| `order_rates` | Get Crossly Shipping rates (discounted carrier rates) for an order |
| `order_label` | Buy a label with one of those rates (charges your shipping wallet) |
| `order_void_label` | Void an unused label and refund it to your shipping wallet in full; says whether the marketplace's copy of the tracking is removed, replaced by the next label, or needs updating there |
| `order_update` | Change an order's status, tracking number or notes |
| `submit_tracking` | Push tracking to the marketplace the order came from |
| `list_sales` | Paginated sales |
| `get_analytics_summary` | Headline totals over a recent window |
| `get_analytics_dashboard` | The dashboard data: KPIs, trends, top items |
| `get_schedule_c` | Schedule C summary for a tax year, as JSON (the PDF and CSV downloads are on the web app) |
| `list_automation_rules` | List automation rules |
| `create_automation_rule` | Create a new rule |
| `toggle_automation_rule` | Pause / unpause a rule |
| `list_conversations` | List conversations across platforms |
| `reply_to_conversation` | Send a message |
| `list_customers` | Aggregated buyers |

## Example conversations

Real flows that work today:

| Ask | What happens |
| --- | --- |
| "gm, how are listings doing this week?" | `get_analytics_dashboard` with range=7d |
| "find my 5 oldest unsold listings on Poshmark and drop 10%" | `list_listings` → `update_listing` with the new price, against the 5 |
| "what goes on my Schedule C for 2025?" | `get_schedule_c` returns the line items |
| "DM the buyer of order #4231 with a thank-you" | `get_order` → `reply_to_conversation` against the matching conversation |
| "show me my 10 highest-margin sales this month" | `list_sales` sorted by `netProfit` desc |
| "create an automation that drops 5% on anything 30 days old, floor 1.5x COGS" | `create_automation_rule` with the right trigger/action shape |

The agent assembles multi-step workflows on its own. For "list the dead-stock items and offer 15% to anyone who's liked them", Claude will: `list_listings` filtered by `tags=['dead-stock']` → for each result, `create_automation_rule` with `listing.send_offer_to_likers`.

## What it can't do

Deliberately scoped out:

- **See your password or platform credentials** — the API surface doesn't expose them
- **Issue a token on its own say-so** — `create_pat` and `delete_pat` exist (they need `accounts:write`), so leave that scope off an agent's token unless you want it to manage tokens
- **Change your plan by itself** — `POST /v1/billing/upgrade` (scope `billing:write`, your own tokens only) returns a Stripe Checkout link; nothing is charged until you complete it in the browser. `GET /v1/billing/plans` lists plans, prices and limits
- **Connect new platforms** — OAuth flows need a browser; the agent can prompt you to do it manually

Some tools do move money: `issue_refund` refunds a buyer, `order_label` charges your shipping wallet for a label, and `create_payout` sends your balance to your bank. Their descriptions mark them as charging or irreversible and tell the agent to confirm with you before calling them.

## The confirm workflow for destructive operations

Anything that destroys state (mass delist, mass reprice, mass archive) returns a **preview** first. The preview includes the affected items count and a synthetic confirm token. The agent has to re-call the tool with `confirm: <token>` to actually execute. The token is single-use and expires after 5 minutes.

This lets you say "delist everything tagged 'damaged'", see a preview of "this would affect 47 listings", and confirm with one more turn. The agent has to surface the preview to you — there's no path to silent destructive action.

## Rate limits

MCP calls are API calls on your token and count against its [rate limits](https://crossly.net/docs/api-rate-limits). A 429 carries a `Retry-After` header; the server respects it and tells the agent it is waiting.

A `402 plan_limit_reached` is different: the seller's plan allowance for the month (new items, AI assists, automation rules…) is used up, and retrying will not help until `details.resetsAt` or an upgrade. A well-behaved agent stops and tells you. See [Plan limits](https://crossly.net/docs/api-errors#plan-limits).

## Idempotency for write operations

Every write request through MCP supports an `Idempotency-Key` header. The MCP server generates one per logical write operation, so a retried `crosspost_listing` won't double-create. Keys are scoped to the token, method and path and remembered for 24 hours.

## Multi-step workflows the agent runs well

| Workflow | What it does |
| --- | --- |
| Restock audit | Lists inventory items with `quantityAvailable=0`, cross-references recent returns, suggests which ones to repurchase |
| Season prep | Mass-relists everything tagged `winter` on November 1 |
| Dead-stock culling | Finds items 90+ days old with no views, applies aggressive discount, escalates to delist after another 30 days |
| Bookkeeping prep | Pulls Schedule C, mileage summary, COGS audit; surfaces missing-COGS warnings |
| Inbox triage | Lists unread messages, classifies them as offer / question / spam, drafts replies for your review |

## Building your own MCP client

The server is a standard MCP server (JSON-RPC 2.0 over stdio or HTTP/SSE). Any client implementing the spec — including Telegram bots, Slackbots, and custom CLI tools — works. The official SDK `@crossly/sdk` ([TypeScript SDK](https://crossly.net/docs/api-sdk)) is a thin wrapper around the REST API with typed methods, if you'd rather skip MCP and call the API directly.

## What's logged

Every MCP call writes to `pat_audit_log` with the tool name, arguments (with secrets redacted), result status, and timestamp. View it at **Settings → API & webhooks → Activity**. Useful for debugging unexpected agent behavior.

## Related docs

- [Personal access tokens](https://crossly.net/guides/personal-access-tokens) — scope catalog and rotation
- [Automation rules](https://crossly.net/guides/automation-rules) — what the agent will be creating
- [API quickstart](https://crossly.net/docs/api-quickstart) — the REST surface the MCP server wraps
- [Command line](https://crossly.net/docs/api-cli) — the same tools as terminal commands

---

<sub>Source: [https://crossly.net/docs/mcp-agent](https://crossly.net/docs/mcp-agent). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
