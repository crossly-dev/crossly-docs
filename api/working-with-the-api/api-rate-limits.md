<!-- Synced from https://crossly.net/docs/api-rate-limits.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Rate limits

> Read this page on crossly.net: **[crossly.net/docs/api-rate-limits](https://crossly.net/docs/api-rate-limits)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

Every `/api/v1` request is counted against a **per-minute quota** (fixed 60-second windows) for the credential that made it:

| Bucket | Writes / minute (`POST` `PATCH` `PUT` `DELETE`) | Reads / minute (`GET`) |
| --- | --- | --- |
| A personal access token | by the account's plan: Free 15, Starter 60, Pro 240, Business 1,000, Scale 2,000 | 1,200 |
| An OAuth app, per seller who authorised it | the same, by **that seller's** plan | 1,200 |
| An experience key | the same, by the owner's plan | 1,200 |

An OAuth app has one bucket per seller (`app + seller`), so one busy store never slows the app down for another, and two of the seller's own tokens never crowd each other. Requests that act on one Crossly World experience also share a per-experience bucket (600 writes, 6,000 reads a minute) across every token.

Writes are the scarce bucket on the Free plan. For stock and price sync, batch: `POST /v1/inventory/bulk-quantity` sets many items' stock in one write and pushes it to every live marketplace listing, and `POST /v1/listings/bulk-update` reprices many listings in one write.

Over a limit, the API answers `429` with `Retry-After` (seconds) and the standard error envelope:

```http
HTTP/1.1 429 Too Many Requests
Content-Type: application/json
Retry-After: 12
X-Quota-Limit: 60
X-Quota-Remaining: 0
X-Quota-Reset: 12
```

```json
{ "error": { "code": "rate_limited", "message": "Rate limit exceeded. Try again in 12s." }, "correlationId": "…" }
```

Wait at least `Retry-After` before retrying.

## Quota headers (on every response)

| Header | Meaning |
| --- | --- |
| `X-Quota-Limit` | The ceiling of the tightest bucket this request was counted against. |
| `X-Quota-Remaining` | Requests left in that bucket's current window. |
| `X-Quota-Reset` | Seconds until that window rolls over. |
| `Retry-After` | (429 only) Seconds to wait before retrying. |

## SDK auto-retry

The official TypeScript SDK does **not** retry on `429` by default — silent retries make rate-limit bugs invisible. Instead, it throws a `CrosslyAPIError` with `status === 429` and you decide what to do:

```ts
import { createClient, CrosslyAPIError } from '@crossly/sdk';

const crossly = createClient({ pat: process.env.CROSSLY_PAT! });

async function withBackoff<T>(fn: () => Promise<T>, maxAttempts = 5): Promise<T> {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (!(err instanceof CrosslyAPIError) || err.status !== 429 || attempt === maxAttempts) {
        throw err;
      }
      const retryAfterSec = Number((err.details as { retryAfter?: number } | undefined)?.retryAfter ?? 5);
      const jitterMs = Math.floor(Math.random() * 500);
      await new Promise((r) => setTimeout(r, retryAfterSec * 1000 + jitterMs));
    }
  }
  throw new Error('unreachable');
}

await withBackoff(() => crossly.listings.create({
  inventoryItemId: '3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d',
  platforms: ['poshmark', 'mercari'],
  data: { title: "Levi's 501 Selvedge — 32x32", price: 84 },
}));
```

For idempotency-safe mutations, pair this with an `Idempotency-Key` header so a retry doesn't accidentally double-execute. See [Errors](https://crossly.net/docs/api-errors#idempotency).

## What counts as a request

- Each HTTP call = one request, regardless of payload size
- Webhook deliveries from Crossly to your server do not count against your inbound quota — they're outbound
- Failed requests (4xx / 5xx) still count, including the 429 itself. This is deliberate — it stops naive retry loops from drilling through the limit
- `OPTIONS` preflights are free

## Retry storms

A request that keeps failing the same way will not start succeeding by itself. When one app or token sends the same request on one route and gets the same non-retryable error (`400`, `402`, `403`, `404`, `409` or `422` with the same `error.code`) more than 20 times in 10 minutes, with no success on that route in between, the route answers `429` with code `retry_storm` for a while:

```json
{ "error": { "code": "retry_storm", "message": "This request has failed with the same error (plan_limit_reached) more than 20 times in a row on POST /api/v1/inventory; …", "details": { "repeatedCode": "plan_limit_reached", "route": "POST /api/v1/inventory", "retryAfterSeconds": 60, "threshold": 20 } } }
```

The first pause is 60 seconds and it doubles each time the storm resumes, up to an hour. Any successful request on the route ends it. A `404` counts per URL, so looking up many different missing ids is never a storm. Fix the cause named in the original error (for a `402 plan_limit_reached`, `details.resetsAt` says when the monthly quota resets) instead of retrying.

### Refusals only the seller can clear

Some refusals cannot change until the **seller** does something: `storefront_requirements_missing` (payouts, a ship-from address or a policy not set up), `storefront_required`, `plan_limit_reached`, `outside_app_allowance_scope`, `shop_selling_limit_reached` and `selling_cap_reached`. For these the count is per day, not per ten minutes: more than 3 identical refusals for one seller on one route within 24 hours, however far apart, pause that route for that seller for 15 minutes, doubling each time it resumes, up to 6 hours. The `429` repeats the original refusal and its steps:

```json
{
  "error": {
    "code": "retry_storm",
    "message": "This request was refused 4 times with storefront_requirements_missing: \"Finish payouts setup so you can receive money. Finish this to publish on Crossly.\". It will keep failing until the seller does this: Finish payouts setup. Stop retrying it; show the seller the step (details.requirements). The pause lifts right away once the seller does it; otherwise try again after 900s.",
    "retryable": false,
    "docsUrl": "https://crossly.net/docs/api-errors#retry_storm",
    "details": {
      "repeatedCode": "storefront_requirements_missing",
      "route": "POST /api/v1/storefronts/:id/publish",
      "retryAfterSeconds": 900,
      "threshold": 3,
      "count": 4,
      "repeatedMessage": "Finish payouts setup so you can receive money. Finish this to publish on Crossly.",
      "requirements": [{ "id": "payouts", "label": "Finish payouts setup", "url": "https://crossly.net/hub/payouts" }]
    }
  }
}
```

The pause is per app and per seller: the seller using Crossly themselves, and other sellers using your app, are never affected. Crossly also tells the seller in their notifications that your app is waiting on them (at most once a day per step), so the right move is to show `details.requirements` in your app and wait, not to retry on a timer.

**Fixing the step lifts the pause right away.** You never wait out the rest of a pause after the seller acts. The pause (and its count) ends the moment Crossly sees the fix:

| The seller (or Crossly staff) | Lifts pauses on |
| --- | --- |
| Finishes payouts setup, or completes the last missing shop step (ship-from address, shipping or return policy) so a store can publish | `storefront_requirements_missing`, `storefront_required` |
| Upgrades their plan, or is given one | `plan_limit_reached`, `outside_app_allowance_scope` |
| Has their Crossly Shop selling limit raised (a request approved, a staff override, or the automatic raise) | `shop_selling_limit_reached`, `selling_cap_reached` |
| Crossly changes your app's listing allowance (every seller of your app) | `plan_limit_reached`, `outside_app_allowance_scope` |

The next call after the fix goes through to the route as normal. If it is still refused (say payouts are done but a return policy is still missing), the new refusal names what is left, and the pause starts over from 15 minutes. A change Crossly cannot see (a selling cap raised on eBay itself) still waits for the pause to run out.

## Tips for staying under the cap

1. **Use webhooks for change notifications**, not polling. Subscribing to `sale.detected` is free; polling `/v1/sales` every 30 seconds spends 120 requests an hour for nothing. See [Webhooks](https://crossly.net/docs/api-webhooks)
2. **Paginate with `limit=100`** (the max) for bulk reads. Half as many requests
3. **Batch within a single mutation when the route supports it.** `POST /v1/listings` takes an array of platforms — one call crossposts to ten platforms, not ten calls
4. **Cache reference data.** `/v1/categories` and `/v1/brands` change rarely. Fetch once per process startup, not per request
5. **Stagger automation runs.** If you have ten automation rules that all fire on `schedule.daily` with `hourUtc: 14`, you'll have a brief spike at 14:00 UTC. Spread the hours

## Higher limits

The per-minute buckets are what protect you from a runaway loop. If you genuinely need higher steady-state throughput (e.g. importing 50,000 listings as a one-off migration), reach out — we'll raise the cap temporarily rather than have you build a sleeper.

## Related

- [Errors](https://crossly.net/docs/api-errors)
- [Pagination](https://crossly.net/docs/api-pagination)
- [SDK](https://crossly.net/docs/api-sdk)

---

<sub>Source: [https://crossly.net/docs/api-rate-limits](https://crossly.net/docs/api-rate-limits). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
