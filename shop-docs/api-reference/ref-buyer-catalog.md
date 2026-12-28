<!-- Synced from https://crossly.net/shop/docs/ref-buyer-catalog.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Buyer Catalog

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-buyer-catalog](https://crossly.net/shop/docs/ref-buyer-catalog)**, the always-current version.

Endpoints in Buyer Catalog.

- [Search the Crossly catalogue.](https://crossly.net/shop/docs/ref-listbuyercatalogsearch) — GET /v1/buyer/catalog/search
- [One listing, in full.](https://crossly.net/shop/docs/ref-getbuyercataloglisting) — GET /v1/buyer/catalog/listings/{slug}
- [Shipping services and prices to a destination.](https://crossly.net/shop/docs/ref-getbuyercataloglistingshipping) — GET /v1/buyer/catalog/listings/{slug}/shipping
- [Is it still buyable, and at what price.](https://crossly.net/shop/docs/ref-getbuyercataloglistingavailability) — GET /v1/buyer/catalog/listings/{slug}/availability
- [Brands, categories and conditions that currently have stock.](https://crossly.net/shop/docs/ref-getbuyercatalogfacet) — GET /v1/buyer/catalog/facets
- [Display-only exchange rates (units per 1 USD).](https://crossly.net/shop/docs/ref-getbuyercatalogfx) — GET /v1/buyer/catalog/fx
- [Import duties, taxes and fees to a country (landed cost).](https://crossly.net/shop/docs/ref-getbuyerlistinglandedcost) — GET /v1/buyer/listings/{slug}/landed-cost
- [Cheapest source for an item — Crossly first, then other retailers.](https://crossly.net/shop/docs/ref-getbuyeranywhere) — GET /v1/buyer/anywhere
- [Browse the way the shop does — buying format, returns, size, color, sold items, Best Match.](https://crossly.net/shop/docs/ref-listbuyercatalogbrowse) — GET /v1/buyer/catalog/browse
- [Find a seller by shop handle or shop name.](https://crossly.net/shop/docs/ref-listbuyercatalogsellers) — GET /v1/buyer/catalog/sellers
- [What THIS listing has sold for, newest first (last 50), with the median.](https://crossly.net/shop/docs/ref-listbuyercataloglistingsoldhistory) — GET /v1/buyer/catalog/listings/{slug}/sold-history
- [Identify a physical item and find the cheapest place to buy it.](https://crossly.net/shop/docs/ref-createbuyerscan) — POST /v1/buyer/scan
- [Your scanning trips, newest first.](https://crossly.net/shop/docs/ref-listbuyerscansessions) — GET /v1/buyer/scan/sessions
- [Open a Live Shop session.](https://crossly.net/shop/docs/ref-createbuyerscansession) — POST /v1/buyer/scan/sessions
- [Close a Live Shop session.](https://crossly.net/shop/docs/ref-createbuyerscansessionend) — POST /v1/buyer/scan/sessions/{id}/end
- [One trip and everything it found.](https://crossly.net/shop/docs/ref-getbuyerscansession) — GET /v1/buyer/scan/sessions/{id}
- [Identify a held object and return a HUD-ready answer.](https://crossly.net/shop/docs/ref-createbuyeridentify) — POST /v1/buyer/identify
- [Lock on to an object the buyer is holding.](https://crossly.net/shop/docs/ref-createbuyerlockon) — POST /v1/buyer/lockons
- [Add what this frame revealed, and get the current best answer.](https://crossly.net/shop/docs/ref-createbuyerlockonobserve) — POST /v1/buyer/lockons/{id}/observe
- [The buyer picked one of the candidates.](https://crossly.net/shop/docs/ref-createbuyerlockonconfirm) — POST /v1/buyer/lockons/{id}/confirm

---

<sub>Source: [https://crossly.net/shop/docs/ref-buyer-catalog](https://crossly.net/shop/docs/ref-buyer-catalog). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
