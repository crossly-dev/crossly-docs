<!-- Synced from https://crossly.net/docs/ref-templates.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Templates

> Read this page on crossly.net: **[crossly.net/docs/ref-templates](https://crossly.net/docs/ref-templates)**, the always-current version.

Endpoints in Templates.

- [A shared template by its share token (public, no auth).](https://crossly.net/docs/ref-getpublictemplate) — GET /v1/public/templates/{token}
- [List the seller's templates.](https://crossly.net/docs/ref-listmetemplates) — GET /v1/me/templates
- [Create a template.](https://crossly.net/docs/ref-createmetemplate) — POST /v1/me/templates
- [The seller's default template for a category (no category: the default for all new listings).](https://crossly.net/docs/ref-getmetemplatesuggest) — GET /v1/me/templates/suggest
- [Fetch one template in full.](https://crossly.net/docs/ref-getmetemplate) — GET /v1/me/templates/{id}
- [Delete a template.](https://crossly.net/docs/ref-deletemetemplate) — DELETE /v1/me/templates/{id}
- [Patch a template.](https://crossly.net/docs/ref-updatemetemplate) — PATCH /v1/me/templates/{id}
- [Mint or return an existing share token for a template.](https://crossly.net/docs/ref-createmetemplateshare) — POST /v1/me/templates/{id}/share
- [Revoke a template share link.](https://crossly.net/docs/ref-deletemetemplateshare) — DELETE /v1/me/templates/{id}/share
- [Render a template's title + description against a context.](https://crossly.net/docs/ref-createmetemplaterender) — POST /v1/me/templates/{id}/render
- [Apply a template to many listings.](https://crossly.net/docs/ref-createmetemplateapplybulk) — POST /v1/me/templates/{id}/apply-bulk
- [Bulk-create templates from an exported payload.](https://crossly.net/docs/ref-createmetemplateimport) — POST /v1/me/templates/import

---

<sub>Source: [https://crossly.net/docs/ref-templates](https://crossly.net/docs/ref-templates). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
