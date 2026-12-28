<!-- Synced from https://crossly.net/docs/ref-app-managed-listings.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# App-managed listings

> Read this page on crossly.net: **[crossly.net/docs/ref-app-managed-listings](https://crossly.net/docs/ref-app-managed-listings)**, the always-current version.

Endpoints in App-managed listings.

- [Which app manages this listing (null when none). Its fee is charged only on Crossly Shop sales, never on eBay or other marketplaces.](https://crossly.net/docs/ref-getlistingmanagement) — GET /v1/listings/{id}/management
- [Your app's listing (delist/update/relist) and order (submit_tracking, remove_tracking, cancel_order, refund_order, message_buyer) commands for this seller (default: open ones), oldest first.](https://crossly.net/docs/ref-listlistingcommands) — GET /v1/listing-commands
- [The latest relist-under-Crossly run for this listing on a platform (null when none).](https://crossly.net/docs/ref-getlistingplatformreclone) — GET /v1/listings/{id}/platforms/{platform}/reclone
- [End this marketplace item and relist it under Crossly. Requires consent: true.](https://crossly.net/docs/ref-createlistingplatformreclone) — POST /v1/listings/{id}/platforms/{platform}/reclone
- [Link a live marketplace listing your app already manages into Crossly (no re-listing). Idempotent.](https://crossly.net/docs/ref-createlistinglink) — POST /v1/listings/link
- [Link up to 100 live marketplace listings. Each item succeeds or fails on its own; re-sending is safe.](https://crossly.net/docs/ref-createlistinglinkbulk) — POST /v1/listings/link/bulk
- [Stop the app managing this listing. It stays live everywhere; the app's Crossly Shop fee ends for future sales.](https://crossly.net/docs/ref-createlistingunlink) — POST /v1/listings/{id}/unlink
- [Report a marketplace event (item.updated / ended / sold / relisted) for a listing your app manages.](https://crossly.net/docs/ref-createlistingevent) — POST /v1/listings/{id}/events
- [Report up to 100 marketplace events keyed by platform + externalId. One bad event never fails the rest.](https://crossly.net/docs/ref-createlistingevent2) — POST /v1/listings/events
- [Acknowledge a command (you will act on it). Extends its deadline: 24 h for listing commands; tracking 2 h, cancel 4 h, refund 24 h, message 1 h.](https://crossly.net/docs/ref-createlistingcommandack) — POST /v1/listing-commands/{id}/ack
- [Report a command done on the marketplace. relist: newExternalId when a new id was issued; refund_order: platformRefundId + amount (required); submit_tracking: trackingNumber/carrier as the marketplace holds them; message_buyer: platformMessageId.](https://crossly.net/docs/ref-createlistingcommandcomplete) — POST /v1/listing-commands/{id}/complete
- [Report a command failed, with a reason the seller will see.](https://crossly.net/docs/ref-createlistingcommandfail) — POST /v1/listing-commands/{id}/fail
- [Report up to 100 order events (shipped, cancelled, refunded, delivered) keyed by platform + platformOrderId. Each completes the matching open order command. One bad event never fails the rest.](https://crossly.net/docs/ref-createorderevent) — POST /v1/orders/events
- [Take over an app-managed item: Crossly acts on the marketplace itself (needs your own connection).](https://crossly.net/docs/ref-createlistingplatformtakeover) — POST /v1/listings/{id}/platforms/{platform}/take-over
- [Take over the app-managed item behind an order; its actions then go through your own connection.](https://crossly.net/docs/ref-createordertakeover) — POST /v1/orders/{id}/take-over
- [You ended the old item on the marketplace yourself (Done).](https://crossly.net/docs/ref-createlistingplatformreclonesellerended) — POST /v1/listings/{id}/platforms/{platform}/reclone/seller-ended
- [Cancel a relist still waiting for you to end the old item.](https://crossly.net/docs/ref-createlistingplatformreclonecancel) — POST /v1/listings/{id}/platforms/{platform}/reclone/cancel

---

<sub>Source: [https://crossly.net/docs/ref-app-managed-listings](https://crossly.net/docs/ref-app-managed-listings). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
