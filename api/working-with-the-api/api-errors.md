<!-- Synced from https://crossly.net/docs/api-errors.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Errors and idempotency

> Read this page on crossly.net: **[crossly.net/docs/api-errors](https://crossly.net/docs/api-errors)**, the always-current version.

The Crossly API uses a uniform error envelope across every endpoint. Status codes follow standard HTTP semantics. Mutations accept an `Idempotency-Key` header so retries can't accidentally double-execute.

## Envelope

Every 4xx and 5xx response has the same JSON shape:

```json
{
  "error": {
    "code": "stable_string_id",
    "message": "Human-readable description.",
    "details": { /* optional extra context, shape varies by code */ }
  }
}
```

- **`code`** is stable across versions. Branch your error handling on this
- **`message`** is end-user-facing. May change wording across releases
- **`details`** is optional and shape varies by error. Use it for diagnostics, not for control flow

The TypeScript SDK wraps this in a `CrosslyAPIError`:

```ts
import { CrosslyAPIError } from '@crossly/sdk';

try {
  await crossly.listings.create({ /* ... */ });
} catch (err) {
  if (err instanceof CrosslyAPIError) {
    console.error(err.status, err.code, err.message, err.details);
  } else {
    throw err;
  }
}
```

## HTTP status codes

| Status | When |
| --- | --- |
| `200 OK` | Successful read or mutation that returns a body. |
| `201 Created` | Successful resource creation (inventory item, listing, template, rule, webhook, return). |
| `202 Accepted` | Long-running work has been queued. Returned by `POST /v1/imports`. Poll `GET /v1/imports/:id` for status. |
| `204 No Content` | Successful mutation with no body. Rare in v1 — most mutations return the updated resource. |
| `400 Bad Request` | Validation failed, missing required fields, or `no_changes` on a partial update. Body has `error.code` and `error.details` (usually a Zod-formatted issue list). |
| `401 Unauthorized` | Missing, malformed, expired, or revoked token, or a token for the other environment. See [Authentication](https://crossly.net/docs/api-authentication#401-vs-403). |
| `402 Payment Required` | A plan limit or a billing step refused the call: `plan_limit_reached`, `overage_consent_required`, `billing_failed`. Nothing was written. See [Plan limits](#plan-limits). |
| `403 Forbidden` | The token is valid but lacks the required scope (`error.required` and `error.have` say which), or an app has not yet earned a review-gated scope. |
| `404 Not Found` | Resource doesn't exist or doesn't belong to your user. The API never reveals existence across user boundaries — a sibling user's order ID is `404`, not `403`. |
| `409 Conflict` | State conflict. E.g. creating a return when one is already open for the same order: `error.code = "open_return_exists"`. |
| `422 Unprocessable Entity` | The request is well formed but cannot be carried out: `Idempotency-Key` reuse with a different body (see below), or a business rule such as `dropship_not_allowed_on_platform` when every crosspost target refuses the item. |
| `429 Too Many Requests` | Rate limit (`rate_limited`) or a [retry storm](https://crossly.net/docs/api-rate-limits#retry-storms) (`retry_storm`). `Retry-After` header tells you when to retry. See [Rate limits](https://crossly.net/docs/api-rate-limits). |
| `500 Internal Server Error` | A bug or transient failure on our side. Safe to retry idempotent reads. For writes, retry with an `Idempotency-Key`. |
| `502 / 503 / 504` | Upstream / temporary unavailability (`atlas_unavailable` is a `503` while a token cannot be checked). Retry with backoff. |

## Common error codes

| Code | HTTP | Meaning |
| --- | --- | --- |
| `missing_authorization` | 401 | No `Authorization: Bearer` header. |
| `invalid_token` | 401 | Token failed verification (expired, revoked, mistyped). |
| `credential_environment_mismatch` | 401 | A `test` credential on crossly.net or a `live` one in the [sandbox](https://crossly.net/docs/api-sandbox). Switch the base URL or the token. |
| `unauthenticated` | 401 | Scope middleware ran without a token on the request. Usually a code bug. |
| `insufficient_scope` | 403 | The token lacks the scope for this endpoint. `error.required` + `error.have`. |
| `app_not_verified`, `app_not_certified`, `app_revoked` | 403 | An OAuth app holds a [review-gated scope](https://crossly.net/docs/app-review) it may not use yet. `error.required` names it. |
| `validation_error` | 400 | The body or query failed validation. `details` carries the issues; for a missing package weight `details.code` is `weight_required` (see [Listings](https://crossly.net/docs/api-listings#package-weight)). |
| `plan_limit_reached` | 402 | A seller plan limit refused a new use. See [Plan limits](#plan-limits). |
| `overage_consent_required` | 402 | Adding a marketplace account past the plan's included slots costs extra. Resubmit with `acceptOverage: true` after confirming with the seller. See [Accounts](https://crossly.net/docs/api-accounts). |
| `hard_cap_reached` | 409 | A fixed ceiling blocks creating this resource (e.g. 20 accounts on one marketplace). Contact support to raise it. |
| `billing_failed` | 402 | A charge attached to this action failed. The action did not complete. |
| `retry_storm` | 429 | The same failing request was repeated too often. Fix the cause in the original error. |
| `atlas_unavailable` | 503 | The token could not be checked just then. Retry; it is not a verdict on the token. |
| `not_found` | 404 | Resource doesn't exist or isn't owned by you. |
| `order_not_found` | 404 | Creating a return against an unknown / cross-user order. |
| `open_return_exists` | 409 | A return already exists for this order in `requested / in_transit / received / inspected`. `details.existingReturnId` points to it. |
| `idempotency_key_reused` | 422 | Same `Idempotency-Key` as a prior call, but a different request body. Mint a fresh key. |
| `no_changes` | 400 | PATCH was called with an empty / no-op body. |
| `refund_failed` | 400 | The platform rejected the refund. `details` may include the platform's response. |
| `import_failed` | 400 | Bulk import couldn't enqueue (no platform connection, unsupported platform). |
| `ai_failed` | 400 | An AI helper (`/v1/ai/*`) threw. `error.message` carries the underlying reason. |

The list isn't exhaustive — handlers can return more specific codes. Always log `code` along with `status` so you can build per-code dashboards over time.

## Plan limits

A seller's plan caps some new uses: items and crossposts per calendar month, automation rules, AI listing assists, email sale detection and team invites. A limit only refuses a _new_ use; nothing the seller already has is taken away. The refusal is `402 plan_limit_reached`:

```json
{
  "error": {
    "code": "plan_limit_reached",
    "message": "You've reached your monthly limit of 25 items on the \"free\" plan (25 used). Upgrade to add more this month.",
    "details": {
      "limitKey": "itemsPerMonth",
      "limit": 25,
      "used": 25,
      "plan": "free",
      "currentTier": "free",
      "resetsAt": "2026-12-01T00:00:00.000Z",
      "upgradeTier": "starter",
      "upgradeUrl": "/settings/billing"
    }
  }
}
```

| `limitKey` | Free / Starter / Pro / Business / Scale | Resets |
| --- | --- | --- |
| `itemsPerMonth` | 25 / 150 / 500 / 10,000 / 100,000 new inventory items | 1st of the month, UTC |
| `crosspostsPerMonth` | 50 / 500 / 2,000 / 100,000 / 1,000,000 crossposts | 1st of the month, UTC |
| `automationRules` | 1 / 5 / 20 / unlimited / unlimited rules | never (delete a rule) |
| `aiEnhancements` | 5 / 50 / 200 / 10,000 / 100,000 listing assists | 1st of the month, UTC |
| `emailSaleDetection` | Starter and up | — |
| `teamMode` | Business and Scale | — |

For the item and crosspost quotas the answer carries `resetsAt` and a `Retry-After` header with the seconds until then; retrying sooner gets the same answer, so stop and tell the seller rather than looping (a loop turns into [`429 retry_storm`](https://crossly.net/docs/api-rate-limits#retry-storms)). `upgradeTier` is `null` on the top plan. The other limits carry `limitKey`, `currentTier`, `upgradeTier`, `upgradeUrl` and, for counted ones, `limit` and `used`, but no `resetsAt`. `itemsPerMonth` counts every new inventory item, whichever way it was created (API, dashboard, CSV, import); an update or a merge into an existing item does not count. An [import](https://crossly.net/docs/api-imports) that reaches the limit skips the remaining listings with reason `plan_limit_reached` instead of failing. In the TypeScript SDK the header is `err.retryAfterSeconds`.

## Idempotency

Mutations on `/api/v1/*` accept an optional `Idempotency-Key` header. The first call with a given key persists the response keyed by `(token, method, path, key)` and replays it for any retry within **24 hours**.

```bash
curl -X POST https://crossly.net/api/v1/listings \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 5e0f3a1c-9b8d-4e2f-a7c1-d3e4f5a6b7c8" \
  -d '{
    "inventoryItemId": "3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d",
    "platforms": ["poshmark", "mercari", "depop"],
    "data": { "title": "Vintage Levi'\''s 501 — 32x32", "price": 84 }
  }'
```

If your network drops and you retry the _exact_ same request with the _exact_ same key, you get the original response back without re-executing the handler. The crosspost is dispatched once.

### Rules

- Use a UUID, ULID, or any random string ≤ 128 chars. A request-scoped UUID is the right default
- Reuse keys **only** for retries of the same logical call. New work = new key
- A reused key with a different body returns `422 idempotency_key_reused`. The server hashes `(method, path, JSON.stringify(body))` and rejects on mismatch. This catches bugs where you forgot to mint a fresh key
- The window is 24 hours. After that the key entry is purged and is reusable
- Every `POST` and `PATCH` on `/api/v1` honours the key. A replayed response carries `Idempotent-Replayed: true`. A key is remembered per token, so another token, even on the same account, never gets your response back
- `5xx`, `401`, `403`, `409` and `429` answers are not remembered: retrying with the same key runs the request again
- Every other answer is, `4xx` included: after a `402 plan_limit_reached`, once the seller upgrades, send the call again with a new key

### When to use it

| Mutation | Use idempotency? |
| --- | --- |
| `POST /v1/listings` (crosspost) | **Yes** — double-posting on retry would create duplicate listings on every platform. |
| `POST /v1/inventory` | **Yes** if the input has no natural uniqueness; otherwise duplicates pile up. |
| `POST /v1/orders/:id/refund` | **Yes** — duplicate refunds are user-visible money problems. |
| `POST /v1/orders/:id/tracking` | Optional — the platform-side submit is itself idempotent on tracking number, but using a key makes your client logic simpler. |
| `POST /v1/inbox/:id/reply` | **Yes** — buyers see duplicate messages. |
| `POST /v1/automation/rules` | **Yes** to prevent duplicate rule rows on retry. |
| `PATCH /v1/...` | Less critical — most PATCHes are convergent — but harmless to send. |
| `DELETE /v1/...` | Optional — soft-delete is naturally idempotent. |
| `GET /v1/...` | Reads are always safe to retry without a key. The header is ignored. |

### SDK

The TypeScript SDK accepts `idempotencyKey` on every mutation method:

```ts
import crypto from 'node:crypto';

const key = crypto.randomUUID();

await crossly.listings.create(
  {
    inventoryItemId: '3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d',
    platforms: ['poshmark', 'mercari'],
    data: { title: "Vintage Levi's 501 — 32x32", price: 84 },
  },
  { idempotencyKey: key },
);
```

If the call fails with a network error, retry with the same `key`. The server replays the original outcome.

## Retry strategy

```ts
async function safeRetry<T>(fn: () => Promise<T>, maxAttempts = 4): Promise<T> {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (!(err instanceof CrosslyAPIError) || attempt === maxAttempts) throw err;

      // Retry only on transient codes (a retry storm means the cause is elsewhere)
      const transient = (err.status === 429 && err.code !== 'retry_storm') || err.status === 500 ||
                        err.status === 502 || err.status === 503 || err.status === 504;
      if (!transient) throw err;

      const retryAfterSec = err.retryAfterSeconds ?? Math.pow(2, attempt);
      const jitterMs = Math.floor(Math.random() * 500);
      await new Promise((r) => setTimeout(r, retryAfterSec * 1000 + jitterMs));
    }
  }
  throw new Error('unreachable');
}
```

For mutation retries, hoist an idempotency key outside the loop so all attempts share the same key.

## Related

- [Authentication](https://crossly.net/docs/api-authentication) — 401 vs 403
- [Rate limits](https://crossly.net/docs/api-rate-limits) — 429 handling
- [SDK](https://crossly.net/docs/api-sdk) — built-in error class

---

<sub>Source: [https://crossly.net/docs/api-errors](https://crossly.net/docs/api-errors). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
