<!-- Synced from https://crossly.net/docs/ref-webhooks.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Webhooks

> Read this page on crossly.net: **[crossly.net/docs/ref-webhooks](https://crossly.net/docs/ref-webhooks)**, the always-current version.

Endpoints in Webhooks.

- [List your webhooks of every type. Optional: q (url, name, label or app), status (healthy|failing|disabled), event, kind, failing=true, page, pageSize.](https://crossly.net/docs/ref-listwebhooks) — GET /v1/webhooks
- [Register a webhook of any type (kind: json|slack|discord|teams|telegram|google_chat|mattermost|basecamp|zapier; default json). eventDelivery false = automation only (notify.* steps). Returns the signing secret once (json).](https://crossly.net/docs/ref-createwebhook) — POST /v1/webhooks
- [List webhook types (json, slack, discord, teams, telegram, google_chat, mattermost, basecamp, zapier) with their fields and hosts.](https://crossly.net/docs/ref-listwebhooktypes) — GET /v1/webhooks/types
- [List every webhook event you can subscribe to: id, group (family), label, description, and whether a workflow can start on it.](https://crossly.net/docs/ref-listwebhookevents) — GET /v1/webhooks/events
- [List deliveries to one webhook (30 days, newest first): event, status, attempts, last HTTP status and error, payload.](https://crossly.net/docs/ref-listwebhookdeliveries) — GET /v1/webhooks/{id}/deliveries
- [Get one delivery to a webhook: event, status, attempts, the request sent (body and non-secret headers) and the response (HTTP status, body truncated to 2,000 characters, latency).](https://crossly.net/docs/ref-getwebhookdelivery) — GET /v1/webhooks/{id}/deliveries/{deliveryId}
- [Delete a webhook endpoint.](https://crossly.net/docs/ref-deletewebhook) — DELETE /v1/webhooks/{id}
- [Edit a webhook: name, description, events, enabled, eventDelivery, and its destination fields (url, botToken, chatId, channel, headers). The type never changes.](https://crossly.net/docs/ref-updatewebhook) — PATCH /v1/webhooks/{id}
- [Fire a test to one webhook: test.ping (json/zapier) or a test message (chat types), or a sample of any event (body {"event":"order.created"}, payload marked test: true).](https://crossly.net/docs/ref-createwebhooktest) — POST /v1/webhooks/{id}/test
- [Redeliver one past delivery: a new delivery (new Crossly-Delivery-Id) of the same event id and payload.](https://crossly.net/docs/ref-createwebhookdeliveryredeliver) — POST /v1/webhooks/{id}/deliveries/{deliveryId}/redeliver
- [Rotate a signed (json) webhook’s signing secret. Returns the new secret once; for 24 h every delivery is signed with the old and the new secret (two v1 values in Crossly-Signature), so you can swap it without missing a delivery.](https://crossly.net/docs/ref-createwebhookrotatesecret) — POST /v1/webhooks/{id}/rotate-secret
- [Stream this account's webhook events as they happen (SSE).](https://crossly.net/docs/ref-getwebhookstream) — GET /v1/webhooks/stream

---

<sub>Source: [https://crossly.net/docs/ref-webhooks](https://crossly.net/docs/ref-webhooks). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
