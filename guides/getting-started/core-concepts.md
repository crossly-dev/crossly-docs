<!-- Synced from https://crossly.net/guides/core-concepts.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Core concepts

> Read this page on crossly.net: **[crossly.net/guides/core-concepts](https://crossly.net/guides/core-concepts)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Crossly's data model has four nouns. Internalize them and everything else — automation rules, returns, analytics, the MCP tools — slots in without surprise.

## The four nouns

| Noun | What it is | DB table |
| --- | --- | --- |
| **Inventory item** | A physical thing you own. One pair of Nike Air Max 90s, size 10. | `inventory_items` |
| **Listing** | A reusable description + photos + price. The template you'd publish from. | `listings` |
| **Platform listing** | An actual live post on one marketplace, with that marketplace's own ID. | `platform_listings` |
| **Sale / order** | A buyer bought something. Sale = the money event; order = the fulfillment side. | `sales`, `orders` |

The shape of the relationships:

```
inventory_item ──┬── listing ─── platform_listing (eBay)
                 │            ─── platform_listing (Poshmark)
                 │            ─── platform_listing (Mercari)
                 └── platform_listing (direct — listings table is optional)
```

A single inventory item is usually attached to one listing, which fans out to several platform listings. Crossly tolerates an inventory item being directly attached to platform listings without a parent listing — useful for imports — but the default UI always creates the listing row.

## Why split inventory and listings

The clean way to think about it: **inventory is what you own; listings are what you sell**. You can change a listing's title and description without touching the physical-item record. You can have two different listings for the same inventory item — say, a holiday-themed listing in December and a regular one the rest of the year — without doubling up your inventory count.

The split also makes "list once, sell anywhere" mechanically meaningful. When a Poshmark buyer purchases your Air Max 90s:

1. The Poshmark `platform_listing` row flips to `sold`
2. The parent `listing` row flips to `sold`
3. The `inventory_item.quantityAvailable` decrements from 1 to 0
4. Every _other_ active `platform_listing` pointing to the same inventory item (the eBay one, the Mercari one) gets a delist job

The cascade walks via `inventoryItemId`, not via `listingId`. That matters when the same inventory item is reachable from multiple listings — all of them participate in the cascade.

## Quantities

`inventoryItems.quantity` is the total you've ever held. `inventoryItems.quantityAvailable` is what's left unsold. The cascade decrements `quantityAvailable` by 1 per sale. When it hits 0 the item's `status` flips from `active` to `sold_out`.

You can hold multi-quantity inventory (e.g. 10 identical t-shirts). Each sale decrements by 1 but doesn't trigger the delist cascade until `quantityAvailable` reaches 0 — running out is what stops the cascade from being premature.

Returns add quantity back. A `returns_records` row with `status='restocked'` and `restockedToInventoryItemId` set increments the target inventory item's `quantityAvailable` and flips its status back to `active` if it had been `sold_out`. See [Returns](https://crossly.net/guides/returns).

## Listings vs platform listings — the field-mapping question

Your listing has one title and one description. Each platform has different rules: eBay caps titles at 80 characters, Poshmark wants brand in a dedicated enum field, Etsy requires `taxonomy_id` (their own category tree), Depop wants hashtags in the body.

Crossly's [crossposting layer](https://crossly.net/guides/crossposting) does the translation on publish. You can override any field per platform via `platforms_overrides` on the listing — e.g. set a shorter eBay title without touching the canonical listing title.

The platform's own listing ID lives on `platform_listings.platformListingId` (string, because eBay uses 12-digit numerics, Poshmark uses 24-char hex, Etsy uses 10-digit ints). Crossly never invents IDs — every `platform_listing` row carries whatever the marketplace returned.

## Orders and sales — the money split

A `sale` is the canonical record that money moved. A `order` is the operational record of "I owe this buyer a package." They're 1:1 in nearly every case — the split exists because:

- Sales feed bookkeeping. Schedule C exports read from `sales`, including `salePrice`, `platformFee`, `costOfGoods`, `netProfit`.
- Orders feed fulfillment. Shipping labels, tracking submission, packing slips, dispute handling, refund tracking, return workflow all live on `orders`. Labels bought through Crossly Shipping are recorded on the order too (see [Orders and shipping](https://crossly.net/guides/orders-and-shipping)).

When a sale is detected, Crossly writes both rows transactionally and back-links them. From there:

- `orders.status` walks through `needs_fulfillment → label_purchased → shipped → in_transit → delivered → completed` (with `disputed` and `refunded` as branches)
- `sales` is mostly immutable except for `costOfGoods` and `netProfit`, which back-fill as you record returns or refunds

## Connections vs accounts

`platform_connections` holds OAuth credentials for API platforms (eBay refresh token, Shopify shop URL, etc.). `user_platform_accounts` holds the cookie-jar + assigned proxy for cookie platforms — and supports multiple accounts per platform per user (your plan includes 1 per marketplace, 3 on Pro, 5 on Business and 10 on Scale; on a paid plan you can add extras at $5 a month each, up to 20 on one marketplace). The `integrationType` column on `platform_connections` is `api` or `cookie` and decides which route the dispatcher takes.

You can disconnect a platform without losing your historical sales — the `platform_listings` and `sales` rows reference the platform by string id (`'ebay'`, `'poshmark'`), not by a connection foreign key. Reconnect later and Crossly resumes where it left off.

## What to read next

- [Inventory model](https://crossly.net/guides/inventory-model) — quantities, SKUs, photos, COGS
- [Creating listings](https://crossly.net/guides/creating-listings) — the listing template idea in practice
- [Sale detection](https://crossly.net/guides/sale-detection) — the three-channel cascade in detail

---

<sub>Source: [https://crossly.net/guides/core-concepts](https://crossly.net/guides/core-concepts). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
