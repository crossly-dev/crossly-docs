<!-- Synced from https://crossly.net/shop/docs/checkout-controls.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Purchases on a shopper's behalf

> Read this page on crossly.net: **[crossly.net/shop/docs/checkout-controls](https://crossly.net/shop/docs/checkout-controls)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

Most of the Buyer API cannot spend money. Offers propose a price, cart quotes price a basket, and the person completes checkout on Crossly. One group of endpoints is different: they charge a card the shopper already saved, without the shopper present. This page is about that group, and about the fences around it.

:::hint{style="warning" title="Default to not buying"}
If your app can do its job by proposing — an offer, a cart, a link to checkout — do that. The official SDK, CLI and MCP server expose no purchase method, and an agent built on them must never tell a person it bought something.
:::

## What spends money

| Endpoint | What it does |
| --- | --- |
| `POST /v1/buyer/checkout` | Buy one listing (quantity 1–10) unattended. |
| `POST /v1/buyer/auctions/{slug}/bids` | Place a bid. A **winning** bid is charged. |
| `POST /v1/buyer/market/bids` | A market bid that fills against the lowest ask at or under your price, and charges. |
| `POST /v1/buyer/packs/{slug}/open` | Open a pack; the pack price is charged and the pull goes to the vault. |

All of them need the `buyer:checkout:write` scope, which the shopper sees on the consent screen as **"Buy on your behalf — spends money"**.

## Three gates, all required

1. **The scope.** `buyer:checkout:write` is separate from `buyer:cart:write` and has to be granted explicitly.
2. **The key switched on.** Holding the scope is not enough. Each key starts with spending **off** and has to be enabled with limits.
3. **The limits.** Every purchase is checked against them before anything is charged.

"Key" here means the credential making the call. For an OAuth app it is your app's **grant** on that shopper's account, which lasts as long as their consent does (the access token itself is re-minted every 8 hours). Every key has its own switch and its own limits; turning one key on does nothing for any other.

## Spending controls

Read the controls for the calling key:

```bash
curl https://crossly.net/api/v1/buyer/checkout/controls \
  -H "Authorization: Bearer $CROSSLY_BUYER_TOKEN"
```

```json
{
  "data": {
    "patId": "…",
    "enabled": false,
    "dailyLimitCents": 0,
    "perOrderLimitCents": 0,
    "maxUnitsPerListingPerDay": 0
  }
}
```

Set them with `PUT /v1/buyer/checkout/controls`:

| Field | Range | Meaning |
| --- | --- | --- |
| `enabled` | boolean | The switch. Turning it off takes effect immediately. |
| `dailyLimitCents` | 0 – 10,000,000 | Most this key may spend in a rolling 24 hours. |
| `perOrderLimitCents` | 0 – 10,000,000 | Most one purchase may cost, delivered. |
| `maxUnitsPerListingPerDay` | 0 – 100 | Units of any one listing per day. Stops a runaway loop from clearing a seller's stock. |

A key can only change **its own** controls, and only if it already holds `buyer:checkout:write`. The limits are something the shopper should choose; build a screen for them rather than setting numbers silently.

## Buying a listing

```bash
curl -X POST https://crossly.net/api/v1/buyer/checkout \
  -H "Authorization: Bearer $CROSSLY_BUYER_TOKEN" \
  -H "Idempotency-Key: checkout:sam:vintage-levis-501:v3" \
  -H "Content-Type: application/json" \
  -d '{
    "listingSlug": "vintage-levis-501",
    "quantity": 1,
    "paymentMethodId": "pm_…",
    "maxTotalCents": 6000,
    "shippingServiceId": "standard"
  }'
```

What happens, in order:

1. **An `Idempotency-Key` is required.** Without one the request is refused. Derive it from what you are buying so retries reuse it ([Idempotency](https://crossly.net/shop/docs/idempotency)).
2. **The item is quoted delivered** — item, shipping, tax and any duties — to the address you pass (`shipTo`) or the shopper's saved one. Choose a speed with `shippingServiceId` (default: the cheapest), or hold the parcel at a carrier pickup point.
3. **The total is checked** against your `maxTotalCents` (`over_max_total`) and the key's limits (`per_order_limit_exceeded`, `daily_limit_exceeded`, `listing_velocity_exceeded`, `checkout_not_enabled_for_key`).
4. **The saved card is charged.** The request takes a `paymentMethodId` for a card the shopper already saved on Crossly. There is no field for card details, so a compromised key cannot add a new card.

The response carries `totalCents`, `currency`, `paymentStatus`, the `paymentIntentId` and the `orderId`.

### When the person has to finish

A card that demands 3-D Secure cannot be charged unattended. The API answers `402` with `authentication_required`, and the purchase has to be completed on Crossly by the person. Tell them so, and link them to the listing.

### Paying in another currency

`payInCurrency` (for example `"eur"`) charges the card in that currency at the rate quoted inside the same request, including a 3% conversion charge. The response then carries `chargeCurrency` and `chargeAmountMinor`. Limits and `maxTotalCents` stay in USD cents. Pre-orders cannot be paid in another currency (`422 currency_unavailable`).

## What the shopper sees

Every purchase is an ordinary Crossly order: it appears in the shopper's orders, sends the usual receipts, and is covered by the same buyer protection and return rules as anything they bought themselves. They can disconnect your app at any time from **/shop/settings/connected-apps**, which ends its access immediately.

## A checklist before you ship this

- Ask for `buyer:checkout:write` only in the flow that needs it, not at first sign-in.
- Show the shopper their limits and let them change or switch them off.
- Always send `maxTotalCents` with the price the shopper agreed to.
- Treat `authentication_required` as a normal outcome, not an error.
- Log the `orderId` and tell the person exactly what was bought, for how much, and where to see it.

---

<sub>Source: [https://crossly.net/shop/docs/checkout-controls](https://crossly.net/shop/docs/checkout-controls). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
