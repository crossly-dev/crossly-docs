<!-- Synced from https://crossly.net/docs/ref-imports.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Imports

> Read this page on crossly.net: **[crossly.net/docs/ref-imports](https://crossly.net/docs/ref-imports)**, the always-current version.

Endpoints in Imports.

- [List bulk-import jobs.](https://crossly.net/docs/ref-listimports) — GET /v1/imports
- [Start a bulk-import job for an existing platform connection.](https://crossly.net/docs/ref-createimport) — POST /v1/imports
- [Get one import job.](https://crossly.net/docs/ref-getimport) — GET /v1/imports/{id}
- [Which sites (eBay marketplaces) an account's listings are on, with counts — to choose what an import brings in.](https://crossly.net/docs/ref-getimportsite) — GET /v1/imports/sites
- [Import a CSV exported from Vendoo, List Perfectly, Crosslist, Nifty or PrimeLister. Each row is will_create / will_merge (SKU on file) / already_in (its marketplace link is already one of your listings) / over_limit / problem; marketplace links become already-listed records, never relists. Pass dryRun to preview.](https://crossly.net/docs/ref-createimportcompetitor) — POST /v1/imports/competitor

---

<sub>Source: [https://crossly.net/docs/ref-imports](https://crossly.net/docs/ref-imports). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
