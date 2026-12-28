<!-- Synced from https://crossly.net/docs/partner-seller-tokens.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Seller tokens

> Read this page on crossly.net: **[crossly.net/docs/partner-seller-tokens](https://crossly.net/docs/partner-seller-tokens)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

Your partner key manages sellers; it cannot list an item. To act **as** a seller (inventory, listings, crossposting, orders, sales, everything in the seller API) you mint a short-lived seller token:

```
POST /v1/partner/sellers/:id/tokens        scope sellers:tokens
{ "scopes"?: ["listings:read", "listings:write"] }
```

```json
{ "data": { "token": "cst_live_…", "expiresAt": "2026-12-02T18:15:00.000Z", "scopes": ["listings:read", "listings:write"] } }
```

Use it as `Authorization: Bearer cst_live_…` on any `/v1/*` seller route, or with the TypeScript SDK:

```ts
import { createClient } from '@crossly/sdk';

const crossly = createClient({ pat: token });
await crossly.listings.list({ status: 'active' });
```

## Lifetime and scopes

- A token lives **15 minutes**. Mint a new one when it expires; minting is cheap and needs no state.
- `scopes` narrows the token to the seller API scopes you name ([Scopes](https://crossly.net/docs/api-scopes)). Omit it for every scope a seller token may hold: all seller-side scopes a third-party app may have, without buyer scopes or the ones that need app review. Asking for one outside that set answers `400` naming it.
- Give a client only what it needs. A token handed to a browser or an app should carry the narrowest scopes.

## Who the call is

Every call made with a seller token is the seller acting, with you as the actor: rate limits and the seller's action log record both the seller and your partner. The seller sees nothing of Crossly; the data is theirs within your product.

## When a token stops working

A seller token answers `401` before its expiry when:

| Code | Why |
| --- | --- |
| `partner_suspended` | Your partner is suspended (for example, an unpaid invoice past its grace). Partner keys stop too. |
| `seller_suspended` | You suspended the seller (`PATCH /v1/partner/sellers/:id { "suspended": true }`). |
| `invalid_token` | The seller was deleted, or the token is malformed or expired. |

These checks run on every call, so a suspension bites within seconds, not at expiry.

## Where to mint

Mint on your server. If your client calls Crossly directly (for example, your [white-label extension](https://crossly.net/docs/partner-extension) or a web app), your server mints the token for the signed-in user and hands it over; never ship the partner key to a client.

---

<sub>Source: [https://crossly.net/docs/partner-seller-tokens](https://crossly.net/docs/partner-seller-tokens). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
