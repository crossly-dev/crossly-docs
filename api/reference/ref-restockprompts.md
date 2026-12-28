<!-- Synced from https://crossly.net/docs/ref-restockprompts.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# RestockPrompts

> Read this page on crossly.net: **[crossly.net/docs/ref-restockprompts](https://crossly.net/docs/ref-restockprompts)**, the always-current version.

Endpoints in RestockPrompts.

- [List pending restock prompts.](https://crossly.net/docs/ref-listrestockprompts) — GET /v1/restock-prompts
- [Deprecated: whether every platform account of the store republishes restocked items automatically.](https://crossly.net/docs/ref-getrestockpromptsetting) — GET /v1/restock-prompts/settings
- [Deprecated: turn automatic republish on or off for every platform account of the store at once. Use PUT /api/v1/channel-accounts/:accountId/settings { autoRepublish } per account (removed next release).](https://crossly.net/docs/ref-updaterestockpromptsetting) — PUT /v1/restock-prompts/settings
- [Dismiss a pending restock prompt.](https://crossly.net/docs/ref-createrestockpromptdismiss) — POST /v1/restock-prompts/{id}/dismiss
- [Republish a restock prompt to platforms.](https://crossly.net/docs/ref-createrestockpromptrepublish) — POST /v1/restock-prompts/{id}/republish

---

<sub>Source: [https://crossly.net/docs/ref-restockprompts](https://crossly.net/docs/ref-restockprompts). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
