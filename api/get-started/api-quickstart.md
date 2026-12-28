<!-- Synced from https://crossly.net/docs/api-quickstart.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# API quickstart

> Read this page on crossly.net: **[crossly.net/docs/api-quickstart](https://crossly.net/docs/api-quickstart)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

The public API lives at `https://crossly.net/api/v1`. Everything the dashboard does, your code can do: list inventory, crosspost, submit tracking, manage automation rules, subscribe to webhooks. Auth is a token in a `Bearer` header. That's the whole shape.

:::hint{style="info" title="Build against the sandbox first"}
Create a [sandbox seller](https://crossly.net/docs/api-app-sandbox) and mint a **test** token for it, and nothing you do can touch a real store, a real buyer or a real card. A test token acts on that sandbox seller only; the base URL is the same `https://crossly.net/api`.
:::

## 1. Mint a token

Go to **Settings → API & developers** in the dashboard and click **Create token**.

- Give it a name (e.g. `local dev`)
- Pick the scopes you need — start with `inventory:read` for this quickstart
- Optionally set an expiry

The token only shows once. It looks like:

```
crossly_pat_live_a3b1c2d4_8x7yqo2nf3kl9d1mv6jr8b0teucp4hs2
```

Copy it into an environment variable so you never paste it in code:

```bash
export CROSSLY_PAT='crossly_pat_live_a3b1c2d4_8x7yqo2nf3kl9d1mv6jr8b0teucp4hs2'
```

Token format, live and test credentials and OAuth: [Authentication](https://crossly.net/docs/api-authentication). Every scope: [Scopes](https://crossly.net/docs/api-scopes).

## 2. Make your first call

`GET /v1/inventory` returns the items in your inventory, paginated.

```bash
curl -sS https://crossly.net/api/v1/inventory \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Accept: application/json"
```

Response (truncated):

```json
{
  "data": [
    {
      "id": "3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d",
      "defaultTitle": "Vintage Levi's 501 Selvedge — 32x32",
      "brand": "Levi's",
      "condition": "good_used",
      "status": "active",
      "quantity": 1,
      "quantityAvailable": 1,
      "images": [
        "https://cdn.crossly.app/u/9c3e/levis-501-front.jpg",
        "https://cdn.crossly.app/u/9c3e/levis-501-back.jpg"
      ],
      "tags": ["denim", "vintage", "made-in-usa"],
      "createdAt": "2026-04-21T14:18:33.412Z",
      "updatedAt": "2026-05-22T09:02:11.998Z"
    }
  ],
  "pagination": { "page": 1, "limit": 25, "total": 142, "pages": 6 }
}
```

If you get back a `401`, see [Authentication](https://crossly.net/docs/api-authentication). If you get `403`, your token is missing the `inventory:read` scope. A `402` on a write means the seller's plan limit was reached ([Plan limits](https://crossly.net/docs/api-errors#plan-limits)); retrying will not help until it resets or they upgrade.

Building an app that other sellers connect to, rather than a script for your own account? Register an OAuth app instead of handing out tokens: see [OAuth apps](https://crossly.net/docs/api-authentication#oauth-apps).

## 3. The same call with the TypeScript SDK

The SDK handles the auth header, idempotency keys, timeouts and typed errors. Install it:

```bash
npm install @crossly/sdk
```

Then:

```ts
import { createClient, CrosslyAPIError } from '@crossly/sdk';

const crossly = createClient({ pat: process.env.CROSSLY_PAT! });

try {
  const { data, pagination } = await crossly.inventory.list({ limit: 25 });
  console.log(`Loaded page ${pagination.page} of ${pagination.pages} (${pagination.total} items)`);
  for (const item of data) {
    console.log(item.id, item.defaultTitle, item.quantity);
  }
} catch (err) {
  if (err instanceof CrosslyAPIError) {
    console.error(`API error ${err.status} (${err.code}):`, err.message);
  } else {
    throw err;
  }
}
```

The SDK works in Node 18+, modern browsers, Cloudflare Workers, Deno, and Bun. See the [SDK guide](https://crossly.net/docs/api-sdk) for advanced usage (custom `fetch`, timeouts, retries, idempotency).

## 4. Confirm who you are

`GET /v1/me` is a no-data endpoint that returns the authenticated user, the PAT prefix, and the scopes attached to it. Useful as a smoke test:

```bash
curl -sS https://crossly.net/api/v1/me \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "userId": "b2c4e6a8-1d3f-4567-89ab-cdef01234567",
  "email": "you@example.com",
  "displayName": "Jane Reseller",
  "subscriptionTier": "pro",
  "subscriptionStatus": "active",
  "patPrefix": "a3b1c2d4",
  "scopes": ["inventory:read", "listings:read", "sales:read"]
}
```

The `patPrefix` is safe to log — never log the full token.

## 5. Where to go next

- [Authentication](https://crossly.net/docs/api-authentication) — credentials, OAuth apps, rotation, the 401 vs 403 distinction
- [Scopes](https://crossly.net/docs/api-scopes) — every scope, generated from the registry the API checks
- [Rate limits](https://crossly.net/docs/api-rate-limits) — per-minute quotas per token, retry-after handling
- [Errors](https://crossly.net/docs/api-errors) — the response envelope, status code semantics, `Idempotency-Key`
- [Inventory](https://crossly.net/docs/api-inventory) — full field-by-field reference for `/v1/inventory`
- [Listings](https://crossly.net/docs/api-listings) — crossposting, delisting, polling job IDs
- [Webhooks](https://crossly.net/docs/api-webhooks) — push events from Crossly to your server
- [SDKs, MCP & CLI](https://crossly.net/docs/api-sdks) — the SDKs in every language, the MCP servers and the command line
- [App directory](https://crossly.net/docs/api-app-directory) — list your OAuth app where sellers and shoppers find it
- [Seller API reference](https://crossly.net/docs/ref-crossly-seller-api) — every operation, generated from OpenAPI

## What you can build

| Build | Start with |
| --- | --- |
| Integrations and store automation: inventory, listings on every marketplace, orders, offers, analytics, webhooks | [Seller API reference](https://crossly.net/docs/ref-crossly-seller-api) |
| AI agents: Claude, Cursor or any MCP client with the Crossly API as tools, scoped by the token you grant | [MCP servers](https://crossly.net/docs/mcp-agent) |
| Items and decor for Crossly World homes and boutiques | [Items & decor](https://crossly.net/docs/creator-items) |
| Your own card game on the Crossly TCG engine | [Card games](https://crossly.net/docs/creator-card-games) |
| Classic mini-games that run in Crossly World | [Build a game](https://crossly.net/docs/world-build-games) |
| Shopping apps for a shopper who signs in with Crossly | [Buyer API](https://crossly.net/shop/docs) |
| An app other sellers or shoppers install, listed in the Crossly app directory | [App directory](https://crossly.net/docs/api-app-directory) |

One token model, one set of scopes and one set of SDKs covers all of it:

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

## Discoverability

The full machine-readable spec is auto-generated from the live route schemas:

- **Seller OpenAPI**: [`/openapi/seller.json`](https://crossly.net/openapi/seller.json)
- **Buyer OpenAPI**: [`/openapi/buyer.json`](https://crossly.net/openapi/buyer.json)
- **Swagger UI** with a try-it console: [`/api/v1/docs`](https://crossly.net/api/v1/docs)
- **Raw JSON** of the running server: [`/api/v1/docs/json`](https://crossly.net/api/v1/docs/json)

If you're building an MCP agent or codegen pipeline, prefer the JSON — it always reflects what the server actually accepts.

---

<sub>Source: [https://crossly.net/docs/api-quickstart](https://crossly.net/docs/api-quickstart). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
