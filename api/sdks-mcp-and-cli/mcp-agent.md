<!-- Synced from https://crossly.net/docs/mcp-agent.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# MCP servers

> Read this page on crossly.net: **[crossly.net/docs/mcp-agent](https://crossly.net/docs/mcp-agent)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

Crossly ships two Model Context Protocol (MCP) servers. `@crossly/mcp` has 3,356 tools, one for every seller endpoint: inventory, listings, orders, automation, inbox, analytics, the Hub, Crossly World, TCG and wallets. `@crossly/buyer-mcp` has 206 tools over a shopper's own cart, orders, wishlists and offers, and is documented with the [buyer API](https://crossly.net/shop/docs/mcp). Plug either into Claude Desktop, Cursor or any MCP-compatible client; the token's scopes decide what the agent can do.

## The quick way

```bash
crossly mcp install    # detects Claude Desktop, Cursor or Claude Code, gets a scoped PAT, writes the config
```

It gives the server a personal access token of its own rather than your session (an MCP client holds its config for weeks): with `CROSSLY_PAT` set it mints one from that PAT; signed in with `crossly login` it opens the token page with the name and scopes filled in and asks you to paste the token you create there (an app session cannot mint PATs). `--client claude|cursor|claude-code` picks the client, `--token` uses one you already have and `--print` shows the config without writing it. See the [CLI](https://crossly.net/docs/api-cli). Without a terminal, **Settings → API & developers → Build with Crossly** copies the config for Claude Desktop, Cursor, VS Code or Claude Code for the token and store you pick, and **Test connection** shows the scopes the token carries and the store it acts in. The rest of this page is the same set-up by hand.

## What MCP is

MCP is Anthropic's open spec for letting an LLM call your private tools — read your inventory, post a listing, drop a price — through a structured RPC channel. Crossly implements the server side. You bring any MCP client.

The seller server is published as `@crossly/mcp` on npm (source: [github.com/crossly-dev/crossly-mcp](https://github.com/crossly-dev/crossly-mcp)). It runs locally on your machine (stdio transport) with a Personal Access Token, or you can skip the install and use the copy Crossly hosts at `https://crossly.net/mcp`, which signs you in with your Crossly account (OAuth).

## The hosted server

Clients that take a URL connect to Crossly's own copy of the seller server, over Streamable HTTP (MCP spec 2025-06-18), and sign you in with your Crossly account. Nothing to install and no token to copy:

```
https://crossly.net/mcp
```

The server is listed in the [official MCP Registry](https://registry.modelcontextprotocol.io) as `net.crossly/crossly`, and on Glama as the [Crossly connector](https://glama.ai/mcp/connectors/net.crossly/crossly).

### Sign in with Crossly

Add the URL to your client. On its first call the server answers `401` with `WWW-Authenticate: Bearer resource_metadata="https://crossly.net/.well-known/oauth-protected-resource/mcp"`. The client reads that document, finds Crossly's sign-in (`https://crossly.net/atlas`), registers itself and opens your browser. You sign in and approve the permissions it asks for, and the client keeps a token for `https://crossly.net/mcp` that it refreshes by itself.

By default the client asks for the day-to-day seller permissions: inventory, listings, orders and shipping, buyer messages and offers, sales and analytics (read), connected marketplaces (read) and the catalogue. A server connected this way can never move money (payouts, funding, billing, Vault Markets trading, ad spend) or manage your team, apps or webhooks; use a personal access token for those. A tool that needs a permission you did not approve answers with a permission error. To disconnect, remove the server in your client.

**Cursor:** Settings → MCP → **Add new MCP server**, or `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "crossly": { "url": "https://crossly.net/mcp" }
  }
}
```

Cursor shows **Needs login** next to the server. Click it and sign in.

**Claude Code:**

```bash
claude mcp add --transport http crossly https://crossly.net/mcp
```

Then run `/mcp`, pick `crossly` and choose **Authenticate**.

**Claude Desktop and claude.ai:** Settings → Connectors → **Add custom connector**, URL `https://crossly.net/mcp`, then **Connect** and sign in.

**VS Code:** run `MCP: Add Server`, choose HTTP and enter `https://crossly.net/mcp`. VS Code asks you to sign in when the server starts.

### With a token instead

For scripts, CI and clients without OAuth, send a token as a header: `Authorization: Bearer crossly_pat_live_...` (an Atlas access token for the Crossly API works too). Every tool call runs as that token's account, with its scopes, exactly as the local server would.

```bash
claude mcp add --transport http crossly https://crossly.net/mcp --header "Authorization: Bearer crossly_pat_live_..."
```

```json
{
  "mcpServers": {
    "crossly": {
      "url": "https://crossly.net/mcp",
      "headers": { "Authorization": "Bearer crossly_pat_live_..." }
    }
  }
}
```

The hosted server keeps no session: each request stands alone, so it never issues an `Mcp-Session-Id`, and `GET` and `DELETE` return `405`.

## Toolsets

The seller server has about 3,200 tools, which is more than most clients handle well: every tool's description and schema is sent to the model on each turn. So you choose which toolsets to load:

- **Hosted:** without `?toolsets=` you get `directory`, about 270 tools for listings and crossposting, inventory, orders, offers, messages, sales and analytics. It leaves out every tool that moves money (refunds, label purchases), generates images, or reads and writes in one tool, and every tool is annotated read-only or destructive so your client can run reads without asking. Power users add `?toolsets=` to the URL for more: `https://crossly.net/mcp?toolsets=core` (the full day-to-day surface), `https://crossly.net/mcp?toolsets=core,storefront`, or `https://crossly.net/mcp?toolsets=all` for every tool.
- **Local:** set `CROSSLY_TOOLSETS=core,storefront` in the `env` block (or pass `--toolsets=core,storefront`). Without it you get every tool.

| Toolset | What it covers |
| --- | --- |
| `directory` | The hosted default: a curated part of `core` (listings, crossposting, inventory, orders, offers, messages, sales, analytics) without money-moving, image-generating or mixed read/write tools |
| `core` | `listings`, `inventory`, `orders`, `marketplaces`, `messaging` and `analytics` together |
| `all` | Every tool (the local default; `?toolsets=all` on the hosted server) |
| `listings` | Listings, bulk edits, templates, variations, presets, Magic List, repricing, imports, scans |
| `inventory` | Catalog items, holds, channel stock, restock, units, sourcing, grading |
| `orders` | Orders, sales, fulfillment, returns, offers, detected events, tax, books |
| `marketplaces` | Connected accounts, marketplace catalogs, categories, integrations, market comps |
| `messaging` | Inbox, conversations, CRM, customers, reputation |
| `analytics` | Analytics, the action log, seller ops, work assignment |
| `automation` | Automation rules, workflows, webhooks, AI helpers |
| `account` | Account, tokens, team, devices, developer apps, sandbox, embeds |
| `storefront` | Storefronts, seller profile, branding, feeds, lookbooks, discounts, loyalty, drops, live selling |
| `ads` | Ads, ad billing, listing ads and sponsored ads |
| `money` | Payouts, funding, the Crossly wallet |
| `wholesale` | Wholesale store, quotes, drops, terms |
| `buyer` | Buying-side tools |
| `world` | Crossly World, Worlds, spatial rooms, showrooms, creator tools |
| `tcg` | Crossly TCG |
| `vault-markets` | Vault Markets |
| `web3` | Web3, the NFT market, CBX, COSM, DAO |

Names combine with commas. An unknown name is an error rather than a smaller set of tools, so a typo cannot hide tools from you.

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

The MCP server authenticates with a Personal Access Token. From **Settings → API & developers → Create token**:

1. Give it a name (e.g. "Claude Desktop on laptop")
2. Pick the scopes you want — be deliberate
3. Optionally set an expiry
4. Copy the token immediately — Crossly only shows it once

For a "run my whole store" agent, the `*` (full-access) scope is fine. For more constrained agents, pick narrow scopes — `inventory:read` + `analytics:read` for a read-only assistant; add `listings:write` + `inbox:write` for one that can actually do things.

Every scope is on [Scopes](https://crossly.net/docs/api-scopes); rotation and storage are in [Personal access tokens](https://crossly.net/guides/personal-access-tokens). A `test` token acts on its [sandbox seller](https://crossly.net/docs/api-app-sandbox) only, on the same base URL.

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

The server is a standard MCP server (JSON-RPC 2.0 over stdio locally, Streamable HTTP at `https://crossly.net/mcp`). Any client implementing the spec — including Telegram bots, Slackbots, and custom CLI tools — works. The official SDK `@crossly/sdk` ([TypeScript SDK](https://crossly.net/docs/api-sdk)) is a thin wrapper around the REST API with typed methods, if you'd rather skip MCP and call the API directly.

## What's logged

Every MCP call writes to `pat_audit_log` with the tool name, arguments (with secrets redacted), result status, and timestamp. View it at **Settings → API & developers → Activity**. Useful for debugging unexpected agent behavior.

## Related docs

- [Personal access tokens](https://crossly.net/guides/personal-access-tokens) — scope catalog and rotation
- [Automation rules](https://crossly.net/guides/automation-rules) — what the agent will be creating
- [API quickstart](https://crossly.net/docs/api-quickstart) — the REST surface the MCP server wraps
- [Command line](https://crossly.net/docs/api-cli) — the same tools as terminal commands

---

<sub>Source: [https://crossly.net/docs/mcp-agent](https://crossly.net/docs/mcp-agent). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
