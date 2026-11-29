<!-- Synced from https://crossly.net/docs/api-imports.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Imports

> Read this page on crossly.net: **[crossly.net/docs/api-imports](https://crossly.net/docs/api-imports)**, the always-current version.

`/v1/imports` is how you backfill. Pointed at a newly-connected platform, it walks every active listing on that account, dedupes against what you already have, and inserts matching `inventory_items`, `listings`, and `platform_listings` rows. Backs the [bulk-import flow](https://crossly.net/guides/inventory-bulk-import) in the dashboard.

The endpoint is **asynchronous**. `POST /v1/imports` returns `202 Accepted` with an import job ID. The actual fetch runs in the background on Crossly's servers. Poll `GET /v1/imports/{id}` until `status: 'completed'` (or `'failed'`).

Required scope: `inventory:write` for start, `inventory:read` for the list and get endpoints.

## Import job resource

| Field | Type | Notes |
| --- | --- | --- |
| `id` | UUID | The job ID returned by `POST /v1/imports`. |
| `platform` | string | Source platform (`poshmark`, `ebay`, etc.). |
| `importMode` | string | `both` — creates inventory items and listings, so you can crosspost (what every `/v1` import runs). The dashboard can also run `inventory_only` or `listings_only` (leaves `inventoryItemId` null). Older jobs may say `inventory`, the former name of `both`. |
| `status` | string | `queued` / `running` / `completed` / `failed`. |
| `totalCount` | integer | Total listings fetched from the platform. Populated once the fetch completes. |
| `importedCount` | integer | New rows actually created. Increments as the worker iterates so polling sees progress. |
| `skippedCount` | integer | Listings not imported: already in Crossly (matched by `(platform, platformListingId)`), or past the plan's monthly new-item allowance (reason `plan_limit_reached`, shown per listing on the dashboard's Jobs page). |
| `errorCount` | integer | Per-listing errors. The job continues; individual failures don't abort. |
| `lastError` | string \| null | Most recent error message — useful for diagnosing partial failures. |
| `startedAt` | ISO 8601 \| null | When the worker picked up the job. |
| `finishedAt` | ISO 8601 \| null | Set on terminal state. |
| `createdAt` | ISO 8601 | When the job was enqueued. |

## Start an import

```
POST /api/v1/imports
Content-Type: application/json
Idempotency-Key: <uuid>
```

Body:

| Field | Required | Type | Notes |
| --- | --- | --- | --- |
| `platform` | yes | string | Platform ID. Must be one of the [supported platforms](https://crossly.net/guides/platform-overview). |
| `marketplaces` | no | string[] (≤25) | eBay only: the sites to import (`EBAY_US`, `EBAY_GB`, …). Omit for every site. `GET /v1/imports/sites?platform=ebay` lists the sites the account's listings are on, with counts. |
| `listOnCrossly` | no | boolean | Also list what the import brings in on Crossly's own marketplace, once each item's details are filled in. |

Every `/v1` import runs in `both` mode; a `mode` field in the body is ignored. To run a `listings_only` import, use the dashboard.

```bash
curl -X POST https://crossly.net/api/v1/imports \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 3a2b1c0d-9e8f-7654-3210-fedcba987654" \
  -d '{ "platform": "poshmark" }'
```

`202 Accepted`:

```json
{
  "jobId": "f7e8d9c0-b1a2-3456-7890-1234567890ab",
  "platform": "poshmark",
  "status": "queued"
}
```

A `400 import_failed` lands when the import can't be started — most commonly for unknown platform IDs. Problems found once the job is running (for example an expired cookie-platform session) surface as a `failed` status with `lastError` explaining the next step.

## Poll for completion

```
GET /api/v1/imports/{id}
```

```bash
curl -sS https://crossly.net/api/v1/imports/f7e8d9c0-b1a2-3456-7890-1234567890ab \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

While running:

```json
{
  "id": "f7e8d9c0-b1a2-3456-7890-1234567890ab",
  "platform": "poshmark",
  "importMode": "both",
  "status": "running",
  "totalCount": 248,
  "importedCount": 91,
  "skippedCount": 4,
  "errorCount": 0,
  "lastError": null,
  "startedAt": "2026-05-25T14:02:11.001Z",
  "finishedAt": null,
  "createdAt": "2026-05-25T14:02:09.221Z"
}
```

Once complete:

```json
{
  "id": "f7e8d9c0-b1a2-3456-7890-1234567890ab",
  "platform": "poshmark",
  "importMode": "both",
  "status": "completed",
  "totalCount": 248,
  "importedCount": 243,
  "skippedCount": 4,
  "errorCount": 1,
  "lastError": "Listing 65f8a1...: image fetch timeout",
  "startedAt": "2026-05-25T14:02:11.001Z",
  "finishedAt": "2026-05-25T14:09:47.119Z",
  "createdAt": "2026-05-25T14:02:09.221Z"
}
```

`importedCount + skippedCount + errorCount` won't always equal `totalCount` while running — counter writes happen between row inserts.

## List recent imports

```
GET /api/v1/imports
```

Returns the 50 most recent jobs, newest first.

```bash
curl -sS https://crossly.net/api/v1/imports \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "jobs": [
    {
      "id": "f7e8d9c0-b1a2-3456-7890-1234567890ab",
      "platform": "poshmark",
      "status": "completed",
      "totalCount": 248,
      "importedCount": 243,
      "skippedCount": 4,
      "errorCount": 1,
      "createdAt": "2026-05-25T14:02:09.221Z",
      "finishedAt": "2026-05-25T14:09:47.119Z"
    }
  ]
}
```

## How completion gets signaled

**Poll** `GET /v1/imports/{id}` every 5–10 seconds until `status` is `completed` or `failed`. Cheap and reliable; the dashboard does the same. There is no import-completed webhook event: the dashboard's live updates (`JOB_UPDATE` over its WebSocket) are not part of the v1 surface.

## SDK

```ts
import { createClient } from '@crossly/sdk';
const crossly = createClient({ pat: process.env.CROSSLY_PAT! });

