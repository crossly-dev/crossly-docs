<!-- Synced from https://crossly.net/guides/cbx-integration.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# CBX integration

> Read this page on crossly.net: **[crossly.net/guides/cbx-integration](https://crossly.net/guides/cbx-integration)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Three calls get you from nothing to issuing cashback. The rest of this page is the detail that matters once you're live.

Read **[the CBX whitepaper](https://crossly.net/guides/cbx-whitepaper)** first if you want to know what the mechanism actually is and what it costs.

## Authentication

CBX uses its own credential, not a Crossly API token. A `cbx_` key identifies a **merchant** — a marketplace using CBX as its cashback rail, which may have no Crossly seller account at all.

```ts
import { createCbxClient } from '@crossly/sdk';

const cbx = createCbxClient({ pat: process.env.CBX_API_KEY! });
```

Scopes are coarse and separated so your order-flow key cannot move value off the platform:

| Scope | Reach |
| --- | --- |
| `read` | balances, ledgers, treasury, distribution history |
| `accrue` | create and reverse accruals, resolve users |
| `campaign` | create, preview, approve, execute distributions |
| `treasury` | wallet verification and withdrawals |

Your integration needs `accrue` and `read`. Nothing else.

Confirm a key and see the exact terms you issue on:

```ts
const { data } = await cbx.cbx.me();
// data.terms → earnRateBps, purchaseMaturationDays, claimMinCents,
//              withdrawalFee*, inactivityExpiryDays, claimsEnabled
```

Read your terms rather than hard-coding them. Rates are per-merchant, so anything you display should come from this call.

## 1. Map your user to a CBX subject

```ts
const { data: subject } = await cbx.cbx.createSubject({
  externalUserId: order.userId,
});
```

Idempotent — call it whenever you need a subject id. Your user ids are opaque to CBX and unique only within your merchant, so two marketplaces can both have a user `1` without collision.

Every other call takes `subjectId`, never your own user id.

## 2. Accrue on a completed order

```ts
await cbx.cbx.accrue({
  subjectId: subject.subjectId,
  cents: Math.floor(order.totalCents * 0.01),
  sourceExternalId: order.id,   // ← do not skip this
});
```

**Always send `sourceExternalId`.** It's your own id for the accrual, and it's what makes a retry a no-op instead of a second credit. Order pipelines deliver at-least-once; without it, a retried webhook is double cashback. A duplicate returns `{ duplicate: true }` rather than an error, so retries need no special handling.

The accrual is **pending** until its maturation window closes, then converts to tokens at that moment's market price. It stays denominated in cents the whole time it's pending — see the whitepaper for why that matters.

## 3. Reverse on a refund

```ts
await cbx.cbx.reverseAccrual(accrualId, { reason: 'order refunded' });
```

Works while the accrual is pending. Returns `409` once it has converted, because by then the value is tokens in someone's balance and taking it back is a different operation.

**This is why your maturation window must be at least as long as your refund window.** It's the only clawback in the system. If you allow 60-day returns, a 30-day window means a refund on day 45 has nothing to reverse.

## Showing a balance

```ts
const { data } = await cbx.cbx.balance(subject.subjectId);
// { availableBaseUnits: "4800000000", pendingCents: 250 }
```

Two numbers, and they're different things:

- **`pendingCents`** — earned, still inside its reversal window. Dollars, not tokens. Reversible.
- **`availableBaseUnits`** — CBX held now, as a decimal string of base units.

Don't add them together, and don't parse the token amount as a float. Token amounts cross the wire as **strings** because a balance can exceed what a JSON number represents exactly. Parse with `BigInt`.

## Withdrawals

Off by default. A balance that can't leave is store credit with essentially no crypto-regulatory surface; enabling external payout is a deliberate per-merchant decision. Check `terms.claimsEnabled`.

Once enabled, a user registers an address **once** and proves they control it:

```ts
const { data: challenge } = await cbx.cbx.walletChallenge({
  subjectId, address,
});
// Present challenge.message VERBATIM to the user's wallet for signing.

await cbx.cbx.walletVerify({ subjectId, walletId: challenge.walletId, signature });
```

The signature is required because there is no custody: a payout can't be undone, so a typo or an address swapped by a phishing page is permanent.

Then quote before you charge:

```ts
const { data: quote } = await cbx.cbx.quoteClaim({
  subjectId, baseUnits, centsPerToken, networkCostCents,
});
// Show quote.serviceFeeCents and quote.networkFeeCents before confirming.

const { data: claim } = await cbx.cbx.createClaim({
  subjectId, baseUnits, centsPerToken, networkCostCents,
  idempotencyKey: `withdraw:${userId}:${requestId}`,
});
```

**There is no destination parameter.** Payouts go to the address the user registered and proved. That's what keeps this a payout to an account holder — and it means a compromised key of yours cannot redirect anyone's balance.

`createClaim` debits the balance immediately and queues the transfer. That order is deliberate: sending first and debiting after means a crash between the two pays someone and never charges them.

## Things that will bite you

**Skipping `sourceExternalId`.** The single most common way to double your cashback liability. Send it.

**A maturation window shorter than your refund window.** Leaves refunds with nothing to reverse.

**Parsing token amounts as numbers.** They're strings for a reason. A balance above 2⁵³ base units loses its low digits through a float, and that's reachable.

**Treating `unconfirmed` as failed.** A withdrawal can come back `unconfirmed`, meaning the transfer may have landed but confirmation wasn't observed. Do **not** retry it — reconcile first. Retrying an unconfirmed transfer is how a payout happens twice.

**Hard-coding the rate.** Read `terms` from `me()`.

**Displaying pending as spendable.** It's reversible and not yet tokens. Show it as pending with its maturity date.

## Agent access

Every endpoint is also an MCP tool, so an agent can operate the integration directly — `accrue_cbx`, `get_cbx_balance`, `preview_cbx_campaign`, and the rest. The tools that move value say so in their descriptions, and the irreversible ones say that too.

## Reference

Full endpoint reference, request and response schemas at **[/api/v1/docs](https://crossly.net/api/v1/docs)** under the **CBX** tag.

---

<sub>Source: [https://crossly.net/guides/cbx-integration](https://crossly.net/guides/cbx-integration). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
