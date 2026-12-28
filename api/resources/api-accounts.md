<!-- Synced from https://crossly.net/docs/api-accounts.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Accounts and connections

> Read this page on crossly.net: **[crossly.net/docs/api-accounts](https://crossly.net/docs/api-accounts)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

Crossly's platform integrations split across two tracks (see [Platforms overview](https://crossly.net/guides/platform-overview)):

- **Accounts** — the cookie track. One row per cookie-platform login (Poshmark, Mercari, Depop, Grailed, Vinted, Whatnot, Facebook, Vestiaire, OfferUp, Curtsy). The seller signs in on the marketplace and clicks **Connect** in the browser extension, which hands that session to Crossly; after that every publish, delist and sale check runs on Crossly's servers. Multiple accounts per platform are supported up to a hard cap of 20 per platform.
- **Connections** — the API track. One row per OAuth-connected marketplace (eBay, Etsy, Shopify, WooCommerce, etc.). Tokens live encrypted in `platform_connections` and auto-refresh.

You manage the cookie-side `accounts` over `/v1/accounts/*`. An OAuth `connection` is created by an interactive handshake that has to bounce through a browser: get the marketplace's authorize URL from `GET /v1/oauth/{platform}/init` and send the seller there, or use the dashboard's **Settings → Platforms → Connect [platform]** button. See [More connection endpoints](#more-connection-endpoints) for disconnecting one.

Required scope: `accounts:read` for the GETs, `accounts:write` for every write.

## Account resource (cookie-platform)

| Field | Type | Notes |
| --- | --- | --- |
| `id` | UUID | Crossly's row ID — what you pass to delete. |
| `platform` | string | Platform ID (`poshmark`, `depop`, etc.). |
| `accountSlot` | integer | Small integer, auto-assigned. Distinguishes multiple accounts on the same platform; accounts on different marketplaces in the same region can share one. |
| `label` | string \| null | Human-readable label (e.g. `"Closet B"` for a second Poshmark closet). |
| `platformUsername` | string \| null | Set once the seller's session is connected and Crossly identifies the signed-in user — null until then. |
| `status` | string | `active` / `archived` / `disconnected`. |
| `lastSyncedAt` | ISO 8601 \| null | When Crossly last successfully ran a job on this account. |
| `createdAt` | ISO 8601 |  |

## Connection resource (OAuth platforms)

| Field | Type | Notes |
| --- | --- | --- |
| `id` | UUID |  |
| `platform` | string | `ebay`, `etsy`, `shopify`, etc. |
| `isActive` | boolean | False once tokens revoked or refresh fails terminally. |
| `shopUrl` | string \| null | Shopify subdomain or Etsy shop_id cached after first lookup. |
| `lastSeenActive` | ISO 8601 \| null | Last successful API call. |
| `tokenExpiresAt` | ISO 8601 \| null | OAuth token expiry. Crossly refreshes the token automatically before this. |
| `createdAt` | ISO 8601 | OAuth completion timestamp (`connectedAt` in the schema). |

## List accounts

```
GET /api/v1/accounts
```

```bash
curl -sS https://crossly.net/api/v1/accounts \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "accounts": [
    {
      "id": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
      "platform": "poshmark",
      "accountSlot": 1,
      "label": "Main closet",
      "platformUsername": "jane_resells",
      "status": "active",
      "lastSyncedAt": "2026-05-25T13:42:01.000Z",
      "createdAt": "2026-01-08T17:02:11.412Z"
    },
    {
      "id": "b2c3d4e5-f6a7-8901-2345-67890abcdef0",
      "platform": "poshmark",
      "accountSlot": 2,
      "label": "Vintage closet",
      "platformUsername": "vintage_by_jane",
      "status": "active",
      "lastSyncedAt": "2026-05-25T11:18:44.221Z",
      "createdAt": "2026-04-12T09:14:33.001Z"
    }
  ]
}
```

The response is the flat array under `accounts`. Pagination isn't applied because users rarely have more than a handful.

## List OAuth connections

```
GET /api/v1/connections
```

```bash
curl -sS https://crossly.net/api/v1/connections \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "connections": [
    {
      "id": "d4e5f6a7-b8c9-0123-4567-890abcdef012",
      "platform": "ebay",
      "isActive": true,
      "shopUrl": null,
      "lastSeenActive": "2026-05-25T14:00:02.001Z",
      "tokenExpiresAt": "2026-05-25T16:00:00.000Z",
      "createdAt": "2026-02-19T08:22:11.001Z"
    },
    {
      "id": "e5f6a7b8-c9d0-1234-5678-90abcdef0123",
      "platform": "etsy",
      "isActive": true,
      "shopUrl": "12345678",
      "lastSeenActive": "2026-05-25T13:18:09.221Z",
      "tokenExpiresAt": "2026-05-26T08:22:11.000Z",
      "createdAt": "2026-03-04T12:09:43.108Z"
    }
  ]
}
```

The handler intentionally omits the OAuth access and refresh tokens. There is no API to read them back.

## Add an account

```
POST /api/v1/accounts
Content-Type: application/json
Idempotency-Key: <uuid>
```

Body:

| Field | Required | Type | Notes |
| --- | --- | --- | --- |
| `platform` | yes | string | One of the cookie-platform IDs. |
| `label` | no | string (≤60) | Display label. |
| `acceptOverage` | no | boolean | Default `false`. See **Overage billing** below — this flag opts you in to Stripe metered billing if the account exceeds your plan's included quota. |

```bash
curl -X POST https://crossly.net/api/v1/accounts \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 7a8b9c0d-1e2f-3456-7890-abcdef123456" \
  -d '{
    "platform": "poshmark",
    "label": "Vintage closet",
    "acceptOverage": true
  }'
```

```json
{
  "id": "b2c3d4e5-f6a7-8901-2345-67890abcdef0",
  "platform": "poshmark",
  "accountSlot": 2,
  "region": "us",
  "proxyAssigned": true
}
```

The response is intentionally thin — fetch with `GET /v1/accounts` if you need the full record.

After creation the account slot is recorded but **not yet usable**: it has no marketplace session. The seller still needs to:

1. Sign in to the marketplace in their browser
2. Click **Connect** for that marketplace in the Crossly extension, which hands the session to this account

Once the session arrives, `platformUsername` populates and the account starts working. Accounts are created in the US region over `/v1`.

### Status codes

| Status | Code | Meaning |
| --- | --- | --- |
| `201` | — | Account created. |
| `402` | `overage_consent_required` | You exceeded the plan quota; resubmit with `acceptOverage: true` to authorize the metered $5/mo charge per extra account. Response includes `newOverageQuantity` and `monthlyCostUsd`. |
| `402` | `billing_failed` | Stripe metered-billing update failed. The account row is rolled back. |
| `409` | `hard_cap_reached` | You hit the per-platform hard cap of 20. Contact support to lift. |
| `409` | `no_slot_available` | No account slot is free for this platform. |
| `503` | `no_proxy_in_region` | No outbound address is available in the account's region yet. Retry later or contact support. |

### Overage billing

Each subscription tier includes a number of proxy region slots (free: 1, starter: 1, pro: 3, business: 5, scale: 10), which is what "accounts per platform" on the pricing page counts. An account that needs a slot beyond that is billed at $5/mo through a metered Stripe price. Every platform is capped at 20 accounts.

The first POST without `acceptOverage` returns `402 overage_consent_required` so you can show a confirmation UI. The retry with `acceptOverage: true` records the consent, creates the row, and updates the user's metered usage via `setOverageQuantity()`. If Stripe rejects the usage record the account row is deleted and the proxy released — no half-state.

```json
{
  "error": {
    "code": "overage_consent_required",
    "message": "This connection needs its own proxy (a new region or a second account on this platform) — it bills $5/mo as an overage.",
    "newOverageQuantity": 3,
    "monthlyCostUsd": 5
  }
}
```

## Remove an account

```
DELETE /api/v1/accounts/{id}
Idempotency-Key: <uuid>
```

Soft-deletes (sets `status: 'archived'`). The slot stays reserved until you replay-or-recreate; releasing the slot frees the assigned proxy and decrements the metered Stripe usage by one.

```bash
curl -X DELETE https://crossly.net/api/v1/accounts/b2c3d4e5-f6a7-8901-2345-67890abcdef0 \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{ "ok": true }
```

`404 not_found` if the ID doesn't exist or isn't yours.

This does not touch OAuth connections: disconnect those with `DELETE /v1/connections/by-id/{id}`.

## More connection endpoints

| Endpoint | What it does |
| --- | --- |
| `GET /v1/oauth/{platform}/init` | The authorize URL to send the seller to for an API marketplace (`{ url }`; WooCommerce needs `?siteUrl=`, Shopify `?shop=`). Walmart (own Seller Center keys) answers `{ status: "own_credentials", connectWith, docsUrl, message }` instead; an own-app marketplace without a saved app answers 400 `own_app_required`. |
| `DELETE /v1/connections/by-id/{id}` | Disconnect one OAuth connection. |
| `GET /v1/platforms` | Every marketplace with its availability (`connect`, `own_app`, `coming_soon`), capability chips and whether it takes more than one account. |
| `GET /v1/connections/own-apps` | The marketplaces that take your own developer app, and what you saved (never the secrets). |
| `PUT /v1/connections/own-apps/{platform}` | Save your own developer app for an own-app marketplace (`clientId`, `clientSecret`, `params`, `secretParams`). |
| `DELETE /v1/connections/own-apps/{platform}` | Remove it; connections made with it are ended. |
| `POST /v1/connections/cardnexus/api-key`, `POST /v1/connections/lightspeed_x/token` | Connect a marketplace that uses a personal key or token instead of OAuth. |
| `GET /v1/connection-health` | Health of every connected account, with a plain-English diagnosis. |
| `POST /v1/platform-accounts/{platform}/connect`, `…/disconnect` | Revive or start a cookie-platform connection; archive every account on a platform. |
| `POST /v1/platform-accounts/refresh-status` | Re-check every cookie account's session now. |
| `POST /v1/platform-accounts/{platform}/history-import` | Set how far back to backfill order history and active listings, and run it. Pass `accountId` to set it for one account (the window is per account); without it every account still waiting for its first import gets it. |
| `GET`/`PUT /v1/channel-accounts/{accountId}/history-import` | One account's order-history import window (`days`: `null` all time, `0` none, N days; `chosen: false` = never chosen). A PUT on an account that has not imported yet runs its import now. |
| `GET /v1/connections/email`, `POST`/`PATCH`/`DELETE /v1/connections/email/imap…`, `POST /v1/connections/email/imap/test` | Mailboxes for email sale detection (Starter and up). |
| `GET /v1/connections/policy-management`, `PUT /v1/connections/policy-management/{connectionId}` | Whether Crossly manages an eBay or Etsy account's business policies. |

## SDK

```ts
import { createClient } from '@crossly/sdk';
const crossly = createClient({ pat: process.env.CROSSLY_PAT! });

// Both lists side by side.
const [accounts, conns] = await Promise.all([
  crossly.accounts.list(),
  crossly.accounts.listConnections(),
]);

// Add a second Depop account, accepting the $5/mo overage upfront.
const created = await crossly.accounts.create(
  { platform: 'depop', label: 'EU account', acceptOverage: true },
  { idempotencyKey: crypto.randomUUID() },
);

// Remove it.
await crossly.accounts.delete((created as { id: string }).id);
```

If you'd rather show the user the consent UI yourself, omit `acceptOverage` on the first call, catch the `CrosslyAPIError` with `code: 'overage_consent_required'`, and retry with `acceptOverage: true` after they confirm.

## Behavior notes

- **Use accounts for cookie platforms only.** API marketplaces such as eBay connect over OAuth (`GET /v1/oauth/{platform}/init`), not `POST /v1/accounts`
- **Proxy assignment**. Cookie accounts get an outbound address in their region at create time; if none is available the create is refused with `503 no_proxy_in_region` rather than leaving an unusable row
- **Account slot lifetime**. `accountSlot` distinguishes multiple accounts on the same platform. Slots are reused after delete, but only after a short settling period to let in-flight jobs drain
- **Schema gap**: the SDK's `crossly.accounts.create` is typed as `JsonObject` and won't surface the exact field set — pass `{ platform, label?, acceptOverage? }` and ignore anything else

## Related

- [Platforms overview](https://crossly.net/guides/platform-overview) — the two-track model
- [Cookie platforms](https://crossly.net/guides/cookie-platforms) — per-platform connection behavior
- [Browser extension](https://crossly.net/guides/browser-extension) — install + setup
- [Billing and plans](https://crossly.net/guides/billing-and-plans) — tier quotas and the overage line item
- [Imports](https://crossly.net/docs/api-imports) — once an account is active, this is how you backfill existing listings

---

<sub>Source: [https://crossly.net/docs/api-accounts](https://crossly.net/docs/api-accounts). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
