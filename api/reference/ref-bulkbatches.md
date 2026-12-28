<!-- Synced from https://crossly.net/docs/ref-bulkbatches.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# BulkBatches

> Read this page on crossly.net: **[crossly.net/docs/ref-bulkbatches](https://crossly.net/docs/ref-bulkbatches)**, the always-current version.

Endpoints in BulkBatches.

- [List recent bulk list batches, newest first.](https://crossly.net/docs/ref-listbulkbatches) — GET /v1/bulk-batches
- [Open an empty capture batch for a preset.](https://crossly.net/docs/ref-createbulkbatch) — POST /v1/bulk-batches
- [Get one bulk batch with its items (capture order) and matched catalog rows.](https://crossly.net/docs/ref-getbulkbatch) — GET /v1/bulk-batches/{id}
- [Discard a batch (listings it produced stay).](https://crossly.net/docs/ref-deletebulkbatch) — DELETE /v1/bulk-batches/{id}
- [Change batch settings, or set stage "identify" when capture is done.](https://crossly.net/docs/ref-updatebulkbatch) — PATCH /v1/bulk-batches/{id}
- [Append one item (every photo of it, primary first).](https://crossly.net/docs/ref-createbulkbatchitem) — POST /v1/bulk-batches/{id}/items
- [Identify items: match to Crossly Market, Magic List, or auto (by preset). Runs in the background.](https://crossly.net/docs/ref-createbulkbatchidentify) — POST /v1/bulk-batches/{id}/identify
- [Remove one unpublished item.](https://crossly.net/docs/ref-deletebulkbatchitem) — DELETE /v1/bulk-batches/items/{id}
- [Correct one item (match, title, price, photos…).](https://crossly.net/docs/ref-updatebulkbatchitem) — PATCH /v1/bulk-batches/items/{id}
- [Set price/quantity/condition/status on many items.](https://crossly.net/docs/ref-createbulkbatchitembulk) — POST /v1/bulk-batches/{id}/items/bulk
- [Publish reviewed items: drafts only (default) or live on destinations; adds quantity to an existing matching listing.](https://crossly.net/docs/ref-createbulkbatchpublish) — POST /v1/bulk-batches/{id}/publish

---

<sub>Source: [https://crossly.net/docs/ref-bulkbatches](https://crossly.net/docs/ref-bulkbatches). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
