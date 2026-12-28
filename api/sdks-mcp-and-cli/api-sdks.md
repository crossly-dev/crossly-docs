<!-- Synced from https://crossly.net/docs/api-sdks.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# SDKs, MCP & CLI

> Read this page on crossly.net: **[crossly.net/docs/api-sdks](https://crossly.net/docs/api-sdks)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

Every surface is generated from the same registry, so the SDK method, the MCP tool, the CLI command and the REST operation for one action can never disagree. Live and test tokens both go to `https://crossly.net/api`; a `crossly_pat_test_…` token acts on its [sandbox seller](https://crossly.net/docs/api-app-sandbox) only.

| Surface | Count |
| --- | --- |
| Seller API operations (`/v1`) | 3,381 |
| Buyer API operations (`/v1/buyer`) | 364 |
| Scopes | 119 (85 seller, 30 buyer, 4 first-party) |
| Webhook events | 269, with verifiers in 12 languages |
| MCP tools (`@crossly/mcp` / `@crossly/buyer-mcp`) | 3,356 / 206 |
| CLI commands (`crossly` / `crossly-buyer`) | 3,356 in 324 groups / 206 |
| Generated SDK languages | 12 |
| Marketplaces | 44 |

## TypeScript SDK

`@crossly/sdk` has zero runtime dependencies and runs on Node 18+, Deno, Bun, Cloudflare Workers and the browser. The full guide is [TypeScript SDK](https://crossly.net/docs/api-sdk).

```bash
npm install @crossly/sdk
```

```ts
import { createClient } from '@crossly/sdk';

const crossly = createClient({ pat: process.env.CROSSLY_PAT! });

const { data: items } = await crossly.inventory.list({ status: 'active' });
// Crosspost one item to three marketplaces
await crossly.listings.create({
  inventoryItemId: items[0].id,
  platforms: ['poshmark', 'mercari', 'depop'],
});
```

Building for shoppers instead? `@crossly/buyer-sdk` is a separate client for a separate principal: buyer tokens act on a shopper's own cart, orders, wishlists, offers and cashback, never a store. It is documented with the [buyer API](https://crossly.net/shop/docs/sdk).

## MCP servers

`@crossly/mcp` gives Claude, Cursor or any MCP client 3,356 seller tools, and `@crossly/buyer-mcp` 206 buyer tools. The token's scopes decide what the agent can do.

```bash
crossly mcp install    # detects Claude / Cursor / Claude Code, gets a scoped PAT, writes the config
```

Set-up by hand, what an agent can and cannot do, and the confirm step for destructive actions: [MCP servers](https://crossly.net/docs/mcp-agent).

## CLI

`crossly` has 3,356 commands in 324 groups, one per MCP tool, plus `login` (browser PKCE or `--device`), `logs -f`, `dev --forward` for webhooks and `mcp install`. `crossly-buyer` covers the buyer API with 206 commands. See [Command line](https://crossly.net/docs/api-cli).

## Embed

Custom elements for any website, authenticated by a publishable key that can only read one storefront:

```html
<script src="https://crossly.net/embed.js" async></script>
<crossly-catalog pk="crossly_pk_live_…" limit="24"></crossly-catalog>
```

Create the key in [Settings → API & developers → Embed keys](https://crossly.net/settings/api/embeds): give it a label and the domains allowed to use it (empty = any site), then copy the key or the ready-made snippet. A key belongs to the store that was selected when you created it and shows that store's listings only; revoke it there too. From a script, the same keys are `GET`/`POST /v1/embeds/keys` and `DELETE /v1/embeds/keys/{id}` (send `X-Storefront-Id` to pick a store). On EmDash, the [Crossly EmDash plugin](https://github.com/crossly-dev/crossly-emdash) takes just the key. Publishable keys are described with the other credentials in [Authentication](https://crossly.net/docs/api-authentication).

## Generated SDKs

12 languages, generated from the OpenAPI specs on every release. Each repository holds a `seller/` and a `buyer/` client, and a webhook verifier checked against the same conformance vectors as the TypeScript one.

| Language | Repository | Includes |
| --- | --- | --- |
| `csharp` | [crossly-dev/crossly-csharp](https://github.com/crossly-dev/crossly-csharp) | `seller/` and `buyer/` clients, webhook verifier |
| `dart` | [crossly-dev/crossly-dart](https://github.com/crossly-dev/crossly-dart) | `seller/` and `buyer/` clients, webhook verifier |
| `elixir` | [crossly-dev/crossly-elixir](https://github.com/crossly-dev/crossly-elixir) | `seller/` and `buyer/` clients, webhook verifier |
| `go` | [crossly-dev/crossly-go](https://github.com/crossly-dev/crossly-go) | `seller/` and `buyer/` clients, webhook verifier |
| `java` | [crossly-dev/crossly-java](https://github.com/crossly-dev/crossly-java) | `seller/` and `buyer/` clients, webhook verifier |
| `kotlin` | [crossly-dev/crossly-kotlin](https://github.com/crossly-dev/crossly-kotlin) | `seller/` and `buyer/` clients, webhook verifier |
| `php` | [crossly-dev/crossly-php](https://github.com/crossly-dev/crossly-php) | `seller/` and `buyer/` clients, webhook verifier |
| `python` | [crossly-dev/crossly-python](https://github.com/crossly-dev/crossly-python) | `seller/` and `buyer/` clients, webhook verifier |
| `ruby` | [crossly-dev/crossly-ruby](https://github.com/crossly-dev/crossly-ruby) | `seller/` and `buyer/` clients, webhook verifier |
| `rust` | [crossly-dev/crossly-rust](https://github.com/crossly-dev/crossly-rust) | `seller/` and `buyer/` clients, webhook verifier |
| `swift` | [crossly-dev/crossly-swift](https://github.com/crossly-dev/crossly-swift) | `seller/` and `buyer/` clients, webhook verifier |
| `typescript-fetch` | [crossly-dev/crossly-typescript-fetch](https://github.com/crossly-dev/crossly-typescript-fetch) | `seller/` and `buyer/` clients, webhook verifier |

## Specs

| Spec | Operations |
| --- | --- |
| [Seller OpenAPI](https://crossly.net/openapi/seller.json) (3.0.3) | 3,381 |
| [Buyer OpenAPI](https://crossly.net/openapi/buyer.json) (3.0.3) | 364 |

Browse them as the [Seller API reference](https://crossly.net/docs/ref-crossly-seller-api) and the [buyer API reference](https://crossly.net/shop/docs/ref-crossly-buyer-api); what changed in each release is in the [API changelog](https://crossly.net/docs/api-changelog).

---

<sub>Source: [https://crossly.net/docs/api-sdks](https://crossly.net/docs/api-sdks). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
