<!-- Synced from https://crossly.net/docs/ref-productsets.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# ProductSets

> Read this page on crossly.net: **[crossly.net/docs/ref-productsets](https://crossly.net/docs/ref-productsets)**, the always-current version.

Endpoints in ProductSets.

- [List your saved product sets with their live member counts.](https://crossly.net/docs/ref-listproductsets) — GET /v1/product-sets
- [Create a product set (filters, explicit picks, or both).](https://crossly.net/docs/ref-createproductset) — POST /v1/product-sets
- [Get one product set (its filters and pick counts).](https://crossly.net/docs/ref-getproductset) — GET /v1/product-sets/{id}
- [Delete a product set (its id is also dropped from any channel exclusion lists).](https://crossly.net/docs/ref-deleteproductset) — DELETE /v1/product-sets/{id}
- [Update a set: rename, description, or replace its filters.](https://crossly.net/docs/ref-updateproductset) — PATCH /v1/product-sets/{id}
- [Evaluate a set now and return a page of its member listings.](https://crossly.net/docs/ref-listproductsetmembers) — GET /v1/product-sets/{id}/members
- [Add / exclude / remove explicit picks for a set.](https://crossly.net/docs/ref-createproductsetmember) — POST /v1/product-sets/{id}/members
- [Run a bulk action (delist / relist / check-status) against the set's current members.](https://crossly.net/docs/ref-createproductsetbulk) — POST /v1/product-sets/{id}/bulk

---

<sub>Source: [https://crossly.net/docs/ref-productsets](https://crossly.net/docs/ref-productsets). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
