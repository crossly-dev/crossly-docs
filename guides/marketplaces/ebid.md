<!-- Synced from https://crossly.net/guides/ebid.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# eBid

> Read this page on crossly.net: **[crossly.net/guides/ebid](https://crossly.net/guides/ebid)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

eBid is a general marketplace with a UK and a US site, offering both auctions and Buy Now listings with low fees. eBid never holds buyers' money; buyers pay you directly through the payment options your eBid site offers.

eBid connects in Crossly with **your own eBid app** (**Connect with your own app**) until eBid activates Crossly's app; then the card turns to a plain **Connect**. Everything below runs on your app. eBid is in **Beta**: tell us if anything looks off.

## At a glance

|  | eBid in Crossly |
| --- | --- |
| How it connects | Your own eBid app, then sign in on eBid's own page after choosing your site |
| Status | Connect with your own app (Beta) |
| Sites | eBid United Kingdom (ebid.net/uk), eBid United States (ebid.net/us) |
| Listings | Create, edit, end. Buy Now or auction |
| Sale detection | Crossly checks eBid for new sales about every 5 minutes |
| Orders | Add tracking, cancel unpaid sales |
| Shipping labels | Crossly Shipping labels |
| Fee estimate | About 3% final value fee on a free Seller account; Seller+ is a subscription with lower fees |

## Connect eBid

:::stepper
::step{title="Get your own eBid app keys"}
Sign up on the eBid developer portal (ebid.3scale.net) and press **Give me my API keys now!**. eBid activates new apps on its side; until it has, connecting says the app is not active yet.
::
::step{title="Save your app in Crossly"}
**Settings → Platforms → eBid → Connect with your own app**. Paste the **App ID** as the client id and the **App Key** as the secret, then save. The key is stored encrypted and never shown again.
::
::step{title="Choose your site"}
Pick **eBid site**: **eBid United Kingdom (ebid.net/uk)** or **eBid United States (ebid.net/us)**. Every eBid action names a site, so this has to be right. Listing needs a **Seller** or **Seller+** eBid account.
::
::step{title="Sign in on eBid"}
Click **Continue to eBid** and sign in on eBid's page. eBid asks how long the login should last: pick the longest, so Crossly stays connected. You're then sent back to Crossly.
::
:::

If you land back on **Settings → Platforms** without eBid connected, eBid may not have activated your app yet. Removing your app later (**Your own app** on the card) disconnects eBid.

## Listing on eBid

In the **eBid** tab:

- **Category**: pick eBid's category and subcategory.
- **Shipping price** (0.00 = free), **Package** and **Dispatches within**.

Fixed-price items list as **Buy Now** and run until sold. Choose **Auction** under **Sale mode** on the main form to run an eBid auction instead; eBid is one of the marketplaces that supports auctions ([Sale modes](https://crossly.net/guides/sale-modes)). Payment defaults to the PayPal options your eBid site offers.

## Sales and orders

New eBid sales are picked up about every 5 minutes and run the sale cascade ([Auto-delist](https://crossly.net/guides/auto-delist)). You can add tracking from the order. **Cancel** only works on unpaid sales: eBid never holds the money, so once a buyer has paid you, Crossly won't cancel and you'll need to refund the buyer yourself.

## Related guides

:::cards{columns="2"}
::card{title="eBay" href="/guides/ebay" icon="tag"} Auctions and fixed price, worldwide.
::card{title="Trade Me" href="/guides/trademe" icon="tag"} New Zealand's auction-first marketplace.
:::

---

<sub>Source: [https://crossly.net/guides/ebid](https://crossly.net/guides/ebid). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
