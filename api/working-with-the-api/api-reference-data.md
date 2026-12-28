<!-- Synced from https://crossly.net/docs/api-reference-data.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Reference data

> Read this page on crossly.net: **[crossly.net/docs/api-reference-data](https://crossly.net/docs/api-reference-data)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

`/v1/categories` and `/v1/brands` expose Crossly's canonical taxonomy. They exist so any third-party UI that builds a listing form can render the same category and brand pickers the dashboard does, without forking the data.

Both endpoints serve from constants built into the API — there's no database hit, no per-user state, and no platform-specific category IDs (those aren't exposed yet). Responses are deterministic per server build.

> **Auth gap**: these endpoints were originally specced as no-auth open data. In the current build the v1 plugin attaches `patAuthMiddleware` to **every** `/api/v1/*` route via an `onRequest` hook, so they require a valid PAT just like the rest of the surface. No scope is required — any PAT works. Plan to call with auth until the no-auth carve-out ships; until then, an unauthenticated call returns `401 missing_authorization`.

## List categories

```
GET /api/v1/categories
```

Returns Crossly's two-level category tree: `main` (10 top-level buckets) plus `sub` (a map of main → array of subcategories). Keep this list small and platform-agnostic — per-platform category IDs are normalized into these at listing time.

```bash
curl -sS https://crossly.net/api/v1/categories \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "main": [
    "Tops",
    "Bottoms",
    "Dresses",
    "Outerwear",
    "Shoes",
    "Accessories",
    "Bags",
    "Electronics",
    "Home",
    "Other"
  ],
  "sub": {
    "Tops": ["T-Shirts", "Blouses", "Sweaters", "Hoodies", "Tank Tops", "Shirts"],
    "Bottoms": ["Jeans", "Pants", "Shorts", "Skirts", "Leggings"],
    "Dresses": ["Mini", "Midi", "Maxi", "Formal", "Casual"],
    "Outerwear": ["Jackets", "Coats", "Vests", "Blazers"],
    "Shoes": ["Sneakers", "Boots", "Heels", "Flats", "Sandals"],
    "Accessories": ["Hats", "Belts", "Scarves", "Jewelry", "Sunglasses", "Watches"],
    "Bags": ["Handbags", "Backpacks", "Wallets", "Totes", "Clutches"],
    "Electronics": ["Phones", "Laptops", "Audio", "Cameras", "Gaming", "Wearables"],
    "Home": ["Decor", "Kitchen", "Bedding", "Furniture", "Storage"],
    "Other": ["Misc"]
  }
}
```

Use the strings as-is when constructing `inventoryItem.category`:

```json
{ "main": "Tops", "sub": "T-Shirts", "sub2": "Vintage" }
```

`sub2` is a third optional level your UI can carry — Crossly doesn't constrain it. It's stored as free text on inventory and passed through to platforms that accept extra category metadata.

## Search brands

```
GET /api/v1/brands?search=<query>
```

The brand list is ~900 entries, alphabetized. Without `search`, the endpoint returns the first 50 entries (alphabetical) — this is a hint, not a "top 50". With `search`, it returns up to 50 brands whose name contains the query case-insensitively.

| Param | Notes |
| --- | --- |
| `search` | Optional substring filter, case-insensitive. Omit to get the first 50 alphabetically. |

There's no pagination — if you need the full list, cache the list client-side or call the endpoint with progressively narrower prefixes (`a`, `b`, ...).

```bash
curl -sS "https://crossly.net/api/v1/brands?search=levi" \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "brands": [
    "Levi's",
    "Levi's Made & Crafted",
    "Levi's Premium",
    "Levi's Silvertab",
    "Levi's Vintage Clothing"
  ]
}
```

Without `search`:

```bash
curl -sS https://crossly.net/api/v1/brands \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "brands": [
    "7 For All Mankind",
    "A Bathing Ape",
    "A.P.C.",
    "Abercrombie & Fitch",
    "Acne Studios",
    "Adidas"
  ]
}
```

Brand names round-trip exactly. If your form lets users pick a brand not on the list, store the free-text value on `inventoryItem.brand` — none of the write endpoints enforce membership in the canonical list. The list exists to give typeahead a stable corpus, not as a constraint.

## Caching

Both endpoints serve build-time constants and never reflect per-user state, so they're trivially cacheable. The handlers don't currently send `Cache-Control` headers — until they do, treat them as cache-friendly at the client/proxy layer:

| Suggested layer | TTL |
| --- | --- |
| Browser / fetch cache | `max-age=3600` (1h) |
| CDN | a few hours |
| In-app memo on a long-lived client | Lifetime of the process |

A new build can drop or rename a category or a brand. If you cache aggressively, treat a 404 on `inventoryItem.category.main` validation against your cached list as a signal to refresh.

## SDK

```ts
import { createClient } from '@crossly/sdk';
const crossly = createClient({ pat: process.env.CROSSLY_PAT! });

// Categories — typically loaded once at app startup.
const { main, sub } = await crossly.reference.categories() as {
  main: string[];
  sub: Record<string, string[]>;
};

// Brand typeahead.
const { brands } = await crossly.reference.brands({ search: 'levi' }) as {
  brands: string[];
};
console.log(brands); // ["Levi's", "Levi's Made & Crafted", ...]
```

## Why two endpoints, not one

Categories are small enough to ship in one round trip. Brands are not — the full list is ~25 KB serialized. Splitting them lets you load the category tree eagerly on form mount and lazy-load brand suggestions as the user types. The 50-result cap on `/v1/brands` keeps responses fast even for ambiguous queries (`a` matches ~80 brands; the cap ensures the response is still bounded).

## Related

- [Inventory](https://crossly.net/docs/api-inventory) — the destination for the `category` and `brand` fields these endpoints help you populate
- [Listings](https://crossly.net/docs/api-listings) — per-platform overrides if a single listing needs a different category on one marketplace
- [Listing templates](https://crossly.net/guides/listing-templates) — the `{{brand}}` placeholder pulls from the same field
- [SDK](https://crossly.net/docs/api-sdk) — `crossly.reference.*` namespace

---

<sub>Source: [https://crossly.net/docs/api-reference-data](https://crossly.net/docs/api-reference-data). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
