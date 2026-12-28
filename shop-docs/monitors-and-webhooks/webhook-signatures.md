<!-- Synced from https://crossly.net/shop/docs/webhook-signatures.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Verifying webhook signatures

> Read this page on crossly.net: **[crossly.net/shop/docs/webhook-signatures](https://crossly.net/shop/docs/webhook-signatures)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

Every monitor delivery is signed with the monitor's secret, using the same scheme as Crossly's seller webhooks. Verify every request before you act on it; a webhook URL is public, and anyone can POST to it.

## The scheme

```
Crossly-Signature: t=<unix seconds>,v1=<hex HMAC-SHA256>
```

The signature is `HMAC-SHA256(secret, "{t}.{rawBody}")`, hex-encoded in lowercase. The timestamp is inside the signed message, so it cannot be changed without breaking the signature.

To verify:

1. Split the header into `t` and `v1`.
2. Rebuild the signed string: the `t` value, a dot, then the **raw request body bytes** exactly as received.
3. Compute HMAC-SHA256 with the monitor's `webhookSecret` and hex-encode it.
4. Compare with `v1` using a **constant-time** comparison.
5. Reject the request if `t` is more than **300 seconds** from your clock.

## Node.js

```ts
import crypto from 'node:crypto';

export function verifyCrosslySignature(rawBody: Buffer, header: string, secret: string, toleranceSec = 300) {
  const parts = Object.fromEntries(header.split(',').map((p) => p.split('=') as [string, string]));
  const t = Number(parts.t);
  const sig = parts.v1;
  if (!Number.isFinite(t) || !sig) throw new Error('malformed_header');

  const expected = crypto.createHmac('sha256', secret).update(`${t}.${rawBody.toString('utf8')}`).digest('hex');
  const a = Buffer.from(expected, 'hex');
  const b = Buffer.from(sig, 'hex');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) throw new Error('bad_signature');

  if (Math.abs(Date.now() / 1000 - t) > toleranceSec) throw new Error('timestamp_out_of_tolerance');
}
```

## Python

```python
import hmac, hashlib, time

def verify_crossly_signature(raw_body: bytes, header: str, secret: str, tolerance: int = 300) -> None:
    parts = dict(p.split("=", 1) for p in header.split(","))
    t, sig = parts.get("t"), parts.get("v1")
    if not t or not sig:
        raise ValueError("malformed_header")
    expected = hmac.new(secret.encode(), f"{t}.".encode() + raw_body, hashlib.sha256).hexdigest()
    if not hmac.compare_digest(expected, sig):
        raise ValueError("bad_signature")
    if abs(time.time() - int(t)) > tolerance:
        raise ValueError("timestamp_out_of_tolerance")
```

## The three common mistakes

**Verifying a re-serialised body.** Parsing JSON and stringifying it again does not reproduce the original bytes; key order and number formatting drift. Verify against the raw body, before any JSON middleware touches it.

**Comparing with `==`.** An ordinary string compare returns early at the first different byte, which leaks timing. Use `crypto.timingSafeEqual`, `hmac.compare_digest`, or your language's equivalent.

**Ignoring the timestamp.** Without the freshness check, a captured request can be replayed forever and the signature will still be valid. Five minutes is the recommended tolerance; deliveries can sit briefly in queues and clocks drift.

## Deduplicate

Treat delivery as at-least-once. Use `Crossly-Delivery-Id` to ignore a delivery you have already processed.

## Other languages

Crossly maintains signature verifiers for this scheme in twelve languages (TypeScript, Python, Go, Java, Rust, PHP, Ruby, C#, Kotlin, Swift, Dart and Elixir) that share one set of conformance test vectors, including the cases that must fail. They are the same verifiers used for seller webhooks; see [Webhooks in the seller docs](https://crossly.net/docs) for the full set.

---

<sub>Source: [https://crossly.net/shop/docs/webhook-signatures](https://crossly.net/shop/docs/webhook-signatures). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
