<!-- Synced from https://crossly.net/docs/ref-customdata.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# CustomData

> Read this page on crossly.net: **[crossly.net/docs/ref-customdata](https://crossly.net/docs/ref-customdata)**, the always-current version.

Endpoints in CustomData.

- [List the store's custom channels: marketplaces Crossly has no integration for (Amazon, a consignment shop) whose listing status the seller sets by hand. Each carries its `custom:<id>` platform key.](https://crossly.net/docs/ref-listcustomchannels) — GET /v1/custom-channels
- [Add a custom channel to the store: name, an optional chip colour (#rrggbb) and an optional URL template with {sku} / {listing_id} that pre-fills each listing’s link there.](https://crossly.net/docs/ref-createcustomchannel) — POST /v1/custom-channels
- [Get one custom channel of the store.](https://crossly.net/docs/ref-getcustomchannel) — GET /v1/custom-channels/{id}
- [Remove a custom channel. Listings’ live and ended rows on it go; sold rows stay as sale history.](https://crossly.net/docs/ref-deletecustomchannel) — DELETE /v1/custom-channels/{id}
- [Rename a custom channel or change its colour or URL template.](https://crossly.net/docs/ref-updatecustomchannel) — PATCH /v1/custom-channels/{id}
- [List the store's custom listing fields in form order: key (the `cf` filter and CSV column name), label, type (text, number, select, date), the choices of a select and whether the listings grid shows it.](https://crossly.net/docs/ref-listcustomfields) — GET /v1/custom-fields
- [Add a custom listing field to the store: key (lowercase, e.g. lot_number; fixed once made), label, type (text, number, select, date), the choices of a select, and whether the listings grid shows it.](https://crossly.net/docs/ref-createcustomfield) — POST /v1/custom-fields
- [Get one custom listing field of the store.](https://crossly.net/docs/ref-getcustomfield) — GET /v1/custom-fields/{id}
- [Remove a custom field and every listing’s value of it.](https://crossly.net/docs/ref-deletecustomfield) — DELETE /v1/custom-fields/{id}
- [Change a custom field’s label, choices (a removed choice is cleared from listings), grid column or order.](https://crossly.net/docs/ref-updatecustomfield) — PATCH /v1/custom-fields/{id}
- [A listing's custom data: its status on each of its store's custom channels (null = not on it) and its custom field values by key.](https://crossly.net/docs/ref-getlistingcustomdata) — GET /v1/listings/{id}/custom-data
- [Mark a listing listed, sold or ended on a custom channel, with its link and price there. The first sold records a manual sale of one unit, which ends the item on every other marketplace.](https://crossly.net/docs/ref-updatelistingcustomchannel) — PUT /v1/listings/{id}/custom-channels/{channelId}
- [Set a listing's custom field values by key; null or an empty string clears one. Keys not sent are kept.](https://crossly.net/docs/ref-updatelistingcustomfield) — PUT /v1/listings/{id}/custom-fields

---

<sub>Source: [https://crossly.net/docs/ref-customdata](https://crossly.net/docs/ref-customdata). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
