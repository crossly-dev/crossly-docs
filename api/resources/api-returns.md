<!-- Synced from https://crossly.net/docs/api-returns.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Returns

> Read this page on crossly.net: **[crossly.net/docs/api-returns](https://crossly.net/docs/api-returns)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

`/v1/returns` is the physical-goods return workflow: a buyer wants to send something back, you track it through the stages, and when it lands you decide whether to restock, write off, or resell. It's not a financial-refund endpoint — that lives on the order (see [Orders → refund](https://crossly.net/docs/api-orders#issue-a-refund)).

Required scope: `orders:read` for reads, `orders:write` for create / update.

**Return requests.** `GET /v1/returns?source=request` lists the open return requests buyers made on the Crossly marketplace; `POST /v1/returns/{id}/accept` (a prepaid label, a linked return record, optionally a refund) and `POST /v1/returns/{id}/decline` (a required reason) answer them. See [Managing orders as a channel app](https://crossly.net/docs/api-channel-orders#returns).

## Lifecycle

```
requested → in_transit → received → inspected → restocked | damaged | resold | cancelled
```

The first four are _open_ statuses. The last four are _closed_. The `status=open` and `status=closed` query filters on the list endpoint resolve to those buckets.

| Status | Means |
| --- | --- |
| `requested` | Buyer initiated a return; goods are still on their end. |
| `in_transit` | Package shipped back to you (often you supply tracking out of band). |
| `received` | You have the package in hand. Sets `receivedAt`. |
| `inspected` | You opened it and assessed condition. Sets `inspectedAt`. |
| `restocked` | Item went back into inventory — `quantityAvailable` is incremented by 1. Sets `restockedAt`. |
| `damaged` | Item is unsellable — written off. |
| `resold` | Item was sold to someone else (out-of-band sale). |
| `cancelled` | Return never happened — buyer kept it, or refund-only. |

## Resource shape

| Field | Type | Notes |
| --- | --- | --- |
| `id` | UUID |  |
| `userId` | UUID |  |
| `orderId` | UUID | The originating order. Returns reference orders, not inventory items directly. |
| `status` | string | One of the lifecycle values above. |
| `reason` | string \| null | Free text, ≤2000 chars. Why the buyer wants to return. |
| `restockedToInventoryItemId` | UUID \| null | Where to add stock back. Defaults to the order's `inventoryItemId`, but you can redirect to a different SKU (e.g. if the buyer sent back the wrong color). |
| `refundAmount` | decimal string \| null | If you refunded as part of the return — informational only, the actual refund is via `POST /v1/orders/{id}/refunds` (scope `orders:refund`; see [Orders](https://crossly.net/docs/api-orders)). |
| `notes` | string \| null | Private. Inspector notes, photos, etc. |
| `requestedAt` | ISO 8601 | Set on create. |
| `receivedAt`, `inspectedAt`, `restockedAt` | ISO 8601 \| null | Auto-stamped on the first status transition into each state. |
| `createdAt` | ISO 8601 |  |

## List returns

```
GET /api/v1/returns?status=open&page=1&limit=50
```

`status` accepts the literal status values plus two aliases:

- `status=open` → `requested`, `in_transit`, `received`, `inspected`
- `status=closed` → `restocked`, `damaged`, `resold`, `cancelled`

```bash
curl -sS "https://crossly.net/api/v1/returns?status=open&limit=50" \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "data": [
    {
      "id": "1b2c3d4e-5f6a-7890-1234-567890abcdef",
      "orderId": "0a1b2c3d-4e5f-6789-abcd-ef0123456789",
      "status": "in_transit",
      "reason": "Buyer says fit runs small.",
      "requestedAt": "2026-05-21T10:42:11.110Z",
      "receivedAt": null,
      "restockedToInventoryItemId": "3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d"
    }
  ],
  "pagination": { "page": 1, "limit": 50 }
}
```

## Get one

```
GET /api/v1/returns/{id}
```

Returns the full row. `404` if it doesn't exist or isn't yours.

## Create

```
POST /api/v1/returns
Content-Type: application/json
Idempotency-Key: <uuid>
```

Body:

| Field | Required | Notes |
| --- | --- | --- |
| `orderId` | yes | UUID. Must be an order you own. |
| `reason` | no | Free text, ≤2000 chars. |

```bash
curl -X POST https://crossly.net/api/v1/returns \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 9c8d7e6f-5a4b-3c2d-1e0f-9a8b7c6d5e4f" \
  -d '{
    "orderId": "0a1b2c3d-4e5f-6789-abcd-ef0123456789",
    "reason": "Buyer says fit runs small."
  }'
```

Returns `201 Created` with the new row in `requested` status.

### Conflict: one open return per order

If a return is already open (`requested`, `in_transit`, `received`, or `inspected`) for the same order, the create returns `409 Conflict`:

```json
{
  "error": {
    "code": "open_return_exists",
    "message": "An open return already exists for this order.",
    "details": { "existingReturnId": "1b2c3d4e-5f6a-7890-1234-567890abcdef" }
  }
}
```

The existing return ID is returned so your client can navigate to it instead of creating a duplicate. If you want to start a fresh return against the same order, close the existing one first (`status: cancelled` / `restocked` / `damaged` / `resold`).

## Update

```
PATCH /api/v1/returns/{id}
Content-Type: application/json
Idempotency-Key: <uuid>
```

Body (all fields optional):

| Field | Notes |
| --- | --- |
| `status` | New status. See lifecycle. Transitions are not strictly enforced — you can jump from `requested` straight to `restocked` if you skipped the intermediate states. |
| `reason` | Update the reason text. |
| `notes` | Private notes. |
| `restockedToInventoryItemId` | Where to restock. UUID or `null` to clear. |

### Automatic side effects

- Moving to `received` for the first time stamps `receivedAt`
- Moving to `inspected` for the first time stamps `inspectedAt`
- Moving to `restocked` for the first time stamps `restockedAt` **and** runs the restock: `quantityAvailable += 1` on `restockedToInventoryItemId`. This only runs if you weren't already in `restocked` (idempotent) and a target item is set

### Mark received

```bash
curl -X PATCH https://crossly.net/api/v1/returns/1b2c3d4e-5f6a-7890-1234-567890abcdef \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -d '{ "status": "received", "notes": "Package opened, item looks intact." }'
```

### Inspect and restock to inventory

```bash
curl -X PATCH https://crossly.net/api/v1/returns/1b2c3d4e-5f6a-7890-1234-567890abcdef \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 4f5e6d7c-8b9a-0c1d-2e3f-4a5b6c7d8e9f" \
  -d '{
    "status": "restocked",
    "notes": "Tags still attached, no smoke smell. Returned to bin B-3.",
    "restockedToInventoryItemId": "3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d"
  }'
```

Response includes the updated row. The linked inventory item's `quantityAvailable` is now `+1` from before.

### Mark damaged (write off)

```bash
curl -X PATCH https://crossly.net/api/v1/returns/1b2c3d4e-5f6a-7890-1234-567890abcdef \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "damaged",
    "notes": "Crushed during transit. Carrier claim opened.",
    "restockedToInventoryItemId": null
  }'
```

No inventory mutation happens. The status is purely a record-keeping flag.

## SDK

```ts
import { createClient } from '@crossly/sdk';
const crossly = createClient({ pat: process.env.CROSSLY_PAT! });

// Initiate
const ret = await crossly.returns.create(
  { orderId: '0a1b2c3d-4e5f-6789-abcd-ef0123456789', reason: 'Fit runs small.' },
  { idempotencyKey: crypto.randomUUID() },
) as { id: string };

// Mark received → inspected → restocked
await crossly.returns.update(ret.id, { status: 'received' });
await crossly.returns.update(ret.id, { status: 'inspected' });
await crossly.returns.update(ret.id, {
  status: 'restocked',
  restockedToInventoryItemId: '3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d',
  notes: 'Returned to bin B-3.',
});
```

## Behavior notes

- **Returns are not financial refunds.** A refund is issued via `POST /v1/orders/{id}/refunds` (scope `orders:refund`) and updates the order's `refundAmount`. The return record is for _physical_ tracking. The two are independent — you can refund without expecting goods back (e.g. damaged-in-transit) and you can accept goods back without refunding (e.g. exchange)
- **One open return per order.** Enforced by the create endpoint's pre-check. You can have multiple _closed_ returns historically against an order (rare), but only one open
- **Restocking only fires once.** Idempotent on `existing.status !== 'restocked'`. If you accidentally PATCH `status: 'restocked'` twice, the second call is a no-op
- **Restock target can differ from the original inventory item.** If the buyer sent back the wrong size, point `restockedToInventoryItemId` at the correct row

## Related

- [Orders](https://crossly.net/docs/api-orders) — refund the order separately
- [Inventory](https://crossly.net/docs/api-inventory) — `quantityAvailable` is the field that changes on restock
- [Errors](https://crossly.net/docs/api-errors) — `open_return_exists`, `order_not_found`

---

<sub>Source: [https://crossly.net/docs/api-returns](https://crossly.net/docs/api-returns). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
