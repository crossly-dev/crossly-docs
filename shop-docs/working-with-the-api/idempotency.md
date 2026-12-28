<!-- Synced from https://crossly.net/shop/docs/idempotency.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Idempotency

> Read this page on crossly.net: **[crossly.net/shop/docs/idempotency](https://crossly.net/shop/docs/idempotency)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

Networks fail in the worst place: after the server did the work and before you heard back. The `Idempotency-Key` header lets you retry a write without doing it twice.

```bash
curl -X POST https://crossly.net/api/v1/buyer/offers \
  -H "Authorization: Bearer $CROSSLY_BUYER_TOKEN" \
  -H "Idempotency-Key: offer-7f3c2a-vintage-levis-501-4500" \
  -H "Content-Type: application/json" \
  -d '{ "listingSlug": "vintage-levis-501", "amountCents": 4500 }'
```

## How it works

- The first request with a key runs normally, and Crossly stores its status and body for **24 hours**, keyed by your account, the method, the path and the key.
- A repeat of the same request with the same key gets the **stored response replayed**. The handler does not run again.
- The same key with a **different body** is refused with `422`. That is almost always a bug — two different operations sharing a key — and Crossly will not guess which one you meant.

On most write endpoints the header is optional; without it a retry is a new request.

## Required where money moves

Unattended checkout (`POST /v1/buyer/checkout`) and starting a gift card purchase **refuse** a request without an `Idempotency-Key`. A retry is the most likely thing an automated buyer does, and without a key a retry buys the item twice.

The other endpoints that can charge a saved card — market bids, auction bids, opening a pack — accept the header too. Always send one on them.

## Choosing a key

Derive the key from **what you are doing**, and reuse it on every retry of that one operation:

```ts
// Good: the same purchase always produces the same key
const key = `checkout:${userId}:${listingSlug}:${cartVersion}`;

// Bad: a fresh value per attempt passes the check and keeps the double-charge bug
const key = crypto.randomUUID(); // generated inside the retry loop
```

A random UUID is fine **if** you generate it once, before the first attempt, and keep it for the retries. Generating a new one per attempt defeats the point.

## With the SDK

```ts
await crossly.offers.make(
  { listingSlug: 'vintage-levis-501', amountCents: 4500 },
  { idempotencyKey: offerKey },
);
```

---

<sub>Source: [https://crossly.net/shop/docs/idempotency](https://crossly.net/shop/docs/idempotency). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
