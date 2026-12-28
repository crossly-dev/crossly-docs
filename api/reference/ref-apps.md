<!-- Synced from https://crossly.net/docs/ref-apps.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Apps

> Read this page on crossly.net: **[crossly.net/docs/ref-apps](https://crossly.net/docs/ref-apps)**, the always-current version.

Endpoints in Apps.

- [Browse the public Crossly app directories: seller apps, buyer apps or both (search, category, sort, featured, paging).](https://crossly.net/docs/ref-listapps) — GET /v1/apps
- [Get one listed app by client id or profile slug. 404 if it is not in the directory.](https://crossly.net/docs/ref-getapp) — GET /v1/apps/{clientId}
- [Your store's OAuth app's revenue-share earnings: summary (with the store they pay out to) + ledger. The app's store owner, or a teammate with apps:read on it.](https://crossly.net/docs/ref-getappearning) — GET /v1/apps/{id}/earnings
- [Your OAuth app's listing allowance (read-only): whether staff let sellers list above their plan through it, its limitMode (separate pool or shared with the plan), limitPeriod (total or monthly), the per-seller limit and the platform scope. Owner only.](https://crossly.net/docs/ref-getapplistingallowance) — GET /v1/apps/{id}/listing-allowance

---

<sub>Source: [https://crossly.net/docs/ref-apps](https://crossly.net/docs/ref-apps). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
