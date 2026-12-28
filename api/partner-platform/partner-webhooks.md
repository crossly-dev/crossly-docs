<!-- Synced from https://crossly.net/docs/partner-webhooks.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Partner webhooks

> Read this page on crossly.net: **[crossly.net/docs/partner-webhooks](https://crossly.net/docs/partner-webhooks)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

Crossly posts an event to your webhook URL whenever something happens to one of your managed sellers. Set the URL in the partner console (**Webhooks**) or with the API:

```
PUT  /v1/partner/webhook                 { "url": "https://api.example.com/crossly" }   scope settings:write
GET  /v1/partner/webhook
POST /v1/partner/webhook/rotate-secret   → { "secret": "…" }
```

The URL must be public `https`. The first time a URL is set the answer includes the **signing secret, once**; keep it in your server's secrets. Rotating replaces it at once, so deploy the new secret right away.

## Events

| Event | When |
| --- | --- |
| `connection.active` | A connect session was verified; the account works. |
| `connection.failed` | A connect session failed verification. `data.failure` says why. |
| `connection.needs_reauth` | A connected account's session stopped working; open a new connect session with its `accountId`. |
| `connection.parked` | The account was idle 30 days; its proxy was released. Reconnect to use it again. |
| `listing.sold` | A listing sold on a marketplace. |
| `listing.delisted` | A listing was delisted from a marketplace. |
| `order.created` | An order was recorded for the seller. |
| `seller.deleted` | The seller and their data were erased. |

```json
{
  "id": "0b7e…",
  "type": "connection.active",
  "created": "2026-12-02T18:01:40.000Z",
  "partnerId": "…",
  "sellerId": "…",
  "externalId": "user_8812",
  "data": { "connectSessionId": "…", "platform": "poshmark", "accountId": "…", "failure": null }
}
```

`externalId` is your own id for the seller, so you can route the event without a lookup.

## Headers

| Header | Value |
| --- | --- |
| `Crossly-Signature` | `t=<unix seconds>,v1=<hex HMAC-SHA256(secret, "<t>.<raw body>")>` |
| `Crossly-Event` | The event type. |
| `Crossly-Delivery` | The delivery id, stable across retries: use it to deduplicate. |

## Verify the signature

Compute the HMAC over the **raw** request body exactly as received, compare in constant time, and refuse old timestamps (five minutes is a good window):

```ts
import { createHmac, timingSafeEqual } from 'node:crypto';

export function verifyCrossly(rawBody: string, header: string, secret: string, toleranceS = 300): boolean {
  const parts = Object.fromEntries(header.split(',').map((p) => p.split('=', 2) as [string, string]));
  const t = Number(parts.t);
  if (!Number.isFinite(t) || Math.abs(Date.now() / 1000 - t) > toleranceS) return false;
  const expected = createHmac('sha256', secret).update(`${t}.${rawBody}`).digest('hex');
  const got = Buffer.from(parts.v1 ?? '', 'hex');
  return got.length === 32 && timingSafeEqual(got, Buffer.from(expected, 'hex'));
}
```

```python
import hmac, hashlib, time

def verify_crossly(raw_body: bytes, header: str, secret: str, tolerance_s: int = 300) -> bool:
    parts = dict(p.split("=", 1) for p in header.split(","))
    t = int(parts.get("t", "0"))
    if abs(time.time() - t) > tolerance_s:
        return False
    expected = hmac.new(secret.encode(), f"{t}.".encode() + raw_body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, parts.get("v1", ""))
```

It is the same scheme as Crossly's seller webhooks, so the verifiers in every SDK language from [Webhooks](https://crossly.net/docs/api-webhooks) work unchanged.

## Delivery and retries

Answer any `2xx` within 10 seconds to acknowledge. Anything else (or a timeout) is retried with exponential backoff, up to 8 attempts (from 10 seconds, doubling: the last about 20 minutes after the first); after the last one the delivery is marked `failed`. Events raised while no URL is set are recorded as `skipped`.

The partner console's **Webhooks** page lists recent deliveries with their status, attempts and last error, and re-sends a failed or skipped one with **Retry**. Deliveries can arrive out of order and more than once: key your handler on `Crossly-Delivery` and treat `GET /v1/partner/connect-sessions/:id` or the seller API as the current state.

---

<sub>Source: [https://crossly.net/docs/partner-webhooks](https://crossly.net/docs/partner-webhooks). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
