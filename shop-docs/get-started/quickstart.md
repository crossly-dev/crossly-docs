<!-- Synced from https://crossly.net/shop/docs/quickstart.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Quickstart

> Read this page on crossly.net: **[crossly.net/shop/docs/quickstart](https://crossly.net/shop/docs/quickstart)**, the always-current version.

This walkthrough gets you from nothing to a working Buyer API call: you register an OAuth app, send a shopper (yourself, to start) through the consent screen, exchange the code for a token, and read a profile, a cart quote and a catalog search.

You need a Crossly account. The same account you shop with works; registering an app happens in the Crossly dashboard.

:::stepper
::step{title="Register an OAuth app"}
In the Crossly dashboard open **Settings → API & webhooks** ([crossly.net/settings/api](https://crossly.net/settings/api)) and choose **New app** in the OAuth apps section. Give it a name, at least one redirect URI (up to ten), and the scopes it will ask for. For this walkthrough pick `buyer:profile:read`, `buyer:cart:read` and `buyer:catalog:read`.

Save, and copy the client id (`crossly_app_…`) and, for a confidential app, the client secret (`crossly_secret_…`). The secret is shown once.
::
::step{title="Send the shopper to the consent screen"}
Build a PKCE pair (an S256 challenge is required, even for confidential clients) and redirect the browser to:

```
https://crossly.net/oauth/authorize
  ?client_id=crossly_app_…
  &redirect_uri=https://yourapp.example/callback
  &response_type=code
  &scope=buyer:profile:read%20buyer:cart:read%20buyer:catalog:read
  &state=<random>
  &code_challenge=<S256 challenge>
  &code_challenge_method=S256
```

The shopper sees your app's name, its developer, and the exact scopes in plain language, and chooses Allow or Deny.
::
::step{title="Exchange the code"}
Crossly redirects back with a single-use `code` that lives for 60 seconds. Trade it for tokens:

```bash
curl -X POST https://crossly.net/api/oauth/token \
  -d grant_type=authorization_code \
  -d code=$CODE \
  -d redirect_uri=https://yourapp.example/callback \
  -d code_verifier=$VERIFIER \
  -d client_id=crossly_app_… \
  -d client_secret=crossly_secret_…
```

The response is standard OAuth: `access_token` (`crossly_oat_…`, valid 8 hours), `refresh_token` (`crossly_ort_…`, valid 90 days, rotates on every use), `expires_in` and `scope`.
::
::step{title="Make a call"}
```bash
export CROSSLY_BUYER_TOKEN=crossly_oat_…

curl https://crossly.net/api/v1/buyer/profile \
  -H "Authorization: Bearer $CROSSLY_BUYER_TOKEN"
```

```json
{
  "data": {
    "id": "…",
    "email": "you@example.com",
    "displayName": "Sam",
    "shippingAddress": { "…": "…" },
    "bucksBalanceCents": 1250
  }
}
```
::
:::

## Search the catalog

`buyer:catalog:read` covers public listing data. Search is keyset-paginated: pass back the `nextCursor` from `meta` as `cursor`.

```bash
curl "https://crossly.net/api/v1/buyer/catalog/search?q=levis%20501&sort=price_low&limit=24" \
  -H "Authorization: Bearer $CROSSLY_BUYER_TOKEN"
```

Filters include `q`, `brand`, `category`, `condition`, `seller`, `minPriceCents`, `maxPriceCents` and `listedAfter`. `sort` is `newest`, `price_low` or `price_high`; `limit` is 1–100 (default 24).

## Quote a cart

With `buyer:cart:read`, price what is already in the shopper's cart, delivered. Nothing is charged:

```bash
curl -X POST https://crossly.net/api/v1/buyer/cart/quote \
  -H "Authorization: Bearer $CROSSLY_BUYER_TOKEN"
```

The quote returns `itemsTotalCents`, `shippingCents`, `taxCents`, `totalCents`, per-seller `shippingOptions`, duties for cross-border parcels, and `meta.checkoutUrl` — the link where the person completes the purchase on Crossly.

:::hint{style="warning" title="A quote can be a floor"}
When `taxComplete` is `false` the shopper has no saved delivery address, so shipping and tax are incomplete and `totalCents` is a minimum. Say so in your UI rather than showing it as the final price.
:::

## The same thing with the SDK

```ts
import { createBuyerClient } from '@crossly/buyer-sdk';

const crossly = createBuyerClient({ token: process.env.CROSSLY_BUYER_TOKEN! });

const profile = await crossly.profile.get();
const quote = await crossly.cart.quote();
```

The SDK, CLI and MCP server are not on npm yet; see [SDK](https://crossly.net/shop/docs/sdk) for building them from source.

## Next steps

- Read [Authentication](https://crossly.net/shop/docs/authentication) for refresh-token rotation and revocation.
- Pick the narrowest [scopes](https://crossly.net/shop/docs/scopes) your app needs.
- Replace polling with a [monitor](https://crossly.net/shop/docs/monitors).

---

<sub>Source: [https://crossly.net/shop/docs/quickstart](https://crossly.net/shop/docs/quickstart). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
