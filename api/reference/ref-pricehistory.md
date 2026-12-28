<!-- Synced from https://crossly.net/docs/ref-pricehistory.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# PriceHistory

> Read this page on crossly.net: **[crossly.net/docs/ref-pricehistory](https://crossly.net/docs/ref-pricehistory)**, the always-current version.

Endpoints in PriceHistory.

- [Price history of one item: retail, resale asking and resale sold series with stats.](https://crossly.net/docs/ref-getpricehistory) — GET /v1/price-history
- [Your price watchlist (up to 200 items) with the current price, 30-day average, lows and rule count.](https://crossly.net/docs/ref-listpricewatches) — GET /v1/price-watches
- [Watch an item: track its price and optionally set a target price and a note.](https://crossly.net/docs/ref-createpricewatch) — POST /v1/price-watches
- [The alert rules on one of your price watches (up to 5 per watch).](https://crossly.net/docs/ref-listpricewatchrules) — GET /v1/price-watches/{id}/rules
- [Add an alert rule to a watch (price at or below / above, % drop, back in stock, out of stock, profit).](https://crossly.net/docs/ref-createpricewatchrule) — POST /v1/price-watches/{id}/rules
- [Open "is this the same item?" suggestions for products on your watchlist, awaiting your decision.](https://crossly.net/docs/ref-listpricematches) — GET /v1/price-matches
- [Stop watching an item. Its alert rules go with it; the price history itself stays.](https://crossly.net/docs/ref-deletepricewatch) — DELETE /v1/price-watches/{id}
- [Change a watch's target price and/or note (null clears one).](https://crossly.net/docs/ref-updatepricewatch) — PATCH /v1/price-watches/{id}
- [Delete an alert rule.](https://crossly.net/docs/ref-deletepricealertrule) — DELETE /v1/price-alert-rules/{ruleId}
- [Change an alert rule, or switch it off with `active: false`. The whole rule is re-validated.](https://crossly.net/docs/ref-updatepricealertrule) — PATCH /v1/price-alert-rules/{ruleId}
- [Answer a "same item?" suggestion: confirm merges the two products' histories, reject drops it.](https://crossly.net/docs/ref-createpricematch) — POST /v1/price-matches/{id}
- [Deals feed: products whose retail price just dropped against the prior window average.](https://crossly.net/docs/ref-listpricedeals) — GET /v1/price-deals
- [Product finder: search the shared price catalog by title, brand, model or barcode.](https://crossly.net/docs/ref-listpriceproducts) — GET /v1/price-products
- [Compare up to 4 products: best-retail series on one shared day axis plus current / lowest / average.](https://crossly.net/docs/ref-getpricecompare) — GET /v1/price-compare
- [Typed price series, metric series and Keepa-style stats for one product.](https://crossly.net/docs/ref-getpricehistorydepth) — GET /v1/price-history/depth
- [Current offers for a product: sellers by condition and fulfilment, buy box flagged.](https://crossly.net/docs/ref-getpricehistoryoffer) — GET /v1/price-history/offers
- [Canonical product facts merged across stores, with the source of each field.](https://crossly.net/docs/ref-getpricehistoryfact) — GET /v1/price-history/facts
- [A public marketplace seller: name, rating and how many products it offers.](https://crossly.net/docs/ref-getpricehistoryseller) — GET /v1/price-history/sellers/{source}/{key}
- [Where a seller offers products: current price, first and last seen. Paged.](https://crossly.net/docs/ref-listpricehistorysellerproducts) — GET /v1/price-history/sellers/{source}/{key}/products
- [Search and rank brands seen on store list pages.](https://crossly.net/docs/ref-listpricehistorybrands) — GET /v1/price-history/brands
- [One brand: products with current price, price distribution, stores, rating, product-count trend.](https://crossly.net/docs/ref-getpricehistorybrand) — GET /v1/price-history/brands/{key}
- [The category tree per store, with the ranked lists (bestsellers, new_releases, movers) seen per node.](https://crossly.net/docs/ref-getpricehistorycategory) — GET /v1/price-history/categories
- [Latest best-sellers / new-releases / movers snapshot of a category, with position changes.](https://crossly.net/docs/ref-getpricehistorycategorybykey) — GET /v1/price-history/categories/{source}/{key}
- [A seller storefront: latest catalog snapshot, product-count and rating history.](https://crossly.net/docs/ref-getpricehistorysellerstorefront) — GET /v1/price-history/sellers/{source}/{key}/storefront
- [A product's position history in every best-seller / new-release / movers list it appeared in.](https://crossly.net/docs/ref-getpricehistorycategoryrank) — GET /v1/price-history/category-ranks
- [A listing-ready draft for a barcode, brand + MPN or store product link.](https://crossly.net/docs/ref-getpricehistoryfactlookup) — GET /v1/price-history/facts/lookup
- [Export the depth data of your watched products as CSV or NDJSON.](https://crossly.net/docs/ref-getpricelistexportdepth) — GET /v1/price-lists/export-depth
- [Price field catalog: what is tracked per store.](https://crossly.net/docs/ref-listpricestorefields) — GET /v1/price-store-fields
- [Your price watch lists (up to 20) with the ids of the watches in each.](https://crossly.net/docs/ref-listpricelists) — GET /v1/price-lists
- [Create a watch list (a named group of your watches).](https://crossly.net/docs/ref-createpricelist) — POST /v1/price-lists
- [Export your watchlist as CSV: current price, target, 30-day low and more per watch.](https://crossly.net/docs/ref-getpricelistexport) — GET /v1/price-lists/export
- [Delete a watch list (its watches stay watched).](https://crossly.net/docs/ref-deletepricelist) — DELETE /v1/price-lists/{id}
- [Rename a watch list.](https://crossly.net/docs/ref-updatepricelist) — PATCH /v1/price-lists/{id}
- [Put watches in a list.](https://crossly.net/docs/ref-createpricelistwatch) — POST /v1/price-lists/{id}/watches
- [Take a watch out of a list.](https://crossly.net/docs/ref-deletepricelistwatch) — DELETE /v1/price-lists/{id}/watches/{watchId}
- [Watch many items at once from pasted barcodes, product keys or store links (up to 100).](https://crossly.net/docs/ref-createpricelistimport) — POST /v1/price-lists/import

---

<sub>Source: [https://crossly.net/docs/ref-pricehistory](https://crossly.net/docs/ref-pricehistory). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