const { jobId } = await crossly.imports.start(
  { platform: 'poshmark' },
  { idempotencyKey: crypto.randomUUID() },
) as { jobId: string };

console.log('Import queued:', jobId);

// Poll until done.
for (;;) {
  const job = await crossly.imports.get(jobId) as {
    status: 'queued' | 'running' | 'completed' | 'failed';
    importedCount: number;
    totalCount: number | null;
    lastError: string | null;
  };
  console.log(`${job.status} — ${job.importedCount}/${job.totalCount ?? '?'}`);
  if (job.status === 'completed' || job.status === 'failed') {
    if (job.status === 'failed') throw new Error(`Import failed: ${job.lastError}`);
    break;
  }
  await new Promise((r) => setTimeout(r, 5000));
}
```

## Behavior notes

- **Dedup**. Per listing, the worker first checks `(userId, platform, platformListingId)` on `platform_listings`; if present, `skipped++`. For inventory rows it matches an existing item only on an identifier (the SKU) or a conclusive image match, never on a similar title, so distinct items with the same title stay distinct
- **Plan limit**. Each new inventory item an import creates counts towards the seller's monthly allowance ([Plan limits](https://crossly.net/docs/api-errors#plan-limits)); listings linked to an item already in Crossly don't. Past the allowance, the rest are skipped, not failed, so the job still completes
- **Per-listing failures don't abort**. The worker continues, increments `errorCount`, and stashes the most recent error in `lastError`
- **API platforms vs cookie platforms**. eBay / Etsy / Shopify fetch listings directly through their seller APIs. Cookie platforms are fetched on Crossly's servers using your connected session — no browser tab needs to be open
- **No automatic crosspost.** Import only mirrors existing platform listings into Crossly's inventory. To crosspost them elsewhere, call `POST /v1/listings` per item afterward

## Related

- [Inventory bulk import](https://crossly.net/guides/inventory-bulk-import) — the dashboard product surface
- [Inventory](https://crossly.net/docs/api-inventory) — the rows imports create
- [Listings](https://crossly.net/docs/api-listings) — once imported, crosspost to other platforms
- [Errors](https://crossly.net/docs/api-errors#plan-limits) — plan limits

---

<sub>Source: [https://crossly.net/docs/api-imports](https://crossly.net/docs/api-imports). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
