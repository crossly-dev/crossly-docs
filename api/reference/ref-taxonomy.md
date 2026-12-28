<!-- Synced from https://crossly.net/docs/ref-taxonomy.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Taxonomy

> Read this page on crossly.net: **[crossly.net/docs/ref-taxonomy](https://crossly.net/docs/ref-taxonomy)**, the always-current version.

Endpoints in Taxonomy.

- [Search or browse Crossly's canonical categories (the ids listings take as categoryId).](https://crossly.net/docs/ref-listcategorysearch) — GET /v1/categories/search
- [One canonical category and the category it maps to on each marketplace.](https://crossly.net/docs/ref-getcategorybyid) — GET /v1/categories/{id}
- [Item specifics for a canonical category: required/optional, known values, per-marketplace names.](https://crossly.net/docs/ref-listcategoryaspects) — GET /v1/categories/{id}/aspects
- [Search eBay for Charity organisations (the charityId an eBay listing donates to).](https://crossly.net/docs/ref-listtaxonomyebaycharities) — GET /v1/taxonomy/ebay/charities
- [Categories for a platform. Default is top-level; pass `?parent=<categoryId>` to drill down one level (supported on cookie platforms whose recipe returns flat parent_id-linked rows).](https://crossly.net/docs/ref-gettaxonomycategory) — GET /v1/taxonomy/{platform}/categories
- [Direct children of a category node.](https://crossly.net/docs/ref-gettaxonomycategorychildren) — GET /v1/taxonomy/{platform}/categories/{id}/children
- [Item-specific aspects (eBay) / properties (Etsy) / hard-coded enums (cookie platforms) for a category.](https://crossly.net/docs/ref-gettaxonomycategoryaspect) — GET /v1/taxonomy/{platform}/categories/{id}/aspects
- [Reverse lookup — suggest categories matching a search phrase: eBay live; Poshmark, Mercari, Depop, Grailed, Vinted, Whatnot, Vestiaire, OfferUp, Facebook and Curtsy over their harvested trees. Etsy answers an empty list (browse its tree instead).](https://crossly.net/docs/ref-listtaxonomysuggest) — GET /v1/taxonomy/{platform}/suggest
- [Normalized field schema the seller needs to fill before crossposting to this platform. Combines master fields (title/description/price/condition) with platform-specific overrides.](https://crossly.net/docs/ref-gettaxonomyrequiredfield) — GET /v1/taxonomy/{platform}/required-fields

---

<sub>Source: [https://crossly.net/docs/ref-taxonomy](https://crossly.net/docs/ref-taxonomy). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
