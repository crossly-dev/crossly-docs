<!-- Synced from https://crossly.net/docs/ref-sourcesync.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# SourceSync

> Read this page on crossly.net: **[crossly.net/docs/ref-sourcesync](https://crossly.net/docs/ref-sourcesync)**, the always-current version.

Endpoints in SourceSync.

- [List source-capable stores with their continuous-sync settings and status.](https://crossly.net/docs/ref-listsourcesync) — GET /v1/source-sync
- [Recent source-sync activity: each webhook delivery and reconcile change, with its outcome.](https://crossly.net/docs/ref-listsourcesyncevents) — GET /v1/source-sync/events
- [POS only (lightspeed_r, lightspeed_x, square): the shops/outlets/locations on the account and which one Crossly syncs stock and sales with.](https://crossly.net/docs/ref-getsourcesynclocation) — GET /v1/source-sync/{platform}/locations
- [Update a store's source-sync settings: on/off, source-owned fields, deletion handling, auto-export channels.](https://crossly.net/docs/ref-updatesourcesync) — PATCH /v1/source-sync/{platform}
- [Reconcile a store now: re-read its whole catalogue and apply every change (runs in the background; 202).](https://crossly.net/docs/ref-createsourcesyncsync) — POST /v1/source-sync/{platform}/sync
- [POS only: choose the shop (R-Series) / outlet (X-Series) / Square location whose stock and sales Crossly syncs. Must be one GET .../locations lists.](https://crossly.net/docs/ref-updatesourcesynclocation) — PUT /v1/source-sync/{platform}/location

---

<sub>Source: [https://crossly.net/docs/ref-sourcesync](https://crossly.net/docs/ref-sourcesync). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
