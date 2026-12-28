<!-- Synced from https://crossly.net/shop/docs/sdk.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# TypeScript SDK

> Read this page on crossly.net: **[crossly.net/shop/docs/sdk](https://crossly.net/shop/docs/sdk)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

`@crossly/buyer-sdk` is the official TypeScript client for the Buyer API. It wraps the most-used endpoints with types, refuses the wrong kind of token before sending anything, and turns API errors into one error class you can branch on.

```bash
npm install @crossly/buyer-sdk
```

## Create a client

```ts
import { createBuyerClient } from '@crossly/buyer-sdk';

const crossly = createBuyerClient({ token: process.env.CROSSLY_BUYER_TOKEN! });
```

The token must be a buyer OAuth access token: the JWT Crossly's authorization server (Atlas) issues for `buyer:*` scopes, see [Authentication](https://crossly.net/shop/docs/authentication). The SDK does not refresh it for you; refresh at `https://crossly.net/atlas/oauth2/token` and build a new client with the new token. Passing a seller PAT (`crossly_pat_…`) throws at construction with a message that says so, instead of failing later with an unexplained 401. The base URL defaults to `https://crossly.net/api`; override it with `baseUrl`.

## Resources

| Namespace | Methods |
| --- | --- |
| `profile` | `get` |
| `orders` | `list` |
| `cart` | `get`, `addItem`, `removeItem`, `quote` |
| `wishlists` | `list`, `items`, `create`, `addItem` |
| `offers` | `make` |
| `cashback` | `list` |
| `activity` | `report`, `list`, `preferences` |
| `agent` | conversations with the shopping agent |
| `vaultMarkets` | `worth`, `holdings`, `history`, `watchlist`, `exitQuotes`, `exitQuote`, `indexes`, `index` (all read-only) |

For any endpoint not wrapped yet, `crossly.http` sends an authenticated request with the same error handling.

## Examples

```ts
// What's in the cart, delivered
const quote = await crossly.cart.quote();
if (!quote.data.taxComplete) {
  console.log('Add a delivery address for a final total');
}

// Make an offer (spends nothing)
await crossly.offers.make(
  { listingSlug: 'vintage-levis-501', amountCents: 4500 },
  { idempotencyKey: crypto.randomUUID() },
);

// What is my vault worth?
const worth = await crossly.vaultMarkets.worth();
```

## Nothing here spends money

`cart.quote()` prices a basket. `offers.make()` proposes a number a seller may accept, after which the person still pays on Crossly. The SDK has no method that completes a purchase. If your product truly needs unattended buying, read [Purchases on a shopper's behalf](https://crossly.net/shop/docs/checkout-controls) and call that endpoint through `crossly.http` deliberately.

## Vault value: two different numbers

`vaultMarkets.worth()` returns two answers to two questions. Keep them apart when you show them:

- **`valueCents`** is the vault at market marks. Marks come only from trades on the Crossly order book. It splits into `reliableCents` (A and B marks) and `indicativeCents` (C marks, few recent trades); units with no mark count as nothing. Say "indicative" when you show a C-marked value.
- **`sellNow.proceedsCents`** estimates what the units free to sell would fetch from bids resting on the book right now. Bids move and nothing is reserved; it is not a quote anyone holds.

## Errors

```ts
import { CrosslyBuyerAPIError } from '@crossly/buyer-sdk';

try {
  await crossly.cashback.list();
} catch (err) {
  if (err instanceof CrosslyBuyerAPIError) {
    if (err.isMissingScope) {
      // re-consent with buyer:cashback:read
    }
    console.error(err.status, err.code, err.message);
  }
}
```

The SDK does not retry automatically. See [Errors](https://crossly.net/shop/docs/errors) and [Rate limits](https://crossly.net/shop/docs/rate-limits).

## Scopes

`BUYER_SCOPES` is exported, so you can build your consent URL from the same list the SDK knows about. See [Scopes](https://crossly.net/shop/docs/scopes) for what each one shows the shopper.

---

<sub>Source: [https://crossly.net/shop/docs/sdk](https://crossly.net/shop/docs/sdk). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
