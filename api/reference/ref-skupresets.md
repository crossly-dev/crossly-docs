<!-- Synced from https://crossly.net/docs/ref-skupresets.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# SkuPresets

> Read this page on crossly.net: **[crossly.net/docs/ref-skupresets](https://crossly.net/docs/ref-skupresets)**, the always-current version.

Endpoints in SkuPresets.

- [List the store's SKU presets, which one is the default, and the template new listings auto-fill their SKU from (meta.autoFill).](https://crossly.net/docs/ref-listskupresets) — GET /v1/sku-presets
- [Create a named SKU preset in the store (optionally the default).](https://crossly.net/docs/ref-createskupreset) — POST /v1/sku-presets
- [Get one SKU preset of the store.](https://crossly.net/docs/ref-getskupreset) — GET /v1/sku-presets/{id}
- [Delete a SKU preset of the store.](https://crossly.net/docs/ref-deleteskupreset) — DELETE /v1/sku-presets/{id}
- [Rename a SKU preset, change its template, or make it the store's default.](https://crossly.net/docs/ref-updateskupreset) — PATCH /v1/sku-presets/{id}
- [Generate a SKU from a saved preset (presetId) or an unsaved template, for the given listing fields (or a sample listing when fields is omitted). Nothing is written.](https://crossly.net/docs/ref-createskupresetpreview) — POST /v1/sku-presets/preview
- [Choose the store's default SKU preset, which auto-fills the SKU of new listings created without one. presetId null clears it (manual SKUs).](https://crossly.net/docs/ref-updateskupresetdefault) — PUT /v1/sku-presets/default

---

<sub>Source: [https://crossly.net/docs/ref-skupresets](https://crossly.net/docs/ref-skupresets). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
