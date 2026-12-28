<!-- Synced from https://crossly.net/shop/docs/quickstart.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Quickstart

> Read this page on crossly.net: **[crossly.net/shop/docs/quickstart](https://crossly.net/shop/docs/quickstart)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

This walkthrough gets you from nothing to a working Buyer API call: you register an OAuth app, send a shopper (yourself, to start) through authorization and the consent screen, exchange the code for a token, and read a profile, a cart quote and a catalog search.

You need a Crossly account. The same account you shop with works; registering an app happens in the Crossly dashboard.

:::stepper
::step{title="Register an OAuth app"}
In the Crossly dashboard open **Settings → API & developers → OAuth apps** ([crossly.net/settings/api/apps](https://crossly.net/settings/api/apps)) and register a new app. Give it a name, at least one redirect URI (up to ten), and the scopes it will ask for. For this walkthrough pick `buyer:profile:read`, `buyer:cart:read` and `buyer:catalog:read`.

Save, and copy the client id and, for a confidential app, the client secret. Both are issued by Crossly's authorization server, Atlas; the secret is shown once. A public app has no secret.
::
::step{title="Send the shopper to authorize"}
Build a PKCE pair (an S256 challenge, even for confidential clients) and redirect the browser to:

```
https://crossly.net/atlas/oauth2/authorize
  ?client_id=$CLIENT_ID
  &redirect_uri=https://yourapp.example/callback
  &response_type=code
  &resource=https://crossly.net/api/v1
  &scope=openid%20buyer:profile:read%20buyer:cart:read%20buyer:catalog:read%20offline_access
  &state=<random>
  &code_challenge=<S256 challenge>
  &code_challenge_method=S256
```

`openid` is required on every request, and `offline_access` gets you a refresh token. The shopper signs in to Crossly if needed, sees your app's name, its developer and the exact scopes in plain language on Crossly's consent screen, and chooses Allow or Deny.
::
::step{title="Exchange the code"}
Crossly redirects back with a single-use `code`. Trade it for tokens:

```bash
curl -X POST https://crossly.net/atlas/oauth2/token \
  -u "$CLIENT_ID:$CLIENT_SECRET" \
  -d grant_type=authorization_code \
  -d code=$CODE \
  -d redirect_uri=https://yourapp.example/callback \
  -d code_verifier=$VERIFIER \
  -d resource=https://crossly.net/api/v1
```

A public app drops `-u` and sends `-d client_id=$CLIENT_ID`. The response is standard OAuth: `access_token` (a JWT, valid 8 hours), `refresh_token` (valid 90 days, rotates on every use), `expires_in` and `scope`.
::
::step{title="Make a call"}
```bash
export CROSSLY_BUYER_TOKEN=<access_token from the response>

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

The SDK, CLI and MCP server are on npm: `npm install @crossly/buyer-sdk`, `npm i -g @crossly/buyer-cli`, `npx -y @crossly/buyer-mcp`. See [SDK](https://crossly.net/shop/docs/sdk), [CLI](https://crossly.net/shop/docs/cli) and [MCP](https://crossly.net/shop/docs/mcp).

## Next steps

- Read [Authentication](https://crossly.net/shop/docs/authentication) for refresh-token rotation and revocation.
- Pick the narrowest [scopes](https://crossly.net/shop/docs/scopes) your app needs.
- Replace polling with a [monitor](https://crossly.net/shop/docs/monitors).

---

<sub>Source: [https://crossly.net/shop/docs/quickstart](https://crossly.net/shop/docs/quickstart). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
