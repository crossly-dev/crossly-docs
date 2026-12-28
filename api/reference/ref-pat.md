<!-- Synced from https://crossly.net/docs/ref-pat.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# PAT

> Read this page on crossly.net: **[crossly.net/docs/ref-pat](https://crossly.net/docs/ref-pat)**, the always-current version.

Endpoints in PAT.

- [List the canonical scope catalog.](https://crossly.net/docs/ref-getpatscope) — GET /v1/pat/scopes
- [List the caller's PATs (preview only). Optional: q (name or prefix), scope, lastUsed (7d|30d|90d|never|stale), status (active|expired|revoked|all), page, pageSize.](https://crossly.net/docs/ref-listpat) — GET /v1/pat
- [Mint a new PAT. Full token returned ONCE — store it on the client.](https://crossly.net/docs/ref-createpat) — POST /v1/pat
- [Revoke a PAT by id.](https://crossly.net/docs/ref-deletepat) — DELETE /v1/pat/{id}

---

<sub>Source: [https://crossly.net/docs/ref-pat](https://crossly.net/docs/ref-pat). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
