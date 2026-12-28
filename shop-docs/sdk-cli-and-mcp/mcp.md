<!-- Synced from https://crossly.net/shop/docs/mcp.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# MCP server for AI agents

> Read this page on crossly.net: **[crossly.net/shop/docs/mcp](https://crossly.net/shop/docs/mcp)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

`@crossly/buyer-mcp` is a [Model Context Protocol](https://modelcontextprotocol.io) server for the Buyer API. Add it to Claude Desktop, Cursor, Cline or any MCP host, and an AI agent can help a person with their own shopping: check the cart, price it delivered, keep wishlists, make offers, talk to the Crossly shopping agent and read what their vault is worth. It has 206 tools, and the `crossly-buyer` command line has one command for each.

## Configure

The same shape works in every MCP host:

```json
{
  "mcpServers": {
    "crossly-buyer": {
      "command": "npx",
      "args": ["-y", "@crossly/buyer-mcp"],
      "env": {
        "CROSSLY_BUYER_TOKEN": "<buyer OAuth access token>"
      }
    }
  }
}
```

`CROSSLY_BUYER_TOKEN` is a buyer OAuth access token (a JWT issued by Crossly's authorization server, Atlas) from the [authorization flow](https://crossly.net/shop/docs/authentication). It lives 8 hours; refresh it with your refresh token and restart the server with the new one. Hand it a seller `crossly_pat_…` and the server refuses at startup with a message naming the token it wanted, rather than failing on the agent's first tool call.

This server and the seller server (`@crossly/mcp`) read different environment variables, so you can run both in one host.

## Tools

| Tool | What it does |
| --- | --- |
| `get_my_shopping_profile` | Name, email, saved address, Crossly Bucks balance |
| `list_my_purchases` | What the person **bought** (not what they sold) |
| `get_my_cashback` | Scout cashback with status meanings |
| `get_my_cart` · `add_to_my_cart` · `remove_from_my_cart` | The basket |
| `quote_my_cart` | Price it delivered, without charging |
| `list_my_wishlists` · `get_my_wishlist_items` · `create_my_wishlist` · `add_to_my_wishlist` | Saved lists |
| `report_shopping_activity` · `list_my_shopping_activity` · `get_my_shopping_preferences` | Comparison signals and the profile derived from them (consent-gated) |
| `offer_on_listing` | Propose a price below asking |
| `list_shopping_agent_sessions` · `start_shopping_agent` · `get_shopping_agent_session` · `delete_shopping_agent_session` | Conversations with the Crossly shopping agent |
| `talk_to_shopping_agent` · `react_to_agent_option` · `act_on_agent_option` | Describe, critique, like or dislike, and act on an option |
| `get_my_vault_worth` | Vault value at the marks, and separately a sell-now estimate |
| `list_my_vault_holdings` · `get_my_vault_history` · `list_my_vault_watchlist` | Each unit at its mark; value by day; watched items |
| `list_my_instant_exit_quotes` · `get_my_instant_exit_quote` | Instant Exit **quotes**; sells nothing |
| `list_vault_indexes` · `get_vault_index` | Crossly indexes over vault items |
| `list_vault_prediction_markets` · `get_vault_prediction_market` | "Will it hit?" prediction markets and their odds (read only) |
| `list_my_prediction_positions` · `get_vault_predictions_board` | Your prediction positions; the busiest markets |

Scopes are enforced by the API. A token without `buyer:cashback:read` cannot use `get_my_cashback`; the tool returns the API's refusal rather than pretending.

## Rules for agents

**Never say you bought something.** No tool completes a purchase. `quote_my_cart` prices a basket; `offer_on_listing` proposes a number the seller may accept, and then the person completes checkout themselves.

**Money is cents.** `amountCents`, `totalCents`, `bucksBalanceCents` are integers. Never present `4500` as dollars.

**A cart quote can be a floor.** `taxComplete: false` means there is no delivery address, so shipping and tax are incomplete. Say so instead of quoting the total as final.

**Vault values need care.** A C mark is indicative; say so. The sell-now figure is an estimate from resting bids, never cash in hand.

## A good first prompt

> "What's in my Crossly cart, and what would it cost delivered to my saved address? Then show me what's on my wishlists."

---

<sub>Source: [https://crossly.net/shop/docs/mcp](https://crossly.net/shop/docs/mcp). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
