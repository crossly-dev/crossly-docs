<!-- Synced from https://crossly.net/docs/partner-quickstart.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Partner quickstart

> Read this page on crossly.net: **[crossly.net/docs/partner-quickstart](https://crossly.net/docs/partner-quickstart)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

This walks the whole path once. You need a partner key from the partner console (**API keys**, at `crossly.net/partner`); it is shown once, so store it in your server's secrets. Every call below is from **your server**. Base URL: `https://crossly.net/api`.

## 1. Create a seller

```bash
curl https://crossly.net/api/v1/partner/sellers \
  -H "Authorization: Bearer $CROSSLY_PARTNER_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "externalId": "user_8812", "email": "sam@example.com", "name": "Sam", "country": "US" }'
```

`externalId` is the seller's id in your system. The call is idempotent on it: the first call answers `201` with the new seller, a repeat answers `200` with the same seller, so you can call it every time a user opens your crosslisting feature. `country` picks the region of the seller's proxy.

## 2. Open a connect session

```bash
curl https://crossly.net/api/v1/partner/sellers/$SELLER_ID/connect-sessions \
  -H "Authorization: Bearer $CROSSLY_PARTNER_KEY" \
  -H "Content-Type: application/json" \
  -d '{ "platform": "poshmark" }'
```

This leases the seller's proxy (within your [limits](https://crossly.net/docs/partner-limits)) and answers a **ConnectSession**: the login URL, the relay route for the seller's proxy and a single-use `uploadToken`. For OAuth marketplaces (eBay, Etsy, Shopify…) it carries `oauth.authorizeUrl` instead. Details: [Connect sessions](https://crossly.net/docs/partner-connect-sessions).

## 3. Hand it to your app

Send the ConnectSession JSON to your app and render the Connect SDK with it. In React Native:

```tsx
import { CrosslyConnect } from '@crossly/connect-react-native';

<CrosslyConnect
  session={session}
  onResult={(r) => {
    if (r.type === 'connected') showToast('Connected');
    if (r.type === 'blocked') offerDesktopExtension(r.reason);
  }}
/>;
```

iOS, Android and Flutter work the same way: [Connect SDKs](https://crossly.net/docs/partner-connect-sdks). The app never sees your partner key; the SDK uploads the signed-in session with the session's `uploadToken`.

## 4. Wait for `connection.active`

Crossly verifies the session from the seller's proxy, then posts `connection.active` (or `connection.failed`) to your webhook. Without a webhook, poll `GET /v1/partner/connect-sessions/:id` until `status` is `active` or `failed`. Set up and verify webhooks: [Partner webhooks](https://crossly.net/docs/partner-webhooks).

## 5. Act for the seller

Mint a seller token and call the normal seller API with it:

```bash
TOKEN=$(curl -s https://crossly.net/api/v1/partner/sellers/$SELLER_ID/tokens \
  -H "Authorization: Bearer $CROSSLY_PARTNER_KEY" -X POST | jq -r .data.token)

curl https://crossly.net/api/v1/listings -H "Authorization: Bearer $TOKEN"
```

From TypeScript, the SDK does both halves:

```ts
import { createPartnerClient, createClient } from '@crossly/sdk';

const partner = createPartnerClient({ pat: process.env.CROSSLY_PARTNER_KEY! });
const seller = await partner.partner.createSeller({ externalId: 'user_8812', country: 'US' });
const { token } = await partner.partner.sellerToken(seller.id);
const crossly = createClient({ pat: token });
const listings = await crossly.listings.list();
```

Everything the seller API documents (inventory, listings, crossposting, orders, sales) now works for that seller. See [Seller tokens](https://crossly.net/docs/partner-seller-tokens) for scopes and expiry.

---

<sub>Source: [https://crossly.net/docs/partner-quickstart](https://crossly.net/docs/partner-quickstart). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
