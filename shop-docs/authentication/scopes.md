<!-- Synced from https://crossly.net/shop/docs/scopes.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Scopes

> Read this page on crossly.net: **[crossly.net/shop/docs/scopes](https://crossly.net/shop/docs/scopes)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

Buyer scopes are deliberately fine-grained. An app that reads what someone bought has no automatic business knowing what they earned in cashback, and an app that manages a cart has no business paying for it. Ask for the smallest set your feature needs; the consent screen lists each one, and shoppers notice. The tables below are the consent screen's own words, generated from the scope registry it reads.

There are 30 of them, and every one starts with `buyer:`. That prefix is how Crossly classifies a scope as a shopping permission rather than a store permission.

## Reading

| Scope | What the shopper sees |
| --- | --- |
| `buyer:profile:read` | Your name, email and saved delivery address. |
| `buyer:orders:read` | What you have bought on Crossly, what it cost, and where it is. |
| `buyer:cart:read` | What is in your cart and what it would cost delivered. |
| `buyer:wishlist:read` | List your wishlists and what is on them. |
| `buyer:cashback:read` | What you have earned through Scout: pending, confirmed and paid. Separate from your orders, because an app that reads what you bought has no automatic business knowing what you earned. |
| `buyer:activity:read` | Read back what you compared, what we now have in stock that you had looked for, and the shopping profile derived from it. |
| `buyer:catalog:read` | Search listings, read an item and check whether it is still in stock. Public information about other people’s shops — nothing about you, and nothing only you can see. |
| `buyer:monitors:read` | List the searches you are watching and what they have matched. |
| `buyer:home:read` | Your home: who may come in, its look and layout, your co-builders, your guestbook and what you could place. |
| `buyer:giftcards:read` | The gift cards you bought (status and delivery — never another person’s code) and the gift card credit on your account, with when it expires. |
| `buyer:payment-methods:read` | See the cards you saved on Crossly: brand, last 4 digits, expiry and which is your default. Never the card number. |
| `buyer:wallet:read` | See the discounts the NFTs in your linked wallets and Crossly wallet unlock at Crossly shops: the collection, the shop and the percent off. Never your keys, and spends nothing. |
| `buyer:offers:read` | See the offers you have made, what sellers countered, and which accepted offers are waiting for you to pay. |
| `buyer:auctions:read` | See the auctions you are bidding in, have won or lost, your maximum bids, and an auction’s anonymised bid history. |
| `buyer:follows:read` | List the sellers you follow and how many new listings each has put up since you last looked. |

Your vault holdings and their value are part of what you bought, so they ride `buyer:orders:read`. Vault indexes are market data and need `buyer:catalog:read`.

The discounts your NFTs unlock (`GET /api/v1/buyer/wallet/perks`) have their own grant, `buyer:wallet:read`: an app that reads your orders has no automatic business knowing which collections your wallets hold.

## Acting

| Scope | What the shopper sees |
| --- | --- |
| `buyer:cart:write` | Add and remove items, and start a checkout. Cannot complete a payment — that always happens on Crossly, with you present. |
| `buyer:wishlist:write` | Create wishlists and add or remove items. |
| `buyer:offers:write` | Send offers to sellers on your behalf. Spends nothing on its own; a seller accepting still leaves you to pay. |
| `buyer:cashback:write` | Start a cashback click at a store on your behalf. Pays into YOUR balance and nowhere else, and cannot spend or withdraw anything. |
| `buyer:activity:write` | Remember the items you compare while shopping: the product identifier, the store domain and its price. Never the page address or its contents. The link to you is dropped after 180 days. |
| `buyer:monitors:write` | Create and delete saved searches that notify you when something lists, drops in price or comes back in stock. Spends nothing. |
| `buyer:home:write` | Change who may come in and how your home looks, arrange it with what you own, choose co-builders from your friends and hide guestbook lines. Spends nothing. |
| `buyer:agent:write` | Start and continue conversations with your Crossly shopping agent: it finds real listings for what you describe and refines them as you critique. Anything it does for you (saving, carting, offers, buying) needs that action’s own permission too. Spends nothing by itself. |
| `buyer:giftcards:write` | Start a gift card purchase (you still confirm the payment) and redeem gift card codes into your own Crossly balance. |
| `buyer:payment-methods:write` | Choose which of your saved cards is the default. Cannot add a card, and spends nothing. |
| `buyer:orders:write` | Cancel an order before it ships, confirm you received it, open an item-not-received case, answer or escalate a case, and report a seller. Never spends money; a cancellation refunds you. |
| `buyer:feedback:write` | Leave feedback and detailed seller ratings on orders you received, and revise feedback you left in the last 60 days. |
| `buyer:history:write` | Remove items from your recently viewed list or clear it. Cannot read what you viewed. |
| `buyer:follows:write` | Clear the "new listings" count on sellers you follow. Cannot follow or unfollow anyone. |

## Spending

| Scope | What the shopper sees |
| --- | --- |
| `buyer:checkout:write` | **Buy on your behalf — spends money.** Complete a purchase without you present, using a payment method you have already saved. Never accepts a card. Only works up to the spending limit you set on this specific key, and only if you switch that key on. |

`buyer:checkout:write` is separate from `buyer:cart:write` on purpose. People have already granted `cart:write` under a promise that it cannot pay; widening it would break that promise for every existing token. Endpoints that charge a saved card — unattended checkout, auction bids (a winning bid is charged), market bids, opening packs — all sit behind this scope **and** the per-key controls described in [Purchases on a shopper's behalf](https://crossly.net/shop/docs/checkout-controls).

## Choosing scopes

- **A price tracker** needs `buyer:catalog:read` and `buyer:monitors:write`. Nothing about the person.
- **An order dashboard** needs `buyer:orders:read`. Add `buyer:orders:write` only if it cancels or confirms receipt.
- **A shopping assistant** that suggests and saves needs `buyer:catalog:read`, `buyer:wishlist:write`, `buyer:cart:write` and `buyer:offers:write`. It leaves paying to the person.
- **A collection tracker** needs `buyer:orders:read` for vault holdings and `buyer:catalog:read` for indexes.

If a call returns `403 insufficient_scope`, the body's `required` field names the scope to ask for. Send the person back through consent with the wider set.

---

<sub>Source: [https://crossly.net/shop/docs/scopes](https://crossly.net/shop/docs/scopes). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
