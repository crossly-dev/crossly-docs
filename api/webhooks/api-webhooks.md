<!-- Synced from https://crossly.net/docs/api-webhooks.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Webhooks

> Read this page on crossly.net: **[crossly.net/docs/api-webhooks](https://crossly.net/docs/api-webhooks)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

Webhooks let Crossly push events to your infrastructure the moment they happen — no polling, no rate-limit drag. Each subscription is a URL + a list of event names + a secret. We POST a JSON envelope to the URL, sign it Stripe-style, and retry with exponential backoff on failure.

Crossly sends 269 kinds of event, all listed in the [event catalog](#event-catalog) below. Register endpoints in **Settings → API & developers → Webhooks** or with `POST /v1/webhooks`, and forward them to your machine while you build with `crossly dev --forward http://localhost:3000/webhooks` (no tunnel needed).

Required scope: `webhooks:read` for reads, `webhooks:write` to create / delete.

**Registered by an OAuth app.** A subscription an app creates with its access token belongs to that app and to the seller's grant: the app lists, tests and deletes only its own subscriptions (never the seller's or another app's), it receives only the events its granted scopes cover (`order.*` (including `order.refunded`), `refund.issued` and `return.*` need `orders:read`; `sale.*` `sales:read` or `orders:read`; `listing.*` `listings:read`; `drop.*` (your drops) `listings:read`, the same scope the drop routes read under, and `drop.won` (a hold of yours as a buyer) `buyer:cart:read` or `world:read`; `message.*` `inbox:read`), and it is deleted the moment the seller disconnects the app. The seller sees every subscription, the app's included, in their settings.

## Subscribe via the dashboard

The UI path is the simplest:

1. **Settings → API & developers → Webhooks**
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

`GET /v1/webhooks/{id}/deliveries/{deliveryId}` (`webhooks:read`) returns one delivery in full: the `request` Crossly sent (the body, and the headers without secrets; the signature header is computed per attempt and shown as a placeholder) and the `response` from your endpoint (`statusCode`, `body` cut to 2,000 characters, `durationMs`). SDK: `webhooks.delivery(id, deliveryId)`. MCP: `get_webhook_delivery`. In the dashboard it is Settings › API › Webhooks › a webhook › Deliveries.

### Rotating the signing secret

`POST /v1/webhooks/{id}/rotate-secret` (`webhooks:write`, signed JSON webhooks only) returns a new `secret` once, with `rotatedAt` and `previousValidUntil`. For 24 hours after a rotation every delivery is signed with both secrets, the old one first: `Crossly-Signature: t=<unix>,v1=<old>,v1=<new>`. Accept the request when any `v1` matches the secret you hold (the TypeScript SDK's `verifyWebhook` does; a verifier that keeps only the last `v1` still passes with the new secret), and swap the secret on your receiver any time in that window. Rotating again inside the window keeps only the most recent old secret. SDK: `webhooks.rotateSecret(id)`. MCP: `rotate_webhook_secret`. In the dashboard: Settings › API › Webhooks › a webhook › Signing.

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

Every event Crossly can send, generated from `packages/api-kit/src/lib/webhooks/event-catalog.ts`, the list every dispatch call site is typed against. The `test.ping` event is the **Send test** button's synthetic delivery and reaches every endpoint whatever it subscribes to.

**Sales**

| Event | Name | Fires when |
| --- | --- | --- |
| `sale.detected` | Sale detected | A new sale was detected on any platform. Carries `channel` (retail, wholesale, auction, live, world, pos), `invoiceId` and `poReference`. |
| `order.created` | Order created | An order was created from a sale. Carries `channel` (retail, wholesale, auction, live, world, pos), `invoiceId` and `poReference`. |
| `order.address_available` | Buyer address available | The buyer's shipping address arrived after the order was created: name, address and phone, ready to ship. |
| `order.shipped` | Order shipped | The order shipped: marked shipped, or the carrier's first in-network scan. Once per order. |
| `order.delivered` | Order delivered | The carrier reports the package delivered. |
| `order.cancelled` | Order cancelled | An order was cancelled before it shipped. |
| `refund.issued` | Refund issued | A refund was issued on a platform. |
| `order.refunded` | Order refunded | An order was refunded, in full or in part: the amount, the running total and whether anything is left. |
| `return.requested` | Return requested | A Crossly-marketplace buyer asked to return an order: the reason, their note and photos. |
| `return.resolved` | Return resolved | A return request closed: refunded in full or in part, no refund, or withdrawn by the buyer. |
| `listing.sold` | Item sold | A listing sold on any marketplace: the listing, order, sale, buyer and amounts in cents. One per order line. |
| `order.returned` | Order returned | The buyer returned an order (a return closed with the item back). |
| `order.disputed` | Order disputed | A buyer opened a case or a chargeback on an order: the reason and the deadline to respond. |
| `order.dispute_closed` | Dispute closed | A case on an order closed: who it was decided for and any amount refunded. |
| `order.ship_by_soon` | Ship-by date close | An unshipped order is close to its marketplace ship-by date. |
| `order.ship_by_overdue` | Ship-by date missed | An unshipped order passed its marketplace ship-by date. |
| `tracking.updated` | Tracking updated | A shipment's carrier status moved: in transit, out for delivery, an exception. |
| `payout.sent` | Payout sent | A marketplace or Crossly payout was sent to your bank: amount in cents and the expected arrival. |
| `payout.released` | Payout released | Funds held for an order were released and are available to pay out. |
| `payout.failed` | Payout failed | A payout did not go through: the amount and the reason the processor gave. |
| `feedback.received` | Feedback received | A buyer left feedback or a rating on an order. |
| `order.tracking_requested` | Tracking requested | Crossly asks the managing app to add (or remove) tracking on an order it reported, on a marketplace only the app reaches. |
| `order.cancel_requested` | Cancel requested | Crossly asks the managing app to cancel an order it reported. Crossly flips the order when the app completes. |
| `order.refund_requested` | Refund requested | Crossly asks the managing app to refund an order it reported; complete it with the marketplace refund id and amount. |
| `order.message_requested` | Message requested | Crossly asks the managing app to send the seller's message to the buyer of an order it reported. |
| `passport.transferred` | Passport transferred | The item sold and its passport moved to the new owner: the marketplace it sold on. |
| `passport.claimed` | Passport claimed | The new owner claimed the passport: they tapped the tag or entered the transfer code. |
| `live.show_scheduled` | Live show scheduled | One of your Crossly Live shows was scheduled: when it starts and when the 15-minute reminder is due. |
| `live.show_started` | Live show started | One of your Crossly Live shows started. |
| `live.show_ended` | Live show ended | One of your Crossly Live shows ended: viewers and sales. |
| `rental.requested` | Rental requested | A renter asked to book an item that needs approval; the card is authorized, not charged. |
| `rental.booked` | Rental booked | A rental was booked and paid: instantly, or when the seller approved the request. |
| `rental.declined` | Rental declined | The seller declined a rental request, or it lapsed unanswered; the hold was released. |
| `rental.cancelled` | Rental cancelled | A rental was cancelled before it shipped; carries the rent refunded under the cancellation tiers. |
| `rental.shipped` | Rental shipped | The item shipped to the renter, with the outbound tracking. |
| `rental.delivered` | Rental delivered | The item reached the renter (the carrier, or the renter confirming it). |
| `rental.extended` | Rental extended | The renter paid for more days; carries the new end date. |
| `rental.returned` | Rental returned | The item came back to the seller; carries any late days and late fee. |
| `rental.claim_filed` | Deposit claim filed | The seller claimed part of the deposit for damage, with the amount, note and photos. |
| `rental.deposit_released` | Deposit released | The rental closed: the deposit, less any claim and late fee, went back to the renter. |
| `rental.bought_out` | Rental bought out | The renter bought the item they were renting; rent paid is credited per the rent-to-own share. |
| `rental.not_returned` | Rental not returned | A rental is past due long enough to be reported not returned; the deposit is kept. |
| `rental.extension_requested` | Rental extension requested | The renter asked for more days; carries the days, the new end date and the price. Approve or decline it on the rental. |
| `rental.return_shipped` | Rental shipped back | The renter sent the item back, with the return tracking. |
| `rental.inspected` | Rental inspected | The seller inspected the returned item with its photos; carries the checklist items that were not OK. |
| `rental.overdue` | Rental overdue | A rental is past its return date (sent on the second late day and when the deposit can be claimed); carries the late days. |
| `rental.claim_disputed` | Deposit claim disputed | The renter disputed a deposit claim; Crossly reviews it and decides. |
| `rental.claim_resolved` | Deposit claim resolved | A disputed deposit claim was decided; carries the amount that stands. |
| `rental.pickup_due` | Rental ships out tomorrow | A booked rental starts tomorrow and has not shipped yet (the daily rentals sweep). |
| `rental.return_due` | Rental due back tomorrow | A rental is due to ship back tomorrow (the daily rentals sweep). |
| `rental.status_changed` | Rental step | Any later step of a rental (shipped, delivered, extended, returned, late...): the step as status. |
| `layaway.payment` | Layaway payment | A layaway plan received a payment: the amount and what is left. |
| `vault.sale_assigned` | Sale assigned (vault or own stock) | A sale of an item with vaulted units: how many the vault ships and how many you ship, by your Sell from first choice. |
| `group_buy.created` | Group buy started | You started a group buy: listing, price tiers by committed quantity, goal, deadline and payment mode. |
| `group_buy.updated` | Group buy edited | A group buy you run was edited (copy, visibility, placement, tiers before anyone joined). |
| `group_buy.joined` | Buyer joined a group buy | A buyer committed units to your group buy: quantity, committed total and the price reached (never who). |
| `group_buy.left` | Buyer left a group buy | A buyer withdrew from your group buy; their hold or charge was released or refunded. |
| `group_buy.tier_reached` | Group buy tier reached | Committed units reached a lower price tier: the new unit price and the next tier. |
| `group_buy.extended` | Group buy extended | The deadline moved: by you, or once by the goal-miss policy. |
| `group_buy.closed` | Group buy closed | The group buy closed and charged its buyers at the reached price: units, price and revenue. |
| `group_buy.cancelled` | Group buy cancelled | The group buy was cancelled (by you, or for missing its minimum) and every buyer was released or refunded. |
| `loyalty.tier_changed` | Loyalty tier changed | A loyalty club member moved up or down a tier (or was placed by hand): from, to and the perks granted or revoked. |
| `loyalty.points_awarded` | Loyalty points awarded | A member earned points outside checkout: a hunt prize, an event check-in, a verified photo review or a captured group buy (source, points, new balance). |
| `loyalty.reward_redeemed` | Loyalty reward redeemed | A member spent points on a reward from your rewards shelf: the reward, its cost, the perk granted and the balance left. |
| `club.joined` | Club joined | A buyer joined your loyalty club (never who). |
| `referral.activated` | Referral activated | Somebody you referred became active. |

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
| `listing.published` | Listing published | A listing went live on a marketplace: the platform listing id and its URL. |
| `listing.publish_failed` | Publish failed | A listing could not be published on a marketplace: the platform and a plain reason (never the raw marketplace error). |
| `listing.price_dropped` | Price dropped | A listing price went down: the old and new price in cents and the drop. |
| `listing.delisted_externally` | Ended on the marketplace | A listing was ended on the marketplace itself, outside Crossly. |
| `listing.drift_detected` | Listing drifted | A live listing no longer matches Crossly: which fields differ. |
| `listing.found_untracked` | Untracked listing found | A live marketplace listing was found that Crossly does not track yet. |
| `listing.liked` | Listing liked | A shopper liked or saved one of your listings. |
| `listing.commented` | Listing commented | A shopper commented on one of your listings. |
| `listing.watcher_added` | Watcher added | A shopper started watching one of your listings. |
| `listing.app_unlinked` | App unlinked a listing | A developer app stopped managing one of your listings (the listing stays live). |
| `bulk_batch.completed` | Bulk batch finished | A bulk publish, edit or delist batch finished: how many succeeded and failed. |

**Inventory**

| Event | Name | Fires when |
| --- | --- | --- |
| `inventory.created` | Item created | An inventory item was created, from any path (the dashboard, an import, the API, a vault purchase): its id, SKU, title and starting stock. |
| `inventory.quantity_changed` | Stock changed | An item's stock changed, from any path (a sale, a cancellation, a return, an edit, the API): the counts after the change, and soldOut when none are left. |
| `inventory.low_stock` | Stock low | An item's available quantity fell to or under its low-stock level. |
| `inventory.zero_qty` | Out of stock | An item's available quantity reached zero. |
| `inventory.restocked` | Restocked | An item came back in stock: a return, a recount or a restock. |
| `restock_prompt.created` | Restock suggested | Crossly suggests restocking an item that keeps selling. |
| `catalog_match.proposed` | Catalog match proposed | Crossly proposes linking an item to a catalog product by its identifier. |
| `grading.slab_graded` | Slab graded | A graded slab came back: the grader, grade and cert number on the item. |
| `passport.created` | Passport created | A product passport was made: a draft in the create flow, or one issued in a single step. |
| `passport.activated` | Passport live | A passport went live: its page opens for anyone who scans the tag or QR. |
| `passport.tag_bound` | Passport tag bound | An NFC tag was written and bound to a passport, and whether it was made read-only. |
| `passport.printed` | Passport labels printed | Passport labels were printed: sent to your printer agent, or made as a PDF. |
| `passport.custody_changed` | Passport custody changed | The item moved into or out of the Crossly vault, or a grading cert was attached. |
| `passport.revoked` | Passport revoked | A passport was revoked before the item sold (a lost or misprinted tag). |
| `vault.shipment_created` | Sent to the vault | You sent items to the Crossly vault: one box on a prepaid label, or a drop-off at a partner with its counter code. |
| `vault.unit_received` | Vault received a unit | A unit you sent in reached the vault shelf: its location and the inventory item it came from. |
| `grading.order_paid` | Grading submission paid | A grading submission through Crossly was paid: its grader, service, card count and total. |
| `grading.order_status_changed` | Grading submission moved | A grading submission moved on: shipped to the grader, received, grading, graded or back in your vault. |
| `grading.card_graded` | Card graded | A card in a grading submission came back with its grade and cert number; the grade is on the inventory item and its listings. |

**Offers**

| Event | Name | Fires when |
| --- | --- | --- |
| `offer.received` | Offer received | A buyer made an offer. |
| `offer.accepted` | Offer accepted | An offer was accepted, by you or an auto-respond rule. |
| `offer.declined` | Offer declined | An offer was declined. |
| `offer.countered` | Offer countered | An offer was countered. |
| `offer.updated` | Offer updated | An offer changed: the buyer raised it, or it expired or was withdrawn. |
| `trade_block.offer_received` | Trade Block offer received | Somebody offered on one of your Trade Block posts. |

**Messages**

| Event | Name | Fires when |
| --- | --- | --- |
| `message.received` | Message received | A buyer sent you a message. |
| `buyer.question` | Buyer question | A buyer message the inbox read as a question about an item. |
| `buyer.bundle_request` | Bundle request | A buyer asked for a bundle of several of your items. |
| `video_request.received` | Video request | A buyer asked for a video of an item. |

**Market**

| Event | Name | Fires when |
| --- | --- | --- |
| `market.competitor_underprice` | Competitor under your price | A comparable listing elsewhere is priced under yours: their price and the gap. |
| `comp_watchlist.hit` | Watchlist hit | A comp on your watchlist matched: the price and where. |
| `price_scout.drop` | Price Scout drop | Price Scout saw a market price drop for something you follow. |
| `reprice.proposed` | Reprice proposed | A repricing rule proposes a new price that waits for your approval: old and new price in cents. |
| `sale_event.started` | Sale started | One of your sales events started: the discount and its platforms. |
| `sale_event.ended` | Sale ended | One of your sales events ended. |

**Account**

| Event | Name | Fires when |
| --- | --- | --- |
| `connection.disconnected` | Connection lost | A platform session died; syncing for it has stopped until you reconnect. |
| `connection.lost` | Connection lost (detail) | A marketplace connection stopped working: the platform, account slot and a plain reason. |
| `connection.degraded` | Connection degraded | A marketplace connection is failing some calls: syncing is slower or partial. |
| `connection.restored` | Connection restored | A marketplace connection works again. |
| `connection.session_expiring` | Session expiring | A marketplace session expires soon; sign in again to keep it syncing. |
| `selling_limit.reached` | Selling limit reached | A marketplace selling limit was reached: the platform and the limit. |
| `import.completed` | Import finished | An import of listings or inventory finished: counts imported, merged and skipped. |
| `magic.draft_ready` | Magic List draft ready | A Magic List draft is ready to review and publish. |
| `shop.followed` | Shop followed | A shopper followed your Crossly shop (never who). |
| `billing.usage_threshold` | Plan usage threshold | A metered limit of a store's plan reached 75%, 90% or 100%: the limit, used of limit and whether low-priority workflows are held. |
| `automation.failed` | Automation failed | An automation run failed. |
| `workflow.event` | Workflow event | A workflow sent an event with "Send to my webhooks". |
| `detected_event.acted` | Event handled | A detected-events rule ran its plan on an inbound event (a sale, an order update, an ended listing...): the kind, the rule and the steps. |
| `detected_event.asked` | Event needs you | A detected-events rule is waiting for you to confirm what to do with an inbound event. |
| `detected_event.failed` | Event step failed | A step of a detected-events rule failed on an inbound event. |
| `detected_event.undone` | Event undone | You undid what a detected-events rule did on an inbound event. |
| `vault.alert` | Vault alert | A Vault Markets alert of a kind you send to webhooks in your vault alert settings. |
| `vault.auto_buy_purchased` | Auto-buy purchase | Auto-buy with payouts bought a unit from your want list into your vault: the item and what was paid. |
| `funding.application_decided` | Funding application decided | Your Crossly Funding application was approved, waitlisted, declined or sent to review, with every reason. |
| `funding.waitlist_promoted` | Funding line opened from the waitlist | The funding pool was funded and your waitlisted line opened. |
| `funding.draw_requested` | Draw requested | A team member requested a draw that needs approval under your spend controls. |
| `funding.draw_decided` | Draw approved or rejected | An approver approved or rejected a held draw. |
| `funding.draw_disbursed` | Draw disbursed | Restricted funding CBX was granted for a draw; the debt and its due date start now. |
| `funding.draw_spent` | Draw spent | Funding CBX was spent on an approved use (a wholesale order, labels, ads, fees). |
| `funding.repayment_applied` | Repayment applied | A repayment (from a payout, a direct payment or CBX) was applied to your line. |
| `funding.due_soon` | Repayment due soon | A draw is due within the reminder window. |
| `funding.late` | Repayment late | A draw passed its due date (and grace period) unpaid. |
| `funding.line_frozen` | Funding line frozen | Your line was frozen: no new draws until it is brought current. What is drawn is never accelerated. |
| `profile.milestone_earned` | Milestone earned | You earned a verified milestone shown on your public profile (first sale, 1,000 sales, $100k…), with its share page link. |

**Wholesale**

| Event | Name | Fires when |
| --- | --- | --- |
| `wholesale.access_requested` | Wholesale access requested | A business asked to see one of your trade catalogs: who, which catalog and their message. |
| `wholesale.access_decided` | Wholesale access decided | An access request was approved (by you or auto-approve) or declined, with the reason given. |
| `invoice.issued` | Invoice issued | An on-account invoice was issued for a trade order: number, amount, due date, net days and PO. |
| `invoice.paid` | Invoice paid | An invoice was paid in full, recorded by you or paid by the buyer through Crossly. |
| `invoice.overdue` | Invoice overdue | An open invoice passed its due date unpaid; on-account ordering for that buyer pauses. |

**World**

| Event | Name | Fires when |
| --- | --- | --- |
| `world.sale` | World sale | An order that started in Crossly World (a shelf, an offer dock, a drop line). |
| `world.showroom.created` | Showroom created | A new showroom was added to one of your stores. |
| `world.showroom.updated` | Showroom updated | A showroom’s name, look, hours, inventory or visibility changed. |
| `world.showroom.archived` | Showroom archived | A showroom was archived (made private, taken off its plots; never deleted). |
| `world.showroom.billing_failed` | Showroom payment failed | An extra showroom’s monthly payment did not go through; it closes after the grace period. |
| `world.placement.assigned` | Showroom placed | A showroom of yours now stands on a plot you own or rent. |
| `world.placement.unassigned` | Showroom taken off a plot | A showroom of yours no longer stands on a plot: you moved it, a lease ended or a deed lapsed. |
| `stall.booked` | Stall booked | A Street Market stall was booked: yours, or on a spot you own. |
| `world.venue.booked` | Venue rented | You rented a Convention Center hall for a convention: the hall, the days and the rent. |
| `world.convention.created` | Convention created | You created a convention: its venue, dates, booth tiers and booking mode. |
| `world.convention.application` | Convention application | A seller applied for, or booked, a booth at a convention you organise. |
| `world.convention.booth_assigned` | Booth assigned | A booth at a convention was assigned: to the organiser and to the exhibitor. |
| `world.convention.checked_in` | Exhibitor checked in | An exhibitor checked in at a convention you organise. |
| `space.event_starting` | Space event starting | An event you host starts in ten minutes. |
| `drop.won` | Drop won | You won a place in a drop line; your checkout hold is open. |
| `auction.lot_sold` | Auction lot sold | A live-auction lot of yours hammered, with the winner’s 48-hour pay window. |
| `room.visit_digest` | Room visit digest | Yesterday in your public room: viewers, looks and “I’d buy this”. |
| `appraisal.answered` | Price check answered | A collector answered your price check. |
| `world.hunt_finished` | Great Hunt cleared | You took the third key and cleared the Gate: your rank this season. |
| `world.trial_record` | Time Trials best | You set a personal best on a hoverboard ring course: the time and your places. |
| `world.plot.listed` | Plot listed | You listed a plot for sale or for rent in the Worlds Market. |
| `world.plot.sold` | Plot sold | A plot changed hands in the Worlds Market: you bought it, or sold it. |
| `world.plot.rented` | Plot rented | A store took a lease on your plot, or you took one. |
| `world.plot.lease_ended` | Lease ended | A lease on a plot ended: by you, the other side, or a week of unpaid rent. |
| `world.street.listed` | Street listed | You listed a street you own for sale in the Worlds Market. |
| `world.street.sold` | Street sold | A street changed hands in the Worlds Market. |
| `world.street.application_decided` | Street application decided | An application to open on a street was approved or denied. |
| `world.trespass.added` | Trespass added | You banned someone from a room or from all your property. |
| `world.trespass.removed` | Trespass removed | You lifted a ban from a room or from all your property. |
| `world.job.posted` | Job posted | A job you posted for a showroom, stall or convention is open. |
| `world.job.applied` | Job application | Somebody applied for one of your Crossly World jobs. |
| `world.job.accepted` | Job accepted | An employer accepted you for a Crossly World job (or you were approved automatically). |
| `world.shift.checked_in` | Shift checked in | A worker checked in to one of your shifts in the world. |
| `world.shift.completed` | Shift worked | A shift ended worked: the presence the server saw, and the pay. |
| `world.shift.no_show` | Shift no-show | A worker missed a shift: the reputation penalty and whether they were blocked. |
| `world.rating.created` | Work rating | A worker rated you as an employer, or you rated a worker. |
| `world.attendant.action` | Attendant action | Your AI attendant quoted a price, held an item or asked for a human. |
| `world.hunt_built` | Scavenger hunt live | A scavenger hunt you built in the World was published: its event, place, coins and end. |
| `world.hunt_won` | Scavenger hunt won | A player finished your scavenger hunt in a winning place and was given its rewards. |
| `world.break_live` | Pack break live | A pack break went live on your in-world stage. |
| `world.break_ended` | Pack break ended | A pack break came off your in-world stage: spots sold and hits revealed. |
| `world.cosmetic_purchased` | Cosmetic bought in the World | You bought decor or a cosmetic in the in-world store (COSM or CBX; never a card). |

**Branding**

| Event | Name | Fires when |
| --- | --- | --- |
| `drop.scheduled` | Drop scheduled | A drop of yours was scheduled (or approved after review): when it is announced, counts down and goes live. |
| `drop.live` | Drop live | A drop of yours went live. |
| `drop.paused` | Drop paused | A live drop of yours was paused (and `resumed: true` when it starts again). |
| `drop.wave_released` | Drop wave released | The next wave of a drop went on sale: its position and units. |
| `drop.sold_out` | Drop sold out | Every unit of a drop sold. |
| `drop.ended` | Drop ended | A drop ended: units sold, and what happened to the leftovers. |
| `drop.raffle_drawn` | Drop raffle drawn | A drop raffle was drawn: winners and entries (counts, never who). |
| `drop.restock_run_started` | Restock run started | A sold-out or ended drop seeded a link-only group buy for its waitlist: the pool, its goal and the priority window (counts, never who). |
| `event.published` | Event published | An event of yours was published. |
| `event.updated` | Event changed | A published event of yours was changed. |
| `event.cancelled` | Event cancelled | An event of yours was cancelled, with the reason. |
| `event.rsvp` | Event RSVP | Somebody RSVPed to (or took back an RSVP to) an event of yours. |
| `event.ticket_issued` | Ticket issued | A ticket to an event of yours was issued: the tier and price. |
| `event.checked_in` | Ticket checked in | A ticket to an event of yours was checked in at the door. |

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
| `creator.creation_submitted` | Creation submitted | A creation of yours (wearable, 3D object, decor, interactive object, card set, game) was sent to review: its ref, format and name. |
| `creator.creation_decided` | Creation reviewed | Crossly decided a creation of yours: `decision` approved, changes_requested or rejected, with the reviewer's note. |
| `creator.creation_live` | Creation live | A creation of yours went on sale. |
| `creator.creation_paused` | Creation paused | A creation of yours was taken off sale (it can be resumed). |
| `creator.creation_sold` | Creation sold | Somebody bought your creation: the unit (cosm or cash), your amount and the ledger row. Never the buyer. |
| `creator.review_created` | Creation reviewed by a buyer | A buyer rated and reviewed your creation: the rating and text, never who. |
| `creator.collection_stage_changed` | Collection stage changed | A collection of yours moved a mint stage (designed, eligible, drafted, deploying, live, ended): from, to and the collection id. |
| `carnival_game.created` | Game created | You (or an app acting for you) created a Crossly Carnival game: its id, name and engine. |
| `carnival_game.updated` | Game details changed | A game's name, description, genre, tags, devices, languages or social links changed: the fields that changed. |
| `carnival_game.access_changed` | Game access changed | Who can play a game changed: its visibility (public, unlisted, friends, private) or its playtester list. |
| `carnival_game.deleted` | Game deleted | A game was deleted. It stays restorable for 30 days; receipts and reports are kept. |
| `carnival_game.restored` | Game restored | An archived or deleted game was restored; it comes back private. |
| `carnival_game.purged` | Deleted game removed | A deleted game's 30-day restore window passed: its builds, drafts and meshes were removed for good. Receipts, earnings, reports and bans are kept. |
| `carnival_game.transfer_requested` | Game transfer requested | You asked another Crossly account to take over one of your games: the game, the request id and who you asked. |
| `carnival_game.transferred` | Game ownership transferred | A game changed owner because the person asked accepted the transfer. Sent to the previous and the new owner; earnings already credited stay put. |
| `app.certification_decided` | App certification decided | Crossly approved, rejected or revoked your OAuth app's Crossly Carnival client certification (worlds:play), with the reviewer's note. |
| `app.verification_decided` | App verification decided | Crossly decided your OAuth app's verification for worlds:publish / worlds:monetize — per scope — or revoked it, with the note. |

**Ads**

| Event | Name | Fires when |
| --- | --- | --- |
| `ads.topup_succeeded` | Ad funds added | A top-up of your ad balance succeeded (manual or auto): the amount, the balance after and the receipt number. |
| `ads.topup_failed` | Ad top-up failed | A top-up of your ad balance did not go through: the amount and why. |
| `ads.auto_topup_failed` | Auto top-up failed | Auto top-up could not charge your saved payment method. Campaigns keep serving until the balance runs out. |
| `ads.balance_low` | Ad balance low | Your ad balance fell under your auto top-up threshold (or $10 when auto top-up is off). |
| `ads.refund_issued` | Ad balance refunded | Unused paid ad balance was refunded to the card or bank it came from. |
| `ads.paused_for_funds` | Ads paused for funds | Your campaigns stopped because no billing rail can pay for another click. Add funds to resume. |
| `ads.paused_all` | All ads paused | Every ad was paused from Ads quick settings. |
| `ads.resumed_all` | All ads resumed | Ads were resumed from Ads quick settings. |
| `ads.campaign_created` | Campaign created | A Sponsored Listings campaign was created (launched or saved as a draft). |
| `ads.campaign_updated` | Campaign edited | A Sponsored Listings campaign was edited: which settings changed. |
| `ads.campaign_status_changed` | Campaign status changed | A campaign launched, paused, resumed or ended: the status before and after. |
| `ads.platform_ad_added` | Listing promoted on a marketplace | A listing was added to a campaign on eBay, Depop or another marketplace: the platform, campaign and ad rate. |
| `ads.platform_ad_removed` | Marketplace promotion stopped | A listing was taken out of a marketplace campaign. |
| `ads.platform_ad_failed` | Marketplace promotion failed | The marketplace refused to promote a listing: the platform, campaign and its reason. |
| `ads.platform_campaign_created` | Marketplace campaign created | A campaign was created on a marketplace from Crossly: the platform, name and program. |
| `ads.platform_ad_status_changed` | Marketplace promotion status changed | A marketplace ad went live, paused, ended or was rejected: the status before and after. |

### Payloads

Each event's `data`, with an example:

Every `order.*`, `sale.*`, `refund.*`, `return.*` and `listing.*` payload that names a `listingId` also carries `clientReferenceId`: **your** app's own id for that listing ([`clientReferenceId`](https://crossly.net/docs/api-listings#your-own-item-id-clientreferenceid)), and each `lineItems` entry carries its own. It is resolved for the app the subscription belongs to, so two apps hearing the same sale each see only their own id; `null` when you gave none. Subscriptions you made with a personal access token (or in the dashboard) see the ids your personal access tokens set.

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
    "detectedBy":  "extension_poll",
    "kind":        "sale"
  }
}
```

`kind` is `"sale"` for an ordinary sale and `"giveaway"` for a marketplace giveaway (a Whatnot GIVEAWAY order). A giveaway is still a sale for stock (the unit left, the other channels delist, the order needs shipping), but nobody paid: `salePrice` is `0` and `platformFee` is what the marketplace charged the seller for it, so the giveaway is a cost, not revenue. Key off `kind` rather than a zero price. `order.created` carries the same `kind`.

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

### `inventory.created`

Fires when a new inventory item is created, from any path that adds one: the dashboard, an import, `POST /v1/inventory`, a vault purchase kept in the vault, an NFT wallet sync. An app's subscription needs the `inventory:read` scope.

The payload is the new item's identity and starting stock, with the same counters as `inventory.quantity_changed`. `itemName` is its title. It fires only after the insert committed: an item created inside a transaction that rolls back never announces itself.

```json
{
  "type": "inventory.created",
  "data": {
    "inventoryItemId":   "3f4a7d9c-2b8e-4a1f-9c6d-1e2f3a4b5c6d",
    "sku":               "LEV-501-3232",
    "itemName":          "Levi's 501 Original, 32x32",
    "quantity":          1,
    "quantityAvailable": 1,
    "quantityReserved":  0,
    "quantitySold":      0,
    "soldOut":           false,
    "createdAt":         "2026-05-22T19:08:42.300Z"
  }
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

### `workflow.event`

Fires when a workflow's "Send to my webhooks" step runs. `name` is the event name the seller gave the step; `data` is the step's payload (by default the whole incoming item).

```json
{
  "type": "workflow.event",
  "data": {
    "name": "price_alert",
    "workflowId": "8c7b6a59-4d3e-2f1a-0b9c-8d7e6f5a4b3c",
    "runId": "1d2e3f4a-5b6c-7d8e-9f0a-1b2c3d4e5f6a",
    "nodeId": "emit",
    "data": { "sku": "A1" }
  }
}
```

### `detected_event.acted`

Fires when one of your detected-events rules runs its plan on an inbound event: a sale, an order update, an ended listing, an offer, a lost connection. `kind` is the detected kind, `ruleId` the rule that decided it (a stored rule's id, or `default:<key>` for a shipped default), and `actions` the steps in order. `eventId` opens the event in History.

```json
{
  "type": "detected_event.acted",
  "data": {
    "eventId":     "5b2c9d1e-3f4a-4b6c-8d7e-9f0a1b2c3d4e",
    "status":      "acted",
    "kind":        "sale",
    "platform":    "ebay",
    "channel":     "platform_webhook",
    "ruleId":      "default:sale.linked",
    "storefrontId": "0a1b2c3d-4e5f-6789-abcd-ef0123456789",
    "actions":     ["record_sale", "decrement_stock", "delist_siblings"],
    "title":       "Wool coat"
  }
}
```

### `detected_event.asked`

Fires when a rule asks you instead of acting (a likely match, an email Crossly could not verify, a sibling it cannot reach). Same body as `detected_event.acted`, with `status: "asked"`; confirm or dismiss it through `/v1/detected-events/events/{id}`.

### `detected_event.failed`

Fires when a step of a rule's plan failed. Same body, with `status: "failed"`.

### `detected_event.undone`

Fires when you undo what a rule did. Same body, with `status: "undone"`.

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

### `world.showroom.created`

Fires when a showroom is added to one of your stores. `position` 0 is the store's primary; each extra showroom has a monthly fee.

```json
{
  "type": "world.showroom.created",
  "data": { "showroomId": "3e2d1c0b-9a8f-7e6d-5c4b-3a2f1e0d9c8b", "storefrontId": "9b8a7f6e-5d4c-3b2a-1f0e-9d8c7b6a5f4e", "position": 1 }
}
```

### `world.showroom.updated`

Fires when a showroom's settings change: name, theme, hours, auto-include inventory or visibility. `fields` lists what changed.

```json
{
  "type": "world.showroom.updated",
  "data": { "showroomId": "3e2d1c0b-9a8f-7e6d-5c4b-3a2f1e0d9c8b", "fields": ["visibility"] }
}
```

### `world.showroom.archived`

Fires when a showroom is archived. It is made private and taken off its plots; nothing is deleted.

```json
{
  "type": "world.showroom.archived",
  "data": { "showroomId": "3e2d1c0b-9a8f-7e6d-5c4b-3a2f1e0d9c8b", "reason": "seller" }
}
```

### `world.showroom.billing_failed`

Fires when an extra showroom's monthly payment does not go through. After a 7-day grace period the showroom goes private and leaves its plots.

```json
{
  "type": "world.showroom.billing_failed",
  "data": { "showroomId": "3e2d1c0b-9a8f-7e6d-5c4b-3a2f1e0d9c8b", "graceEndsAt": "2026-12-03T00:00:00.000Z" }
}
```

### `world.placement.assigned`

Fires when a showroom is put on a plot your store owns or rents.

```json
{
  "type": "world.placement.assigned",
  "data": { "showroomId": "3e2d1c0b-9a8f-7e6d-5c4b-3a2f1e0d9c8b", "plotId": "7c6b5a4f-3e2d-1c0b-9a8f-7e6d5c4b3a2f" }
}
```

### `world.placement.unassigned`

Fires when a showroom is taken off a plot: by you, when a lease ends, or when an unpaid showroom closes. `reason` says which.

```json
{
  "type": "world.placement.unassigned",
  "data": { "showroomId": "3e2d1c0b-9a8f-7e6d-5c4b-3a2f1e0d9c8b", "plotId": "7c6b5a4f-3e2d-1c0b-9a8f-7e6d5c4b3a2f", "reason": "seller" }
}
```

### `world.venue.booked`

Fires when you rent a Convention Center hall for a convention you are creating: the hall, the days, the rent and the rail it was paid on.

```json
{
  "type": "world.venue.booked",
  "data": { "venueBookingId": "3e2d1c0b-9a8f-7e6d-5c4b-3a2f1e0d9c8b", "venueId": "7c6b5a4f-3e2d-1c0b-9a8f-7e6d5c4b3a2f", "venue": "North Hall", "startsOn": "2026-12-12", "endsOn": "2026-12-13", "totalCents": 40000, "rail": "cash" }
}
```

### `world.convention.created`

Fires when you create a convention: its venue booking, dates, booking mode (`application` or `open`) and booth tiers.

```json
{
  "type": "world.convention.created",
  "data": { "conventionId": "9b8a7f6e-5d4c-3b2a-1f0e-9d8c7b6a5f4e", "title": "Winter Card Show", "venueBookingId": "3e2d1c0b-9a8f-7e6d-5c4b-3a2f1e0d9c8b", "startsOn": "2026-12-12", "endsOn": "2026-12-13", "bookingMode": "application", "tiers": [{"name": "Table", "size": "small", "priceCents": 1500, "count": 20}] }
}
```

### `world.convention.application`

Fires to the organiser when a seller applies for, or books, a booth. `status` is `applied` when you review applications, `accepted` when booths book on the spot.

```json
{
  "type": "world.convention.application",
  "data": { "conventionId": "9b8a7f6e-5d4c-3b2a-1f0e-9d8c7b6a5f4e", "exhibitorId": "1f0e9d8c-7b6a-5f4e-3d2c-1b0a9f8e7d6c", "userId": "6a5b4c3d-2e1f-0a9b-8c7d-6e5f4a3b2c1d", "tierId": "5d4c3b2a-1f0e-9d8c-7b6a-5f4e3d2c1b0a", "status": "applied" }
}
```

### `world.convention.booth_assigned`

Fires when an exhibitor is given a booth: to the organiser and to the exhibitor.

```json
{
  "type": "world.convention.booth_assigned",
  "data": { "conventionId": "9b8a7f6e-5d4c-3b2a-1f0e-9d8c7b6a5f4e", "exhibitorId": "1f0e9d8c-7b6a-5f4e-3d2c-1b0a9f8e7d6c", "userId": "6a5b4c3d-2e1f-0a9b-8c7d-6e5f4a3b2c1d", "boothKey": "A-12", "tierId": "5d4c3b2a-1f0e-9d8c-7b6a-5f4e3d2c1b0a" }
}
```

### `world.convention.checked_in`

Fires to the organiser when an exhibitor checks in at their booth.

```json
{
  "type": "world.convention.checked_in",
  "data": { "conventionId": "9b8a7f6e-5d4c-3b2a-1f0e-9d8c7b6a5f4e", "exhibitorId": "1f0e9d8c-7b6a-5f4e-3d2c-1b0a9f8e7d6c", "userId": "6a5b4c3d-2e1f-0a9b-8c7d-6e5f4a3b2c1d", "boothKey": "A-12" }
}
```

### `world.plot.listed`

Fires when you list a plot in the Worlds Market: for sale (`mode: "sale"`, with its `listingId`) or for rent (`mode: "rent"`, with its `leaseId`; `priceCents` is then the weekly rent).

```json
{
  "type": "world.plot.listed",
  "data": { "plotId": "7c6b5a4f-3e2d-1c0b-9a8f-7e6d5c4b3a2f", "listingId": "3e2d1c0b-9a8f-7e6d-5c4b-3a2f1e0d9c8b", "mode": "sale", "priceCents": 150000 }
}
```

### `world.plot.sold`

Fires when a plot changes hands: to the buyer (`side: "bought"`) and to the seller (`side: "sold"`). A plot bought from Crossly itself carries `seller: "crossly"` and goes to the buyer only.

```json
{
  "type": "world.plot.sold",
  "data": { "plotId": "7c6b5a4f-3e2d-1c0b-9a8f-7e6d5c4b3a2f", "side": "sold", "priceCents": 150000, "rail": "cash" }
}
```

### `world.plot.rented`

Fires when a lease on a plot starts: to the tenant (`side: "tenant"`) and to the plot owner (`side: "owner"`).

```json
{
  "type": "world.plot.rented",
  "data": { "leaseId": "3e2d1c0b-9a8f-7e6d-5c4b-3a2f1e0d9c8b", "plotId": "7c6b5a4f-3e2d-1c0b-9a8f-7e6d5c4b3a2f", "side": "owner", "rentWeeklyCents": 5000 }
}
```

### `world.plot.lease_ended`

Fires to both sides when a lease on a plot ends. `reason` is `lease_ended`, `rent_unpaid` or `foreclosed`.

```json
{
  "type": "world.plot.lease_ended",
  "data": { "leaseId": "3e2d1c0b-9a8f-7e6d-5c4b-3a2f1e0d9c8b", "plotId": "7c6b5a4f-3e2d-1c0b-9a8f-7e6d5c4b3a2f", "reason": "rent_unpaid" }
}
```

### `world.street.listed`

Fires when you list a street you own for sale in the Worlds Market.

```json
{
  "type": "world.street.listed",
  "data": { "streetId": "9b8a7f6e-5d4c-3b2a-1f0e-9d8c7b6a5f4e", "listingId": "3e2d1c0b-9a8f-7e6d-5c4b-3a2f1e0d9c8b", "priceCents": 900000 }
}
```

### `world.street.sold`

Fires when a street changes hands: to the buyer (`side: "bought"`) and to the seller (`side: "sold"`).

```json
{
  "type": "world.street.sold",
  "data": { "streetId": "9b8a7f6e-5d4c-3b2a-1f0e-9d8c7b6a5f4e", "side": "bought", "priceCents": 900000, "rail": "cbx" }
}
```

### `world.street.application_decided`

Fires to the applicant when their application to open on a street is approved (`accepted: true`) or denied.

```json
{
  "type": "world.street.application_decided",
  "data": { "admissionId": "1f0e9d8c-7b6a-5f4e-3d2c-1b0a9f8e7d6c", "street": "collectors-row", "accepted": true }
}
```

### `world.trespass.added`

Fires when you ban someone from one room (`scope: "place"`) or from all your property (`scope: "owner"`, where `placeSlug` is the store-wide ban key).

```json
{
  "type": "world.trespass.added",
  "data": { "scope": "place", "placeSlug": "ann-vintage", "bannedUserId": "6a5b4c3d-2e1f-0a9b-8c7d-6e5f4a3b2c1d" }
}
```

### `world.trespass.removed`

Fires when you lift a ban.

```json
{
  "type": "world.trespass.removed",
  "data": { "placeSlug": "ann-vintage", "bannedUserId": "6a5b4c3d-2e1f-0a9b-8c7d-6e5f4a3b2c1d" }
}
```

### `world.job.posted`

Fires when a job you posted for a showroom, stall or convention opens. `visibility` is `public` or `private`.

```json
{
  "type": "world.job.posted",
  "data": { "postingId": "3e2d1c0b-9a8f-7e6d-5c4b-3a2f1e0d9c8b", "visibility": "public", "place": "ann-vintage" }
}
```

### `world.job.applied`

Fires to the employer when somebody applies for one of your jobs. `autoAccepted` is true when the posting accepts applicants automatically.

```json
{
  "type": "world.job.applied",
  "data": { "postingId": "3e2d1c0b-9a8f-7e6d-5c4b-3a2f1e0d9c8b", "applicationId": "1f0e9d8c-7b6a-5f4e-3d2c-1b0a9f8e7d6c", "autoAccepted": false }
}
```

### `world.job.accepted`

Fires to the worker when an employer accepts them, or the posting accepts them automatically: the shifts they now hold.

```json
{
  "type": "world.job.accepted",
  "data": { "postingId": "3e2d1c0b-9a8f-7e6d-5c4b-3a2f1e0d9c8b", "shifts": ["5d4c3b2a-1f0e-9d8c-7b6a-5f4e3d2c1b0a"] }
}
```

### `world.shift.checked_in`

Fires to the employer when a worker checks in to one of your shifts.

```json
{
  "type": "world.shift.checked_in",
  "data": { "shiftId": "5d4c3b2a-1f0e-9d8c-7b6a-5f4e3d2c1b0a", "assignmentId": "1f0e9d8c-7b6a-5f4e-3d2c-1b0a9f8e7d6c" }
}
```

### `world.shift.completed`

Fires to the employer when a shift ends worked. `presentSeconds` is the presence the server saw.

```json
{
  "type": "world.shift.completed",
  "data": { "shiftId": "5d4c3b2a-1f0e-9d8c-7b6a-5f4e3d2c1b0a", "assignmentId": "1f0e9d8c-7b6a-5f4e-3d2c-1b0a9f8e7d6c", "presentSeconds": 7140 }
}
```

### `world.shift.no_show`

Fires to the employer when a worker misses a shift: the reputation penalty (in tenths) and whether the worker is now blocked.

```json
{
  "type": "world.shift.no_show",
  "data": { "shiftId": "5d4c3b2a-1f0e-9d8c-7b6a-5f4e3d2c1b0a", "assignmentId": "1f0e9d8c-7b6a-5f4e-3d2c-1b0a9f8e7d6c", "penaltyTenths": 5, "blocked": false }
}
```

### `world.rating.created`

Fires when a shift is rated: `side: "employer"` when a worker rated you, `side: "worker"` when you rated a worker.

```json
{
  "type": "world.rating.created",
  "data": { "side": "employer", "shiftId": "5d4c3b2a-1f0e-9d8c-7b6a-5f4e3d2c1b0a", "assignmentId": "1f0e9d8c-7b6a-5f4e-3d2c-1b0a9f8e7d6c" }
}
```

### `world.attendant.action`

Fires when your AI attendant does something that needs you: `action` is `offer` (a quoted price), `hold` (an item held) or `handoff` (a visitor asking for a human). Fields that do not apply are null.

```json
{
  "type": "world.attendant.action",
  "data": { "attendantId": "3e2d1c0b-9a8f-7e6d-5c4b-3a2f1e0d9c8b", "sceneId": "9b8a7f6e-5d4c-3b2a-1f0e-9d8c7b6a5f4e", "action": "hold", "itemId": "7c6b5a4f-3e2d-1c0b-9a8f-7e6d5c4b3a2f", "quoteCents": null, "holdMinutes": 30 }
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

### `drop.scheduled`

Fires when a drop of yours is scheduled, or approved after review. Times are ISO; `announceAt` and `countdownAt` may be null.

```json
{
  "type": "drop.scheduled",
  "data": {
    "dropId": "7a6f5e4d-3c2b-1a0f-9e8d-7c6b5a4f3e2d",
    "name": "Spring capsule",
    "format": "waves",
    "placements": [
      "shop",
      "world"
    ],
    "announceAt": "2026-12-01T17:00:00.000Z",
    "countdownAt": "2026-12-03T17:00:00.000Z",
    "dropAt": "2026-12-04T17:00:00.000Z"
  }
}
```

### `drop.live`

Fires when a drop of yours goes live.

```json
{
  "type": "drop.live",
  "data": {
    "dropId": "7a6f5e4d-3c2b-1a0f-9e8d-7c6b5a4f3e2d",
    "name": "Spring capsule",
    "dropAt": "2026-12-04T17:00:00.000Z"
  }
}
```

### `drop.paused`

Fires when a live drop is paused, and again with `resumed: true` when it is resumed.

```json
{
  "type": "drop.paused",
  "data": {
    "dropId": "7a6f5e4d-3c2b-1a0f-9e8d-7c6b5a4f3e2d",
    "name": "Spring capsule",
    "resumed": false
  }
}
```

### `drop.wave_released`

Fires when the next wave of a drop goes on sale.

```json
{
  "type": "drop.wave_released",
  "data": {
    "dropId": "7a6f5e4d-3c2b-1a0f-9e8d-7c6b5a4f3e2d",
    "position": 2,
    "units": 50
  }
}
```

### `drop.sold_out`

Fires when every unit of a drop has sold.

```json
{
  "type": "drop.sold_out",
  "data": {
    "dropId": "7a6f5e4d-3c2b-1a0f-9e8d-7c6b5a4f3e2d",
    "name": "Spring capsule",
    "sold": 150
  }
}
```

### `drop.ended`

Fires when a drop ends. `leftovers` is what happened to unsold units: `close`, `relist` or `waitlist_next`.

```json
{
  "type": "drop.ended",
  "data": {
    "dropId": "7a6f5e4d-3c2b-1a0f-9e8d-7c6b5a4f3e2d",
    "name": "Spring capsule",
    "sold": 120,
    "leftovers": "relist"
  }
}
```

### `drop.raffle_drawn`

Fires when a drop raffle is drawn. Counts only, never who entered or won.

```json
{
  "type": "drop.raffle_drawn",
  "data": {
    "dropId": "7a6f5e4d-3c2b-1a0f-9e8d-7c6b5a4f3e2d",
    "entries": 840,
    "winners": 50
  }
}
```

### `drop.restock_run_started`

Fires when you start a restock run on a sold-out or ended drop: a link-only group buy whose waitlisted, raffle-lost and notify-me entrants may join first. Counts only, never who.

```json
{
  "type": "drop.restock_run_started",
  "data": {
    "dropId": "7a6f5e4d-3c2b-1a0f-9e8d-7c6b5a4f3e2d",
    "groupBuyId": "0b5b6a8e-0000-4000-8000-000000000001",
    "goal": 40,
    "closesAt": "2026-12-10T00:00:00.000Z",
    "priorityUntil": "2026-12-02T00:00:00.000Z",
    "entrantsNotified": 212
  }
}
```

### `event.published`

Fires when an event of yours is published.

```json
{
  "type": "event.published",
  "data": {
    "eventId": "9c8b7a6f-5e4d-3c2b-1a0f-9e8d7c6b5a4f",
    "slug": "spring-launch-x1y2z3",
    "title": "Spring launch",
    "startsAt": "2026-12-04T19:00:00.000Z"
  }
}
```

### `event.updated`

Fires when a published event of yours is changed.

```json
{
  "type": "event.updated",
  "data": {
    "eventId": "9c8b7a6f-5e4d-3c2b-1a0f-9e8d7c6b5a4f",
    "slug": "spring-launch-x1y2z3",
    "title": "Spring launch",
    "startsAt": "2026-12-04T19:00:00.000Z"
  }
}
```

### `event.cancelled`

Fires when an event of yours is cancelled, with the reason you gave.

```json
{
  "type": "event.cancelled",
  "data": {
    "eventId": "9c8b7a6f-5e4d-3c2b-1a0f-9e8d7c6b5a4f",
    "title": "Spring launch",
    "reason": "Venue closed"
  }
}
```

### `event.rsvp`

Fires when somebody RSVPs to an event of yours. `rsvp` is `going`, `interested` or `none` (taken back).

```json
{
  "type": "event.rsvp",
  "data": {
    "eventId": "9c8b7a6f-5e4d-3c2b-1a0f-9e8d7c6b5a4f",
    "rsvp": "going"
  }
}
```

### `event.ticket_issued`

Fires when a ticket to an event of yours is issued (free on RSVP, or paid at checkout).

```json
{
  "type": "event.ticket_issued",
  "data": {
    "eventId": "9c8b7a6f-5e4d-3c2b-1a0f-9e8d7c6b5a4f",
    "ticketId": "1a0f9e8d-7c6b-5a4f-3e2d-1c0b9a8f7e6d",
    "tier": "General",
    "priceCents": 2500
  }
}
```

### `event.checked_in`

Fires when a ticket to an event of yours is checked in at the door.

```json
{
  "type": "event.checked_in",
  "data": {
    "eventId": "9c8b7a6f-5e4d-3c2b-1a0f-9e8d7c6b5a4f",
    "ticketId": "1a0f9e8d-7c6b-5a4f-3e2d-1c0b9a8f7e6d",
    "checkedInAt": "2026-12-04T19:12:00.000Z"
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

### `world.hunt_built`

Fires when a scavenger hunt you built in Crossly World goes live (published from the in-world builder). It carries the Branding event it belongs to (`eventId`), the place slug players walk into, how many coins you hid, and when it ends.

```json
{
  "type": "world.hunt_built",
  "data": {
    "huntId":  "3f8c2a1e-6b1d-4c3e-9a57-1d2e3f4a5b6c",
    "eventId": "9b1d2c3e-4f5a-4b6c-8d7e-0f1a2b3c4d5e",
    "title":   "Spring coin hunt",
    "place":   "maya-vintage",
    "coins":   6,
    "endsAt":  "2026-12-01T18:00:00.000Z"
  }
}
```

### `world.hunt_won`

Fires when a player finishes your scavenger hunt in a winning place (`place` 1..`winners`) and is given its rewards. The player is masked; the kinds of reward paid are listed.

```json
{
  "type": "world.hunt_won",
  "data": {
    "huntId":  "3f8c2a1e-6b1d-4c3e-9a57-1d2e3f4a5b6c",
    "eventId": "9b1d2c3e-4f5a-4b6c-8d7e-0f1a2b3c4d5e",
    "place":   1,
    "winners": 10,
    "player":  "j***e",
    "rewards": ["discount_code", "bucks"]
  }
}
```

### `world.break_live`

Fires when you take a pack break live on your in-world stage: the break, its event, the stage, and the spots sold so far.

```json
{
  "type": "world.break_live",
  "data": {
    "breakId":   "7a6b5c4d-3e2f-4a1b-9c8d-7e6f5a4b3c2d",
    "eventId":   "9b1d2c3e-4f5a-4b6c-8d7e-0f1a2b3c4d5e",
    "title":     "Prizm hobby box",
    "place":     "maya-vintage",
    "spotsSold": 28,
    "spots":     30
  }
}
```

### `world.break_ended`

Fires when a pack break comes off your in-world stage: spots sold and hits revealed.

```json
{
  "type": "world.break_ended",
  "data": {
    "breakId":   "7a6b5c4d-3e2f-4a1b-9c8d-7e6f5a4b3c2d",
    "eventId":   "9b1d2c3e-4f5a-4b6c-8d7e-0f1a2b3c4d5e",
    "spotsSold": 30,
    "hits":      12
  }
}
```

### `world.cosmetic_purchased`

Fires when you buy decor or a cosmetic in the in-world store: with COSM (it burns) or CBX, or a copy from another player. Never a card.

```json
{
  "type": "world.cosmetic_purchased",
  "data": {
    "cosmeticId": "5e4d3c2b-1a0f-4e9d-8c7b-6a5f4e3d2c1b",
    "rail":       "cosm",
    "quantity":   2,
    "source":     "store"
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

```json
{
  "type": "vault.alert",
  "data": {
    "alertId":   "7f0c1d3e-0000-4000-8000-000000000001",
    "kind":      "price",
    "title":     "PSA 10 Charizard: bid crossed $400",
    "body":      "Best bid is now $405.",
    "url":       "https://crossly.net/trading/…",
    "createdAt": "2026-10-09T12:00:00.000Z"
  }
}
```

### `grading.order_paid`

A grading submission through Crossly was paid (Hub → Vault → Grading → Start a submission, or the API). Its vault cards are at the vault; cards from inventory go in first on one prepaid box.

```json
{
  "type": "grading.order_paid",
  "data": {
    "orderId":    "7c2e0000-0000-4000-8000-000000000001",
    "number":     "GR-7Q2MXA",
    "graderName": "PSA",
    "tierName":   "Value",
    "cards":      12,
    "totalCents": 37800,
    "status":     "paid"
  }
}
```

### `grading.order_status_changed`

A grading submission moved on: `shipped_to_grader`, `received`, `grading`, `graded` or `returned` (every card back in your vault).

```json
{
  "type": "grading.order_status_changed",
  "data": {
    "orderId":    "7c2e0000-0000-4000-8000-000000000001",
    "number":     "GR-7Q2MXA",
    "graderName": "PSA",
    "tierName":   "Value",
    "cards":      12,
    "totalCents": 37800,
    "status":     "graded"
  }
}
```

### `grading.card_graded`

One card of a grading submission came back with a grade. The grade (keyed on its cert number) is already on the inventory item and every listing of it.

```json
{
  "type": "grading.card_graded",
  "data": {
    "orderId":         "7c2e0000-0000-4000-8000-000000000001",
    "number":          "GR-7Q2MXA",
    "graderName":      "PSA",
    "tierName":        "Value",
    "submissionId":    "9d4b0000-0000-4000-8000-000000000002",
    "title":           "1999 Pokemon Base Set Charizard #4",
    "grade":           "9",
    "certNumber":      "81234567",
    "inventoryItemId": "1b2c0000-0000-4000-8000-000000000003"
  }
}
```

### `vault.shipment_created`

You sent items to the Crossly vault from Hub → Vault → Send in (or the API): one box on a prepaid label, or a drop-off at a partner, with the code to show at the counter.

```json
{
  "type": "vault.shipment_created",
  "data": {
    "shipmentId":  "3a1f0000-0000-4000-8000-000000000001",
    "method":      "dropoff",
    "units":       3,
    "dropoffCode": "DOK7Q2MX"
  }
}
```

### `vault.unit_received`

A unit you sent in reached the vault shelf. `inventoryItemId` is the inventory item it came from (null for a unit you bought on the book).

```json
{
  "type": "vault.unit_received",
  "data": {
    "vaultItemId":     "5c2e0000-0000-4000-8000-000000000002",
    "inventoryItemId": "00000000-0000-4000-8000-000000000004",
    "location":        "Crossly Vault"
  }
}
```

### `vault.sale_assigned`

An item with units in the vault sold. By your Sell from first choice (vault first, warehouse first or cheapest to ship), `vaultShips` units ship from the vault and `sellerShips` from your own stock.

```json
{
  "type": "vault.sale_assigned",
  "data": {
    "orderId":         "00000000-0000-4000-8000-000000000001",
    "inventoryItemId": "00000000-0000-4000-8000-000000000004",
    "sellFrom":        "warehouse_first",
    "vaultShips":      0,
    "sellerShips":     1
  }
}
```

### `vault.auto_buy_purchased`

Auto-buy with payouts bought a unit from your want list into your vault, at or below its max price, with your saved card.

```json
{
  "type": "vault.auto_buy_purchased",
  "data": {
    "bookKey":   "variant:6f1e…|PSA 10",
    "name":      "Charizard Base Set Holo",
    "paidCents": 38900,
    "orderId":   "9b7d0000-0000-4000-8000-000000000003"
  }
}
```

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
```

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

### `carnival_game.created`

Fires when a Crossly Carnival game is created from Carnival Studio, the API, the SDK, the CLI or Crossly Studio. `engine` is `world` (a 3D world) or `classic` (a world-kit package).

```json
{
  "type": "carnival_game.created",
  "data": { "gameId": "0c1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "name": "Sky Run", "engine": "world", "template": "obby", "at": "2026-11-26T10:00:00.000Z" }
}
```

### `carnival_game.updated`

Fires when a game's details change (`PATCH /v1/worlds/experiences/{id}`): `fields` lists what changed.

```json
{
  "type": "carnival_game.updated",
  "data": { "gameId": "0c1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "name": "Sky Run", "fields": ["tags", "languages"], "at": "2026-11-26T10:05:00.000Z" }
}
```

### `carnival_game.access_changed`

Fires when who can play a game changes: its visibility (`POST /v1/worlds/experiences/{id}/access`) or its playtesters.

```json
{
  "type": "carnival_game.access_changed",
  "data": { "gameId": "0c1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "name": "Sky Run", "visibility": "unlisted", "at": "2026-11-26T10:10:00.000Z" }
}
```

### `carnival_game.deleted`

Fires when a game is deleted (`DELETE /v1/worlds/experiences/{id}` or `DELETE /v1/world/games/packages/{id}`). It is a tombstone: restorable for 30 days with `POST …/restore`; receipts, refunds and reports are kept.

```json
{
  "type": "carnival_game.deleted",
  "data": { "gameId": "0c1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "name": "Sky Run", "at": "2026-11-26T11:00:00.000Z" }
}
```

### `carnival_game.restored`

Fires when an archived or deleted game is restored. It comes back private.

```json
{
  "type": "carnival_game.restored",
  "data": { "gameId": "0c1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "name": "Sky Run", "at": "2026-11-26T11:30:00.000Z" }
}
```

### `carnival_game.purged`

Fires when a deleted game's 30-day restore window has passed and Crossly removed its builds, drafts and meshes for good. The game can no longer be restored. Receipts, earnings, reports and bans are kept.

```json
{
  "type": "carnival_game.purged",
  "data": { "gameId": "0c1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "name": "Sky Run", "versionsRemoved": 4, "draftsRemoved": 1, "meshesRemoved": 3, "at": "2026-12-26T04:00:00.000Z" }
}
```

### `carnival_game.transfer_requested`

Fires when you ask another Crossly account to take over one of your games (Settings › Danger zone › Transfer ownership). Nothing moves until they accept.

```json
{
  "type": "carnival_game.transfer_requested",
  "data": { "gameId": "0c1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "name": "Sky Run", "requestId": "5e6f7a8b-9c0d-4e1f-8a2b-3c4d5e6f7a8b", "toUserId": "7b8c9d0e-1f2a-4b3c-8d4e-5f6a7b8c9d0e", "at": "2026-11-26T12:00:00.000Z" }
}
```

### `carnival_game.transferred`

Fires when the person asked accepts a transfer and the game changes owner. Sent to the previous owner and to the new owner. Earnings already credited stay with whoever earned them; new sales pay the new owner.

```json
{
  "type": "carnival_game.transferred",
  "data": { "gameId": "0c1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "name": "Sky Run", "requestId": "5e6f7a8b-9c0d-4e1f-8a2b-3c4d5e6f7a8b", "fromUserId": "2a3b4c5d-6e7f-4a8b-9c0d-1e2f3a4b5c6d", "toUserId": "7b8c9d0e-1f2a-4b3c-8d4e-5f6a7b8c9d0e", "at": "2026-11-27T09:00:00.000Z" }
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

Creator Studio events (`creator.*`) fire for the creator, wherever the change came from: the dashboard, the API, the SDK, MCP or `world-kit creation`. Every payload carries `occurredAt`.

### `creator.creation_submitted`

Fires when a creation of yours is sent to review: a wearable, 3D object, decor, interactive object, card set version or game.

```json
{
  "type": "creator.creation_submitted",
  "data": { "ref": "wearable:5c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f", "format": "wearable", "name": "Sunset tee" }
}
```

### `creator.creation_decided`

Fires when Crossly decides a creation: `decision` is `approved`, `changes_requested` or `rejected`, with the reviewer's `note`.

```json
{
  "type": "creator.creation_decided",
  "data": { "ref": "wearable:5c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f", "format": "wearable", "name": "Sunset tee", "decision": "changes_requested", "note": "The preview is cropped; upload the full front view." }
}
```

### `creator.creation_live`

Fires when a creation goes on sale.

```json
{
  "type": "creator.creation_live",
  "data": { "ref": "wearable:5c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f", "format": "wearable", "name": "Sunset tee" }
}
```

### `creator.creation_paused`

Fires when a creation is taken off sale. Resuming it fires `creator.creation_live` again.

```json
{
  "type": "creator.creation_paused",
  "data": { "ref": "wearable:5c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f", "format": "wearable", "name": "Sunset tee" }
}
```

### `creator.creation_sold`

Fires when somebody buys your creation: the unit (`cosm` or `cash`), your amount as a whole-unit string and the source ledger row. Never the buyer.

```json
{
  "type": "creator.creation_sold",
  "data": { "ref": "wearable:5c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f", "format": "wearable", "name": "Sunset tee", "unit": "cosm", "amount": "84", "sourceTable": "cosm_creator_earnings", "sourceRowId": "9f8e7d6c-5b4a-4392-8170-6f5e4d3c2b1a" }
}
```

### `creator.review_created`

Fires when a buyer rates and reviews your creation. The rating is 1 to 5; the buyer is never named.

```json
{
  "type": "creator.review_created",
  "data": { "reviewId": "1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d", "creationRef": "wearable:5c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f", "rating": 5, "body": "Looks great in my room." }
}
```

### `creator.collection_stage_changed`

Fires when a collection moves a mint stage: `designed`, `eligible`, `drafted`, `deploying`, `live`, `ended`.

```json
{
  "type": "creator.collection_stage_changed",
  "data": { "collectionId": "launch-3e4f5a6b-7c8d-4e9f-a0b1-c2d3e4f5a6b7", "from": "deploying", "to": "live", "chain": "base", "contract": "0x5a3c9e0b7f2d4c1a8b6e3d0f9c2a7b4e1d8f6c3a" }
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

### `wholesale.access_requested`

Fires when a business asks for access to one of your trade catalogs (a catalog whose visibility takes requests). Not sent when the catalog's auto-approve granted it on the spot: that is a `wholesale.access_decided` with `automatic: true`.

```json
{
  "type": "wholesale.access_requested",
  "data": {
    "requestId": "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
    "catalogId": "1c2d3e4f-5a6b-4c7d-8e9f-0a1b2c3d4e5f",
    "catalogName": "Denim — trade",
    "buyerUserId": "2d3e4f5a-6b7c-4d8e-9f0a-1b2c3d4e5f6a",
    "businessName": "Second Story Boutique",
    "message": "We stock vintage denim in Austin.",
    "createdAt": "2026-11-25T18:04:11.000Z"
  }
}
```

### `wholesale.access_decided`

Fires when an access request is approved (by you, a workflow or the catalog's auto-approve) or declined. `declineReason` is the reason the buyer was shown.

```json
{
  "type": "wholesale.access_decided",
  "data": {
    "requestId": "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
    "catalogId": "1c2d3e4f-5a6b-4c7d-8e9f-0a1b2c3d4e5f",
    "catalogName": "Denim — trade",
    "buyerUserId": "2d3e4f5a-6b7c-4d8e-9f0a-1b2c3d4e5f6a",
    "decision": "approved",
    "grantId": "3e4f5a6b-7c8d-4e9f-0a1b-2c3d4e5f6a7b",
    "declineReason": null,
    "automatic": false
  }
}
```

### `invoice.issued`

Fires when an on-account invoice is issued for a trade order. Amounts are integer cents.

```json
{
  "type": "invoice.issued",
  "data": {
    "invoiceId": "4f5a6b7c-8d9e-4f0a-1b2c-3d4e5f6a7b8c",
    "invoiceNumber": "INV-0042",
    "orderId": "5a6b7c8d-9e0f-4a1b-2c3d-4e5f6a7b8c9d",
    "buyerUserId": "2d3e4f5a-6b7c-4d8e-9f0a-1b2c3d4e5f6a",
    "status": "open",
    "totalCents": 48000,
    "amountPaidCents": 0,
    "balanceCents": 48000,
    "netDays": 30,
    "dueAt": "2026-12-25T00:00:00.000Z",
    "poReference": "PO-7781"
  }
}
```

### `invoice.paid`

Fires when an invoice is paid in full: recorded by you (check, ACH, wire) or paid by the buyer through Crossly (`method` card or ach).

```json
{
  "type": "invoice.paid",
  "data": {
    "invoiceId": "4f5a6b7c-8d9e-4f0a-1b2c-3d4e5f6a7b8c",
    "invoiceNumber": "INV-0042",
    "orderId": "5a6b7c8d-9e0f-4a1b-2c3d-4e5f6a7b8c9d",
    "buyerUserId": "2d3e4f5a-6b7c-4d8e-9f0a-1b2c3d4e5f6a",
    "status": "paid",
    "totalCents": 48000,
    "amountPaidCents": 48000,
    "balanceCents": 0,
    "netDays": 30,
    "dueAt": "2026-12-25T00:00:00.000Z",
    "poReference": "PO-7781",
    "method": "ach"
  }
}
```

### `invoice.overdue`

Fires once when an open or partly paid invoice passes its due date. Ordering on account with you is paused for that buyer until it is settled.

```json
{
  "type": "invoice.overdue",
  "data": {
    "invoiceId": "4f5a6b7c-8d9e-4f0a-1b2c-3d4e5f6a7b8c",
    "invoiceNumber": "INV-0042",
    "orderId": "5a6b7c8d-9e0f-4a1b-2c3d-4e5f6a7b8c9d",
    "buyerUserId": "2d3e4f5a-6b7c-4d8e-9f0a-1b2c3d4e5f6a",
    "status": "overdue",
    "totalCents": 48000,
    "amountPaidCents": 12000,
    "balanceCents": 36000,
    "netDays": 30,
    "dueAt": "2026-12-25T00:00:00.000Z",
    "poReference": "PO-7781"
  }
}
```

### `funding.application_decided`

Fires when a Crossly Funding application is decided: by the rules at once, or by a reviewer. `status` is `approved`, `waitlisted` (approved, opening when the funding pool is funded), `declined` or `needs_review`.

```json
{
  "type": "funding.application_decided",
  "data": {
    "applicationId": "8a9b0c1d-2e3f-4a5b-8c6d-7e8f9a0b1c2d",
    "status": "approved",
    "previewLimitCents": 500000,
    "reasons": []
  }
}
```

### `funding.waitlist_promoted`

Fires when the funding pool goes live and a waitlisted application is re-checked and its line opened.

```json
{
  "type": "funding.waitlist_promoted",
  "data": {
    "applicationId": "8a9b0c1d-2e3f-4a5b-8c6d-7e8f9a0b1c2d",
    "creditLineId": "1b2c3d4e-5f6a-4b7c-8d9e-0f1a2b3c4d5e"
  }
}
```

### `funding.draw_requested`

Fires when a draw is requested and your spend controls (an approval threshold, the two-person rule) hold it for approval. Approve or reject with `POST /v1/funding/draws/{id}/approve` or `/reject`.

```json
{
  "type": "funding.draw_requested",
  "data": {
    "drawId": "2c3d4e5f-6a7b-4c8d-9e0f-1a2b3c4d5e6f",
    "cents": 120000,
    "use": "verified_wholesaler",
    "requestedByUserId": "3d4e5f6a-7b8c-4d9e-0f1a-2b3c4d5e6f7a",
    "approvalsNeeded": 2
  }
}
```

### `funding.draw_decided`

Fires on each approver decision on a held draw; `stage` is `approved` once enough approvals are in, `rejected` on any rejection.

```json
{
  "type": "funding.draw_decided",
  "data": {
    "drawId": "2c3d4e5f-6a7b-4c8d-9e0f-1a2b3c4d5e6f",
    "decision": "approve",
    "stage": "approved",
    "approverUserId": "4e5f6a7b-8c9d-4e0f-1a2b-3c4d5e6f7a8b"
  }
}
```

### `funding.draw_disbursed`

Fires when a draw is disbursed: the restricted funding CBX is granted and the balance starts accruing.

```json
{
  "type": "funding.draw_disbursed",
  "data": {
    "drawId": "2c3d4e5f-6a7b-4c8d-9e0f-1a2b3c4d5e6f",
    "cents": 120000,
    "use": "verified_wholesaler",
    "dueAt": "2026-12-25T00:00:00.000Z"
  }
}
```

### `funding.draw_spent`

Fires when restricted funding CBX is spent on an approved use at an approved counterparty.

```json
{
  "type": "funding.draw_spent",
  "data": {
    "drawId": "2c3d4e5f-6a7b-4c8d-9e0f-1a2b3c4d5e6f",
    "cents": 120000,
    "use": "verified_wholesaler",
    "counterpartyUserId": "5f6a7b8c-9d0e-4f1a-2b3c-4d5e6f7a8b9c"
  }
}
```

### `funding.repayment_applied`

Fires when a repayment is applied to your line: from a payout, paid directly, or paid early in CBX.

```json
{
  "type": "funding.repayment_applied",
  "data": {
    "externalId": "payout:po_1QxYz",
    "cents": 25000,
    "source": "payout",
    "outstandingCents": 95000
  }
}
```

### `funding.due_soon`

Fires once per line and due date, a week and a day before a repayment falls due.

```json
{
  "type": "funding.due_soon",
  "data": {
    "creditLineId": "1b2c3d4e-5f6a-4b7c-8d9e-0f1a2b3c4d5e",
    "dueAt": "2026-12-25T00:00:00.000Z",
    "cents": 95000,
    "reminder": "due_t7"
  }
}
```

### `funding.late`

Fires once per line and due date when a repayment passes its due date with a balance left. New draws pause; nothing already drawn is accelerated.

```json
{
  "type": "funding.late",
  "data": {
    "creditLineId": "1b2c3d4e-5f6a-4b7c-8d9e-0f1a2b3c4d5e",
    "dueAt": "2026-12-25T00:00:00.000Z",
    "outstandingCents": 95000,
    "daysOverdue": 3
  }
}
```

### `funding.line_frozen`

Fires when your line is frozen (an overdue balance, a declared default). New draws stop; nothing already drawn is accelerated.

~~~json
{
  "type": "funding.line_frozen",
  "data": {
    "creditLineId": "1b2c3d4e-5f6a-4b7c-8d9e-0f1a2b3c4d5e",
    "reason": "Overdue: $950.00"
  }
### `rental.requested`

A renter asked to book an item that needs approval; the card is authorized, not charged. `data` is the rental: `id`, `status`, `listingId`, `slug`, `startDate`, `endDate`, `days`, `unit`, money in cents (`rentCents`, `depositCents`, `lateFeeCents`, `claimCents`), and the step's own fields.

```json
{
  "type": "rental.requested",
  "data": { "id": "5c1d2e3f-4a5b-4c7d-8e9f-0a1b2c3d4e5f", "status": "reserved", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "slug": "canon-ae-1", "startDate": "2026-12-04", "endDate": "2026-12-07", "days": 4, "unit": 1, "rentCents": 6000, "depositCents": 20000, "lateFeeCents": 0, "claimCents": 0, "at": "2026-11-25T14:02:11.000Z" }
}
~~~

### `rental.booked`

A rental was booked and paid: instantly, or when the seller approved the request. `data` is the rental: `id`, `status`, `listingId`, `slug`, `startDate`, `endDate`, `days`, `unit`, money in cents (`rentCents`, `depositCents`, `lateFeeCents`, `claimCents`), and the step's own fields.

```json
{
  "type": "rental.booked",
  "data": { "id": "5c1d2e3f-4a5b-4c7d-8e9f-0a1b2c3d4e5f", "status": "reserved", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "slug": "canon-ae-1", "startDate": "2026-12-04", "endDate": "2026-12-07", "days": 4, "unit": 1, "rentCents": 6000, "depositCents": 20000, "lateFeeCents": 0, "claimCents": 0, "at": "2026-11-25T14:02:11.000Z" }
}
```

### `rental.declined`

The seller declined a rental request, or it lapsed unanswered; the hold was released. `data` is the rental: `id`, `status`, `listingId`, `slug`, `startDate`, `endDate`, `days`, `unit`, money in cents (`rentCents`, `depositCents`, `lateFeeCents`, `claimCents`), and the step's own fields.

```json
{
  "type": "rental.declined",
  "data": { "id": "5c1d2e3f-4a5b-4c7d-8e9f-0a1b2c3d4e5f", "status": "reserved", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "slug": "canon-ae-1", "startDate": "2026-12-04", "endDate": "2026-12-07", "days": 4, "unit": 1, "rentCents": 6000, "depositCents": 20000, "lateFeeCents": 0, "claimCents": 0, "at": "2026-11-25T14:02:11.000Z" }
}
```

### `rental.cancelled`

A rental was cancelled before it shipped; carries the rent refunded under the cancellation tiers. `data` is the rental: `id`, `status`, `listingId`, `slug`, `startDate`, `endDate`, `days`, `unit`, money in cents (`rentCents`, `depositCents`, `lateFeeCents`, `claimCents`), and the step's own fields.

```json
{
  "type": "rental.cancelled",
  "data": { "id": "5c1d2e3f-4a5b-4c7d-8e9f-0a1b2c3d4e5f", "status": "reserved", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "slug": "canon-ae-1", "startDate": "2026-12-04", "endDate": "2026-12-07", "days": 4, "unit": 1, "rentCents": 6000, "depositCents": 20000, "lateFeeCents": 0, "claimCents": 0, "at": "2026-11-25T14:02:11.000Z" }
}
```

### `rental.shipped`

The item shipped to the renter, with the outbound tracking. `data` is the rental: `id`, `status`, `listingId`, `slug`, `startDate`, `endDate`, `days`, `unit`, money in cents (`rentCents`, `depositCents`, `lateFeeCents`, `claimCents`), and the step's own fields.

```json
{
  "type": "rental.shipped",
  "data": { "id": "5c1d2e3f-4a5b-4c7d-8e9f-0a1b2c3d4e5f", "status": "reserved", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "slug": "canon-ae-1", "startDate": "2026-12-04", "endDate": "2026-12-07", "days": 4, "unit": 1, "rentCents": 6000, "depositCents": 20000, "lateFeeCents": 0, "claimCents": 0, "at": "2026-11-25T14:02:11.000Z" }
}
```

### `rental.delivered`

The item reached the renter (the carrier, or the renter confirming it). `data` is the rental: `id`, `status`, `listingId`, `slug`, `startDate`, `endDate`, `days`, `unit`, money in cents (`rentCents`, `depositCents`, `lateFeeCents`, `claimCents`), and the step's own fields.

```json
{
  "type": "rental.delivered",
  "data": { "id": "5c1d2e3f-4a5b-4c7d-8e9f-0a1b2c3d4e5f", "status": "reserved", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "slug": "canon-ae-1", "startDate": "2026-12-04", "endDate": "2026-12-07", "days": 4, "unit": 1, "rentCents": 6000, "depositCents": 20000, "lateFeeCents": 0, "claimCents": 0, "at": "2026-11-25T14:02:11.000Z" }
}
```

### `rental.extended`

The renter paid for more days; carries the new end date. `data` is the rental: `id`, `status`, `listingId`, `slug`, `startDate`, `endDate`, `days`, `unit`, money in cents (`rentCents`, `depositCents`, `lateFeeCents`, `claimCents`), and the step's own fields.

```json
{
  "type": "rental.extended",
  "data": { "id": "5c1d2e3f-4a5b-4c7d-8e9f-0a1b2c3d4e5f", "status": "reserved", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "slug": "canon-ae-1", "startDate": "2026-12-04", "endDate": "2026-12-07", "days": 4, "unit": 1, "rentCents": 6000, "depositCents": 20000, "lateFeeCents": 0, "claimCents": 0, "at": "2026-11-25T14:02:11.000Z" }
}
```

### `rental.returned`

The item came back to the seller; carries any late days and late fee. `data` is the rental: `id`, `status`, `listingId`, `slug`, `startDate`, `endDate`, `days`, `unit`, money in cents (`rentCents`, `depositCents`, `lateFeeCents`, `claimCents`), and the step's own fields.

```json
{
  "type": "rental.returned",
  "data": { "id": "5c1d2e3f-4a5b-4c7d-8e9f-0a1b2c3d4e5f", "status": "reserved", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "slug": "canon-ae-1", "startDate": "2026-12-04", "endDate": "2026-12-07", "days": 4, "unit": 1, "rentCents": 6000, "depositCents": 20000, "lateFeeCents": 0, "claimCents": 0, "at": "2026-11-25T14:02:11.000Z" }
}
```

### `rental.claim_filed`

The seller claimed part of the deposit for damage, with the amount, note and photos. `data` is the rental: `id`, `status`, `listingId`, `slug`, `startDate`, `endDate`, `days`, `unit`, money in cents (`rentCents`, `depositCents`, `lateFeeCents`, `claimCents`), and the step's own fields.

```json
{
  "type": "rental.claim_filed",
  "data": { "id": "5c1d2e3f-4a5b-4c7d-8e9f-0a1b2c3d4e5f", "status": "reserved", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "slug": "canon-ae-1", "startDate": "2026-12-04", "endDate": "2026-12-07", "days": 4, "unit": 1, "rentCents": 6000, "depositCents": 20000, "lateFeeCents": 0, "claimCents": 0, "at": "2026-11-25T14:02:11.000Z" }
}
```

### `rental.deposit_released`

The rental closed: the deposit, less any claim and late fee, went back to the renter. `data` is the rental: `id`, `status`, `listingId`, `slug`, `startDate`, `endDate`, `days`, `unit`, money in cents (`rentCents`, `depositCents`, `lateFeeCents`, `claimCents`), and the step's own fields.

```json
{
  "type": "rental.deposit_released",
  "data": { "id": "5c1d2e3f-4a5b-4c7d-8e9f-0a1b2c3d4e5f", "status": "reserved", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "slug": "canon-ae-1", "startDate": "2026-12-04", "endDate": "2026-12-07", "days": 4, "unit": 1, "rentCents": 6000, "depositCents": 20000, "lateFeeCents": 0, "claimCents": 0, "at": "2026-11-25T14:02:11.000Z" }
}
```

### `rental.bought_out`

The renter bought the item they were renting; rent paid is credited per the rent-to-own share. `data` is the rental: `id`, `status`, `listingId`, `slug`, `startDate`, `endDate`, `days`, `unit`, money in cents (`rentCents`, `depositCents`, `lateFeeCents`, `claimCents`), and the step's own fields.

```json
{
  "type": "rental.bought_out",
  "data": { "id": "5c1d2e3f-4a5b-4c7d-8e9f-0a1b2c3d4e5f", "status": "reserved", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "slug": "canon-ae-1", "startDate": "2026-12-04", "endDate": "2026-12-07", "days": 4, "unit": 1, "rentCents": 6000, "depositCents": 20000, "lateFeeCents": 0, "claimCents": 0, "at": "2026-11-25T14:02:11.000Z" }
}
```

### `rental.not_returned`

A rental is past due long enough to be reported not returned; the deposit is kept. `data` is the rental: `id`, `status`, `listingId`, `slug`, `startDate`, `endDate`, `days`, `unit`, money in cents (`rentCents`, `depositCents`, `lateFeeCents`, `claimCents`), and the step's own fields.

```json
{
  "type": "rental.not_returned",
  "data": { "id": "5c1d2e3f-4a5b-4c7d-8e9f-0a1b2c3d4e5f", "status": "reserved", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "slug": "canon-ae-1", "startDate": "2026-12-04", "endDate": "2026-12-07", "days": 4, "unit": 1, "rentCents": 6000, "depositCents": 20000, "lateFeeCents": 0, "claimCents": 0, "at": "2026-11-25T14:02:11.000Z" }
}
```

### `rental.extension_requested`

The renter asked for more days; carries the days, the new end date and the price. Approve or decline it on the rental. `data` is the rental: `id`, `status`, `listingId`, `slug`, `startDate`, `endDate`, `days`, `unit`, money in cents (`rentCents`, `depositCents`, `lateFeeCents`, `claimCents`), and the step's own fields.

```json
{
  "type": "rental.extension_requested",
  "data": { "id": "5c1d2e3f-4a5b-4c7d-8e9f-0a1b2c3d4e5f", "status": "out", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "slug": "canon-ae-1", "startDate": "2026-12-04", "endDate": "2026-12-07", "days": 4, "unit": 1, "rentCents": 6000, "depositCents": 20000, "lateFeeCents": 0, "claimCents": 0, "kind": "extension_requested", "days": 3, "newEnd": "2026-12-10", "cents": 4500, "at": "2026-11-25T14:02:11.000Z" }
}
```

### `rental.return_shipped`

The renter sent the item back, with the return tracking. `data` is the rental: `id`, `status`, `listingId`, `slug`, `startDate`, `endDate`, `days`, `unit`, money in cents (`rentCents`, `depositCents`, `lateFeeCents`, `claimCents`), and the step's own fields.

```json
{
  "type": "rental.return_shipped",
  "data": { "id": "5c1d2e3f-4a5b-4c7d-8e9f-0a1b2c3d4e5f", "status": "out", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "slug": "canon-ae-1", "startDate": "2026-12-04", "endDate": "2026-12-07", "days": 4, "unit": 1, "rentCents": 6000, "depositCents": 20000, "lateFeeCents": 0, "claimCents": 0, "kind": "return_shipped", "tracking": "9400111899223344556677", "at": "2026-11-25T14:02:11.000Z" }
}
```

### `rental.inspected`

The seller inspected the returned item with its photos; carries the checklist items that were not OK. `data` is the rental: `id`, `status`, `listingId`, `slug`, `startDate`, `endDate`, `days`, `unit`, money in cents (`rentCents`, `depositCents`, `lateFeeCents`, `claimCents`), and the step's own fields.

```json
{
  "type": "rental.inspected",
  "data": { "id": "5c1d2e3f-4a5b-4c7d-8e9f-0a1b2c3d4e5f", "status": "out", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "slug": "canon-ae-1", "startDate": "2026-12-04", "endDate": "2026-12-07", "days": 4, "unit": 1, "rentCents": 6000, "depositCents": 20000, "lateFeeCents": 0, "claimCents": 0, "kind": "inspected", "issues": ["lens cap"], "at": "2026-11-25T14:02:11.000Z" }
}
```

### `rental.overdue`

A rental is past its return date (sent on the second late day and when the deposit can be claimed); carries the late days. `data` is the rental: `id`, `status`, `listingId`, `slug`, `startDate`, `endDate`, `days`, `unit`, money in cents (`rentCents`, `depositCents`, `lateFeeCents`, `claimCents`), and the step's own fields.

```json
{
  "type": "rental.overdue",
  "data": { "id": "5c1d2e3f-4a5b-4c7d-8e9f-0a1b2c3d4e5f", "status": "out", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "slug": "canon-ae-1", "startDate": "2026-12-04", "endDate": "2026-12-07", "days": 4, "unit": 1, "rentCents": 6000, "depositCents": 20000, "lateFeeCents": 0, "claimCents": 0, "kind": "late", "lateDays": 2, "at": "2026-11-25T14:02:11.000Z" }
}
```

### `rental.claim_disputed`

The renter disputed a deposit claim; Crossly reviews it and decides. `data` is the rental: `id`, `status`, `listingId`, `slug`, `startDate`, `endDate`, `days`, `unit`, money in cents (`rentCents`, `depositCents`, `lateFeeCents`, `claimCents`), and the step's own fields.

```json
{
  "type": "rental.claim_disputed",
  "data": { "id": "5c1d2e3f-4a5b-4c7d-8e9f-0a1b2c3d4e5f", "status": "out", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "slug": "canon-ae-1", "startDate": "2026-12-04", "endDate": "2026-12-07", "days": 4, "unit": 1, "rentCents": 6000, "depositCents": 20000, "lateFeeCents": 0, "claimCents": 0, "kind": "claim_disputed", "note": "It was already scratched", "at": "2026-11-25T14:02:11.000Z" }
}
```

### `rental.claim_resolved`

A disputed deposit claim was decided; carries the amount that stands. `data` is the rental: `id`, `status`, `listingId`, `slug`, `startDate`, `endDate`, `days`, `unit`, money in cents (`rentCents`, `depositCents`, `lateFeeCents`, `claimCents`), and the step's own fields.

```json
{
  "type": "rental.claim_resolved",
  "data": { "id": "5c1d2e3f-4a5b-4c7d-8e9f-0a1b2c3d4e5f", "status": "out", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "slug": "canon-ae-1", "startDate": "2026-12-04", "endDate": "2026-12-07", "days": 4, "unit": 1, "rentCents": 6000, "depositCents": 20000, "lateFeeCents": 0, "claimCents": 0, "kind": "claim_resolved", "claimCents": 3000, "at": "2026-11-25T14:02:11.000Z" }
}
```

### `rental.pickup_due`

A booked rental starts tomorrow and has not shipped yet (the daily rentals sweep). `data` is the rental: `id`, `status`, `listingId`, `slug`, `startDate`, `endDate`, `days`, `unit`, money in cents (`rentCents`, `depositCents`, `lateFeeCents`, `claimCents`), and the step's own fields.

```json
{
  "type": "rental.pickup_due",
  "data": { "id": "5c1d2e3f-4a5b-4c7d-8e9f-0a1b2c3d4e5f", "status": "out", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "slug": "canon-ae-1", "startDate": "2026-12-04", "endDate": "2026-12-07", "days": 4, "unit": 1, "rentCents": 6000, "depositCents": 20000, "lateFeeCents": 0, "claimCents": 0, "kind": "pickup_due", "at": "2026-11-25T14:02:11.000Z" }
}
```

### `rental.return_due`

A rental is due to ship back tomorrow (the daily rentals sweep). `data` is the rental: `id`, `status`, `listingId`, `slug`, `startDate`, `endDate`, `days`, `unit`, money in cents (`rentCents`, `depositCents`, `lateFeeCents`, `claimCents`), and the step's own fields.

```json
{
  "type": "rental.return_due",
  "data": { "id": "5c1d2e3f-4a5b-4c7d-8e9f-0a1b2c3d4e5f", "status": "out", "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f", "slug": "canon-ae-1", "startDate": "2026-12-04", "endDate": "2026-12-07", "days": 4, "unit": 1, "rentCents": 6000, "depositCents": 20000, "lateFeeCents": 0, "claimCents": 0, "kind": "return_due", "at": "2026-11-25T14:02:11.000Z" }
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

### `group_buy.created`

You started a group buy (Hub → Discounts → Group buys): tiers by committed quantity, goal, deadline, payment mode.

```json
{
  "type": "group_buy.created",
  "data": { "groupBuyId": "0b5b6a8e-0000-4000-8000-000000000001", "listingSlug": "vintage-levis-501-w32", "tiers": [{ "minQty": 50, "priceCents": 4000 }, { "minQty": 100, "priceCents": 3500 }], "goalQty": 100, "paymentMode": "authorize", "endsAt": "2026-12-01T00:00:00.000Z" }
}
```

### `group_buy.updated`

A group buy you run was edited (copy, visibility, placement; tiers only before anyone joined).

```json
{
  "type": "group_buy.updated",
  "data": { "groupBuyId": "0b5b6a8e-0000-4000-8000-000000000001", "fields": ["shareCopy", "visibility"] }
}
```

### `group_buy.joined`

A buyer committed units to your group buy. Never says who.

```json
{
  "type": "group_buy.joined",
  "data": { "groupBuyId": "0b5b6a8e-0000-4000-8000-000000000001", "quantity": 2, "committedQty": 52, "unitPriceCents": 4000 }
}
```

### `group_buy.left`

A buyer withdrew; their hold was released or their charge refunded.

```json
{
  "type": "group_buy.left",
  "data": { "groupBuyId": "0b5b6a8e-0000-4000-8000-000000000001", "quantity": 2, "committedQty": 50 }
}
```

### `group_buy.tier_reached`

Committed units reached a lower price tier.

```json
{
  "type": "group_buy.tier_reached",
  "data": { "groupBuyId": "0b5b6a8e-0000-4000-8000-000000000001", "committedQty": 100, "unitPriceCents": 3500, "next": null }
}
```

### `group_buy.extended`

The deadline moved, by you or once by the goal-miss policy `extend_once`.

```json
{
  "type": "group_buy.extended",
  "data": { "groupBuyId": "0b5b6a8e-0000-4000-8000-000000000001", "endsAt": "2026-12-04T00:00:00.000Z", "reason": "goal_missed" }
}
```

### `group_buy.closed`

The group buy closed and charged its buyers at the reached price. `sourceDropId` is the drop a restock run restocks (see `drop.restock_run_started`), null for every other group buy.

```json
{
  "type": "group_buy.closed",
  "data": { "groupBuyId": "0b5b6a8e-0000-4000-8000-000000000001", "committedQty": 104, "unitPriceCents": 3500, "revenueCents": 364000, "reason": "deadline", "sourceDropId": null }
}
```

### `group_buy.cancelled`

The group buy was cancelled (by you, or below its minimum) and every buyer was released or refunded.

```json
{
  "type": "group_buy.cancelled",
  "data": { "groupBuyId": "0b5b6a8e-0000-4000-8000-000000000001", "reason": "goal_missed", "buyers": 12 }
}
```

### `loyalty.tier_changed`

A loyalty club member moved tier, or you placed them by hand. Perks are typed (percent_off, free_shipping, wholesale_access…).

```json
{
  "type": "loyalty.tier_changed",
  "data": { "clubId": "5d9c0000-0000-4000-8000-000000000002", "memberId": "a1b20000-0000-4000-8000-000000000003", "from": "Regular", "to": "VIP", "reason": "qualified", "granted": ["free_shipping"], "revoked": [] }
}
```

### `loyalty.points_awarded`

A member earned points outside checkout. `source` is `hunt`, `event_checkin`, `review`, `group_buy`, `manual` or `claim`; `ref` is the hunt, ticket, purchase or pool it came from. Each source and ref awards once.

```json
{
  "type": "loyalty.points_awarded",
  "data": { "clubId": "5d9c0000-0000-4000-8000-000000000002", "memberId": "a1b20000-0000-4000-8000-000000000003", "source": "event_checkin", "ref": "c0ffee00-0000-4000-8000-000000000004", "points": 50, "balance": 650 }
}
```

### `loyalty.reward_redeemed`

A member spent points on a reward from your rewards shelf. The perk is typed like a tier perk; a price perk is granted as a single-use code.

```json
{
  "type": "loyalty.reward_redeemed",
  "data": { "clubId": "5d9c0000-0000-4000-8000-000000000002", "memberId": "a1b20000-0000-4000-8000-000000000003", "rewardId": "ten-off", "pointsCost": 500, "perkType": "amount_off", "grantId": "9e8d0000-0000-4000-8000-000000000005", "balance": 100 }
}
```

### `profile.milestone_earned`

You earned a verified milestone that your public profile shows. Hidden milestones and private profiles never fire it. Apps receive it with `profile:read`.

```json
{
  "type": "profile.milestone_earned",
  "data": { "milestone": "items_1k", "label": "1,000 sold", "tier": "silver", "stat": "items_sold", "threshold": 1000, "shareUrl": "https://crossly.net/seller/acme/milestone/items_1k" }
}
```

### Product passport events

Every passport event carries the passport and its item, never a buyer's identity or a price. `source` is where it happened: `web`, `seller_app`, `phone` (the capture link), `api`, `mcp`, `workflow` or `system`. Apps receive them with `listings:read` or `inventory:read`.

### `passport.created`

A passport was made: a draft in the create flow, or one issued in a single step (v1 `POST /passports`, MCP, a workflow).

```json
{
  "type": "passport.created",
  "data": {
    "passportId": "3b0f6c2e-1d4a-4c8e-9b7a-0e5f2d1c4a90",
    "code": "K7M2QXPR4T",
    "inventoryItemId": "a1b2c3d4-0000-4000-8000-000000000001",
    "status": "draft",
    "source": "web",
    "occurredAt": "2026-11-26T12:00:00.000Z"
  }
}
```

### `passport.activated`

A passport went live: its page opens for anyone who scans the tag or QR.

```json
{ "type": "passport.activated", "data": { "passportId": "3b0f6c2e-…", "code": "K7M2QXPR4T", "inventoryItemId": "a1b2c3d4-…", "status": "active", "source": "web", "occurredAt": "2026-11-26T12:05:00.000Z" } }
```

### `passport.tag_bound`

An NFC tag was written and bound to the passport. `data.locked` says whether the tag was made read-only.

```json
{ "type": "passport.tag_bound", "data": { "passportId": "3b0f6c2e-…", "code": "K7M2QXPR4T", "locked": true, "source": "phone", "occurredAt": "2026-11-26T12:03:00.000Z" } }
```

### `passport.printed`

Labels were printed: `data.mode` is `agent` (sent to your printer agent, with `jobId`) or `pdf` (a PDF was made).

```json
{ "type": "passport.printed", "data": { "passportId": "3b0f6c2e-…", "code": "K7M2QXPR4T", "template": "sticker-2in", "mode": "agent", "jobId": "9d8c7b6a-…", "source": "web", "occurredAt": "2026-11-26T12:04:00.000Z" } }
```

### `passport.transferred`

The item sold and its passport moved to the new owner. `data.channel` is the marketplace (`crossly`, `ebay`, …).

```json
{ "type": "passport.transferred", "data": { "passportId": "3b0f6c2e-…", "code": "K7M2QXPR4T", "channel": "ebay", "orderId": "5e6f7a8b-…", "source": "system", "occurredAt": "2026-11-27T09:00:00.000Z" } }
```

### `passport.claimed`

The new owner claimed the passport: they tapped the tag, or entered the transfer code from the card in the box.

```json
{ "type": "passport.claimed", "data": { "passportId": "3b0f6c2e-…", "code": "K7M2QXPR4T", "via": "transfer_code", "source": "web", "occurredAt": "2026-11-29T18:00:00.000Z" } }
```

### `passport.custody_changed`

The item moved into or out of the Crossly vault, or a grading cert was attached. `data.custody` is `with_seller`, `to_vault`, `in_vault` or `with_owner`.

```json
{ "type": "passport.custody_changed", "data": { "passportId": "3b0f6c2e-…", "code": "K7M2QXPR4T", "custody": "in_vault", "source": "system", "occurredAt": "2026-12-01T10:00:00.000Z" } }
```

### `passport.revoked`

The passport was revoked before the item sold (a lost or misprinted tag).

```json
{ "type": "passport.revoked", "data": { "passportId": "3b0f6c2e-…", "code": "K7M2QXPR4T", "status": "revoked", "source": "web", "occurredAt": "2026-11-26T13:00:00.000Z" } }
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

### `ads.topup_succeeded`

A top-up of your ad balance succeeded, by hand or by auto top-up.

```json
{
  "type": "ads.topup_succeeded",
  "data": { "topupId": "5b1c…", "amountCents": 2500, "balanceCents": 3120, "trigger": "manual", "receiptNumber": "ADS-R-202611-4F2A9C" }
}
```

### `ads.topup_failed`

A top-up of your ad balance did not go through. Nothing was added.

```json
{
  "type": "ads.topup_failed",
  "data": { "topupId": "5b1c…", "amountCents": 2500, "trigger": "manual", "reason": "card_declined" }
}
```

### `ads.auto_topup_failed`

Auto top-up could not charge your saved payment method. It is not retried until you fix the method or top up by hand.

```json
{
  "type": "ads.auto_topup_failed",
  "data": { "amountCents": 2500, "reason": "authentication_required", "balanceCents": 420 }
}
```

### `ads.balance_low`

Your ad balance fell under your auto top-up threshold ($10 when auto top-up is off).

```json
{
  "type": "ads.balance_low",
  "data": { "balanceCents": 840, "thresholdCents": 1000, "autoTopup": false }
}
```

### `ads.refund_issued`

Unused paid ad balance was refunded to the card or bank it came from.

```json
{
  "type": "ads.refund_issued",
  "data": { "amountCents": 1500, "balanceCents": 0, "refunds": 1 }
}
```

### `ads.paused_for_funds`

Your campaigns stopped because no billing rail can pay for another click. They resume on their own once you add funds.

```json
{
  "type": "ads.paused_for_funds",
  "data": { "campaignsPaused": 2, "availableCents": 0, "pausedAt": "2026-11-26T10:00:00.000Z" }
}
```

### `ads.paused_all`

You paused every ad from Ads quick settings.

```json
{
  "type": "ads.paused_all",
  "data": { "pausedAt": "2026-11-26T10:00:00.000Z" }
}
```

### `ads.resumed_all`

You resumed your ads from Ads quick settings.

```json
{
  "type": "ads.resumed_all",
  "data": { "resumedAt": "2026-11-26T10:00:00.000Z" }
}
```

### `ads.campaign_created`

A Sponsored Listings campaign was created, launched or saved as a draft.

```json
{
  "type": "ads.campaign_created",
  "data": { "campaignId": "9a2f…", "name": "Winter coats", "status": "active", "listings": 12 }
}
```

### `ads.campaign_updated`

A Sponsored Listings campaign was edited.

```json
{
  "type": "ads.campaign_updated",
  "data": { "campaignId": "9a2f…", "name": "Winter coats", "fields": ["dailyBudgetCents", "listings"] }
}
```

### `ads.campaign_status_changed`

A campaign launched, paused, resumed or ended.

```json
{
  "type": "ads.campaign_status_changed",
  "data": { "campaignId": "9a2f…", "name": "Winter coats", "from": "active", "to": "paused" }
}
```

### `ads.platform_ad_added`

Listings were added to a campaign on a marketplace (eBay, Depop, …) from Crossly. `data.rateBps` is the ad rate when one was set.

```json
{
  "type": "ads.platform_ad_added",
  "data": { "platform": "ebay", "campaignId": "1234567890", "change": "added", "platformListingIds": ["2960…"], "rateBps": 500 }
}
```

### `ads.platform_ad_removed`

Listings were taken out of a marketplace campaign.

```json
{
  "type": "ads.platform_ad_removed",
  "data": { "platform": "ebay", "campaignId": "1234567890", "change": "removed", "platformListingIds": ["2960…"] }
}
```

### `ads.platform_ad_failed`

The marketplace refused to promote listings: each listing with its reason.

```json
{
  "type": "ads.platform_ad_failed",
  "data": { "platform": "ebay", "campaignId": "1234567890", "failures": [{ "platformListingId": "2960…", "error": "Listing is not eligible" }] }
}
```

### `ads.platform_campaign_created`

A campaign was created on a marketplace from Crossly: its name and program.

```json
{
  "type": "ads.platform_campaign_created",
  "data": { "platform": "ebay", "campaignId": "1234567890", "name": "Winter coats", "program": "promoted_listing_rate" }
}
```

### `ads.platform_ad_status_changed`

A marketplace ad went live, paused, ended or was rejected: the status before and after.

```json
{
  "type": "ads.platform_ad_status_changed",
  "data": { "platform": "ebay", "platformListingId": "2960…", "listingId": "5e6f…", "campaignId": "1234567890", "from": "pending", "to": "active" }
}
```

## Workflow events, also webhooks

Every workflow trigger event is a webhook event too (one event catalog). Each delivery's `data` is the same item the `on.<event>` workflow trigger receives: the ids of every entity involved (`listingId`, `orderId`, `platform`...) plus the event fields, money in integer cents (`*Cents`). The other direction holds as well: passport, drop, `offer.countered`, `refund.issued` and `listing.linked` / `listing.unlinked` webhooks start the workflows listening on them. A site that announces both delivers one webhook and starts one run.

### `listing.sold`

A listing sold on any marketplace: the listing, order, sale, buyer and amounts in cents. One per order line.

```json
{
  "type": "listing.sold",
  "data": { "…": "the on.listing.sold trigger item" }
}
```

### `order.returned`

The buyer returned an order (a return closed with the item back).

```json
{
  "type": "order.returned",
  "data": { "…": "the on.order.returned trigger item" }
}
```

### `order.disputed`

A buyer opened a case or a chargeback on an order: the reason and the deadline to respond.

```json
{
  "type": "order.disputed",
  "data": { "…": "the on.order.disputed trigger item" }
}
```

### `order.dispute_closed`

A case on an order closed: who it was decided for and any amount refunded.

```json
{
  "type": "order.dispute_closed",
  "data": { "…": "the on.order.dispute_closed trigger item" }
}
```

### `order.ship_by_soon`

An unshipped order is close to its marketplace ship-by date.

```json
{
  "type": "order.ship_by_soon",
  "data": { "…": "the on.order.ship_by_soon trigger item" }
}
```

### `order.ship_by_overdue`

An unshipped order passed its marketplace ship-by date.

```json
{
  "type": "order.ship_by_overdue",
  "data": { "…": "the on.order.ship_by_overdue trigger item" }
}
```

### `tracking.updated`

A shipment's carrier status moved: in transit, out for delivery, an exception.

```json
{
  "type": "tracking.updated",
  "data": { "…": "the on.tracking.updated trigger item" }
}
```

### `payout.sent`

A marketplace or Crossly payout was sent to your bank: amount in cents and the expected arrival.

```json
{
  "type": "payout.sent",
  "data": { "…": "the on.payout.sent trigger item" }
}
```

### `payout.released`

Funds held for an order were released and are available to pay out.

```json
{
  "type": "payout.released",
  "data": { "…": "the on.payout.released trigger item" }
}
```

### `payout.failed`

A payout did not go through: the amount and the reason the processor gave.

```json
{
  "type": "payout.failed",
  "data": { "…": "the on.payout.failed trigger item" }
}
```

### `feedback.received`

A buyer left feedback or a rating on an order.

```json
{
  "type": "feedback.received",
  "data": { "…": "the on.feedback.received trigger item" }
}
```

### `listing.published`

A listing went live on a marketplace: the platform listing id and its URL.

```json
{
  "type": "listing.published",
  "data": { "…": "the on.listing.published trigger item" }
}
```

### `listing.publish_failed`

A listing could not be published on a marketplace: the platform and a plain reason (never the raw marketplace error).

```json
{
  "type": "listing.publish_failed",
  "data": { "…": "the on.listing.publish_failed trigger item" }
}
```

### `listing.price_dropped`

A listing price went down: the old and new price in cents and the drop.

```json
{
  "type": "listing.price_dropped",
  "data": { "…": "the on.listing.price_dropped trigger item" }
}
```

### `listing.delisted_externally`

A listing was ended on the marketplace itself, outside Crossly.

```json
{
  "type": "listing.delisted_externally",
  "data": { "…": "the on.listing.delisted_externally trigger item" }
}
```

### `listing.drift_detected`

A live listing no longer matches Crossly: which fields differ.

```json
{
  "type": "listing.drift_detected",
  "data": { "…": "the on.listing.drift_detected trigger item" }
}
```

### `listing.found_untracked`

A live marketplace listing was found that Crossly does not track yet.

```json
{
  "type": "listing.found_untracked",
  "data": { "…": "the on.listing.found_untracked trigger item" }
}
```

### `listing.liked`

A shopper liked or saved one of your listings.

```json
{
  "type": "listing.liked",
  "data": { "…": "the on.listing.liked trigger item" }
}
```

### `listing.commented`

A shopper commented on one of your listings.

```json
{
  "type": "listing.commented",
  "data": { "…": "the on.listing.commented trigger item" }
}
```

### `listing.watcher_added`

A shopper started watching one of your listings.

```json
{
  "type": "listing.watcher_added",
  "data": { "…": "the on.listing.watcher_added trigger item" }
}
```

### `listing.app_unlinked`

A developer app stopped managing one of your listings (the listing stays live).

```json
{
  "type": "listing.app_unlinked",
  "data": { "…": "the on.listing.app_unlinked trigger item" }
}
```

### `bulk_batch.completed`

A bulk publish, edit or delist batch finished: how many succeeded and failed.

```json
{
  "type": "bulk_batch.completed",
  "data": { "…": "the on.bulk_batch.completed trigger item" }
}
```

### `inventory.low_stock`

An item's available quantity fell to or under its low-stock level.

```json
{
  "type": "inventory.low_stock",
  "data": { "…": "the on.inventory.low_stock trigger item" }
}
```

### `inventory.zero_qty`

An item's available quantity reached zero.

```json
{
  "type": "inventory.zero_qty",
  "data": { "…": "the on.inventory.zero_qty trigger item" }
}
```

### `inventory.restocked`

An item came back in stock: a return, a recount or a restock.

```json
{
  "type": "inventory.restocked",
  "data": { "…": "the on.inventory.restocked trigger item" }
}
```

### `restock_prompt.created`

Crossly suggests restocking an item that keeps selling.

```json
{
  "type": "restock_prompt.created",
  "data": { "…": "the on.restock_prompt.created trigger item" }
}
```

### `catalog_match.proposed`

Crossly proposes linking an item to a catalog product by its identifier.

```json
{
  "type": "catalog_match.proposed",
  "data": { "…": "the on.catalog_match.proposed trigger item" }
}
```

### `grading.slab_graded`

A graded slab came back: the grader, grade and cert number on the item.

```json
{
  "type": "grading.slab_graded",
  "data": { "…": "the on.grading.slab_graded trigger item" }
}
```

### `offer.updated`

An offer changed: the buyer raised it, or it expired or was withdrawn.

```json
{
  "type": "offer.updated",
  "data": { "…": "the on.offer.updated trigger item" }
}
```

### `trade_block.offer_received`

Somebody offered on one of your Trade Block posts.

```json
{
  "type": "trade_block.offer_received",
  "data": { "…": "the on.trade_block.offer_received trigger item" }
}
```

### `buyer.question`

A buyer message the inbox read as a question about an item.

```json
{
  "type": "buyer.question",
  "data": { "…": "the on.buyer.question trigger item" }
}
```

### `buyer.bundle_request`

A buyer asked for a bundle of several of your items.

```json
{
  "type": "buyer.bundle_request",
  "data": { "…": "the on.buyer.bundle_request trigger item" }
}
```

### `video_request.received`

A buyer asked for a video of an item.

```json
{
  "type": "video_request.received",
  "data": { "…": "the on.video_request.received trigger item" }
}
```

### `market.competitor_underprice`

A comparable listing elsewhere is priced under yours: their price and the gap.

```json
{
  "type": "market.competitor_underprice",
  "data": { "…": "the on.market.competitor_underprice trigger item" }
}
```

### `comp_watchlist.hit`

A comp on your watchlist matched: the price and where.

```json
{
  "type": "comp_watchlist.hit",
  "data": { "…": "the on.comp_watchlist.hit trigger item" }
}
```

### `price_scout.drop`

Price Scout saw a market price drop for something you follow.

```json
{
  "type": "price_scout.drop",
  "data": { "…": "the on.price_scout.drop trigger item" }
}
```

### `reprice.proposed`

A repricing rule proposes a new price that waits for your approval: old and new price in cents.

```json
{
  "type": "reprice.proposed",
  "data": { "…": "the on.reprice.proposed trigger item" }
}
```

### `sale_event.started`

One of your sales events started: the discount and its platforms.

```json
{
  "type": "sale_event.started",
  "data": { "…": "the on.sale_event.started trigger item" }
}
```

### `sale_event.ended`

One of your sales events ended.

```json
{
  "type": "sale_event.ended",
  "data": { "…": "the on.sale_event.ended trigger item" }
}
```

### `connection.lost`

A marketplace connection stopped working: the platform, account slot and a plain reason.

```json
{
  "type": "connection.lost",
  "data": { "…": "the on.connection.lost trigger item" }
}
```

### `connection.degraded`

A marketplace connection is failing some calls: syncing is slower or partial.

```json
{
  "type": "connection.degraded",
  "data": { "…": "the on.connection.degraded trigger item" }
}
```

### `connection.restored`

A marketplace connection works again.

```json
{
  "type": "connection.restored",
  "data": { "…": "the on.connection.restored trigger item" }
}
```

### `connection.session_expiring`

A marketplace session expires soon; sign in again to keep it syncing.

```json
{
  "type": "connection.session_expiring",
  "data": { "…": "the on.connection.session_expiring trigger item" }
}
```

### `selling_limit.reached`

A marketplace selling limit was reached: the platform and the limit.

```json
{
  "type": "selling_limit.reached",
  "data": { "…": "the on.selling_limit.reached trigger item" }
}
```

### `import.completed`

An import of listings or inventory finished: counts imported, merged and skipped.

```json
{
  "type": "import.completed",
  "data": { "…": "the on.import.completed trigger item" }
}
```

### `magic.draft_ready`

A Magic List draft is ready to review and publish.

```json
{
  "type": "magic.draft_ready",
  "data": { "…": "the on.magic.draft_ready trigger item" }
}
```

### `shop.followed`

A shopper followed your Crossly shop (never who).

```json
{
  "type": "shop.followed",
  "data": { "…": "the on.shop.followed trigger item" }
}
```

### `billing.usage_threshold`

A metered limit of a store's plan (new items, crossposts, automation rules, AI enhancements, photo identifications, connection addresses) reached 75%, 90% or 100% of its limit. Sent once per level per limit per period: a monthly count announces again after it resets on the 1st, and a raised limit counts afresh. `pausedLowPriority` is true when the store holds its workflows tagged `low-priority` from this crossing (100% of a monthly limit, with "Hold low-priority workflows" picked on Settings › Billing › Usage).

```json
{
  "type": "billing.usage_threshold",
  "data": {
    "storefrontId": "…",
    "usageKey": "crosspostsPerMonth",
    "label": "Crossposts this month",
    "level": 90,
    "used": 450,
    "limit": 500,
    "percentUsed": 90,
    "tier": "starter",
    "upgradeTier": "pro",
    "resetsAt": "2026-12-01T00:00:00.000Z",
    "pooled": false,
    "atLimit": "notify",
    "pausedLowPriority": false
  }
}
```

### `live.show_scheduled`

One of your Crossly Live shows was scheduled: when it starts and when the 15-minute reminder is due.

```json
{
  "type": "live.show_scheduled",
  "data": { "…": "the on.live.show_scheduled trigger item" }
}
```

### `live.show_started`

One of your Crossly Live shows started.

```json
{
  "type": "live.show_started",
  "data": { "…": "the on.live.show_started trigger item" }
}
```

### `live.show_ended`

One of your Crossly Live shows ended: viewers and sales.

```json
{
  "type": "live.show_ended",
  "data": { "…": "the on.live.show_ended trigger item" }
}
```

### `rental.status_changed`

Any later step of a rental (shipped, delivered, extended, returned, late...): the step as status.

```json
{
  "type": "rental.status_changed",
  "data": { "…": "the on.rental.status_changed trigger item" }
}
```

### `layaway.payment`

A layaway plan received a payment: the amount and what is left.

```json
{
  "type": "layaway.payment",
  "data": { "…": "the on.layaway.payment trigger item" }
}
```

### `club.joined`

A buyer joined your loyalty club (never who).

```json
{
  "type": "club.joined",
  "data": { "…": "the on.club.joined trigger item" }
}
```

### `referral.activated`

Somebody you referred became active.

```json
{
  "type": "referral.activated",
  "data": { "…": "the on.referral.activated trigger item" }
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
