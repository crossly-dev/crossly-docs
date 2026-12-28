<!-- Synced from https://crossly.net/shop/docs/ref-drops.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Drops

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-drops](https://crossly.net/shop/docs/ref-drops)**, the always-current version.

Endpoints in Drops.

- [Your entry in a drop: in line or not, your draw rank and outcome, and the checkout path while your 15-minute hold is live.](https://crossly.net/shop/docs/ref-getbuyerdropme) — GET /v1/buyer/drops/{id}/me
- [Join a drop's line while it is open: one entry per account, the same odds as joining in the world. Repeating it returns the same entry.](https://crossly.net/shop/docs/ref-createbuyerdropjoin) — POST /v1/buyer/drops/{id}/join
- [Leave a drop's line before the draw.](https://crossly.net/shop/docs/ref-deletebuyerdropjoin) — DELETE /v1/buyer/drops/{id}/join

---

<sub>Source: [https://crossly.net/shop/docs/ref-drops](https://crossly.net/shop/docs/ref-drops). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
