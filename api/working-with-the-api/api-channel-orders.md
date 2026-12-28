<!-- Synced from https://crossly.net/docs/api-channel-orders.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Managing orders as a channel app

> Read this page on crossly.net: **[crossly.net/docs/api-channel-orders](https://crossly.net/docs/api-channel-orders)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

Crossly can be a **sales channel** for your seller tool, the way eBay or Shopify is: the seller connects their Crossly account to your app over OAuth, and your app manages their orders. One connection covers every marketplace the seller sells on through Crossly — Crossly's own marketplace and the ones they crosspost to (eBay, Poshmark, Mercari, Depop and the rest). This page is the order side: what to ask for, the calls, and the rules money follows.

## Scopes to request

Ask for exactly what your app does. Each scope is its own line on the consent screen.

| Scope | Lets your app |
| --- | --- |
| `orders:read` | List and read orders, addresses, tracking, refund history. Required to receive `order.*` webhooks. |
| `orders:write` | Submit tracking, mark shipped/delivered, cancel orders. |
| `fulfillment:write` | The narrower choice for a shipping app: tracking, carrier, mark shipped or delivered. Never cancels or refunds. Ask for it instead of `orders:write` if your app only ships. |
| `orders:refund` | Refund orders, and cancel **Crossly-marketplace** orders (a cancel there refunds the buyer). Separate from `orders:write` on purpose: shipping orders does not imply sending money back. |
| `messages:read` | Read buyer conversations and messages, by order or listing. Required to receive `message.received`. |
| `messages:write` | Reply to buyers in existing conversations. |
| `webhooks:write` | Register your webhook endpoint. |

`messages:*` is narrower than `inbox:*`: it reaches buyer messages and never offers. A token holding `inbox:read` / `inbox:write` can use the conversation endpoints too.

## Find new orders

Subscribe to `order.created` (and `order.shipped`, `order.cancelled`, `order.refunded`) with `POST /v1/webhooks`, and poll as a backstop:

```http
GET /v1/orders?updatedSince=2026-11-12T09:00:00Z
```

Every id in this API is **Crossly's** order UUID. The marketplace's own id is `platformOrderId` on the order; `platform` says which marketplace (`crossly` for Crossly's own).

## Ship

```http
POST /v1/orders/{id}/tracking
{ "trackingNumber": "9400111899223344556677", "carrier": "usps" }
```

Crossly sends the tracking to the marketplace and marks the order shipped; `order.shipped` fires once.

## Cancel

```http
POST /v1/orders/{id}/cancel
{ "reason": "BUYER_ASKED_CANCEL" }
```

Cancel only before it ships (a shipped order is `409 already_shipped` — refund it instead). Call `GET /v1/orders/{id}/cancel-eligibility` first for the reason codes the marketplace accepts.

| The order is on | What happens |
| --- | --- |
| Crossly's marketplace | The buyer is **refunded in full first** (needs `orders:refund` as well), then the order is cancelled. If the refund fails, nothing is cancelled and you get the refund's error. |
| A marketplace Crossly can cancel on | The cancel is sent there. `platformCancel` is `sent` (confirmed) or `queued` (running as a job). A refusal is `502 platform_cancel_failed` with the marketplace's message verbatim. |
| A marketplace with no cancel wire | `422 not_supported_on_platform`. Cancel it on the marketplace, then call again with `"recordOnly": true` to record it in Crossly (`platformCancel: "recorded_only"`). |

Either way the stock comes back: the unit returns to Available, Etsy and Shopify listings are reactivated in place, and other marketplaces get a restock prompt for the seller. A reason saying the seller no longer has the item (`OUT_OF_STOCK_OR_CANNOT_FULFILL`) removes the unit instead. `order.cancelled` fires once. Cancelling an already-cancelled order returns `200` with `platformCancel: "already_cancelled"`.

## Refund

```http
POST /v1/orders/{id}/refunds
Idempotency-Key: refund-7f3c-damaged-corner
{ "amount": 12.50, "reason": "Arrived with a scuffed corner",
  "lineItems": [{ "orderId": "{id}", "quantity": 1 }] }
```

- **Money is dollars**, as everywhere in the orders API (`12.5` = $12.50).
- **Omit `amount`** for everything left on the order, or pass `lineItems` to refund units at the unit price (an order is one line, so a line item names how many of its units).
- **Never past the order.** The most an order refunds is what the buyer paid; every refund already made counts against it, by any path. Over that is `422 refund_exceeds_remaining` with the `remaining` amount; nothing left is `409 already_refunded`.
- **Once.** The same request twice refunds once — a retry after a timeout replays the first refund (`200`, `replayed: true`) instead of refunding again. Derive the `Idempotency-Key` from the refund you mean; without one, the request body is the key, so two deliberately identical partial refunds need two keys. While a refund is still being processed, a retry answers `409 refund_in_progress`; retry again to read its outcome. A refund that failed can be retried with the same key.
- **Where the money goes.** Crossly-marketplace orders refund the buyer's card (and give back any Bucks or CBX they spent, pro rata). Crossposted orders refund through the marketplace where Crossly has its refund API (eBay, Etsy, Shopify and others); elsewhere it is `422 not_supported_on_platform` — refund on the marketplace.
- A **partial** refund leaves the order where it was (still to ship); the refund that empties it marks the order refunded.
- **An interrupted refund settles itself.** If the request is cut off mid-refund (a timeout, a deploy), Crossly checks within about 20 minutes: a Crossly-marketplace refund is confirmed against Stripe and settles `succeeded` or `failed`. A marketplace refund Crossly cannot look up becomes `unverified`: it still counts against what is left (so nothing is refunded twice) until you check the marketplace and call `POST /v1/orders/{id}/refunds/{refundId}/resolve` with `{ "outcome": "succeeded" | "failed", "amount"? }`. A retry of its key answers `409 refund_unverified` until then.

The response is the refund (`id`, `amount`, `full`, `status`, `platformRefundId`) plus `totalRefunded` and `remaining`. `GET /v1/orders/{id}/refunds` lists every refund on the order. `order.refunded` fires on each one:

```json
{ "type": "order.refunded",
  "data": { "orderId": "…", "refundId": "…", "platform": "ebay", "platformRefundId": "5012345678",
            "amount": 12.50, "totalRefunded": 12.50, "full": false, "reason": "…", "lineItems": [{ "quantity": 1 }], "source": "api" } }
```

## Answer buyers

```http
GET  /v1/conversations?orderId={id}
GET  /v1/conversations/{conversationId}/messages?since=2026-11-12T09:00:00Z
POST /v1/conversations/{conversationId}/messages   { "body": "Shipping tomorrow!" }
```

`orderId` finds the conversation about an order — same marketplace, the order's listing, the order's buyer — usually zero or one. `updatedSince` polls for new activity; `message.received` pushes each new buyer message. A reply goes out on the marketplace the buyer wrote on and appears in the thread at once with `deliveryStatus: "sending"`, settling to `sent` or `failed`. A thread that cannot take a reply (a marketplace with no reply wire, a no-reply sender) is `422 reply_not_supported`. Most marketplaces only allow a reply inside a thread the buyer started; on eBay, `POST /v1/orders/{id}/message` writes to the buyer first.

## Returns

On Crossly's marketplace a buyer asks to return an order (not as described, damaged, wrong item, counterfeit, other); `return.requested` fires and the request is listed by:

```http
GET /v1/returns?source=request
```

Each has an `id`, the `orderId`, `reason`, the buyer's note and photos, `actionable` (false once Crossly is deciding it) and `respondBy`.

```http
POST /v1/returns/{id}/accept     {}                                  # label only
POST /v1/returns/{id}/accept     { "refund": { "amount": 10.00 } }   # label + refund now (orders:refund)
POST /v1/returns/{id}/decline    { "reason": "The photos show it shipped intact." }
```

- **Accept** buys a prepaid return label to your return address (the buyer has 14 days to ship) and opens a linked return record (`returnRecordId`; track it with `PATCH /v1/returns/{id}`). With `refund`, money goes back now through the same refund rules as `/refunds` (once, never past the order); refunding everything closes the request. Otherwise the rest is refunded automatically when the return is delivered, and only what is left. Accepting twice is safe.
- **Decline** needs a reason the buyer reads (8–2000 characters). It does **not** close the request: the buyer can reply or ask Crossly to decide, and buyer protection may still refund them. A request whose label is issued can no longer be declined.
- `return.resolved` fires when a request closes, with its `outcome`.
- Returns on other marketplaces are not wired yet: accepting or declining a return record on a crossposted order answers `422 not_supported_on_platform` — handle it on the marketplace and track it with `/v1/returns`.

Scopes: `orders:read` to list, `orders:write` to accept or decline, plus `orders:refund` to refund while accepting.

## Related

- [Orders](https://crossly.net/docs/api-orders) · [Webhooks](https://crossly.net/docs/api-webhooks) · [Scopes](https://crossly.net/docs/api-scopes) · [Inbox](https://crossly.net/docs/api-inbox) · [Errors](https://crossly.net/docs/api-errors)

---

<sub>Source: [https://crossly.net/docs/api-channel-orders](https://crossly.net/docs/api-channel-orders). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
