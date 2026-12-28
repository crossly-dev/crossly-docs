<!-- Synced from https://crossly.net/docs/api-vault-price-widgets.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Vault price widgets

> Read this page on crossly.net: **[crossly.net/docs/api-vault-price-widgets](https://crossly.net/docs/api-vault-price-widgets)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

A price widget shows one vault market's price, or one public Crossly index's level, on a website you run. Every number comes from the Crossly order book at the moment someone views it. A widget never trades or moves money.

This used to be the **Widgets** page under Crossly Hub → Vault. It lives here now, with the rest of the developer tools; old links to that page land here.

Scopes: `vault-markets:read` to list and preview, `vault-markets:trade` to make, change and delete. In the TypeScript SDK it is `client.vaultMarkets.priceWidgets`; in MCP the tools are `list_vault_price_widgets`, `create_vault_price_widget`, `preview_vault_price_widget`, `get_vault_price_widget`, `update_vault_price_widget` and `delete_vault_price_widget`.

## Routes

| Route | What it does |
| --- | --- |
| `GET /v1/vault-markets/price-widgets` | Your widgets, newest first, each with its iframe and script-tag snippets. `meta.codes` lists the affiliate codes a widget can link through; `meta.max` is the cap on live widgets. |
| `POST /v1/vault-markets/price-widgets` | Make one: `kind: "mark"` with a `bookKey`, or `kind: "index"` with an `indexSlug`. Add a range, a layout (`compact` or `chart`), a theme (`auto`, `light`, `dark`), optionally one of your affiliate codes for the link back, and the sites allowed to show it (empty = any). |
| `POST /v1/vault-markets/price-widgets/preview` | What a widget would show before you save it: `view` (value, move, as-of, link back) and `html`, the exact page the iframe serves. Nothing is stored. |
| `GET /v1/vault-markets/price-widgets/:id` | One widget with its snippets and URLs. |
| `PATCH /v1/vault-markets/price-widgets/:id` | Change the name, range, layout, theme, affiliate code (`null` for none) or allowed sites. The market or index a widget shows never changes: make a new widget for another one. |
| `DELETE /v1/vault-markets/price-widgets/:id` | Delete it. Pages that still use it show that it is no longer available. |

## Putting one on a page

Each widget comes with two snippets:

- **Iframe**: works almost anywhere, including site builders that strip scripts.
- **Script tag**: sizes itself to its content.

Changes show on your page within a minute. If you limit the allowed sites, only those origins can show the widget.

---

<sub>Source: [https://crossly.net/docs/api-vault-price-widgets](https://crossly.net/docs/api-vault-price-widgets). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
