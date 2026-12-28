<!-- Synced from https://crossly.net/docs/ref-sandbox.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Sandbox

> Read this page on crossly.net: **[crossly.net/docs/ref-sandbox](https://crossly.net/docs/ref-sandbox)**, the always-current version.

Endpoints in Sandbox.

- [The sandbox seller this token acts on, its simulated channels and the failure modes.](https://crossly.net/docs/ref-getsandbox) — GET /v1/sandbox
- [Restore the sandbox seller to its seed. Your grant and webhook subscriptions are kept.](https://crossly.net/docs/ref-createsandboxreset) — POST /v1/sandbox/reset
- [Simulate a sale through the real sale pipeline (order.created, sale.detected, stock and cross-channel updates).](https://crossly.net/docs/ref-createsandboxsimulateorder) — POST /v1/sandbox/simulate/order
- [The buyer or the marketplace cancels an order (order.cancelled).](https://crossly.net/docs/ref-createsandboxsimulateorder-cancelled) — POST /v1/sandbox/simulate/order.cancelled
- [Refund an order in full or in part (refund.issued).](https://crossly.net/docs/ref-createsandboxsimulaterefund) — POST /v1/sandbox/simulate/refund
- [The carrier delivers a shipped order (order.delivered).](https://crossly.net/docs/ref-createsandboxsimulateorder-delivered) — POST /v1/sandbox/simulate/order.delivered
- [The buyer address of an order simulated with address "delayed" arrives now (order.address_available).](https://crossly.net/docs/ref-createsandboxsimulateorder-address) — POST /v1/sandbox/simulate/order.address
- [A listing sells out on a marketplace with no order (stock moves, other channels delist).](https://crossly.net/docs/ref-createsandboxsimulatelisting-soldout) — POST /v1/sandbox/simulate/listing.sold_out
- [Change stock (set, increase or decrease); the new quantity is pushed to every channel.](https://crossly.net/docs/ref-createsandboxsimulateinventory) — POST /v1/sandbox/simulate/inventory
- [The simulated marketplaces' call log: verb, channel, outcome, latency.](https://crossly.net/docs/ref-listsandboxevents) — GET /v1/sandbox/events

---

<sub>Source: [https://crossly.net/docs/ref-sandbox](https://crossly.net/docs/ref-sandbox). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
