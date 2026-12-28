<!-- Synced from https://crossly.net/docs/ref-creator.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Creator

> Read this page on crossly.net: **[crossly.net/docs/ref-creator](https://crossly.net/docs/ref-creator)**, the always-current version.

Endpoints in Creator.

- [What you can do in Creator Studio: your plan, whether you can author, grandfathering, and every limit with used and remaining. Read by web, apps, SDK and MCP alike.](https://crossly.net/docs/ref-getcreatorentitlement) — GET /v1/creator/entitlements
- [Your experience API keys, newest first (never the secret). ?includeRevoked=true for the history; ?experienceId= for the keys that reach one game (a game's own keys are narrowed to it alone). Cursor-paged: pass pagination.nextCursor back as ?cursor=.](https://crossly.net/docs/ref-listcreatorexperiencekeys) — GET /v1/creator/experience-keys
- [Issue an experience API key for a back-end or CI: name, creator scopes (worlds:*, items:write — only ones your token holds), an IP allowlist (CIDRs; 0.0.0.0/0 + ::/0 for anywhere), optional experienceIds and expiresInDays. The token is in the response ONCE.](https://crossly.net/docs/ref-createcreatorexperiencekey) — POST /v1/creator/experience-keys
- [Rotate a key: a replacement with the same settings (its token shown ONCE); the old key keeps working for overlapHours (default 24, 0 = revoke now, max 168).](https://crossly.net/docs/ref-createcreatorexperiencekeyrotate) — POST /v1/creator/experience-keys/{id}/rotate
- [Revoke an experience key now. Never needs a plan: a credential must always be revocable.](https://crossly.net/docs/ref-deletecreatorexperiencekey) — DELETE /v1/creator/experience-keys/{id}

---

<sub>Source: [https://crossly.net/docs/ref-creator](https://crossly.net/docs/ref-creator). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
