<!-- Synced from https://crossly.net/docs/ref-connections.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Connections

> Read this page on crossly.net: **[crossly.net/docs/ref-connections](https://crossly.net/docs/ref-connections)**, the always-current version.

Endpoints in Connections.

- [Health of each connected marketplace account, with a plain-English diagnosis.](https://crossly.net/docs/ref-getconnectionhealth) — GET /v1/connection-health
- [Machines paired to this account, and what each can do.](https://crossly.net/docs/ref-listdevices) — GET /v1/devices
- [Everything Crossly runs on: the browser extension, paired computers, the seller app and print agents.](https://crossly.net/docs/ref-getdeviceoverview) — GET /v1/devices/overview
- [Unpair a machine. Its access ends at once and any waiting print job is cancelled.](https://crossly.net/docs/ref-deletedevice) — DELETE /v1/devices/{id}
- [Rename a paired machine.](https://crossly.net/docs/ref-updatedevice) — PATCH /v1/devices/{id}
- [A paired computer's own controls: keep-warm accounts, backups, printing defaults.](https://crossly.net/docs/ref-getdevicesetting) — GET /v1/devices/{id}/settings
- [Change a paired computer's controls. Any subset; null resets a field to Crossly's default.](https://crossly.net/docs/ref-updatedevicesetting) — PATCH /v1/devices/{id}/settings
- [What a paired computer did: keep-warm visits, backups and print jobs, newest first.](https://crossly.net/docs/ref-listdeviceactivity) — GET /v1/devices/{id}/activity

---

<sub>Source: [https://crossly.net/docs/ref-connections](https://crossly.net/docs/ref-connections). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
