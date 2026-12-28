<!-- Synced from https://crossly.net/guides/cbx-for-sellers.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# CBX for sellers

> Read this page on crossly.net: **[crossly.net/guides/cbx-for-sellers](https://crossly.net/guides/cbx-for-sellers)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

**CBX** is Crossly's cashback token. Buyers earn it on purchases, and it can be spent on Crossly, held, or withdrawn to a wallet the owner controls. As a seller you'll meet it in four places: buyers paying with it, Sponsored Listings (paid from your ad balance, or in CBX once it is live), the Crossly Funding stake bonus, and your own cashback when you buy on Crossly.

Your CBX lives in **Crossly Hub → Web3**.

:::hint{style="warning" title="CBX isn't live yet"}
CBX is built but not launched: no token has been minted yet. Until it is, the Web3 page says **CBX is not live yet** or **CBX not minted yet**. Staking says _Staking is not available yet_. Sponsored Listings run on your ad balance (card or bank top-ups) instead. Everything below describes how it works once CBX is live, so you can plan for it.
:::

## Your three balances

The top of **Crossly Hub → Web3** (**All your CBX**) shows three kinds of CBX. They are not interchangeable.

| Balance | What it is | Can you withdraw it? |
| --- | --- | --- |
| **Earned** | Cashback from your purchases. It shows how much is withdrawable, and how much is staked. | Yes, once it has matured |
| **Granted** | Promo and ad credit from Crossly | No. It can only be spent on Crossly. |
| **In your wallets** | CBX in your own wallets that you linked | It's already yours, in your own wallet |

**Connected allowance** is what checkout may draw from your own wallet. It's a spending limit you set, not extra CBX.

### Which balance pays first

When you spend CBX on Crossly, **Granted** is used first, then **Earned**, then your connected wallet. Ads never draw from your connected wallet. Spending gift credit first keeps your withdrawable balance intact.

## When buyers pay you in CBX

A buyer can pay for part or all of an order in CBX. On that part, **Crossly's fee is 2%, with no $0.30**, instead of the card fee of 5% + $0.30. The $0.30 is only charged if part of the order went on a card.

| A $20 order paid… | Crossly's fee |
| --- | --- |
| By card | $1.00 + $0.30 = $1.30 |
| Entirely in CBX | $0.40 |

Nothing about accepting CBX needs setting up. See [Selling on Crossly](https://crossly.net/guides/crossly-shop).

## Paying for ads

Sponsored Listings are paid from your ad balance (topped up by card or bank) and, once CBX is live and Crossly turns it on for ads, from CBX too. On the CBX side, clicks are paid from your Granted balance first, then Earned. Ad credit Crossly grants you can't be withdrawn. See [Sponsored Listings and Boost](https://crossly.net/guides/ads-and-boost). Boost is different: it's taken from the sale and doesn't use CBX.

## Staking

Staking is a lock on your Earned CBX. **It never leaves your balance and earns no yield.** What it does:

- **Tiers** with a **Withdrawal fee discount** and an **Earn boost** (more cashback).
- A higher **Crossly Funding** limit and a lower APR, by up to 4 points. See [Crossly Funding](https://crossly.net/guides/crossly-funding).

**Crossly Hub → Web3 → Staking** shows **Your position** (**Staked**, **Tier**, the discounts), **Tiers and lock periods**, and **History**. **Stake CBX** and **Unstake** start and end a lock. While unstaking, the earn boost stops.

The same page shows the **Vault Markets lending pool**. That's a separate product, where staked CBX funds loans and earns interest. **It carries loan risk; the staking lock above does not.**

## Withdrawing

Earned CBX that has matured can be withdrawn to a wallet you've linked.

| Fee | Amount |
| --- | --- |
| **Withdrawal service fee** | 2%, minimum $0.50, maximum $15 |
| **Network cost** | Passed through at cost, with no markup |

**Spending CBX on Crossly is always free** and has no minimum. A minimum applies only to withdrawals, to cover network costs.

Cashback is pending at first and can be reversed if the purchase is refunded. It **matures** after a waiting period, and only then becomes withdrawable. The exact earn rate, maturation period and withdrawal minimum Crossly issues on will show in **Crossly Hub → Web3** when CBX launches.

## Wallets

**Crossly Hub → Web3** (the **Wallets** view) is where you link wallets.

- **Link a wallet**: connect a Solana or EVM wallet and sign once. Signing proves it's yours and approves nothing. There's no limit on how many you link.
- **Crossly wallet**: the address marked **CBX withdrawals go here**.
- Each wallet shows its **CBX**, **Coins**, and **NFTs in inventory**, and can **Import NFTs** into your Crossly inventory, or **Auto-add new NFTs to inventory**.

## FAQ

**Do I have to accept CBX?** CBX is a payment method buyers choose at checkout. It costs you less than a card, so there's nothing to opt out of.

**Can I turn my Granted ad credit into cash?** No. Granted CBX is spend-only on Crossly.

**When will CBX launch?** No date is published. The Web3 page will change from _CBX is not live yet_ when it does.

**Where can I read how CBX works in depth?** [CBX: cashback rails for physical-goods marketplaces](https://crossly.net/guides/cbx-whitepaper) explains the design, the costs and the limits.

## Related

- [Sponsored Listings and Boost](https://crossly.net/guides/ads-and-boost)
- [Crossly Funding](https://crossly.net/guides/crossly-funding)
- [Selling on Crossly](https://crossly.net/guides/crossly-shop)

---

<sub>Source: [https://crossly.net/guides/cbx-for-sellers](https://crossly.net/guides/cbx-for-sellers). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
