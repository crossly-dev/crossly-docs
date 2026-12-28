<!-- Synced from https://crossly.net/docs/api-graph.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The Crossly graph

> Read this page on crossly.net: **[crossly.net/docs/api-graph](https://crossly.net/docs/api-graph)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

Crossly is one platform: the marketplace, storefronts, the Hub, cards, Crossly World and wallets share the same records. This page maps the 11 main resources and the 43 ways they reference each other in the API. It is derived from the OpenAPI schemas, not drawn by hand, and regenerated with the reference on every API change, so a new connection appears here the day it ships.

## Resources

| Resource | What it is | Operations | Mostly under |
| --- | --- | --- | --- |
| **Listings** | One product offered on one or many marketplaces. | 134 | Listings, Buyer, App-managed listings, Automation |
| **Items** | Inventory: the physical things a seller holds. | 108 | Inventory, Production, Listings, Buyer Catalog |
| **Storefronts** | A seller’s own shop, embeds and stalls. | 125 | Storefront, Customers, Drops, Stalls |
| **Orders** | Sales, orders, returns and shipments. | 135 | Orders, Buyer, Returns, Customers |
| **Market catalogue** | Canonical products, variants and the order book. | 59 | Buyer, Reference, Buyer Catalog, Taxonomy |
| **Cards** | Crossly TCG cards, decks, matches and grading. | 63 | TCG, TCG creators, Grading, Breaks |
| **COSM items** | Digital cosmetics and their designs. | 40 | COSM |
| **Crossly World & Carnival** | Rooms, homes, streets and live events in Crossly World, and games on Crossly Carnival. | 733 | World, Worlds, Inventory, Worlds data |
| **Wallets** | Crossly wallet, CBX rewards, Web3 and NFTs, payouts. | 218 | Web3, CBX, DAO, Payout |
| **Vault Markets** | Vaulted units, positions, loans and stakes. | 757 | Vault Markets, Buyer, Orders, Grading |
| **Accounts** | Identity, connected marketplaces, teams and tokens. | 122 | Accounts, Team, Account, Templates |

## Connections

Strongest first. **Operations** is how many operations under one resource carry the other's id; **Through** is the id fields that make the link.

| Connects | Operations | Through | For example |
| --- | --- | --- | --- |
| Accounts ↔ Crossly World & Carnival | 99 | `accountId`, `buyerUserId`, `grantId`, `ownerUserId`, `sellerUserId`, `userId` | `POST /v1/spatial/scenes`, `GET /v1/homes/mine` |
| Orders ↔ Vault Markets | 82 | `entryOrderId`, `orderId`, `shipmentId`, `unitId` | `GET /v1/orders/{id}/units`, `GET /v1/orders/{id}/evidence` |
| Accounts ↔ Vault Markets | 75 | `accountId`, `memberId`, `ownerUserId`, `sellerUserId`, `userId` | `GET /v1/rentals/offers`, `PUT /v1/rentals/offers/{platformListingId}` |
| Market catalogue ↔ Vault Markets | 51 | `askId`, `bidId`, `skuId`, `variantId` | `POST /v1/vault-markets/loans/{id}/units/{vaultItemId}/sell`, `GET /v1/vault-markets/advances/quote` |
| Accounts ↔ Storefronts | 47 | `buyerUserId`, `grantId`, `memberId`, `sellerUserId`, `storefrontId`, `userId` | `PATCH /v1/account/notification-preferences`, `GET /v1/billing/usage` |
| Items ↔ Vault Markets | 33 | `inventoryItemId`, `unitId` | `GET /v1/inventory/{id}/holds`, `GET /v1/inventory/stock-counts/{id}` |
| Storefronts ↔ Crossly World & Carnival | 30 | `bookingId`, `dropId`, `liveStreamId`, `shopId`, `storefrontId` | `POST /v1/spatial/scenes`, `GET /v1/streets/{slug}/stalls` |
| Items ↔ Crossly World & Carnival | 29 | `inventoryItemId`, `inventoryUnitId`, `itemId` | `GET /v1/spatial/public/{slug}`, `GET /v1/spatial/public/{slug}/offers` |
| Listings ↔ Crossly World & Carnival | 26 | `listingId`, `platformListingId` | `GET /v1/streets/{slug}/stalls`, `GET /v1/spatial/party/wishlist` |
| Listings ↔ Vault Markets | 25 | `listingId`, `platformListingId` | `GET /v1/rentals`, `GET /v1/rentals/offers` |
| Items ↔ Listings | 22 | `inventoryItemId`, `itemId`, `listingId`, `platformListingId` | `GET /v1/inventory/{id}`, `GET /v1/listings/issues/{key}/ebay-variations` |
| Listings ↔ Storefronts | 22 | `listingId`, `platformListingId`, `storefrontId` | `GET /v1/listings`, `POST /v1/listings` |
| COSM items ↔ Wallets | 20 | `cosmeticId`, `merchantId`, `subjectId` | `GET /v1/nft-market/listings`, `POST /v1/nft-market/listings` |
| COSM items ↔ Crossly World & Carnival | 20 | `cosmeticId`, `designId` | `GET /v1/games/hunts/{id}/build`, `GET /v1/world/avatar/loadout` |
| Wallets ↔ Crossly World & Carnival | 20 | `campaignId`, `paymentId`, `plotId`, `subjectId`, `tokenId` | `GET /v1/world/cosm/balance`, `GET /v1/web3/store-wallets/nfts` |
| Storefronts ↔ Vault Markets | 19 | `storefrontId` | `GET /v1/rentals/offers`, `PUT /v1/rentals/offers/{platformListingId}` |
| Accounts ↔ Wallets | 16 | `accountId`, `appId`, `buyerUserId`, `creatorUserId`, `grantId`, `ownerUserId`, `sellerUserId`, `userId` | `GET /v1/payout/connect`, `GET /v1/payout/wallet` |
| Vault Markets ↔ Crossly World & Carnival | 16 | `featuredStreamId`, `liveStreamId`, `portfolioId`, `roomId`, `tradeId`, `unitId`, `vaultItemId` | `GET /v1/spatial/public/{slug}`, `GET /v1/spatial/scenes/{id}` |
| Accounts ↔ Orders | 15 | `buyerUserId`, `orderId`, `userId` | `GET /v1/orders`, `GET /v1/orders/{id}` |
| Listings ↔ Orders | 15 | `listingId`, `orderId`, `platformListingId`, `platformOrderId`, `saleId`, `web3OrderId` | `GET /v1/listings/delist-outcomes`, `GET /v1/listings/{id}` |
| Cards ↔ Vault Markets | 14 | `submissionId` | `GET /v1/vault-markets/grading`, `POST /v1/vault-markets/grading` |
| Items ↔ Orders | 14 | `inventoryItemId`, `orderId`, `restockedToInventoryItemId`, `saleId`, `web3OrderId` | `GET /v1/inventory/{id}`, `GET /v1/inventory/{id}/activity` |
| Market catalogue ↔ Crossly World & Carnival | 14 | `marketSkuId`, `marketVariantId`, `skuId`, `variantId` | `GET /v1/spatial/scenes/{id}`, `GET /v1/world/skus/{skuId}/cheapest` |
| Items ↔ Wallets | 13 | `inventoryItemId`, `itemId`, `merchantId` | `GET /v1/production/candidates`, `GET /v1/production/designs/{cosmeticId}/prefs` |
| Cards ↔ Crossly World & Carnival | 12 | `breakId`, `gameId`, `hostId`, `streamId` | `GET /v1/games/events/{eventId}/summary`, `GET /v1/games/breaks/upcoming` |
| Items ↔ Storefronts | 12 | `inventoryItemId`, `itemId`, `storefrontId` | `GET /v1/inventory`, `GET /v1/inventory/{id}` |
| Listings ↔ Market catalogue | 11 | `categoryId`, `marketSkuId`, `platformListingId`, `variantId` | `POST /v1/listings`, `PATCH /v1/listings/{id}` |
| Orders ↔ Crossly World & Carnival | 10 | `orderId`, `receiptId`, `streamId` | `GET /v1/world/avatar/closet`, `GET /v1/live-streams/{id}/vault-fulfilment` |
| Accounts ↔ Listings | 9 | `buyerUserId`, `sellerUserId`, `userId` | `GET /v1/listings`, `GET /v1/listings/{id}` |
| COSM items ↔ Items | 9 | `cosmeticId` | `GET /v1/production/runs`, `GET /v1/production/candidates` |
| Accounts ↔ Items | 8 | `creatorUserId`, `userId` | `GET /v1/inventory`, `GET /v1/inventory/{id}` |
| Storefronts ↔ Wallets | 8 | `paymentId`, `storefrontId` | `GET /v1/stalls/mine`, `POST /v1/web3/orders` |
| Accounts ↔ Cards | 7 | `creatorUserId`, `userId` | `GET /v1/tcg/{game}/me`, `POST /v1/tcg/{game}/decks` |
| Items ↔ Market catalogue | 7 | `boundMarketSkuId`, `marketSkuId`, `marketVariantId`, `variantId` | `GET /v1/inventory`, `GET /v1/inventory/{id}/catalog-matches` |
| COSM items ↔ Listings | 5 | `listingId`, `platformListingId` | `GET /v1/cosm/auction`, `POST /v1/cosm/auction` |
| Orders ↔ Storefronts | 4 | `storefrontId` | `GET /v1/orders`, `GET /v1/orders/{id}` |
| Accounts ↔ Market catalogue | 3 | `buyerUserId`, `sellerUserId`, `userId` | `GET /v1/comp-watchlists`, `POST /v1/comp-watchlists` |
| Cards ↔ Items | 3 | `inventoryItemId` | `GET /v1/grading/submissions`, `GET /v1/grading/worth/{inventoryItemId}` |
| Market catalogue ↔ Orders | 3 | `variantId` | `GET /v1/orders`, `GET /v1/orders/{id}` |
| Accounts ↔ COSM items | 2 | `sellerUserId` | `PUT /v1/cosm/pegs`, `DELETE /v1/cosm/pegs/{listingId}` |
| Cards ↔ Orders | 2 | `orderId` | `GET /v1/grading/submissions`, `GET /v1/breaks/{id}` |
| Vault Markets ↔ Wallets | 2 | `stakeId`, `vaultItemId` | `GET /v1/web3/store-wallets/nfts`, `POST /v1/cbx/subjects/{subjectId}/stake` |
| Cards ↔ COSM items | 1 | `designId` | `GET /v1/tcg/creator/games/{id}/shelf` |

## How it is built

Each operation belongs to the resource its path lives under (`/v1/listings/…` is Listings). Its request body and its 200/201 response are walked through every `$ref`; any id field naming another resource (`inventoryItemId`, `cosmeticId`, `sceneId`, `walletId`…) is a connection. A connection's weight is the number of operations that carry it.

Find the operations behind a connection in the [Seller API reference](https://crossly.net/docs/ref-crossly-seller-api) or the [buyer reference](https://crossly.net/shop/docs/ref-crossly-buyer-api).

---

<sub>Source: [https://crossly.net/docs/api-graph](https://crossly.net/docs/api-graph). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
