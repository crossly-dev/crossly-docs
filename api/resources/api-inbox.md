<!-- Synced from https://crossly.net/docs/api-inbox.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Inbox

> Read this page on crossly.net: **[crossly.net/docs/api-inbox](https://crossly.net/docs/api-inbox)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

`/v1/inbox/*` is the API surface behind the [unified inbox](https://crossly.net/guides/unified-inbox). Every conversation Crossly knows about — Poshmark, Mercari, Depop, Grailed, Vinted, Whatnot, Facebook Marketplace, OfferUp, Vestiaire, eBay, Etsy — shows up under the same shape, keyed on `(platform, platformConversationId)`. Reads need `inbox:read`; reply and offer endpoints need `inbox:write`.

The reply and offer endpoints are asynchronous. They queue work through the same pipeline the dashboard uses, return a `jobId`, and the actual platform call runs on Crossly's servers shortly afterwards, for API and cookie platforms alike.

## Conversation resource

| Field | Type | Notes |
| --- | --- | --- |
| `id` | UUID | Crossly's row ID — what you pass to reply/offer. |
| `platform` | string | `poshmark`, `mercari`, `ebay`, etc. |
| `platformConversationId` | string | The marketplace's native thread ID. |
| `listingId` | UUID \| null | The Crossly listing the thread is about, when resolvable by title fuzzy-match. |
| `buyerUsername` | string \| null | Platform handle of the other party. |
| `buyerPlatformId` | string \| null | Stable platform user ID (used for messaging on eBay). |
| `subject` | string \| null | Thread subject — eBay and Etsy populate it; cookie platforms usually don't. |
| `status` | string | `open` / `replied` / `closed` / `spam`. |
| `unreadCount` | integer | New-since-last-fetch message count. |
| `hasOffer` | boolean | True if the buyer sent a price offer on this thread. |
| `offerAmount` | decimal string \| null | The current offer in USD. |
| `offerStatus` | string \| null | `pending` / `accepted` / `declined` / `expired`. |
| `lastMessageAt` | ISO 8601 | Most recent activity. |
| `createdAt` | ISO 8601 |  |

## List conversations

```
GET /api/v1/inbox?page=1&limit=25
```

Paginated, sorted by `lastMessageAt` descending. The schema accepts `page`, `limit` and `filter`; `platform` and `unread` are exposed by the SDK but are not currently honored by the handler — use `filter=unread` instead.

`filter` narrows to the conversations the [inbox counts](#inbox-counts) count under the same name:

| `filter` | Rows |
| --- | --- |
| `unread` | Not yet opened, not deleted, not spam, with at least one message. |
| `needs_reply` | Not closed (archived), spam or deleted; the latest message is the buyer's, or the thread carries a pending offer; from a person, not the marketplace's own mail; active in the last 30 days. |

## Inbox counts

```
GET /api/v1/inbox/counts
```

Every inbox badge in one call. Each `total` is the conversations from `GET /api/v1/inbox?filter=<same name>` plus the matching offers: unread offers are ones never opened, needs-reply offers are live (open and not past their deadline) and waiting on you. A countered offer waits on the buyer, so it is not counted.

```json
{
  "unread": { "conversations": 0, "offers": 2, "total": 2 },
  "needsReply": { "conversations": 3, "offers": 1, "total": 4, "windowDays": 30 },
  "openOffers": 1
}
```

`GET /api/v1/inbox/conversations/unread-count` returns `{ "count": n }`, the unread conversations alone, by the same rule.

```bash
curl -sS "https://crossly.net/api/v1/inbox?limit=25" \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "data": [
    {
      "id": "c1d2e3f4-5a6b-7c8d-9e0f-1a2b3c4d5e6f",
      "platform": "poshmark",
      "platformConversationId": "65f8a1b2c3d4e5f6a7b8c9d0",
      "listingId": "8b1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f",
      "buyerUsername": "vintagehunter88",
      "subject": null,
      "status": "open",
      "unreadCount": 2,
      "hasOffer": true,
      "offerAmount": "72.00",
      "offerStatus": "pending",
      "lastMessageAt": "2026-05-25T09:14:02.118Z"
    }
  ],
  "pagination": { "page": 1, "limit": 25 }
}
```

## Get one conversation

```
GET /api/v1/inbox/{id}
```

Returns the conversation row plus its 200 most recent messages, oldest first.

```bash
curl -sS https://crossly.net/api/v1/inbox/c1d2e3f4-5a6b-7c8d-9e0f-1a2b3c4d5e6f \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

```json
{
  "id": "c1d2e3f4-5a6b-7c8d-9e0f-1a2b3c4d5e6f",
  "platform": "poshmark",
  "buyerUsername": "vintagehunter88",
  "hasOffer": true,
  "offerAmount": "72.00",
  "offerStatus": "pending",
  "messages": [
    {
      "id": "m1a2b3c4-d5e6-7890-1234-567890abcdef",
      "sender": "buyer",
      "body": "Hi! Would you take $72 with free shipping?",
      "sentAt": "2026-05-25T09:11:48.002Z"
    },
    {
      "id": "m2b3c4d5-e6f7-8901-2345-67890abcdef0",
      "sender": "system",
      "body": null,
      "offerAmount": "72.00",
      "sentAt": "2026-05-25T09:14:02.118Z"
    }
  ]
}
```

`404 not_found` if the conversation doesn't exist or isn't on your account.

## Send a reply

```
POST /api/v1/inbox/{id}/reply
Content-Type: application/json
Idempotency-Key: <uuid>
```

Body:

| Field | Required | Notes |
| --- | --- | --- |
| `body` | yes | 1–8000 chars. Plain text. |

With the SDK: `crossly.inbox.reply(id, { body: '...' })`. (`{ message }` is still accepted as a deprecated alias and sent as `body`.)

```bash
curl -X POST https://crossly.net/api/v1/inbox/c1d2e3f4-5a6b-7c8d-9e0f-1a2b3c4d5e6f/reply \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 9f8e7d6c-5b4a-3210-9876-543210fedcba" \
  -d '{ "body": "Thanks for the offer — best I can do is $78 shipped." }'
```

```json
{ "jobId": "poshmark-send-message-c1d2e3f4-1748204455" }
```

Polling the conversation a few seconds later shows the reply appended under `messages` with `sender: 'seller'`.

## Respond to an offer

```
POST /api/v1/inbox/{id}/offer
Content-Type: application/json
Idempotency-Key: <uuid>
```

Body:

| Field | Required | Notes |
| --- | --- | --- |
| `action` | yes | `accept` / `counter` / `decline`. |
| `counterAmount` | required when `action: 'counter'` | Positive USD number — the seller's counter price. |

The handler dispatches to the platform-specific offer handler (`respondToOffer` on cookie platforms; the relevant offer API on API platforms). The SDK also exposes a `note` field that isn't read by the route handler — leave it off.

```bash
curl -X POST https://crossly.net/api/v1/inbox/c1d2e3f4-5a6b-7c8d-9e0f-1a2b3c4d5e6f/offer \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 1a2b3c4d-5e6f-7890-1234-567890abcdef" \
  -d '{ "action": "counter", "counterAmount": 78 }'
```

```json
{ "jobId": "poshmark-offer-c1d2e3f4-1748204512" }
```

## Per-platform offer semantics

The accept/counter/decline contract is uniform, but what actually happens on the marketplace varies by platform.

### Poshmark

Offers live on the **bundle** behind the conversation — Poshmark conversations are tied to a bundle ID, not a listing ID. `accept` calls `bundles/order` to convert the offer to an order. `counter` posts a new offer at `counterAmount` to the same bundle. `decline` marks the offer declined but leaves the conversation open. The under-$15 listings can't carry offers — Poshmark returns an error and the job lands `failed`.

### Mercari

Offers are listing-level: each listing can have one active offer per buyer. `accept` calls Mercari's `offers/{id}/accept` which immediately converts to an order (Mercari has no separate buyer-confirms step). `counter` posts a new offer; if Mercari already counter-limited the conversation, the API rejects with `offer_limit_reached`. `decline` is irreversible — the buyer cannot resubmit on the same listing for 24 hours.

### Depop

Offers are messages with a special type. `accept` and `decline` post a structured response to `/api/v2/messages/{conversationId}/offers/{offerId}` — there's no native counter. `counter` is emulated by `decline` + send-message with the counter price as text. Buyers complete the purchase through Depop's normal checkout afterward, so an accepted Depop offer is **not** automatically an order — the sale still has to come through detection.

### Whatnot

Offers come through `/conversations/{id}/offers` and the action types are GraphQL mutations (`OfferAccept`, `OfferReject`, `OfferCounter`). Sales convert immediately on accept.

### eBay

Offers to interested buyers go through eBay's Negotiation API. Accept and decline run synchronously against the Trading API. The job ID returned is a synthetic `api-offer-{ts}` since there's no underlying queued job.

### Vinted / Vestiaire / Grailed / Facebook / OfferUp

Offers route the same way — `respondToOffer` enqueued as a cookie job — but field shapes vary and TODO(verify-from-HAR) markers still exist on each module's offer handler. Treat these as best-effort: expect job-level failures to surface in WebSocket events rather than silently succeeding.

For platforms that don't support the requested action, the per-platform job lands `failed` with a descriptive `errorMessage`. Poll the conversation a few seconds after dispatching and check `offerStatus`.

## SDK

```ts
import { createClient } from '@crossly/sdk';
const crossly = createClient({ pat: process.env.CROSSLY_PAT! });

// List the most recent 25 conversations.
const { data } = await crossly.inbox.list({ limit: 25 }) as {
  data: Array<{
    id: string;
    platform: string;
    hasOffer: boolean;
    offerAmount: string | null;
  }>;
};

// For each unanswered offer, counter at 90% of asking.
for (const conv of data) {
  if (!conv.hasOffer || !conv.offerAmount) continue;
  await crossly.inbox.offer(
    conv.id,
    { action: 'counter', counterAmount: Number(conv.offerAmount) * 1.05 },
    { idempotencyKey: crypto.randomUUID() },
  );
}

// Reply on a single conversation — note the body-key gap (see above).
await crossly.raw.request({
  method: 'POST',
  path: `/v1/inbox/${data[0].id}/reply`,
  body: { body: 'Thanks — shipping today.' },
  idempotencyKey: crypto.randomUUID(),
});
```

## Behavior notes

- **Cookie platforms**. Replies and offers run on Crossly's servers using the session the seller connected through the browser extension. Nothing waits for your browser, and no marketplace tab needs to be open. If the session has expired, the dashboard asks you to reconnect that account
- **Idempotency-Key**. The reply and offer endpoints honor `Idempotency-Key` — retry the same key after a 5xx and the dispatcher replays the original response instead of double-sending
- **Status**. `PATCH /v1/inbox/conversations/{id}` takes `isRead` and `status` (`open`, `replied`, `closed` or `spam`)
- **Listing linkage**. `conversations.listingId` is best-effort. A null `listingId` doesn't mean the conversation isn't about a listing — it means Crossly couldn't fuzzy-match the subject/first-message to one of your active listings

## More inbox endpoints

| Endpoint | What it does |
| --- | --- |
| `GET /v1/inbox/conversations/{id}/messages` | A conversation's messages, paginated. |
| `PATCH /v1/inbox/conversations/{id}`, `POST /v1/inbox/conversations/bulk` | Mark read or unread, change status, soft-delete (one or many). |
| `POST /v1/inbox/{id}/send-offer` | Make the buyer an offer inside a conversation, where the marketplace allows seller offers. |
| `POST /v1/inbox/conversations/{id}/offer-action` | Accept, counter or decline the conversation's active offer. |
| `GET /v1/inbox/conversations/unread-count` | Unread threads only (`/v1/inbox/counts` adds offers). |
| `GET`/`POST /v1/inbox/canned-responses`, `PUT …/{id}`, `DELETE …/{id}`, `PUT …/order` | Saved replies: list, create, edit, delete, reorder. |
| `POST /v1/inbox/ai-suggest`, `POST /v1/inbox/conversations/bulk-ai-respond` | AI reply suggestions for one conversation, or drafted/sent for many. |
| `POST /v1/inbox/messages/{id}/triage` | Re-run triage on a buyer message. |

## Related

- [Unified inbox](https://crossly.net/guides/unified-inbox) — the product surface for the same data
- [Listings](https://crossly.net/docs/api-listings) — the items conversations get linked to
- [Orders](https://crossly.net/docs/api-orders) — what an accepted offer eventually turns into
- [Webhooks](https://crossly.net/docs/api-webhooks) — subscribe to `message.received`, `offer.received` and `offer.updated` instead of polling (`GET /v1/webhooks/events` lists every event)

---

<sub>Source: [https://crossly.net/docs/api-inbox](https://crossly.net/docs/api-inbox). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
