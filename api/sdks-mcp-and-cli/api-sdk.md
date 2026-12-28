<!-- Synced from https://crossly.net/docs/api-sdk.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# TypeScript SDK

> Read this page on crossly.net: **[crossly.net/docs/api-sdk](https://crossly.net/docs/api-sdk)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

`@crossly/sdk` is the official TypeScript client for the Crossly public API. It's a thin wrapper around `fetch` that handles:

- PAT authentication
- Idempotency-Key forwarding
- Per-request timeouts
- A typed `CrosslyAPIError` you can branch on by status / code
- A `raw` HTTP escape hatch for endpoints not yet wrapped

It does **not** retry on its own — silent retries hide rate-limit bugs. Bring your own backoff loop (or use the one shown below).

## Install

```bash
npm install @crossly/sdk
# pnpm add @crossly/sdk
# yarn add @crossly/sdk
```

Works on:

- Node 18+ (global `fetch`)
- Modern browsers — though don't expose your PAT to the browser, use a thin backend proxy
- Cloudflare Workers (pass `fetch` explicitly if needed)
- Deno
- Bun

## Initialize

```ts
import { createClient } from '@crossly/sdk';

const crossly = createClient({
  pat: process.env.CROSSLY_PAT!, // crossly_pat_live_...
});
```

`createClient` accepts a `ClientConfig`:

| Field | Default | Notes |
| --- | --- | --- |
| `pat` | (required) | Any Crossly API token: a personal access token (`crossly_pat_…`) or an OAuth app's access token (a JWT from `https://crossly.net/atlas/oauth2/token`). The constructor throws `CrosslyConfigError` for anything else. |
| `baseUrl` | `https://crossly.net/api` | Live and test tokens alike (a `_test_` token acts on its [sandbox seller](https://crossly.net/docs/api-app-sandbox)). Override for local dev. |
| `fetch` | `globalThis.fetch` | Inject a custom impl for Workers / older Node / mocking. |
| `timeoutMs` | `30000` | Default per-request timeout (Promise rejects with `AbortError`). |
| `userAgent` | (none) | Optional suffix on the SDK's default UA. |

## Resources

The client exposes one namespace per `/v1/*` domain. Each method maps 1:1 to an endpoint:

```ts
crossly.inventory   // list, get, getActivity, create, update, archive
crossly.listings    // list, get, create, update, delist
crossly.orders      // list, get, submitTracking, refund
crossly.sales       // list
crossly.inbox       // list, get, reply, offer
crossly.analytics   // summary, byPlatform, timeseries
crossly.accounts    // list, listConnections, create, delete
crossly.automation  // listRules, createRule, deleteRule, getCatalog, exportRule, exportAll, importRecipes, validateRecipe
crossly.webhooks    // list, create, delete
crossly.templates   // list, create, update, delete
crossly.imports     // list, get, start
crossly.returns     // list, get, create, update
crossly.customers   // list, get
crossly.reference   // categories, brands
crossly.ai          // enhanceListing, extractReceipt, categorizeFromImage
crossly.tax         // mileage, mileageSummary, scheduleC
crossly.profile     // me, updateMe
crossly.raw         // escape hatch — call any endpoint directly
```

## Basic example

```ts
import { createClient, CrosslyAPIError } from '@crossly/sdk';

const crossly = createClient({ pat: process.env.CROSSLY_PAT! });

try {
  const { data } = await crossly.inventory.list({ status: 'active', limit: 50 });
  for (const item of data as Array<{ id: string; defaultTitle: string; quantity: number }>) {
    console.log(item.id, item.defaultTitle, item.quantity);
  }
} catch (err) {
  if (err instanceof CrosslyAPIError) {
    console.error(`API ${err.status} (${err.code}): ${err.message}`);
  } else {
    throw err;
  }
}
```

## Idempotency

Every mutation method accepts `{ idempotencyKey }`:

```ts
import crypto from 'node:crypto';

const key = crypto.randomUUID();

await crossly.listings.create(
  {
    inventoryItemId: '3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d',
    platforms: ['poshmark', 'mercari', 'ebay'],
    data: { title: "Vintage Levi's 501 — 32x32", price: 84 },
  },
  { idempotencyKey: key },
);
```

If the network drops, retry with the same `key` and the server replays the original response without re-executing. See [Errors → Idempotency](https://crossly.net/docs/api-errors#idempotency) for details.

## Error handling

```ts
import { CrosslyAPIError, CrosslyConfigError } from '@crossly/sdk';

try {
  await crossly.listings.create({ /* ... */ });
} catch (err) {
  if (err instanceof CrosslyConfigError) {
    // Missing / malformed PAT — bug in your setup, not the user's.
    console.error('SDK misconfigured:', err.message);
    process.exit(1);
  }
  if (err instanceof CrosslyAPIError) {
    // Server returned a structured error envelope.
    console.error({
      status:  err.status,   // HTTP status, e.g. 429
      code:    err.code,     // Stable identifier, e.g. 'insufficient_scope'
      message: err.message,  // Human-readable description
      details: err.details,  // Optional extra context
      body:    err.body,     // Raw response body
      retryAfterSeconds: err.retryAfterSeconds, // From Retry-After, on a 429 or a 402 plan limit
    });

    // Branch on code for predictable handling.
    switch (err.code) {
      case 'insufficient_scope':
        return notifyUserToMintWiderToken();
      case 'plan_limit_reached': // 402: the monthly allowance is used up; retrying won't help
        return showUpgrade((err.details as { upgradeUrl: string; resetsAt?: string }));
      case 'idempotency_key_reused':
        return logBug();
      case 'open_return_exists':
        return navigateToExistingReturn((err.details as { existingReturnId: string }).existingReturnId);
    }
  }
  throw err;
}
```

`CrosslyAPIError.status` follows HTTP semantics — see [Errors](https://crossly.net/docs/api-errors) for the full table.

## Retry with backoff

The SDK doesn't retry. Pair it with a small wrapper:

```ts
async function withRetry<T>(fn: () => Promise<T>, max = 4): Promise<T> {
  for (let i = 1; i <= max; i++) {
    try {
      return await fn();
    } catch (err) {
      if (!(err instanceof CrosslyAPIError) || i === max) throw err;
      const retryable = (err.status === 429 && err.code !== 'retry_storm') || err.status >= 500;
      if (!retryable) throw err;
      const ra = err.retryAfterSeconds ?? Math.pow(2, i);
      await new Promise((r) => setTimeout(r, ra * 1000 + Math.random() * 500));
    }
  }
  throw new Error('unreachable');
}

// Use it — hoist the idempotency key OUTSIDE the closure so all retries share it.
const idempotencyKey = crypto.randomUUID();
await withRetry(() => crossly.listings.create(body, { idempotencyKey }));
```

## Custom fetch (Cloudflare Workers)

```ts
import { createClient } from '@crossly/sdk';

export default {
  async fetch(req: Request, env: { CROSSLY_PAT: string }) {
    const crossly = createClient({
      pat: env.CROSSLY_PAT,
      fetch, // Workers' global fetch — pass explicitly if your bundler complains
    });

    const { data } = await crossly.sales.list({ limit: 10 });
    return Response.json(data);
  },
};
```

## Custom timeouts

```ts
// Per-client default
const crossly = createClient({ pat: process.env.CROSSLY_PAT!, timeoutMs: 5000 });

// Per-request via the raw escape hatch
const item = await crossly.raw.request<{ id: string }>({
  method: 'GET',
  path: '/v1/inventory/3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d',
  timeoutMs: 1500,
});
```

## Cancellation

The `raw` client accepts an `AbortSignal`. Resource methods don't expose it directly — drop to `raw` if you need it:

```ts
const ctrl = new AbortController();
setTimeout(() => ctrl.abort(), 200);

try {
  await crossly.raw.request({
    method: 'GET',
    path: '/v1/inventory',
    signal: ctrl.signal,
  });
} catch (err) {
  // Aborted requests reject with an Error whose name is 'AbortError'.
}
```

## Paginate with an async iterator

Most endpoints return `{ data, pagination }`. Walk the entire collection by checking `data.length < limit`:

```ts
async function* allOrders(status?: string) {
  let page = 1;
  while (true) {
    const res = await crossly.orders.list({ page, limit: 100, status }) as {
      data: Array<{ id: string; platform: string }>;
    };
    for (const o of res.data) yield o;
    if (res.data.length < 100) return;
    page++;
  }
}

for await (const order of allOrders('needs_fulfillment')) {
  console.log(order.id, order.platform);
}
```

See [Pagination](https://crossly.net/docs/api-pagination) for the underlying semantics.

## Escape hatch

Endpoints we haven't wrapped yet, or surfaces under `/api/*` (non-v1), are reachable via `crossly.raw.request`:

```ts
const res = await crossly.raw.request<{ ok: boolean; deliveryId: string }>({
  method: 'POST',
  path: '/webhooks/9a8b7c6d-5e4f-3210-9876-543210fedcba/test',
});
```

`request` returns the parsed JSON body for `2xx` responses, `undefined` for `204`, and throws `CrosslyAPIError` for everything else.

## Types

The SDK ships TypeScript declarations. Resource methods are typed as returning `JsonObject` (a loose `Record<string, unknown>`) because the v1 server is the source of truth for response schemas — narrow at the call site:

```ts
interface Listing {
  id: string;
  title: string;
  price: string;
  status: 'draft' | 'active' | 'ended';
}

const listing = await crossly.listings.get(id) as Listing;
```

If you want strict types, run [`openapi-typescript`](https://github.com/drwpow/openapi-typescript) against `/api/v1/docs/json` and import the generated `paths` table.

## Versioning

The SDK and the v1 surface are independently versioned. Adding fields to a v1 response is non-breaking; the SDK won't even notice. Renaming or removing a field is breaking — that's reserved for `/api/v2/`, which doesn't exist yet.

The current SDK version is exposed via the `User-Agent` it sends: `crossly-sdk/0.1.0`.

## Related

- [Quickstart](https://crossly.net/docs/api-quickstart)
- [Authentication](https://crossly.net/docs/api-authentication)
- [Errors](https://crossly.net/docs/api-errors)
- [Rate limits](https://crossly.net/docs/api-rate-limits)
- [MCP servers](https://crossly.net/docs/mcp-agent) — for "text your store like an employee" workflows on top of the same API
- [SDKs, MCP & CLI](https://crossly.net/docs/api-sdks) — the buyer SDK, generated SDKs in other languages, the CLI and the embed
- [Webhooks](https://crossly.net/docs/api-webhooks) — `verifyWebhook` checks a delivery's signature

---

<sub>Source: [https://crossly.net/docs/api-sdk](https://crossly.net/docs/api-sdk). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
