<!-- Synced from https://crossly.net/docs/api-webhooks.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Webhooks

> Read this page on crossly.net: **[crossly.net/docs/api-webhooks](https://crossly.net/docs/api-webhooks)**, the always-current version.

Webhooks let Crossly push events to your infrastructure the moment they happen — no polling, no rate-limit drag. Each subscription is a URL + a list of event names + a secret. We POST a JSON envelope to the URL, sign it Stripe-style, and retry with exponential backoff on failure.

Crossly sends 68 kinds of event, all listed in the [event catalog](#event-catalog) below. Register endpoints in **Settings → API & webhooks → Webhooks** or with `POST /v1/webhooks`, and forward them to your machine while you build with `crossly dev --forward http://localhost:3000/webhooks` (no tunnel needed).

Required scope: `webhooks:read` for reads, `webhooks:write` to create / delete.

**Registered by an OAuth app.** A subscription an app creates with its access token belongs to that app and to the seller's grant: the app lists, tests and deletes only its own subscriptions (never the seller's or another app's), it receives only the events its granted scopes cover (`order.*` (including `order.refunded`), `refund.issued` and `return.*` need `orders:read`; `sale.*` `sales:read` or `orders:read`; `listing.*` `listings:read`; `message.*` `inbox:read`), and it is deleted the moment the seller disconnects the app. The seller sees every subscription, the app's included, in their settings.

## Subscribe via the dashboard

The UI path is the simplest:

1. **Settings → API & webhooks → Webhooks**
2. Click **Add endpoint**
3. Paste your URL (HTTPS required in production)
4. Tick the events you want, or leave the list empty to subscribe to _every_ event
5. Click **Create** — the **secret is shown once.** Copy it now; we can't show it again.

You can also click **Send test** next to any endpoint, which fires a synthetic `test.ping` delivery — useful to confirm signature verification works before you go live. Through the API, `POST /v1/webhooks/{id}/test` sends `test.ping`, or with `{ "event": "order.created" }` (any event name) a sample of that event in its real shape, marked `"test": true`, so you can build your handler before a real order arrives.

## Subscribe via the API

```
POST /api/v1/webhooks
Content-Type: application/json
Idempotency-Key: <uuid>
```

Body:

| Field | Required | Notes |
| --- | --- | --- |
| `url` | yes | HTTPS URL. Crossly does not POST to plain HTTP in production. |
| `events` | no | Array of event names. Empty array = subscribe to everything. Defaults to `[]`. |
| `description` | no | ≤500 chars. Free text for your own bookkeeping. |

```bash
curl -X POST https://crossly.net/api/v1/webhooks \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 4a5b6c7d-8e9f-0a1b-2c3d-4e5f6a7b8c9d" \
  -d '{
    "url": "https://hooks.example.com/crossly",
    "events": ["sale.detected", "order.shipped", "refund.issued"],
    "description": "Production hook → ops Slack channel"
  }'
```

Response (`201 Created`):

```json
{
  "id": "9a8b7c6d-5e4f-3210-9876-543210fedcba",
  "url": "https://hooks.example.com/crossly",
  "events": ["sale.detected", "order.shipped", "refund.issued"],
  "description": "Production hook → ops Slack channel",
  "enabled": true,
  "createdAt": "2026-05-25T17:08:42.110Z",
  "secret": "f3a1b2c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0a1b2"
}
```

**Store `secret` securely now** — every subsequent GET / list response omits it. If you lose it, delete the webhook and create a new one.

## List subscriptions

```
GET /api/v1/webhooks
```

```json
{
  "webhooks": [
    {
      "id": "9a8b7c6d-5e4f-3210-9876-543210fedcba",
      "url": "https://hooks.example.com/crossly",
      "events": ["sale.detected", "order.shipped", "refund.issued"],
      "description": "Production hook → ops Slack channel",
      "enabled": true,
      "lastDeliveryAt": "2026-05-25T16:42:09.110Z",
      "lastErrorAt": null,
      "lastError": null,
      "consecutiveFailures": 0,
      "createdAt": "2026-05-22T11:08:42.110Z"
    }
  ]
}
```

`consecutiveFailures` is the live counter — see retry policy below.

## Delete

```
DELETE /api/v1/webhooks/{id}
```

Returns `200 { "ok": true }`. The subscription is removed and no further deliveries are attempted.

## The delivery envelope

Every delivery is a POST with JSON body and four important headers:

| Header | Value |
| --- | --- |
| `Content-Type` | `application/json` |
| `Crossly-Signature` | `t=<unix>,v1=<hex(HMAC-SHA256(secret, "<t>.<body>"))>` |
| `Crossly-Event` | Event name (e.g. `sale.detected`). |
| `Crossly-Delivery-Id` | UUID — one per (event, subscriber), the same on every retry of that delivery. |
| `User-Agent` | `Crossly-Webhooks/1.0` |

Body shape:

```json
{
  "id":      "9c3e1a2b-4d5f-6789-abcd-ef0123456789",
  "type":    "sale.detected",
  "created": "2026-05-25T17:08:42.110Z",
  "data":    { /* event-specific payload */ }
}
```

`id` is the **event ID** — same across all subscribers for the same event. `Crossly-Delivery-Id` (in the header) is the **delivery ID** — unique per (event, subscriber) and repeated on each retry. For idempotent processing, dedupe on the event `id`; for debugging, log the delivery ID.

## Verifying signatures

Signatures protect you from forged requests. Verify on **every** delivery before acting on the payload: reject anything older than 5 minutes, compare in constant time, and verify the raw bytes (a parsed-then-restringified body will not verify).

| Header | Value |
| --- | --- |
| `Crossly-Signature` | `t=<unix seconds>,v1=<hex HMAC-SHA256 of "{t}.{rawBody}">` |
| `Crossly-Event` | The event name, for example `sale.detected`. |
| `Crossly-Delivery-Id` | Unique per delivery attempt: dedupe on the body `id`, log this one. |

The fastest path is the verifier that ships with every SDK. `@crossly/sdk` has `verifyWebhook`:

```ts
import { verifyWebhook } from '@crossly/sdk';

app.post('/crossly/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const event = await verifyWebhook(req.body, req.header('Crossly-Signature'), process.env.CROSSLY_WEBHOOK_SECRET!);
  // Deliveries are at-least-once: dedupe on event.id.
  if (event.type === 'sale.detected') { /* … */ }
  res.sendStatus(200);
});
```

Verifiers ship in 12 more languages, each in its [generated SDK](https://crossly.net/docs/api-sdks#generated-sdks) and all checked against the same conformance vectors: `csharp`, `dart`, `elixir`, `go`, `java`, `kotlin`, `php`, `python`, `ruby`, `rust`, `swift`, `typescript-fetch`. If you would rather write your own, here is the whole algorithm.

### TypeScript / Node

```ts
import crypto from 'node:crypto';

const TOLERANCE_SEC = 300; // 5 minutes — protects against replay

export function verifyCrosslySignature(
  rawBody: string,
  signatureHeader: string,
  secret: string,
): boolean {
  // Header format: "t=<unix>,v1=<hex>"
  const parts = Object.fromEntries(
    signatureHeader.split(',').map((p) => {
      const [k, ...v] = p.split('=');
      return [k.trim(), v.join('=').trim()];
    }),
  );
  const t = Number(parts.t);
  const sig = parts.v1;
  if (!t || !sig) return false;

  // Replay protection — reject if the timestamp is too old.
  const ageSec = Math.abs(Math.floor(Date.now() / 1000) - t);
  if (ageSec > TOLERANCE_SEC) return false;

  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${t}.${rawBody}`)
    .digest('hex');

  // Constant-time compare.
  try {
    return crypto.timingSafeEqual(Buffer.from(sig, 'hex'), Buffer.from(expected, 'hex'));
  } catch {
    return false;
  }
}
```

Plug it into your Express / Fastify handler:

```ts
import express from 'express';
const app = express();

// Important: the raw body is what's signed. Don't let your JSON parser
// run before verification.
app.post(
  '/crossly-webhook',
  express.raw({ type: 'application/json' }),
  (req, res) => {
    const sig = req.header('crossly-signature');
    if (!sig || !verifyCrosslySignature(req.body.toString('utf8'), sig, process.env.CROSSLY_WEBHOOK_SECRET!)) {
      return res.status(401).send('bad signature');
    }
    const event = JSON.parse(req.body.toString('utf8'));
    console.log(`[${event.type}] event ${event.id}`, event.data);
    res.status(200).send('ok');
  },
);
```

### Verifying with curl (for local debugging)

```bash
# given a captured body in body.json and a captured signature header
SECRET='f3a1b2c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0a1b2'
HEADER='t=1748192522,v1=fee7c1b0e3a9d8f2c4b6a1e5f0d3c9a7b8e2d4f6a0b1c2d3e4f5a6b7c8d9e0a1'

T=$(echo "$HEADER" | sed -n 's/^t=\([0-9]*\).*/\1/p')
GOT_SIG=$(echo "$HEADER" | sed -n 's/.*v1=\([a-f0-9]*\).*/\1/p')
EXPECTED=$(printf '%s.%s' "$T" "$(cat body.json)" | openssl dgst -sha256 -hmac "$SECRET" -hex | sed 's/^.* //')

[ "$EXPECTED" = "$GOT_SIG" ] && echo OK || echo FAIL
```

## Retry policy

Crossly retries failed deliveries with exponential backoff:

- **5 attempts total** (1 initial + 4 retries)
- **Starting backoff**: 5 seconds, doubling each retry
- **Timeout per attempt**: 10 seconds — if your endpoint takes longer, we abort

What counts as failure: any non-2xx response, a connection error, or a timeout.

What counts as success: any 2xx (200, 201, 202, 204).

On every failure, `consecutiveFailures` increments and `lastErrorAt` + `lastError` are updated on the webhook row. **After 10 consecutive failures**, the webhook is **auto-disabled** (`enabled: false`) and the user gets a dashboard notification. You'll need to fix the endpoint and re-enable the subscription manually.

### Delivery log and redelivery

Every delivery is logged for 30 days. `GET /v1/webhooks/{id}/deliveries` (`webhooks:read`, `?status=pending|succeeded|failed`, `?limit=` up to 100) lists them newest first, with the event name and id, the status, attempts, the last HTTP status and error, and the payload. `POST /v1/webhooks/{id}/deliveries/{deliveryId}/redeliver` (`webhooks:write`) sends one again. You get a new `Crossly-Delivery-Id` and a fresh signature, but the event `id` and the payload stay the same, so deduping on the event id still works. It answers `409` for a disabled webhook, and `403` when your app's grant no longer holds the event's read scope. An app sees only its own subscriptions' deliveries. SDK: `webhooks.deliveries(id)` and `webhooks.redeliver(id, deliveryId)`. MCP: `list_webhook_deliveries` and `redeliver_webhook_delivery`.

### Idempotent processing on your side

Network conditions can cause us to deliver the same event twice. Deduplicate on the envelope's `id` (the event ID, not the delivery ID):

```ts
async function handle(event: { id: string; type: string; data: unknown }) {
  const alreadySeen = await db.events.findOne({ where: { id: event.id } });
  if (alreadySeen) return; // skip

  // ... process event ...
  await db.events.insert({ id: event.id, type: event.type, processedAt: new Date() });
}
```

## Event catalog

Every event Crossly can send, generated from `packages/api/src/lib/webhooks/event-catalog.ts`, the list every dispatch call site is typed against. The `test.ping` event is the **Send test** button's synthetic delivery and reaches every endpoint whatever it subscribes to.

**Sales**

| Event | Name | Fires when |
| --- | --- | --- |
| `sale.detected` | Sale detected | A new sale was detected on any platform. |
| `order.created` | Order created | An order was created from a sale. |
| `order.address_available` | Buyer address available | The buyer's shipping address arrived after the order was created: name, address and phone, ready to ship. |
| `order.shipped` | Order shipped | The order shipped: marked shipped, or the carrier's first in-network scan. Once per order. |
| `order.delivered` | Order delivered | The carrier reports the package delivered. |
| `order.cancelled` | Order cancelled | An order was cancelled before it shipped. |
| `refund.issued` | Refund issued | A refund was issued on a platform. |
| `order.refunded` | Order refunded | An order was refunded, in full or in part: the amount, the running total and whether anything is left. |
| `return.requested` | Return requested | A Crossly-marketplace buyer asked to return an order: the reason, their note and photos. |
| `return.resolved` | Return resolved | A return request closed: refunded in full or in part, no refund, or withdrawn by the buyer. |
| `order.tracking_requested` | Tracking requested | Crossly asks the managing app to add (or remove) tracking on an order it reported, on a marketplace only the app reaches. |
| `order.cancel_requested` | Cancel requested | Crossly asks the managing app to cancel an order it reported. Crossly flips the order when the app completes. |
| `order.refund_requested` | Refund requested | Crossly asks the managing app to refund an order it reported; complete it with the marketplace refund id and amount. |
| `order.message_requested` | Message requested | Crossly asks the managing app to send the seller's message to the buyer of an order it reported. |

**Listings**

| Event | Name | Fires when |
| --- | --- | --- |
| `listing.created` | Listing created | A listing was published on a platform. |
| `listing.price_changed` | Price changed | A listing price changed, from any path: editor, repricer, API or bulk edit. |
| `listing.delisted` | Listing delisted | A platform listing came down, on request or reported gone by the marketplace. |
| `listing.linked` | Listing linked | A developer app linked a live marketplace listing into Crossly; it now manages it. |
| `listing.unlinked` | Listing unlinked | A listing stopped being managed by an app (unlinked by the seller or the app). The listing stays live. |
| `listing.updated` | Managed listing updated | The seller changed a Crossly-owned field of a listing an app manages (to that app). |
| `listing.delist_requested` | Delist requested | Crossly asks the managing app to delist a relayed listing (e.g. it sold on another channel). |
| `listing.update_requested` | Update requested | Crossly asks the managing app to push a seller edit to a relayed listing. |
| `listing.relist_requested` | Relist requested | Crossly asks the managing app to relist a relayed listing. |
| `listing.command_expired` | Command expired | A delist/update/relist request to the managing app was not completed in time. |
| `command.expired` | App command expired | Any listing or order command to the managing app missed its deadline. |
| `command.cancelled` | App command withdrawn | Crossly withdrew an open command (unlink, take-over, or the seller acted directly). Stop working on it. |

**Inventory**

| Event | Name | Fires when |
| --- | --- | --- |
| `inventory.quantity_changed` | Stock changed | An item's stock changed, from any path (a sale, a cancellation, a return, an edit, the API): the counts after the change, and soldOut when none are left. |

**Offers**

| Event | Name | Fires when |
| --- | --- | --- |
| `offer.received` | Offer received | A buyer made an offer. |
| `offer.accepted` | Offer accepted | An offer was accepted, by you or an auto-respond rule. |
| `offer.declined` | Offer declined | An offer was declined. |
| `offer.countered` | Offer countered | An offer was countered. |

**Messages**

| Event | Name | Fires when |
| --- | --- | --- |
| `message.received` | Message received | A buyer sent you a message. |

**Account**

| Event | Name | Fires when |
| --- | --- | --- |
| `connection.disconnected` | Connection lost | A platform session died; syncing for it has stopped until you reconnect. |
| `automation.failed` | Automation failed | An automation run failed. |
| `vault.alert` | Vault alert | A Vault Markets alert of a kind you send to webhooks in your vault alert settings. |

**World**

| Event | Name | Fires when |
| --- | --- | --- |
| `world.sale` | World sale | An order that started in Crossly World (a shelf, an offer dock, a drop line). |
| `stall.booked` | Stall booked | A Street Market stall was booked: yours, or on a spot you own. |
| `space.event_starting` | Space event starting | An event you host starts in ten minutes. |
| `drop.won` | Drop won | You won a place in a drop line; your checkout hold is open. |
| `auction.lot_sold` | Auction lot sold | A live-auction lot of yours hammered, with the winner’s 48-hour pay window. |
| `room.visit_digest` | Room visit digest | Yesterday in your public room: viewers, looks and “I’d buy this”. |
| `appraisal.answered` | Price check answered | A collector answered your price check. |
| `world.hunt_finished` | Great Hunt cleared | You took the third key and cleared the Gate: your rank this season. |
| `world.trial_record` | Time Trials best | You set a personal best on a hoverboard ring course: the time and your places. |

**Builders**

| Event | Name | Fires when |
| --- | --- | --- |
| `game.reviewed` | Game reviewed | Your game package version was approved or rejected, with the note. |
| `game.reward_granted` | Game reward | A game you played granted you a reward. |
| `game.published` | Game published | Your game went live on the Game Directory. |
| `game.played` | Game played | New players tried your game today (a count, never who). |
| `game.ended` | Game round ended | A round of your game ended. |
| `game.reported` | Game reported | A player reported your game, with the reason. |
| `contest.entered` | Contest entry | Somebody entered your contest. |
| `contest.settled` | Contest settled | Your contest closed and its prizes were allocated. |
| `contest.prize_won` | Contest prize | You placed in a contest. |
| `capability.reviewed` | Capability reviewed | Your NFT capability declaration was approved or rejected. |
| `capability.declared` | Capability declared | A capability was declared on your collection. |
| `capability.revoked` | Capability revoked | A capability on your collection was revoked. |
| `capability.used` | Capability used | Holders used a capability of your collection (a count, never who). |
| `experience.subject_erased` | Player data erased | A player of your experience deleted their account; their DataStore keys are gone. Purge your own copies. |
| `experience.reported` | Experience reported | A player reported a player, an object, a chat line or the experience itself (never who reported). |
| `experience.moderated` | Experience moderated | Crossly safety unlisted or took down your experience, or issued a strike: the rule and reason. |
| `world.purchase` | Experience purchase | A player bought a pass, product, subscription, private server or entry in your experience: the receipt to grant. |
| `world.subscription_renewed` | Subscription renewed | An experience subscription or private server renewed for another month. |
| `world.receipt_refunded` | Purchase refunded | A purchase in your experience was refunded or charged back: take back what you granted. |
| `world.payout_sent` | Creator payout sent | Your monthly Crossly Carnival creator payout went out. |
| `world.alert` | Experience alert | An analytics alert fired for your experience: crash spike, script errors, a retention or revenue anomaly, economy inflation, or an experiment its guardrail stopped. |
| `world.rewards_credited` | Creator Rewards credited | A month of the Creator Rewards engagement pool was credited to you: the month, each experience, its counted minutes and your amount. |
| `app.certification_decided` | App certification decided | Crossly approved, rejected or revoked your OAuth app's Crossly Carnival client certification (worlds:play), with the reviewer's note. |
| `app.verification_decided` | App verification decided | Crossly decided your OAuth app's verification for worlds:publish / worlds:monetize — per scope — or revoked it, with the note. |

### Payloads

Each event's `data`, with an example:

### `sale.detected`

Fires the moment Crossly detects a sale (any source — a marketplace webhook or order poll, Crossly's server-side check of a marketplace without a seller API, or the email fallback). The first event in the [sale cascade](https://crossly.net/guides/sale-detection).

```json
{
  "id": "9c3e1a2b-4d5f-6789-abcd-ef0123456789",
  "type": "sale.detected",
  "created": "2026-05-22T19:08:42.110Z",
  "data": {
    "saleId":  "f9e8d7c6-b5a4-3210-9876-543210fedcba",
    "orderId": "0a1b2c3d-4e5f-6789-abcd-ef0123456789",
    "inventoryItemId": "3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d",
    "platform": "poshmark",
    "platformOrderId": "6655aa1b2c3d4e5f6789abc",
    "salePrice":   84.00,
    "platformFee": 16.79,
    "netProfit":   47.24,
    "detectedBy":  "extension_poll"
  }
}
```

### `order.created`

Sibling to `sale.detected` — fires once per sale (once per line of a multi-item order). Use whichever is more natural for your downstream processing. A fulfilment or dropshipping app maps `sku` to its own product, ships, then sends the tracking with `POST /v1/orders/{orderId}/tracking` `{ "trackingNumber", "carrier" }`, which marks the order shipped, notifies the marketplace and fires `order.shipped`.

`quantity` is the units on the line (`salePrice` covers all of them), and `lineItems` carries the line in the shape a fulfilment app parses: `sku` is the variant SKU the marketplace reported, else the listing's SKU; `unitPrice` and `total` are dollars. A Crossly order is one line of the marketplace order, so `lineItems` has one entry: a three-item cart arrives as three `order.created` events sharing `platformOrderId`, each with its own `lineKey` (null for a single-item order). `sale.detected` carries the same `quantity` and `lineItems`.

`buyerName`, `buyerPhone` (when the marketplace gives one) and `buyerAddress` are what you ship to. Most marketplaces hand Crossly the address some time after the sale, so when it is not known yet `order.created` still fires at once with `addressPending: true` and null address fields, and `order.address_available` follows with the address. Wait for that event before you ship (or poll `GET /v1/orders/{orderId}`). It is not held back because the sale itself (stock, your oversell check) should not wait on a slow marketplace, and some orders never get an address (a local pickup, a marketplace that prints its own label).

```json
{
  "type": "order.created",
  "data": {
    "orderId": "0a1b2c3d-4e5f-6789-abcd-ef0123456789",
    "saleId":  "f9e8d7c6-b5a4-3210-9876-543210fedcba",
    "platform": "poshmark",
    "platformOrderId": "64f1c2a9e8b7d6c5b4a39281",
    "salePrice": 84.00,
    "platformFee": 16.80,
    "buyerUsername": "buyer123",
    "buyerName": "Jane Buyer",
    "buyerPhone": "+15125550123",
    "buyerAddress": { "name": "Jane Buyer", "line1": "1 Main St", "line2": "Apt 4", "city": "Austin", "state": "TX", "zip": "78701", "country": "US", "phone": "+15125550123" },
    "addressPending": false,
    "inventoryItemId": "3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d",
    "listingId": "7d1e2f3a-4b5c-6d7e-8f90-a1b2c3d4e5f6",
    "sku": "LEV-501-3232",
    "quantity": 2,
    "lineItems": [
      {
        "lineKey": null,
        "listingId": "7d1e2f3a-4b5c-6d7e-8f90-a1b2c3d4e5f6",
        "inventoryItemId": "3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d",
        "platformListingId": "646fa9b73c1e2f4d5a8b9c0d",
        "sku": "LEV-501-3232",
        "variantId": null,
        "quantity": 2,
        "unitPrice": 42.00,
        "total": 84.00
      }
    ],
    "status": "needs_fulfillment"
  }
}
```

### `order.address_available`

Fires when the buyer's shipping address reaches an order after `order.created` went out with `addressPending: true`: the marketplace's address fetch finished, or a Crossly shop order's payment settled. A corrected address fires it again. Same identifiers as `order.created` (`orderId`, `saleId`, `platform`, `platformOrderId`), and an app's subscription needs `orders:read`.

```json
{
  "type": "order.address_available",
  "data": {
    "orderId": "0a1b2c3d-4e5f-6789-abcd-ef0123456789",
    "saleId": "f9e8d7c6-b5a4-3210-9876-543210fedcba",
    "platform": "mercari",
    "platformOrderId": "m81234567890",
    "listingId": "7d1e2f3a-4b5c-6d7e-8f90-a1b2c3d4e5f6",
    "inventoryItemId": "3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d",
    "quantity": 1,
    "buyerName": "Jane Buyer",
    "buyerPhone": null,
    "buyerAddress": { "name": "Jane Buyer", "line1": "1 Main St", "city": "Austin", "state": "TX", "zip": "78701", "country": "US" },
    "addressPending": false,
    "timestamp": "2026-05-22T19:31:02.000Z"
  }
}
```

### `order.shipped`

Fires once, when an order first ships, whatever shipped it:

- you mark it shipped, or add a tracking number, from the dashboard, the app or `PATCH /v1/orders/:id` (one order or a bulk mark-shipped)
- the carrier's first in-network scan: the first `TRANSIT` scan on an order that hasn't shipped yet moves it to `shipped`. A `PRE_TRANSIT` scan (a label exists but the carrier hasn't taken the parcel) doesn't count
- the marketplace reports the order fulfilled (you shipped it there), a courier picks it up, or another order in the same box ships

It fires once per order. If you mark an order shipped and a carrier scan arrives too, in either order, you get one `order.shipped`. Later scans move the order on to `in_transit` without firing it again, and re-marking an order that's already shipped (or in transit) doesn't fire it either.

```json
{
  "type": "order.shipped",
  "data": {
    "orderId":  "0a1b2c3d-4e5f-6789-abcd-ef0123456789",
    "platform": "poshmark",
    "trackingNumber": "9405511899561234567890",
    "carrier":  "usps",
    "shippedAt": "2026-05-23T14:30:00.000Z"
  }
}
```

### `order.delivered`

Fires once, when an order is first delivered: the carrier's `DELIVERED` scan, a courier drop-off, or you marking it delivered from the dashboard, the app or `PATCH /v1/orders/:id`. A repeated scan or a second update doesn't fire it again.

If the first scan Crossly sees for an order is already `DELIVERED` (no earlier in-network scan reached it), the order is shipped first, so you receive `order.shipped` and then `order.delivered`.

```json
{
  "type": "order.delivered",
  "data": {
    "orderId":  "0a1b2c3d-4e5f-6789-abcd-ef0123456789",
    "platform": "poshmark",
    "deliveredAt": "2026-05-26T11:14:09.110Z"
  }
}
```

### `order.cancelled`

Fires when an order is cancelled, whether Crossly cancelled it at the platform or only recorded a cancellation that happened there.

`platformCancel` is what the marketplace itself did: `true` when Crossly successfully cancelled on the platform, `false` when the order was closed locally only — some platforms have no seller-side cancel, and the order still has to be reflected in your books.

```json
{
  "type": "order.cancelled",
  "data": {
    "orderId":        "0a1b2c3d-4e5f-6789-abcd-ef0123456789",
    "platform":       "poshmark",
    "reason":         "Buyer asked to cancel before shipping.",
    "platformCancel": true
  }
}
```

### `refund.issued`

Fires after a successful refund through `POST /v1/orders/:id/refund` (or the dashboard equivalent).

```json
{
  "type": "refund.issued",
  "data": {
    "orderId":  "0a1b2c3d-4e5f-6789-abcd-ef0123456789",
    "platform": "poshmark",
    "amount":   12.50,
    "reason":   "Buyer reported missing care label.",
    "refundedAt": "2026-05-27T09:18:42.110Z"
  }
}
```

### `order.refunded`

Fires after every refund on an order, full or partial: `POST /v1/orders/:id/refunds`, the refund a Crossly-marketplace cancel makes, and the legacy `POST /v1/orders/:id/refund`. Money is decimal dollars. `totalRefunded` is the running total across every refund on the order and `full` says nothing is left to refund. See [Managing orders as a channel app](https://crossly.net/docs/api-channel-orders).

```json
{
  "type": "order.refunded",
  "data": {
    "orderId":          "0a1b2c3d-4e5f-6789-abcd-ef0123456789",
    "refundId":         "5e6f7a8b-9c0d-4e1f-a2b3-c4d5e6f7a8b9",
    "platform":         "ebay",
    "platformRefundId": "5012345678",
    "amount":           12.50,
    "totalRefunded":    12.50,
    "full":             false,
    "reason":           "Arrived with a scuffed corner.",
    "lineItems":        [{ "orderId": "0a1b2c3d-4e5f-6789-abcd-ef0123456789", "quantity": 1 }],
    "source":           "api"
  }
}
```

### `return.requested`

Fires when a buyer asks to return a Crossly-marketplace order (any reason but item-not-received) and the request reaches you. `returnId` is the id to answer with `POST /v1/returns/{id}/accept` or `/decline`. See [Managing orders as a channel app](https://crossly.net/docs/api-channel-orders#returns).

```json
{
  "type": "return.requested",
  "data": {
    "returnId":   "7c1d2e3f-4a5b-4c6d-8e9f-0a1b2c3d4e5f",
    "orderId":    "0a1b2c3d-4e5f-6789-abcd-ef0123456789",
    "purchaseId": "9f8e7d6c-5b4a-4392-8170-6f5e4d3c2b1a",
    "platform":   "crossly",
    "reason":     "damaged",
    "buyerNote":  "Arrived with the corner crushed.",
    "photoUrls":  ["https://cdn.crossly.net/disputes/1.jpg"]
  }
}
```

### `return.resolved`

Fires when a return request closes. `outcome` is `refunded`, `partially_refunded`, `no_refund` (a Crossly decision) or `withdrawn` (by the buyer); `refundedAmount` is dollars. A decline does not fire it: the request stays open with the buyer.

```json
{
  "type": "return.resolved",
  "data": {
    "returnId":       "7c1d2e3f-4a5b-4c6d-8e9f-0a1b2c3d4e5f",
    "orderId":        "0a1b2c3d-4e5f-6789-abcd-ef0123456789",
    "purchaseId":     "9f8e7d6c-5b4a-4392-8170-6f5e4d3c2b1a",
    "platform":       "crossly",
    "reason":         "damaged",
    "outcome":        "refunded",
    "refundedAmount": 42.00
  }
}
```

### `listing.created`

Fires once per successful platform publish (so a crosspost to 4 platforms produces 4 `listing.created` events).

```json
{
  "type": "listing.created",
  "data": {
    "listingId":       "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f",
    "inventoryItemId": "3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d",
    "platform":        "poshmark",
    "platformListingId":  "646fa9b73c1e2f4d5a8b9c0d",
    "platformListingUrl": "https://poshmark.com/listing/646fa9b73c1e2f4d5a8b9c0d"
  }
}
```

### `listing.price_changed`

Fires whenever a listing's price changes — from the editor, a reprice rule, the API, a bulk edit or an import. Prices are the listing's master price in dollars; `oldPrice` is null when the listing had none.

```json
{
  "type": "listing.price_changed",
  "data": {
    "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f",
    "oldPrice":  48.00,
    "newPrice":  42.00,
    "changedAt": "2026-10-02T14:02:11.000Z"
  }
}
```

### `listing.delisted`

Fires once per platform listing that comes down. `source` is `requested` when Crossly removed it (a delist, a sale elsewhere cascading) and `marketplace` when the marketplace itself reports it gone.

```json
{
  "type": "listing.delisted",
  "data": {
    "listingId":           "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f",
    "platformListingDbId": "2c3d4e5f-6a7b-8c9d-0e1f-2a3b4c5d6e7f",
    "platform":            "poshmark",
    "reason":              "external_delist",
    "source":              "marketplace"
  }
}
```

### `listing.linked`

Fires when a developer app links a live marketplace listing into Crossly (`POST /v1/listings/link`). Delivered to that app's own subscriptions and to the seller's own, never to another app. An app's subscription needs `listings:manage`. `channel` is `direct` (Crossly verified the item on the seller's own connection) or `relayed` (Crossly goes through the app). `crosslyShopFeeBps` is the app's share, charged only on sales made on Crossly Shop; sales on eBay or any other marketplace never carry an app fee.

```json
{
  "type": "listing.linked",
  "data": { "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "platform": "ebay", "externalId": "296512345678", "channel": "relayed", "crosslyShopFeeBps": 300, "at": "2026-11-18T14:02:11.000Z" }
}
```

### `listing.unlinked`

Fires when a listing stops being managed by an app: the seller pressed Unlink, or the app called `POST /v1/listings/{id}/unlink`. The listing stays live on the marketplace and in Crossly; the app's Crossly Shop fee ends for future sales and its open commands are cancelled (`cancelledCommands`). `platform`/`externalId` are null for a listing the app created rather than linked.

```json
{
  "type": "listing.unlinked",
  "data": { "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "platform": "ebay", "externalId": "296512345678", "unlinkedBy": "seller", "cancelledCommands": 1, "at": "2026-11-18T14:02:11.000Z" }
}
```

### `listing.updated`

To the managing app: the seller changed a Crossly-owned (master) field of a listing the app manages, one the app's channel inherits. `changes` holds the new values.

```json
{
  "type": "listing.updated",
  "data": { "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "platform": "ebay", "externalId": "296512345678", "changes": { "title": "Levi's 501 32x32" }, "at": "2026-11-18T14:02:11.000Z" }
}
```

### `listing.delist_requested`

A command, to the managing app only, for a **relayed** listing Crossly cannot reach itself: take it down on the marketplace (usually because it sold on another channel). Acknowledge with `POST /v1/listing-commands/{id}/ack`, then `.../complete` or `.../fail`. Unacknowledged commands are re-delivered with backoff and expire after 15 minutes (24 hours once acknowledged); the seller sees the failure. Dedupe on `command.id`.

```json
{
  "type": "listing.delist_requested",
  "data": { "command": { "id": "5d6e7f80-1a2b-4c3d-8e9f-0a1b2c3d4e5f", "type": "delist", "state": "pending", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "platform": "ebay", "externalId": "296512345678", "payload": { "reason": "sold_elsewhere" }, "reason": null, "createdAt": "2026-11-18T14:02:11.000Z", "ackedAt": null, "completedAt": null, "expiresAt": "2026-11-18T14:17:11.000Z" }, "at": "2026-11-18T14:02:11.000Z" }
}
```

### `listing.update_requested`

A command for a relayed listing: push the seller's edit (`command.payload.changes`) to the marketplace. Same lifecycle as `listing.delist_requested`; a second edit before you complete merges into the open command.

```json
{
  "type": "listing.update_requested",
  "data": { "command": { "id": "6e7f8091-2b3c-4d5e-9f0a-1b2c3d4e5f60", "type": "update", "state": "pending", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "platform": "ebay", "externalId": "296512345678", "payload": { "changes": { "price": 42 } }, "reason": null, "createdAt": "2026-11-18T14:02:11.000Z", "ackedAt": null, "completedAt": null, "expiresAt": "2026-11-18T14:17:11.000Z" }, "at": "2026-11-18T14:02:11.000Z" }
}
```

### `listing.relist_requested`

A command for a relayed listing: relist it on the marketplace. When the marketplace issues a new item id, send it as `newExternalId` on complete.

```json
{
  "type": "listing.relist_requested",
  "data": { "command": { "id": "7f8091a2-3c4d-4e5f-8a1b-2c3d4e5f6071", "type": "relist", "state": "pending", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "platform": "ebay", "externalId": "296512345678", "payload": {}, "reason": null, "createdAt": "2026-11-18T14:02:11.000Z", "ackedAt": null, "completedAt": null, "expiresAt": "2026-11-18T14:17:11.000Z" }, "at": "2026-11-18T14:02:11.000Z" }
}
```

### `listing.command_expired`

A command passed its deadline unfinished (`state: "expired"`). Crossly shows the seller that the marketplace was not updated; the app may still act and report the new state with an inbound event.

```json
{
  "type": "listing.command_expired",
  "data": { "command": { "id": "5d6e7f80-1a2b-4c3d-8e9f-0a1b2c3d4e5f", "type": "delist", "state": "expired", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "platform": "ebay", "externalId": "296512345678", "payload": { "reason": "sold_elsewhere" }, "reason": "not acknowledged in time", "createdAt": "2026-11-18T14:02:11.000Z", "ackedAt": null, "completedAt": null, "expiresAt": "2026-11-18T14:17:11.000Z" }, "at": "2026-11-18T14:17:12.000Z" }
}
```

### `order.tracking_requested`

An order command, to the app that reported the order (scope `orders:manage`), for an order on a marketplace only the app reaches: add tracking (`command.type: "submit_tracking"`, with `trackingNumber` and `carrier` in `command.payload`) or take it off (`"remove_tracking"`, the same event, told apart by `command.type`). Same lifecycle as the listing commands: `POST /v1/listing-commands/{id}/ack`, then `.../complete` or `.../fail`. The ack/complete/fail calls need the `orders:manage` scope too. Completing a `submit_tracking` marks the tracking as submitted in Crossly. Unacknowledged commands are re-delivered with backoff. Dedupe on `command.id`.

```json
{
  "type": "order.tracking_requested",
  "data": { "command": { "id": "8091a2b3-4c5d-4e6f-9a1b-2c3d4e5f6072", "type": "submit_tracking", "state": "pending", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "platform": "ebay", "externalId": "296512345678", "orderId": "0a1b2c3d-4e5f-6789-abcd-ef0123456789", "platformOrderId": "12-34567-89012", "payload": { "trackingNumber": "9400111899223344556677", "carrier": "usps", "platformOrderId": "12-34567-89012" }, "reason": null, "createdAt": "2026-11-18T14:02:11.000Z", "ackedAt": null, "completedAt": null, "expiresAt": "2026-11-18T16:02:11.000Z" }, "at": "2026-11-18T14:02:11.000Z" }
}
```

### `order.cancel_requested`

An order command (`command.type: "cancel_order"`, scope `orders:manage`): cancel the order on the marketplace. Crossly cancels the order (status, stock release) only after you complete the command, never before; if you fail it, nothing changes in Crossly and the seller is told. `command.payload.reason` carries the cancellation reason when there is one.

```json
{
  "type": "order.cancel_requested",
  "data": { "command": { "id": "91a2b3c4-5d6e-4f70-8b1c-3d4e5f607183", "type": "cancel_order", "state": "pending", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "platform": "ebay", "externalId": "296512345678", "orderId": "0a1b2c3d-4e5f-6789-abcd-ef0123456789", "platformOrderId": "12-34567-89012", "payload": { "reason": "out_of_stock", "platformOrderId": "12-34567-89012" }, "reason": null, "createdAt": "2026-11-18T14:02:11.000Z", "ackedAt": null, "completedAt": null, "expiresAt": "2026-11-18T14:17:11.000Z" }, "at": "2026-11-18T14:02:11.000Z" }
}
```

### `order.refund_requested`

An order command (`command.type: "refund_order"`, scope `orders:manage`): refund the buyer on the marketplace. Completing it **requires** `platformRefundId` and `amount` in the complete body; Crossly then finishes the refund and stamps the order and sale. Failing or expiring it marks the pending refund as failed, and the seller may retry. Refunds have the longest window, 24 hours once acknowledged.

```json
{
  "type": "order.refund_requested",
  "data": { "command": { "id": "a2b3c4d5-6e7f-4081-9c2d-4e5f60718294", "type": "refund_order", "state": "pending", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "platform": "ebay", "externalId": "296512345678", "orderId": "0a1b2c3d-4e5f-6789-abcd-ef0123456789", "platformOrderId": "12-34567-89012", "payload": { "refundId": "c3d4e5f6-7081-4192-8d3e-5f6071829305", "platformOrderId": "12-34567-89012" }, "reason": null, "createdAt": "2026-11-18T14:02:11.000Z", "ackedAt": null, "completedAt": null, "expiresAt": "2026-11-18T14:17:11.000Z" }, "at": "2026-11-18T14:02:11.000Z" }
}
```

### `order.message_requested`

An order command (`command.type: "message_buyer"`, scope `orders:manage`): send the seller's message to the buyer through the marketplace. Completing it marks the message as sent in Crossly (pass `platformMessageId` when the marketplace issues one); failing or expiring it marks the message as failed.

```json
{
  "type": "order.message_requested",
  "data": { "command": { "id": "b3c4d5e6-7f80-4293-8e4f-60718293a416", "type": "message_buyer", "state": "pending", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "platform": "ebay", "externalId": "296512345678", "orderId": "0a1b2c3d-4e5f-6789-abcd-ef0123456789", "platformOrderId": "12-34567-89012", "payload": { "messageId": "d4e5f607-8192-43a3-9f50-718293a4b527", "platformOrderId": "12-34567-89012" }, "reason": null, "createdAt": "2026-11-18T14:02:11.000Z", "ackedAt": null, "completedAt": null, "expiresAt": "2026-11-18T14:17:11.000Z" }, "at": "2026-11-18T14:02:11.000Z" }
}
```

### `command.expired`

Any command, listing or order, passed its deadline unfinished (`state: "expired"`). It goes to the managing app for every command type; listing commands also fire the older `listing.command_expired` alias. Subscribe with `listings:manage` or `orders:manage`. The seller is told the marketplace was not updated.

```json
{
  "type": "command.expired",
  "data": { "command": { "id": "a2b3c4d5-6e7f-4081-9c2d-4e5f60718294", "type": "refund_order", "state": "expired", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "platform": "ebay", "externalId": "296512345678", "orderId": "0a1b2c3d-4e5f-6789-abcd-ef0123456789", "platformOrderId": "12-34567-89012", "payload": {}, "reason": "not acknowledged in time", "createdAt": "2026-11-18T14:02:11.000Z", "ackedAt": null, "completedAt": null, "expiresAt": "2026-11-18T14:17:11.000Z" }, "at": "2026-11-18T14:17:12.000Z" }
}
```

### `command.cancelled`

Crossly withdrew an open command (`state: "cancelled"`) because the listing was unlinked, Crossly took the item over, or the seller acted directly. Stop working on it; completing or failing it afterwards is refused as a state conflict. Subscribe with `listings:manage` or `orders:manage`.

```json
{
  "type": "command.cancelled",
  "data": { "command": { "id": "5d6e7f80-1a2b-4c3d-8e9f-0a1b2c3d4e5f", "type": "delist", "state": "cancelled", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "platform": "ebay", "externalId": "296512345678", "orderId": null, "platformOrderId": null, "payload": { "reason": "sold_elsewhere" }, "reason": "taken over by Crossly", "createdAt": "2026-11-18T14:02:11.000Z", "ackedAt": null, "completedAt": null, "expiresAt": "2026-11-18T14:17:11.000Z" }, "at": "2026-11-18T14:05:00.000Z" }
}
```

### `inventory.quantity_changed`

Fires when an inventory item's stock changes, from any path: a sale, a cancellation, a return, a dashboard or API edit (`PATCH /v1/inventory/:id`, bulk quantity), a POS count. A stock-syncing or dropshipping app listens to this instead of polling `GET /v1/inventory`. An app's subscription needs the `inventory:read` scope.

The payload is the item's counters **after** the change, not a delta, so a missed or reordered delivery is corrected by the next one. `quantityAvailable` is what the marketplaces advertise, `quantityReserved` is sold and not yet shipped, `quantitySold` is the lifetime shipped count, and `quantity` is `quantityAvailable + quantityReserved`. `soldOut` is `quantityAvailable === 0`. `reason` is one of `set`, `adjusted`, `sale`, `fulfilled`, `cancelled`, `removed`, `unfulfilled`, `returned`, `restocked`, `decremented`; a `sale` event also carries `orderId`, `saleId` and `platform`. It fires only after the change committed. An edit that leaves the number where it was fires nothing on the bulk path.

```json
{
  "type": "inventory.quantity_changed",
  "data": {
    "inventoryItemId":   "3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d",
    "sku":               "LEV-501-3232",
    "quantity":          3,
    "quantityAvailable": 2,
    "quantityReserved":  1,
    "quantitySold":      5,
    "soldOut":           false,
    "reason":            "sale",
    "orderId":           "0a1b2c3d-4e5f-6789-abcd-ef0123456789",
    "saleId":            "f9e8d7c6-b5a4-3210-9876-543210fedcba",
    "platform":          "poshmark",
    "changedAt":         "2026-05-22T19:08:42.300Z"
  }
}
```

### `offer.received`

Fires the moment the offers poller sees a new offer on any platform whose adapter reports offers. Offers are time-boxed — 24 hours on Poshmark — so this is the event most worth pushing rather than polling for.

Fires once per offer, on first sight. Re-polling the same offer does not re-fire it.

```json
{
  "type": "offer.received",
  "data": {
    "offerId":     "9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d",
    "platform":    "poshmark",
    "listingId":   "1f2e3d4c-5b6a-7908-1234-abcdef012345",
    "buyerHandle": "denimhead_kc",
    "offerCents":  7500,
    "receivedAt":  "2026-09-11T14:02:11.000Z"
  }
}
```

`listingId` is `null` when the offer arrived on a listing Crossly has not polled into its own database yet.

### `offer.accepted`

### `offer.declined`

### `offer.countered`

Fire when an offer is answered. `automated` distinguishes an `inbox.offer_auto_respond` rule from a human clicking the button, and `reason` is that rule's own explanation — the same text shown in the run history.

`counterCents` is present only on `offer.countered`.

```json
{
  "type": "offer.countered",
  "data": {
    "offerId":      "9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d",
    "platform":     "poshmark",
    "listingId":    "1f2e3d4c-5b6a-7908-1234-abcdef012345",
    "buyerHandle":  "denimhead_kc",
    "offerCents":   7500,
    "counterCents": 8900,
    "reason":       "78.9% of full is between your lines; countering at $89.00 (split the difference).",
    "automated":    true
  }
}
```

### `message.received`

Fires when a new buyer message arrives in a connected marketplace inbox (read by Crossly's servers; no browser needs to be open).

```json
{
  "type": "message.received",
  "data": {
    "conversationId": "5d4c3b2a-1f0e-9d8c-7b6a-5f4e3d2c1b0a",
    "platform":       "poshmark",
    "buyerUsername":  "denimhead_kc",
    "messageBody":    "Would you take $75 + free shipping?"
  }
}
```

### `connection.disconnected`

Fires when a platform connection goes dead — an expired cookie jar, a revoked OAuth token, a password change on the marketplace.

Worth subscribing to even if you ignore everything else: a dead session silently stops every sync for that platform. The seller sees a banner in the dashboard; an integration sees nothing at all unless it's told, which is how "why did my sales stop updating three days ago" happens.

```json
{
  "type": "connection.disconnected",
  "data": {
    "platform": "poshmark",
    "accountSlot": 1,
    "reason":    "session_expired",
    "detectedAt": "2026-09-11T14:02:11.000Z"
  }
}
```

### `automation.failed`

Fires when an automation rule's action fails. An automation that fails tends to keep failing, so this exists to surface the first one rather than the fiftieth.

`consecutiveFailures` lets you decide how loud to be — one failure is usually transient, ten means the rule is broken.

```json
{
  "type": "automation.failed",
  "data": {
    "ruleId":   "8c7b6a59-4d3e-2f1a-0b9c-8d7e6f5a4b3c",
    "ruleName": "Drop price 5% every 7 days",
    "actionId": "listing.price_drop",
    "error":    "poshmark session expired",
    "consecutiveFailures": 3
  }
}
```

### `world.sale`

Fires when a Crossly order line came from Crossly World: a buyer added it from your room's shelf, an offer dock, a drop line or another world surface, then checked out. One event per line, to the seller. `via` says where in the world it started (`room:<slug>` and the like).

```json
{
  "type": "world.sale",
  "data": {
    "platformListingId": "2f1e0d9c-8b7a-6f5e-4d3c-2b1a0f9e8d7c",
    "via": "room:ann-vintage",
    "buyerUserId": "6a5b4c3d-2e1f-0a9b-8c7d-6e5f4a3b2c1d"
  }
}
```

### `stall.booked`

Fires when a stall on a Street Market spot is booked: to the seller who booked it (`role: "booker"`) and to the owner of the spot (`role: "owner"`), when there is one.

```json
{
  "type": "stall.booked",
  "data": {
    "bookingId": "0d9c8b7a-6f5e-4d3c-2b1a-0f9e8d7c6b5a",
    "spotIndex": 3,
    "role": "booker",
    "startsAt": "2026-10-09T18:00:00.000Z",
    "endsAt":   "2026-10-09T23:00:00.000Z"
  }
}
```

### `space.event_starting`

Fires ten minutes before an event in your Space starts, to its host, with how many people said they are going.

```json
{
  "type": "space.event_starting",
  "data": {
    "eventId":  "9c8b7a6f-5e4d-3c2b-1a0f-9e8d7c6b5a4f",
    "title":    "Friday card swap",
    "spaceSlug": "ann-card-club",
    "startsAt": "2026-10-09T19:00:00.000Z",
    "going":    14
  }
}
```

### `drop.won`

Fires when the draw for a drop line you joined gives you a unit: your checkout hold is open until `holdExpiresAt` (15 minutes). `href` is the drop's page.

```json
{
  "type": "drop.won",
  "data": {
    "dropId": "7a6f5e4d-3c2b-1a0f-9e8d-7c6b5a4f3e2d",
    "title":  "Jordan 4 Retro Bred Reimagined",
    "holdExpiresAt": "2026-10-09T19:15:00.000Z",
    "href": "/world/drops/7a6f5e4d-3c2b-1a0f-9e8d-7c6b5a4f3e2d"
  }
}
```

### `auction.lot_sold`

Fires when a lot in your live auction is hammered to a bidder: they now hold an accepted offer at the hammer price, payable until `payBy` (48 hours). Sent once per win.

```json
{
  "type": "auction.lot_sold",
  "data": {
    "platformListingId": "5e4d3c2b-1a0f-9e8d-7c6b-5a4f3e2d1c0b",
    "offerId":     "4d3c2b1a-0f9e-8d7c-6b5a-4f3e2d1c0b9a",
    "hammerCents": 12500,
    "payBy":       "2026-10-11T19:20:00.000Z"
  }
}
```

### `room.visit_digest`

Once a day, for each of your public rooms that had visitors the day before (UTC): how many people looked round, how many looks and close inspections items got, and how many times visitors said they would buy something the room shows but does not sell. Counts only, never who.

```json
{
  "type": "room.visit_digest",
  "data": {
    "day":      "2026-10-08",
    "sceneId":  "3c2b1a0f-9e8d-7c6b-5a4f-3e2d1c0b9a8f",
    "slug":     "ann-vintage",
    "name":     "Ann Vintage",
    "viewers":  41,
    "looks":    230,
    "inspects": 37,
    "wants":    4
  }
}
```

### `appraisal.answered`

Fires when a verified collector answers a price check you asked in Crossly World, with their value and how many answers it has now. Accept one on crossly.net to close it.

```json
{
  "type": "appraisal.answered",
  "data": {
    "requestId":  "2b1a0f9e-8d7c-6b5a-4f3e-2d1c0b9a8f7e",
    "title":      "1999 Pokemon Base Set Charizard, raw",
    "answerId":   "1a0f9e8d-7c6b-5a4f-3e2d-1c0b9a8f7e6d",
    "valueCents": 42000,
    "answers":    2
  }
}
```

### `world.hunt_finished`

Fires when you take the Crystal key in the Great Hunt and clear the Gate in the Commons: the season, your rank through the Gate this season, whether you are one of the first few who earn its title, and when. Keys are picked up by walking to them in Crossly World; the prizes are pins, never money.

```json
{
  "type": "world.hunt_finished",
  "data": {
    "season":     "s1-three-keys",
    "seasonName": "Season 1: The Three Keys",
    "rank":       3,
    "titled":     true,
    "finishedAt": "2026-10-12T19:04:11.000Z"
  }
}
```

### `world.trial_record`

Fires when you ride a lap of a Hoverboard Time Trials course in Crossly World faster than your best ever (`personalBest`) or your best this week (`weekBest`). Laps are timed by Crossly from where it saw you ride -- through the arch, every ring in order, on the board -- never from a client's claim. `weeklyTop` is true when the lap put you first on this week's board, `courseRecord` when nobody has ever ridden the course faster. Times are milliseconds; weeks start on Monday (UTC). Prizes are pins, never money.

```json
{
  "type": "world.trial_record",
  "data": {
    "course":         "commons-loop",
    "courseName":     "The Commons Loop",
    "ms":             19420,
    "week":           "2026-10-05",
    "personalBest":   true,
    "weekBest":       true,
    "weeklyTop":      false,
    "courseRecord":   false,
    "weekRank":       3,
    "allTimeRank":    7,
    "previousBestMs": 20110,
    "setAt":          "2026-10-07T19:04:11.000Z"
  }
}
```

### `game.reviewed`

Fires when a person reviews a version of a game package you submitted with `@crossly/world-kit publish` (or `POST /v1/world/games/packages`). Approved means it is in the Game Directory and its store is on sale; a rejection always carries the reviewer's note.

```json
{
  "type": "game.reviewed",
  "data": {
    "packageId": "6f1e2d3c-4b5a-6978-8a9b-0c1d2e3f4a5b",
    "slug":      "tap-duel",
    "name":      "Tap Duel",
    "version":   "1.2.0",
    "approved":  true,
    "note":      null
  }
}
```

### `game.reward_granted`

Fires when a game you played grants you a reward from its `game.json` table. A COSM or CBX reward with no funded pool is recorded as `unfunded`: nothing is paid, nothing is owed.

```json
{
  "type": "game.reward_granted",
  "data": {
    "packageId": "6f1e2d3c-4b5a-6978-8a9b-0c1d2e3f4a5b",
    "game":      "Tap Duel",
    "rewardId":  "duel-winner",
    "grant":     "pin",
    "amount":    null,
    "status":    "granted"
  }
}
```

### `contest.entered`

Fires when somebody enters a skill contest you set up. A paid entry fires when it is made; its payment settles separately.

```json
{
  "type": "contest.entered",
  "data": {
    "contestId": "0a1b2c3d-4e5f-6071-8293-a4b5c6d7e8f9",
    "title":     "Friday duel",
    "entryId":   "9f8e7d6c-5b4a-3928-1706-f5e4d3c2b1a0",
    "entryMode": "free"
  }
}
```

### `contest.settled`

Fires when your contest closes and its prizes are allocated, best score first and ties to whoever got there first.

```json
{
  "type": "contest.settled",
  "data": {
    "contestId": "0a1b2c3d-4e5f-6071-8293-a4b5c6d7e8f9",
    "title":     "Friday duel",
    "winners":   3,
    "prizes":    [{ "place": 1, "kind": "cbx", "amount": 50 }]
  }
}
```

### `contest.prize_won`

Fires when you place in a contest. `status` is `granted`, or `owed_cbx` / `owed_cosm` / `owed_item` / `owed_pin` while that prize's gate is closed.

```json
{
  "type": "contest.prize_won",
  "data": {
    "contestId": "0a1b2c3d-4e5f-6071-8293-a4b5c6d7e8f9",
    "title":     "Friday duel",
    "place":     1,
    "kind":      "cbx",
    "amount":    50,
    "status":    "owed_cbx"
  }
}
```

### `capability.reviewed`

Fires when a capability declaration of yours that needed review is approved (it is live) or rejected, with the note. `chain` is `cosm` for a COSM design, with the design id as `contract`.

```json
{
  "type": "capability.reviewed",
  "data": {
    "declarationId": "5e4d3c2b-1a09-8f7e-6d5c-4b3a29180f7e",
    "chain":         "base",
    "contract":      "0xabc0000000000000000000000000000000000001",
    "approved":      true,
    "note":          null
  }
}
```

### `vault.alert`

A Vault Markets alert of a kind you chose to send to webhooks (Vault Markets → Alerts). Margin calls, ADL and P2P loan events cannot be switched off.

~~~json
{
  "type": "vault.alert",
  "data": {
    "alertId":   "7f0c1d3e-0000-4000-8000-000000000001",
    "kind":      "price",
    "title":     "PSA 10 Charizard: bid crossed $400",
    "body":      "Best bid is now $405.",
    "url":       "https://crossly.net/shop/vault/markets/…",
    "createdAt": "2026-10-09T12:00:00.000Z"

### `game.published`

Fires when a version of your game is approved and goes live on the Game Directory.

```json
{
  "type": "game.published",
  "data": {
    "packageId": "6f1e2d3c-4b5a-6978-8a9b-0c1d2e3f4a5b",
    "slug": "tap-duel",
    "name": "Tap Duel",
    "version": "1.2.0"
  }
}
~~~

### `game.played`

Fires when players who had not played your game yet today played it. A count, never who; at most once per player per game per UTC day.

```json
{
  "type": "game.played",
  "data": {
    "packageId": "6f1e2d3c-4b5a-6978-8a9b-0c1d2e3f4a5b",
    "slug": "tap-duel",
    "name": "Tap Duel",
    "place": "commons",
    "newPlayersToday": 2
  }
}
```

### `game.ended`

Fires when a round of your game ends. `attributedWinners` counts the winners who were signed in.

```json
{
  "type": "game.ended",
  "data": {
    "packageId": "6f1e2d3c-4b5a-6978-8a9b-0c1d2e3f4a5b",
    "slug": "tap-duel",
    "name": "Tap Duel",
    "place": "commons",
    "winners": 1,
    "attributedWinners": 1
  }
}
```

### `game.reported`

Fires when a player reports your game to Crossly staff, with the reason (`broken`, `unfair`, `offensive`, `scam`, `other`). Never who reported it.

```json
{
  "type": "game.reported",
  "data": {
    "packageId": "6f1e2d3c-4b5a-6978-8a9b-0c1d2e3f4a5b",
    "slug": "tap-duel",
    "name": "Tap Duel",
    "reason": "broken"
  }
}
```

### `capability.declared`

Fires when a capability declaration of yours goes live: at once, or when a reviewer approves it. `kinds` lists what it declares.

```json
{
  "type": "capability.declared",
  "data": {
    "declarationId": "5e4d3c2b-1a09-8f7e-6d5c-4b3a29180f7e",
    "chain": "base",
    "contract": "0xabc0000000000000000000000000000000000001",
    "kinds": [
      "badge",
      "wear"
    ]
  }
}
```

### `capability.revoked`

Fires when you withdraw a live capability declaration.

```json
{
  "type": "capability.revoked",
  "data": {
    "declarationId": "5e4d3c2b-1a09-8f7e-6d5c-4b3a29180f7e",
    "chain": "base",
    "contract": "0xabc0000000000000000000000000000000000001",
    "kinds": [
      "badge",
      "wear"
    ]
  }
}
```

### `capability.used`

Fires when a holder uses one of your declared capabilities (a gate opened, a wearable worn). At most once per holder, kind and UTC day, never who.

```json
{
  "type": "capability.used",
  "data": {
    "chain": "base",
    "contract": "0xabc0000000000000000000000000000000000001",
    "kind": "gate"
  }
}
```

### `experience.subject_erased`

Fires when a player of one of your Crossly Carnival games deletes their Crossly account. Crossly has already deleted every DataStore key (all versions) and OrderedStore entry tagged with the player's pairwise `sub` in `userIds`, or whose key contains it. If your own back-end keeps data keyed by that `sub`, delete it too.

```json
{
  "type": "experience.subject_erased",
  "data": {
    "experienceId": "0c1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f",
    "sub": "Qm9yZWFsaXNUZXN0U3ViMQ",
    "keysRemoved": 3,
    "orderedRemoved": 1,
    "erasedAt": "2026-10-12T09:30:00.000Z"
  }
}
```

### `experience.reported`

Fires when a player reports something in one of your experiences: a player, an object, a chat line or the experience itself. Crossly safety reviews every report; this tells you it happened so you can look into your own systems. It never says who reported, and carries no chat text.

```json
{
  "type": "experience.reported",
  "data": {
    "experienceId": "0c1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f",
    "reportId": "5e6f7a8b-9c0d-4e1f-2a3b-4c5d6e7f8a9b",
    "targetKind": "chat_line",
    "reason": "harassment",
    "createdAt": "2026-10-12T09:30:00.000Z"
  }
}
```

### `experience.moderated`

Fires when Crossly safety acts on one of your experiences: it was unlisted or taken down, or you received a strike. `rule` is the policy rule applied; appeal with `POST /v1/worlds/experiences/{id}/moderation/appeals` citing `actionId`.

```json
{
  "type": "experience.moderated",
  "data": {
    "experienceId": "0c1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f",
    "action": "unlist",
    "rule": "inappropriate_content",
    "reason": "Sexual content in a place rated Everyone.",
    "actionId": "6f7a8b9c-0d1e-4f2a-3b4c-5d6e7f8a9b0c",
    "at": "2026-10-12T09:45:00.000Z"
  }
}
```

### `world.purchase`

Fires when a player buys something your experience sells. Grant it from your server's `Marketplace.onReceipt` (or your back-end, then acknowledge with `POST /v1/worlds/experiences/{id}/receipts/{orderId}/ack`). Keyed by the player's pairwise `sub`, never their account.

```json
{
  "type": "world.purchase",
  "data": {
    "experienceId": "0b9c8d7e-6f5a-4b3c-2d1e-0f9a8b7c6d5e",
    "receiptId": "7f6e5d4c-3b2a-1908-7f6e-5d4c3b2a1908",
    "orderId": "pi_3Q0example",
    "productId": "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d",
    "productKind": "product",
    "sub": "k3Jx9Qm2Lp8Vt4Rw7Yz1Ab",
    "priceCents": 499,
    "drop": null
  }
}
```

### `world.subscription_renewed`

Fires when an experience subscription or private server renews for another month.

```json
{
  "type": "world.subscription_renewed",
  "data": {
    "experienceId": "0b9c8d7e-6f5a-4b3c-2d1e-0f9a8b7c6d5e",
    "receiptId": "8a7b6c5d-4e3f-2a1b-0c9d-8e7f6a5b4c3d",
    "orderId": "pi_3Q1example",
    "productId": "2b3c4d5e-6f7a-4b8c-9d0e-1f2a3b4c5d6e",
    "sub": "k3Jx9Qm2Lp8Vt4Rw7Yz1Ab",
    "periodEnd": "2026-12-12T00:00:00.000Z"
  }
}
```

### `world.receipt_refunded`

Fires when a purchase in your experience is refunded or charged back. Passes, paid access and subscriptions stop on their own; take back a developer product you already granted.

```json
{
  "type": "world.receipt_refunded",
  "data": {
    "experienceId": "0b9c8d7e-6f5a-4b3c-2d1e-0f9a8b7c6d5e",
    "receiptId": "7f6e5d4c-3b2a-1908-7f6e-5d4c3b2a1908",
    "orderId": "pi_3Q0example",
    "state": "refunded",
    "sub": "k3Jx9Qm2Lp8Vt4Rw7Yz1Ab"
  }
}
```

### `world.payout_sent`

Fires when your monthly Worlds creator payout goes out through Stripe Connect.

```json
{
  "type": "world.payout_sent",
  "data": {
    "payoutId": "3c4d5e6f-7a8b-4c9d-0e1f-2a3b4c5d6e7f",
    "period": "2026-11",
    "amountCents": 12840
  }
}
```

### `world.alert`

Fires when an analytics alert fires for one of your experiences: a crash or script-error spike, a retention drop, a revenue drop or spike, economy inflation, or an experiment its guardrail stopped. Warnings wait out your quiet hours; critical alerts always go out. Configure the rules with `PUT /v1/worlds/experiences/{id}/alerts/settings`.

```json
{
  "type": "world.alert",
  "data": {
    "alertId": "7a8b9c0d-1e2f-4a3b-4c5d-6e7f8a9b0c1d",
    "experienceId": "0b9c8d7e-6f5a-4b3c-2d1e-0f9a8b7c6d5e",
    "experience": "Neon Obby",
    "kind": "crash_spike",
    "severity": "critical",
    "message": "Server crashes rose to 6 in the last hour (usual: 0).",
    "data": { "crashes": 6, "baseline": 0 },
    "firedAt": "2026-10-12T10:00:00.000Z"
  }
}
```

### `world.rewards_credited`

Fires when a month of the Creator Rewards engagement pool is credited to you (as an experience owner or revenue-split payee). The amount is already in your creator ledger and pays out with your next monthly payout.

```json
{
  "type": "world.rewards_credited",
  "data": {
    "month": "2026-08",
    "totalCents": 4210,
    "experiences": [
      { "experienceId": "0b9c8d7e-6f5a-4b3c-2d1e-0f9a8b7c6d5e", "countedMinutes": 18240, "countedPlayers": 211, "cents": 4210 }
    ]
  }
}
```

### `app.certification_decided`

Fires when Crossly decides your OAuth app's Worlds client certification. `approved` lets anyone grant your app `worlds:play`; `revoked` stops every token of the app using it.

```json
{
  "type": "app.certification_decided",
  "data": {
    "appId": "5e6f7a8b-9c0d-4e1f-2a3b-4c5d6e7f8a9b",
    "decision": "approved",
    "clientVersion": "1.4.0",
    "notes": "Report menu and chat filter confirmed on Quest 3."
  }
}
```

### `app.verification_decided`

Fires when Crossly decides your OAuth app's verification, scope by scope, or revokes it.

```json
{
  "type": "app.verification_decided",
  "data": {
    "appId": "5e6f7a8b-9c0d-4e1f-2a3b-4c5d6e7f8a9b",
    "status": "approved",
    "approvedScopes": ["worlds:publish"],
    "decisions": { "worlds:publish": { "decision": "approved", "note": "CI publisher" }, "worlds:monetize": { "decision": "rejected", "note": "No pricing UI yet" } },
    "notes": "Domain and policies confirmed."
  }
}
```

### `test.ping`

Sent by the "Send test" button. Has no production trigger and is safe to ignore in your handler beyond logging.

```json
{
  "type": "test.ping",
  "data": {
    "message": "Hello from Crossly!",
    "timestamp": "2026-05-25T17:08:42.110Z"
  }
}
```

## Subscribing to everything

Pass `"events": []` (or omit the field) on create to subscribe to every event. This is convenient for catch-all sinks like an ops dashboard, but make sure your handler tolerates events it doesn't recognize:

```ts
switch (event.type) {
  case 'sale.detected': /* ... */ break;
  case 'order.shipped': /* ... */ break;
  default:
    // Log + ignore; new event types may ship without a code change on our side
    console.log('unhandled event', event.type);
}
```

## SDK

```ts
import { createClient } from '@crossly/sdk';
const crossly = createClient({ pat: process.env.CROSSLY_PAT! });

// Subscribe
const hook = await crossly.webhooks.create({
  url: 'https://hooks.example.com/crossly',
  events: ['sale.detected', 'order.shipped'],
}) as { id: string; secret: string };

console.log('STORE THIS NOW:', hook.secret);

// List
const { webhooks } = await crossly.webhooks.list() as {
  webhooks: Array<{ id: string; url: string; enabled: boolean }>;
};

// Delete
await crossly.webhooks.delete(hook.id);
```

## Related

- [Sale detection](https://crossly.net/guides/sale-detection) — what fires `sale.detected`
- [Orders](https://crossly.net/docs/api-orders) — shipped / delivered / refund flow
- [Errors](https://crossly.net/docs/api-errors) — idempotent handling pairs well with webhook retries
- [SDKs, MCP & CLI](https://crossly.net/docs/api-sdks) — a verifier in every SDK language

---

<sub>Source: [https://crossly.net/docs/api-webhooks](https://crossly.net/docs/api-webhooks). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
