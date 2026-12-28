<!-- Synced from https://crossly.net/shop/docs/errors.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Errors

> Read this page on crossly.net: **[crossly.net/shop/docs/errors](https://crossly.net/shop/docs/errors)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

Every `4xx` and `5xx` from the Buyer API has the same shape:

```json
{
  "error": {
    "code": "insufficient_scope",
    "message": "This action requires scope buyer:orders:write. Your PAT has: buyer:orders:read.",
    "details": { "…": "…" }
  },
  "correlationId": "…"
}
```

- **`code`** is stable across versions. Branch on it.
- **`message`** is for humans and may change. Don't match on it.
- **`details`** is optional structured context, such as the numbers behind a limit.
- **`correlationId`** ties the response to Crossly's logs. Include it when you contact support.

The OAuth token endpoint is the one exception: it answers in the standard OAuth shape, `{ "error": "invalid_grant", "error_description": "…" }`.

## By status

| Status | Meaning | What to do |
| --- | --- | --- |
| `400` | The request was malformed or failed validation. | Fix the request. Retrying will not help. |
| `401` | No token, or the token is invalid, expired or revoked. | Refresh the access token; if that fails, re-authorise. |
| `402` | A payment needs the person, for example a card that demands 3-D Secure (`authentication_required`). | Send the person to Crossly to finish. |
| `403` | Authenticated but not allowed: a missing scope, or a spending control. | See the code. Usually re-consent or a limit change by the person. |
| `404` | The resource does not exist or is not yours. | Check the id or slug. |
| `409` | The thing changed under you, for example a listing that sold. | Re-read and decide again. |
| `422` | Understood but refused by a business rule, or an `Idempotency-Key` reused with a different body. | See the code. |
| `429` | Over a quota. | Wait for `Retry-After` seconds. See [Rate limits](https://crossly.net/shop/docs/rate-limits). |
| `5xx` | Something failed on Crossly's side. | Retry with backoff, with the same `Idempotency-Key` if it was a write. |

## Codes you will meet

**Authentication**

- `missing_authorization` — no `Authorization` header.
- `invalid_token` — invalid, expired or revoked. Expected after a shopper disconnects your app.
- `insufficient_scope` — the token lacks the scope this endpoint needs. The error carries `required` (the scope to ask for) and `have` (what the token holds). Send the person back through consent; logging in again will not add a scope.

**Spending controls** (only on endpoints behind `buyer:checkout:write`)

- `checkout_not_enabled_for_key` — this key has not been switched on for spending.
- `per_order_limit_exceeded` — the delivered total is over the key's per-order limit.
- `daily_limit_exceeded` — the key's spend in the last 24 hours would go over its daily limit.
- `listing_velocity_exceeded` — too many units of one listing in a day.
- `over_max_total` — the delivered total is above the `maxTotalCents` you sent.
- `authentication_required` — the card needs the person present (3-D Secure).
- `currency_unavailable` — `payInCurrency` is not available for this purchase (for example a pre-order).
- `shipping_address_required` — nothing to ship to.

Spending-control refusals include numbers in `details` so your app can explain exactly which limit was hit.

## Handling errors in the SDK

```ts
import { CrosslyBuyerAPIError } from '@crossly/buyer-sdk';

try {
  await crossly.cashback.list();
} catch (err) {
  if (err instanceof CrosslyBuyerAPIError) {
    if (err.isMissingScope) {
      // send the person back through consent with buyer:cashback:read
    }
    console.error(err.status, err.code, err.message);
  }
}
```

The SDK does not retry on its own. Silent retries hide bugs, and on an endpoint that spends money they can do worse.

## CLI exit codes

`crossly-buyer` turns errors into exit codes that name the remedy:

| Code | Meaning | Remedy |
| --- | --- | --- |
| `0` | OK |  |
| `1` | The API refused, or the network failed | Read the message |
| `2` | You typed something wrong; nothing was sent | Fix the command |
| `4` | Not authenticated | `crossly-buyer login` |
| `5` | Authenticated, but missing a scope | Re-consent, not re-login |

---

<sub>Source: [https://crossly.net/shop/docs/errors](https://crossly.net/shop/docs/errors). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
