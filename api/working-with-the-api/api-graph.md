<!-- Synced from https://crossly.net/docs/api-graph.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The Crossly graph

> Read this page on crossly.net: **[crossly.net/docs/api-graph](https://crossly.net/docs/api-graph)**, the always-current version.

Crossly is one platform: the marketplace, storefronts, the Hub, cards, Crossly World and wallets share the same records. This page maps the 11 main resources and the 41 ways they reference each other in the API. It is derived from the OpenAPI schemas, not drawn by hand, and regenerated with the reference on every API change, so a new connection appears here the day it ships.

## Resources

| Resource | What it is | Operations | Mostly under |
| --- | --- | --- | --- |
| **Listings** | One product offered on one or many marketplaces. | 79 | Listings, Buyer, App-managed listings, Automation |
| **Items** | Inventory: the physical things a seller holds. | 75 | Inventory, Production, Buyer Catalog, RestockPrompts |
| **Storefronts** | A seller’s own shop, embeds and stalls. | 37 | Storefront, Drops, Brand drops, Stalls |
| **Orders** | Sales, orders, returns and shipments. | 96 | Orders, Buyer, Customers, Returns |
| **Market catalogue** | Canonical products, variants and the order book. | 58 | Buyer, Reference, Buyer Catalog, Taxonomy |
| **Cards** | Crossly TCG cards, decks, matches and grading. | 62 | TCG, TCG creators, Grading, Breaks |
| **COSM items** | Digital cosmetics and their designs. | 40 | COSM |
| **Crossly World & Carnival** | Rooms, homes, streets and live events in Crossly World, and games on Crossly Carnival. | 612 | World, Worlds, Inventory, Worlds data |
| **Wallets** | Crossly wallet, CBX rewards, Web3 and NFTs, payouts. | 200 | Web3, CBX, DAO, Payout |
| **Vault Markets** | Vaulted units, positions, loans and stakes. | 713 | Vault Markets, Buyer, Orders, Listings |
| **Accounts** | Identity, connected marketplaces, teams and tokens. | 68 | Accounts, Account, Templates, Team |

## Connections

Strongest first. **Operations** is how many operations under one resource carry the other's id; **Through** is the id fields that make the link.

| Connects | Operations | Through | For example |
| --- | --- | --- | --- |
| Accounts ↔ Crossly World & Carnival | 77 | `accountId`, `buyerUserId`, `grantId`, `ownerUserId`, `sellerUserId`, `userId` | `POST /v1/spatial/scenes`, `GET /v1/homes/mine` |
| Accounts ↔ Vault Markets | 69 | `accountId`, `memberId`, `ownerUserId`, `sellerUserId`, `userId` | `GET /v1/rentals/offers`, `PUT /v1/rentals/offers/{platformListingId}` |
| Orders ↔ Vault Markets | 61 | `entryOrderId`, `orderId`, `unitId` | `GET /v1/orders/{id}/units`, `GET /v1/orders/{id}/evidence` |
| Market catalogue ↔ Vault Markets | 51 | `askId`, `bidId`, `skuId`, `variantId` | `POST /v1/vault-markets/loans/{id}/units/{vaultItemId}/sell`, `GET /v1/vault-markets/advances/quote` |
| Items ↔ Crossly World & Carnival | 27 | `inventoryItemId`, `inventoryUnitId`, `itemId` | `GET /v1/spatial/public/{slug}`, `GET /v1/spatial/public/{slug}/offers` |
| COSM items ↔ Crossly World & Carnival | 19 | `cosmeticId`, `designId` | `GET /v1/world/avatar/loadout`, `GET /v1/world/avatar/loadout/{userId}` |
| Items ↔ Vault Markets | 17 | `inventoryItemId`, `unitId` | `GET /v1/production/drops`, `GET /v1/production/earnings` |
| Listings ↔ Crossly World & Carnival | 16 | `listingId`, `platformListingId` | `GET /v1/streets/{slug}/stalls`, `GET /v1/spatial/party/wishlist` |
| Cards ↔ Vault Markets | 14 | `submissionId` | `GET /v1/vault-markets/grading`, `POST /v1/vault-markets/grading` |
| Market catalogue ↔ Crossly World & Carnival | 14 | `marketSkuId`, `marketVariantId`, `skuId`, `variantId` | `GET /v1/spatial/scenes/{id}`, `GET /v1/world/skus/{skuId}/cheapest` |
| Accounts ↔ Orders | 13 | `userId` | `GET /v1/orders`, `GET /v1/orders/{id}` |
| Listings ↔ Vault Markets | 13 | `listingId`, `platformListingId` | `GET /v1/rentals`, `GET /v1/rentals/offers` |
| Items ↔ Wallets | 12 | `inventoryItemId`, `itemId`, `merchantId` | `GET /v1/production/candidates`, `GET /v1/production/designs/{cosmeticId}/prefs` |
| Storefronts ↔ Vault Markets | 12 | `storefrontId` | `GET /v1/rentals/offers`, `PUT /v1/rentals/offers/{platformListingId}` |
| Vault Markets ↔ Crossly World & Carnival | 12 | `featuredStreamId`, `liveStreamId`, `portfolioId`, `roomId`, `tradeId`, `unitId`, `vaultItemId` | `GET /v1/spatial/public/{slug}`, `GET /v1/spatial/scenes/{id}` |
| Items ↔ Orders | 11 | `inventoryItemId`, `orderId`, `restockedToInventoryItemId`, `saleId`, `web3OrderId` | `GET /v1/inventory/{id}`, `GET /v1/inventory/{id}/activity` |
| Accounts ↔ Storefronts | 10 | `buyerUserId`, `sellerUserId`, `userId` | `GET /v1/loyalty/members`, `GET /v1/storefront/sections` |
| Cards ↔ Crossly World & Carnival | 10 | `breakId`, `gameId`, `hostId`, `streamId` | `GET /v1/games/breaks/upcoming`, `GET /v1/breaks/{id}` |
| Items ↔ Listings | 10 | `inventoryItemId`, `listingId`, `platformListingId` | `GET /v1/inventory/{id}`, `GET /v1/listings/{id}` |
| Listings ↔ Orders | 10 | `listingId`, `platformListingId`, `platformOrderId`, `saleId`, `web3OrderId` | `GET /v1/listings/{id}`, `GET /v1/orders` |
| Wallets ↔ Crossly World & Carnival | 10 | `campaignId`, `subjectId`, `tokenId` | `GET /v1/world/cosm/balance`, `GET /v1/world/avatar/nft-badge` |
| Accounts ↔ Listings | 9 | `buyerUserId`, `sellerUserId`, `userId` | `GET /v1/listings`, `GET /v1/listings/{id}` |
| COSM items ↔ Items | 9 | `cosmeticId` | `GET /v1/production/runs`, `GET /v1/production/candidates` |
| Orders ↔ Crossly World & Carnival | 9 | `orderId`, `receiptId`, `streamId` | `GET /v1/world/avatar/closet`, `GET /v1/live-shipments` |
| Accounts ↔ Items | 8 | `creatorUserId`, `userId` | `GET /v1/inventory`, `GET /v1/inventory/{id}` |
| Accounts ↔ Wallets | 8 | `accountId`, `appId`, `buyerUserId`, `grantId`, `sellerUserId`, `userId` | `GET /v1/payout/connect`, `GET /v1/payout/wallet` |
| Storefronts ↔ Crossly World & Carnival | 8 | `bookingId`, `shopId`, `storefrontId` | `POST /v1/spatial/scenes`, `GET /v1/streets/{slug}/stalls` |
| Accounts ↔ Cards | 7 | `creatorUserId`, `userId` | `GET /v1/tcg/{game}/me`, `POST /v1/tcg/{game}/decks` |
| Items ↔ Market catalogue | 7 | `boundMarketSkuId`, `marketSkuId`, `marketVariantId`, `variantId` | `GET /v1/inventory`, `GET /v1/inventory/{id}/catalog-matches` |
| Listings ↔ Storefronts | 7 | `listingId`, `platformListingId`, `storefrontId` | `GET /v1/listings/{id}`, `GET /v1/drops/{id}` |
| COSM items ↔ Wallets | 5 | `cosmeticId`, `merchantId`, `subjectId` | `GET /v1/nft-market/listings`, `POST /v1/nft-market/listings` |
| COSM items ↔ Listings | 4 | `listingId`, `platformListingId` | `GET /v1/cosm/auction`, `POST /v1/cosm/auction` |
| Orders ↔ Storefronts | 4 | `storefrontId` | `GET /v1/orders`, `GET /v1/orders/{id}` |
| Accounts ↔ Market catalogue | 3 | `buyerUserId`, `sellerUserId`, `userId` | `GET /v1/comp-watchlists`, `POST /v1/comp-watchlists` |
| Cards ↔ Items | 3 | `inventoryItemId` | `GET /v1/grading/submissions`, `GET /v1/grading/worth/{inventoryItemId}` |
| Listings ↔ Market catalogue | 3 | `categoryId`, `marketSkuId`, `platformListingId` | `GET /v1/pricing/sold-comps`, `POST /v1/listings/{id}/import-by-url` |
| Cards ↔ COSM items | 1 | `designId` | `GET /v1/tcg/creator/games/{id}/shelf` |
| Cards ↔ Orders | 1 | `orderId` | `GET /v1/breaks/{id}` |
| Items ↔ Storefronts | 1 | `storefrontId` | `GET /v1/inventory/{id}` |
| Storefronts ↔ Wallets | 1 | `storefrontId` | `POST /v1/web3/orders` |
| Vault Markets ↔ Wallets | 1 | `stakeId` | `POST /v1/cbx/subjects/{subjectId}/stake` |

## How it is built

Each operation belongs to the resource its path lives under (`/v1/listings/…` is Listings). Its request body and its 200/201 response are walked through every `$ref`; any id field naming another resource (`inventoryItemId`, `cosmeticId`, `sceneId`, `walletId`…) is a connection. A connection's weight is the number of operations that carry it.

Find the operations behind a connection in the [Seller API reference](https://crossly.net/docs/ref-crossly-seller-api) or the [buyer reference](https://crossly.net/shop/docs/ref-crossly-buyer-api).

---

<sub>Source: [https://crossly.net/docs/api-graph](https://crossly.net/docs/api-graph). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
