<!-- Synced from https://crossly.net/docs/api-customers.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Customers

> Read this page on crossly.net: **[crossly.net/docs/api-customers](https://crossly.net/docs/api-customers)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

`/v1/customers` is the aggregated buyer view. Crossly doesn't store buyer accounts as first-class entities — customers are derived on the fly by grouping `orders` rows by `lower(buyer_username)`. Two orders from the same Poshmark handle count as one customer; an order from `denimhead_kc` on Poshmark and `denimhead_kc` on Mercari merge into one customer because the lowercased handle matches.

This means a customer's "identity" is whatever they signed up with on the marketplaces — there's no global Crossly customer ID. The handle itself is the key.

Required scope: `orders:read` for the list and detail, `customers:read` for the CSV export, `customers:write` for notes, profile refresh and the blocklist.

## Resource shape

### List item (aggregated)

| Field | Type | Notes |
| --- | --- | --- |
| `normalizedHandle` | string | `lower(buyer_username)`. The key. |
| `platforms` | string[] | Every platform you've sold to this handle on. |
| `totalOrders` | integer | Across all platforms in this group. |
| `totalSpent` | number | Sum of `sale_price`. |
| `lastOrderAt` | ISO 8601 | Most recent order. |
| `firstOrderAt` | ISO 8601 | First order ever. |

### Detail (one customer)

| Field | Type | Notes |
| --- | --- | --- |
| `normalizedHandle` | string |  |
| `platforms` | string[] |  |
| `totalOrders` | integer | Across the returned orders only — capped at the most recent 50. |
| `totalSpent` | number | Same caveat. |
| `orders` | array of order summaries | Up to 50, newest first. Fields: `id`, `platform`, `platformOrderId`, `buyerUsername`, `status`, `salePrice`, `createdAt`. |

## List

```
GET /api/v1/customers?search=denim&page=1&limit=25
```

| Param | Notes |
| --- | --- |
| `search` | Substring match against `lower(buyer_username)`. Useful for "find that one buyer." |
| `page`, `limit` | See [Pagination](https://crossly.net/docs/api-pagination). |

Ordered by `totalOrders DESC` then `totalSpent DESC` — your best customers first.

```bash
curl -sS "https://crossly.net/api/v1/customers?limit=25" \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "data": [
    {
      "normalizedHandle": "denimhead_kc",
      "platforms": ["poshmark", "mercari"],
      "totalOrders": 7,
      "totalSpent": 482.34,
      "lastOrderAt": "2026-05-22T19:08:42.110Z",
      "firstOrderAt": "2025-09-04T13:11:08.220Z"
    },
    {
      "normalizedHandle": "vintageaffair",
      "platforms": ["poshmark"],
      "totalOrders": 5,
      "totalSpent": 311.50,
      "lastOrderAt": "2026-05-18T11:22:09.110Z",
      "firstOrderAt": "2025-11-14T20:42:30.110Z"
    }
  ],
  "pagination": { "page": 1, "limit": 25 }
}
```

## Get one

```
GET /api/v1/customers/{handle}
```

The handle in the URL is the **normalized** (lowercase) handle. URL-encode it if it contains special chars.

```bash
curl -sS https://crossly.net/api/v1/customers/denimhead_kc \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "normalizedHandle": "denimhead_kc",
  "platforms": ["poshmark", "mercari"],
  "totalOrders": 7,
  "totalSpent": 482.34,
  "orders": [
    {
      "id": "0a1b2c3d-4e5f-6789-abcd-ef0123456789",
      "platform": "poshmark",
      "platformOrderId": "6655aa1b2c3d4e5f6789abc",
      "buyerUsername": "denimhead_kc",
      "status": "shipped",
      "salePrice": "84.00",
      "createdAt": "2026-05-22T19:08:42.110Z"
    },
    {
      "id": "1c2d3e4f-5a6b-7890-bcde-f0123456789a",
      "platform": "mercari",
      "platformOrderId": "m_3a4b5c6d7e8f",
      "buyerUsername": "DenimHead_KC",
      "status": "delivered",
      "salePrice": "62.50",
      "createdAt": "2026-04-09T14:18:11.110Z"
    }
    /* ...up to 50 ... */
  ]
}
```

If a customer has more than 50 orders, only the most recent 50 are returned. `totalOrders` and `totalSpent` in the detail response reflect only those returned orders — to get the lifetime totals, use the list endpoint.

`404 not_found` if no orders match the handle for your user.

## SDK

```ts
import { createClient } from '@crossly/sdk';
const crossly = createClient({ pat: process.env.CROSSLY_PAT! });

// Top 25 buyers
const { data: top } = await crossly.customers.list({ limit: 25 }) as {
  data: Array<{ normalizedHandle: string; totalSpent: number; totalOrders: number }>;
};
for (const c of top) {
  console.log(`${c.normalizedHandle.padEnd(24)} ${c.totalOrders} orders / $${c.totalSpent}`);
}

// Detail for one
const detail = await crossly.customers.get('denimhead_kc');
```

## Caveats

- **Same handle, different humans.** The grouping is purely on lowercased username. If two different buyers happen to share a handle across marketplaces (rare, but possible — e.g. someone using a stolen account name), they merge into one customer. Use the order detail for the real source of truth on a specific transaction
- **Derived, not created.** You can't create a customer or change their handle: they come from the orders. What you can write is your own layer on top:

  - `PUT /v1/customers/{handle}/notes` saves your private notes (an empty string clears them)
  - `POST /v1/customers/{handle}/refresh-profile` queues a fresh read of their buyer profile on every marketplace they ordered on
  - `POST /v1/customers/bulk-delete` blocklists handles
  - `POST /v1/customers/bulk-export` exports the aggregated customers as CSV
- **No PII beyond username.** This view doesn't include buyer addresses or emails. Pull `orders.buyerAddress` from `GET /v1/orders/:id` for shipping detail
- **Anonymous orders** (those with `buyer_username IS NULL`) are excluded from the aggregate

## Related

- [Orders](https://crossly.net/docs/api-orders) — the underlying rows being aggregated
- [Pagination](https://crossly.net/docs/api-pagination)

---

<sub>Source: [https://crossly.net/docs/api-customers](https://crossly.net/docs/api-customers). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
