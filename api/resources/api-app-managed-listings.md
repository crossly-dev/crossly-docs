<!-- Synced from https://crossly.net/docs/api-app-managed-listings.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# App-managed listings

> Read this page on crossly.net: **[crossly.net/docs/api-app-managed-listings](https://crossly.net/docs/api-app-managed-listings)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

An **app-managed listing** is a live marketplace listing (an eBay item, say) that your OAuth app already creates and runs for a seller, **linked** into Crossly instead of re-listed. The Crossly listing shows "Managed by <your app>", the seller can unlink at any time, and Crossly keeps the other channels in step: when the item sells on eBay it is delisted everywhere else.

Every call below needs an **app (OAuth) token** with the scope `listings:manage`. A seller PAT cannot link or send events. Reading a listing's management record needs `listings:read`; a seller token unlinks with `listings:write`.

## The fee

**Your app's revenue share applies only to sales made on Crossly Shop. It never applies to eBay or any other marketplace.** The rate is the one the seller agreed to when they installed your app (their grant), not your app's current setting, and it is shown to them on the listing. A sale reported with `item.sold` for eBay carries no app fee; a sale on Crossly Shop is charged once at fulfilment, withheld from the seller's payout and credited to your earnings, and refunds claw it back proportionally. Unlinking ends it for future sales.

## Link or create?

- **Create** (`POST /v1/listings`) when the item does not exist on a marketplace yet and Crossly should publish it.
- **Link** (`POST /v1/listings/link`) when the item is already live and your app is the one running it. Linking never re-lists and is idempotent: linking the same `platform` + `externalId` again returns `outcome: "already_linked"`.

A listing your app created through the API is attributed to your app too (`management.origin: "created"`) and follows the same fee rule.

## Direct and relayed channels

|  | Direct | Relayed |
| --- | --- | --- |
| When | The seller has connected that marketplace in Crossly | Only your app can reach the marketplace |
| Link accepted on | Verification by identifier: the item exists, is active, and belongs to that seller's account | Your attestation plus the `snapshot` you send |
| `verification` | `verified` | `attested` |
| Acting on the marketplace | Crossly does it itself | Crossly sends your app a **command** and you do it |

Relayed links need a `snapshot` (`title`, `price` in dollars, `quantity`, `status`, and optionally `url`, `images`, `description`, `sku`, `identifiers`, `condition`, `brand`, `categoryId`); without it you get `snapshot_required`. If the seller later connects the marketplace in Crossly, every relayed link on it is re-verified by identifier (only the `externalId` is compared, never fuzzy): the channel becomes `direct`, or `verification` becomes `mismatch` and the link stays relayed, flagged for the seller.

```ts
import { createClient } from '@crossly/sdk';
const crossly = createClient({ pat: accessToken }); // an Atlas access token goes in `pat`

const link = await crossly.appManaged.link({
  platform: 'ebay',
  externalId: '1234567890',
  snapshot: { title: 'Vintage tee', price: 24.5, quantity: 1, status: 'active' },
});
// link.outcome: 'linked' | 'already_linked'; link.management.channel: 'direct' | 'relayed'
```

`POST /v1/listings/link/bulk` takes up to 100 items. Failures are reported per item inside `data` (`ok: false` with an `error.code`), never as an HTTP error, and `meta` counts `linked`, `alreadyLinked` and `failed`.

`GET /v1/listings/{id}/management` returns `{ "data": record | null }` (the SDK unwraps it). The record has `managingApp`, `platform`, `externalId`, `channel`, `verification`, `crosslyShopFeeBps`, `openCommands` and `attention`.

## Inbound events (app to Crossly)

Report what happens on the marketplace with `POST /v1/listings/{id}/events` (one) or `POST /v1/listings/events` (up to 100, each keyed by `platform` + `externalId`).

| `type` | Meaning | Extra fields |
| --- | --- | --- |
| `item.updated` | Title, price, quantity, url or images changed | `changes` |
| `item.ended` | The listing ended | `reason?` |
| `item.relisted` | The listing is live again | `newExternalId?` (eBay issues a new item id), `price?`, `quantity?` |
| `item.sold` | A sale | `order` (`orderId`, `salePrice`, `lineId?`, `quantity?`, `shippingCharged?`, `platformFee?`, `currency?`, `soldAt?`, `buyer?`) |

Every event carries `eventId` and `sequence`.

- **Idempotency.** `eventId` is unique per app. Replaying one returns the original result with `status: "duplicate"`. After a timeout or network error, resend the same event unchanged.
- **Ordering.** `sequence` is a non-negative integer your app increases per listing (an eBay revision number or epoch milliseconds both work). A state event (`item.updated`, `item.ended`, `item.relisted`) applies only when its `sequence` is higher than the last applied one; otherwise it is accepted and ignored with `status: "stale"`. Stale is a `200`, never an error, so a retrying app does not loop.
- **Sales are never stale.** `item.sold` is a fact keyed by its order, so it is not dropped for an old `sequence`; it still advances the sequence when higher.
- **What an event writes.** The marketplace row (that channel's title, price, quantity, status, url) is app-owned, so events change it and never the master listing. Repricing on eBay changes the eBay row, not Crossly Shop or Poshmark.
- **`item.sold` runs Crossly's normal sale handling.** It is deduplicated on platform + `orderId` (+ `lineId`; send one event per line of a multi-item order), creates the sale and order, decrements inventory and delists every other channel. The result carries `saleId`.

Result `status` is one of `applied`, `duplicate`, `stale` or `rejected` (with an `error`, typically `event_invalid`).

```ts
import { SequenceCounter } from '@crossly/sdk';
const seq = new SequenceCounter();

const event = crossly.appManaged.stamp(
  { type: 'item.sold', order: { orderId: '27-11111-22222', salePrice: 24.5 } },
  listingId,
  seq,
); // adds eventId + a per-listing sequence
const result = await crossly.appManaged.sendEvent(listingId, event);
if (result.status === 'stale') { /* a newer state was already applied; nothing to do */ }
```

## Commands (Crossly to app)

On a relayed link, anything Crossly needs done on the marketplace becomes a **command**: `delist` (a sale elsewhere, or the seller asked), `update` (the seller edited a field this channel inherits; `payload.changes`) or `relist` (`payload.price`, `payload.quantity`). Crossly pushes it as a webhook and you can poll `GET /v1/listing-commands`.

```
pending -> acked -> completed | failed
pending | acked -> expired | cancelled
```

1. **Ack within 15 minutes** (`POST /v1/listing-commands/{id}/ack`), or the command expires and the seller is told ("<App> hasn't delisted this from eBay yet").
2. **Complete or fail within 24 hours of the ack.** `complete` (with `newExternalId` if a relist issued a new id), or `fail` with a `reason` the seller sees and `permanent: true` when you will not retry (the item no longer exists).
3. Completing an expired or cancelled command is `command_state_conflict`. Unlinking cancels every open command.

Ack and complete are safe to retry. If your receiver is down, `GET /v1/listing-commands` returns the open commands.

## Webhooks

Delivered only to the managing app's own subscriptions, signed and retried like every Crossly webhook (see [Webhooks](https://crossly.net/docs/api-webhooks)).

| Event | When | `data` |
| --- | --- | --- |
| `listing.linked` | A listing was linked | `listingId`, `platform`, `externalId`, `channel`, `crosslyShopFeeBps`, `at` |
| `listing.unlinked` | The seller or the app unlinked | `listingId`, `platform`, `externalId`, `unlinkedBy`, `reason` (`unlinked` \| `taken_over` \| `recloned`), `cancelledCommands`, `at` |
| `listing.updated` | The seller changed a master field this channel inherits | `listingId`, `platform`, `externalId`, `changes`, `at` |
| `listing.delist_requested` | A `delist` command | `command`, `at` |
| `listing.update_requested` | An `update` command | `command`, `at` |
| `listing.relist_requested` | A `relist` command | `command`, `at` |
| `listing.command_expired` | A command was not acked or completed in time | `command`, `at` |

Verify the signature (`Crossly-Signature: t=<unix>,v1=<hex HMAC-SHA256 of "<t>.<raw body>">`) on the raw body, never a re-serialised one. The SDK's helper reuses the standard verifier and narrows the result:

```ts
import { verifyAppManagedWebhook } from '@crossly/sdk';

const evt = await verifyAppManagedWebhook(rawBody, req.headers['crossly-signature'], secret);
if (evt.type === 'listing.delist_requested') {
  await crossly.appManaged.ackCommand(evt.data.command.id);
  // ... delist on the marketplace ...
  await crossly.appManaged.completeCommand(evt.data.command.id);
}
```

At-least-once delivery means you will see the same event twice; deduplicate on the event `id`.

## Unlinking

`POST /v1/listings/{id}/unlink` (the seller from the app or web, or your app) stops your app managing the listing. The listing **stays live everywhere**, the "Managed by" attribution is cleared (history is kept), open commands are cancelled (`cancelledCommands`) and the Crossly Shop fee ends for future sales. On a relayed link the marketplace row is kept, but Crossly cannot act on it until the seller connects that marketplace (`platformConnection: "not_connected"`).

## Errors

Errors use the standard envelope `{ error: { code, message } }`.

| Code | HTTP | Meaning |
| --- | --- | --- |
| `app_token_required` | 403 | The call needs an app (OAuth) token; a seller PAT cannot link |
| `platform_not_supported` | 422 | That marketplace cannot be linked |
| `item_not_found` | 404 | Direct channel: the marketplace has no such item |
| `item_not_active` | 422 | Direct channel: the item is ended or sold |
| `item_not_owned` | 403 | Direct channel: the item belongs to another marketplace account |
| `snapshot_required` | 422 | Relayed channel link without a `snapshot` |
| `managed_by_another_app` | 409 | Another app already manages this listing |
| `listing_platform_conflict` | 409 | `crosslyListingId` already carries a different item on that platform |
| `external_id_linked_elsewhere` | 409 | That `externalId` belongs to a different Crossly listing |
| `listing_not_found` | 404 | No such listing |
| `listing_not_managed` | 404 | The listing is not app-managed |
| `not_managing_app` | 403 | You are an app, but not the one managing this listing |
| `listing_managed_elsewhere` | 403 | A write was blocked because another app manages the listing |
| `event_invalid` | 422 | The event failed validation |
| `command_not_found` | 404 | No such command for this app |
| `command_state_conflict` | 409 | E.g. completing an expired or cancelled command |
| `platform_unavailable` | 502 | Direct verification could not reach the marketplace; retry |

## SDK and MCP

`@crossly/sdk`: `crossly.appManaged.link / linkBulk / management / unlink / sendEvent / sendEvents / stamp / listCommands / ackCommand / completeCommand / failCommand`, plus `SequenceCounter`, `newEventId`, `isDuplicateResult`, `isStaleResult` and `verifyAppManagedWebhook`.

`@crossly/mcp`: `link_listing`, `link_listings_bulk`, `get_listing_management`, `unlink_listing`, `send_listing_event`, `send_listing_events`, `list_listing_commands`, `ack_listing_command`, `complete_listing_command`, `fail_listing_command`.

## Related

- [Listings](https://crossly.net/docs/api-listings)
- [Webhooks](https://crossly.net/docs/api-webhooks)
- [Scopes](https://crossly.net/docs/api-scopes)
- [Errors](https://crossly.net/docs/api-errors)

---

<sub>Source: [https://crossly.net/docs/api-app-managed-listings](https://crossly.net/docs/api-app-managed-listings). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
