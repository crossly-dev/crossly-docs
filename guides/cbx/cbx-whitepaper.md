<!-- Synced from https://crossly.net/guides/cbx-whitepaper.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# CBX: cashback rails for physical-goods marketplaces

> Read this page on crossly.net: **[crossly.net/guides/cbx-whitepaper](https://crossly.net/guides/cbx-whitepaper)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Most marketplace cashback is a liability the issuer hopes nobody claims. CBX is funded up front instead. This page explains the mechanism, states what that costs, and is explicit about the one constraint no amount of engineering removes.

It is a design document rather than a pitch. The two sections worth your time if you only read two are **What this costs** and **Where this breaks**.

> **Status:** implemented and tested; not yet launched. No token has been minted. Nothing here describes a live market.

## The problem with conventional cashback

A marketplace offering "1% back" is issuing a promise it hopes goes unredeemed. That isn't cynicism — it's the business model. Industry breakage on loyalty points runs 20–40%, and programmes are priced assuming it. The headline rate is marketing; the real cost is the redeemed fraction.

That works, and it has two consequences. The balance is worth nothing outside the marketplace that issued it, so it exerts no pull on anyone who isn't already a customer. And the issuer's interest is quietly opposed to the user's: the programme is cheapest when it's least used.

CBX inverts the funding. Cashback is denominated in a token the merchant **buys on the open market at the moment the balance matures**. The dollar leaves whether or not the user ever redeems. Breakage stops being the margin.

What that buys is a balance the user can spend at the merchant, withdraw to their own wallet, or hold — worth the same thing everywhere CBX is accepted, because there is one token rather than one currency per marketplace.

## Two rails, one direction

Value exists in exactly two forms, and the boundary between them is the most important decision in the design.

```
  order placed                                        user's wallet
        │                                                    ▲
        ▼                                                    │
  ┌───────────────┐   maturation    ┌───────────────┐  claim  │
  │   accrual     │ ──────────────▶ │    balance    │ ────────┘
  │    CENTS      │   buy tokens    │    TOKENS     │
  │  reversible   │   at spot now   │  irreversible │
  └───────────────┘                 └───────────────┘
        │                                   │
   refund inside                        spend at the
   the window →                         merchant → tokens
   reversed                             return to reserve
```

**While pending, a balance is dollars.** An accrual carries a cents amount and a maturity date fixed when it's created. It can be reversed for the length of that window, and that window is the only clawback mechanism in the system.

**At maturity it becomes a token quantity, priced then and only then.**

The alternative — promising a token quantity at accrual and buying weeks later — is the mistake this avoids. It leaves the reserve short for the length of every window, so any price rise during any window becomes an uncovered liability. Quoting dollars costs exactly the dollars owed, whatever the market did. A rise between accrual and maturity simply buys fewer tokens, and the user was promised 1%, not a quantity.

Both prices are recorded on every conversion even though only one is used, because _"why did $10 become 4.8 CBX"_ is a question someone asks a year later and the answer has to be in the record.

## Every balance is backed 1:1

For each merchant:

```
reserve balance  ≥  sum of all balances owed to that merchant's users
```

Per-merchant, not in aggregate — a platform-wide figure would let a well-funded merchant's surplus mask another's shortfall, which is the exact failure the rule exists to catch.

It holds **by construction rather than by checking.** Every credit names a funding source and can only draw what that source actually holds: tokens already bought and settled, or tokens already held in a pool. A balance therefore cannot exist unless the tokens behind it do. An unsettled purchase backs nothing, so crediting against a pending swap is impossible rather than merely discouraged.

Reconciliation then **verifies** this against the chain on a schedule. That distinction matters: a verification job that is also the enforcement mechanism fails silently the moment it stops running.

When coverage falls below the floor, **conversions halt and withdrawals do not.** Withdrawals move value out, which improves coverage — blocking them during a shortfall would trap users' balances over a problem that belongs to the merchant.

## Merchants hold their own reserve

Merchants own their reserve wallet and grant the platform a **bounded, expiring, revocable** spending allowance. The platform signs payouts up to that allowance and can never move more. The merchant revokes on-chain, unilaterally, without our cooperation.

Pooling merchant reserves under platform control would be easier to onboard and worse in three specific ways: it makes the platform a custodian of funds it doesn't own, it concentrates every marketplace's reserve into the single most attractive target in the system, and it doesn't scale — you cannot be custodian for five hundred marketplaces without being a bank. Delegation caps a key compromise at one period's allowance per merchant rather than every reserve.

The same principle governs user withdrawals. A payout goes to the address the user registered and **cryptographically proved they control** — there is no destination field on the withdrawal request. Paying an account holder is a payout; sending to an arbitrary address is something else entirely. It also means a compromised merchant key cannot redirect anyone's balance.

Ownership is proven by signing a message the server constructs, binding the merchant, the user, the address, and a single-use nonce. The full message is stored, not just the nonce — you cannot re-verify a signature without knowing exactly which bytes were signed.

## The fee model, and who pays

| Fee | Rate | Paid by |
| --- | --- | --- |
| Spend skim | **2%** of CBX spent in-marketplace — 1% operator, 1% events pool | the merchant's own take on that order |
| Withdrawal fee | 2%, min $0.50, max $15 | the withdrawing user |
| Network cost | at cost, no markup | the withdrawing user |

Four deliberate choices.

**2% is priced against card interchange, deliberately.** A seller pays 2% on the portion of an order settled in CBX, against roughly 2.9% + 30¢ on a card — on a $20 order, 2% versus 4.4%. On Crossly's own marketplace, where the card fee is 5% + $0.30 with processing included, the same $20 order is 2% versus 6.5%. Being cheaper than the payment rails is the reason a seller would choose to accept CBX at all, and it is a claim we want to be able to make without qualification.

It is affordable because the skim is a share of CBX _spent_, and CBX spent is on the order of the cashback rate — roughly 1% of GMV. The entire skim is therefore about 0.02% of GMV. The reduction from an earlier 5% came out of the **events pool share** (4% → 1%), not out of operator margin, which was always 1%. The pool keeps half of every withdrawal fee, the lapsed-balance share, and ad-spend conversion — the larger source at scale — so it is not starved; distribution thresholds simply fill more slowly from spending alone. That trade was made knowingly.

**The spend skim comes out of the merchant's margin** — not the spender's balance and not the seller's proceeds. Charging the spender would make CBX worth less when used than when sold, which inverts the entire incentive to spend rather than liquidate. Charging the seller is a fee increase they'd price around or opt out of. It's capped at a share of the merchant's fee on that specific order, because an order paid entirely in saved-up CBX would otherwise have its whole margin eaten.

**The withdrawal fee's floor and cap are denominated in dollars** and converted at the time of the withdrawal. Holding them in token units would let the market silently reprice the schedule. The $15 cap is the part that matters: it stops a large earner feeling taxed for a transfer costing a fraction of a cent.

**The network fee is passed through at cost.** A marked-up network fee is a service fee and should be called one. It includes a one-time account setup charge for first-time recipients — which is a _recoverable deposit on an account the user owns_, not a fee anyone keeps, and is labelled that way.

**Spending is always free and has no minimum.** The withdrawal minimum exists for network-cost amortisation and applies to withdrawals only. That asymmetry steers toward spending without ever telling anyone they can't have their money — the cheap path simply happens to be the one the merchant prefers.

The withdrawal fee is earned on **confirmation, not on request**. A failed withdrawal returns the full amount, so crediting the fee up front would leave it counted twice.

## Balances that lapse are never burned

A dormant balance splits between the community pool and retained breakage, on a published ratio. Burning is not one of the options: those tokens were bought on the open market with real dollars, and destroying them writes off a paid-for asset in exchange for a supply reduction that accrues to every holder — most of whom aren't that merchant's users.

The expiry clock runs on **inactivity, not on when the balance was earned.** Keyed to the earn date, expiry takes balance from someone still using the product. Keyed to last activity, an active user never loses anything. Credits issued to make someone whole after a failure never lapse at all, and neither does earned commission.

Spending is treated as having used the expiring balance first, which makes the lapsing remainder as small as it legitimately can be.

**A balance below the withdrawal minimum is never expired.** "You earned $18, couldn't withdraw it, and then we took it" is the pattern that rule exists to prevent.

## Community pool distributions

Fees and lapsed balances feed a per-merchant pool that funds distributions back to users. Three properties are worth stating because they're choices, not defaults.

**Eligibility is measured activity, never balance held.** Paying holders in proportion to holdings is a dividend on a passive position, and it rewards exactly the hoarding that creates dead balance. There is no balance-weighted option and there won't be one.

**Distributions are deterministic and proportional, never random draws.** Random winners plus a consideration element is a lottery in a lot of places; a split by measured performance is a contest and isn't.

**A distribution is previewed, approved, then executed** — and the approval binds to a hash of the specific recipient list. If the eligible set changes in between, execution refuses. A rule applied to a live dataset can't be sized by reading it; the only way to know whether it pays fifty people or fifty thousand is to run it and look.

## What this costs

**The real incremental cost over a conventional points programme is the foregone breakage.** Conventional programmes retain 20–40% of what they issue; CBX buys the tokens up front, so that retention is given up. At 1% cashback that's roughly **20–40 basis points of GMV**, partially recovered through the retained share of lapsed balances.

That is the price of the ecosystem. It is not the full 1%.

**What's given up is liquidity, not money.** The dollar converts from cash into a token held against a matching token liability — hedged, with no price exposure. It's simply less liquid than cash.

**And an unfunded liability becomes a funded one.** Conventional points sit on the books as an open-ended claim on future revenue that can't be bounded or predicted. A CBX liability is settled at maturity, permanently, regardless of what the token does afterwards. No redemption wave can hurt a fully-reserved issuer. Most loyalty programmes would take that trade if they could; they can't, because their points aren't a tradable asset.

**Network costs are a rounding error.** The per-transaction fee is a fraction of a cent. The real cost is the one-time account creation for first-time recipients, which is roughly 300× the transaction fee and the bulk of the true per-withdrawal cost — and it is passed through rather than absorbed.

## Where this breaks

**Market depth is the binding constraint, and it is not a software problem.** Cashback in CBX means buying CBX for every dollar accrued. At $10B of GMV that's $100M a year — roughly $400k a day of mechanical, predictable, price-insensitive buying. Against a thin book that isn't slippage, it's _being_ the book, and being front-run daily by anyone who notices the pattern.

No amount of engineering fixes that. What the design does instead is degrade gracefully: **issuance is capped on measured market depth rather than on GMV.** Past the cap, cashback still accrues at the full headline rate and the excess stays ordinary dollar credit. Users always get their 1%; only the _form_ flexes. A missing volume feed budgets **zero**, not unlimited — an unknown book is not a deep one.

**Reflexivity is real and shouldn't be leaned on.** A programme's own buying supports the price, and holders can sell into that bid. That isn't a loss — the cashback was already spent — but it means the price is issuer-funded and would soften if volume fell. Worth noting that an issuer is a _structural buyer only_: withdrawals pay out in tokens, spending returns tokens, accrual buys tokens. An issuer doesn't need the price propped. Holders do. Any feature justified as "this discourages selling and supports the price" should be rejected on that basis alone.

**Inert is not the same as safe.** A control nobody feeds isn't conservative — it's absent, hiding behind a plausible name. This came up concretely during the build: the depth cap divided by a volume figure nothing recorded, so its budget was permanently zero, and it read as a safety feature while being an off switch. Beyond the depth cap there are blast-radius breakers that bound what a _bug_ can do rather than what the market can: a daily conversion ceiling, a consecutive-failure breaker on payouts, and a hard slippage ceiling.

**Market buying is operator-only, and that's structural.** A swap delivers its output to the signer's account. Buying on a third-party merchant's behalf would mean taking their dollars, swapping into an account the platform controls, and forwarding the tokens — holding a merchant's funds in transit, which is exactly what self-custody exists to prevent. So merchants fund by deposit: they acquire however and wherever they like. That isn't a lesser path — a merchant with a treasury desk would rather negotiate a block than walk a thin order book.

**Cross-merchant spending is deliberately out of scope.** A balance is spendable at the merchant that issued it and withdrawable to the user's own wallet, after which the token is universally fungible. Letting a user _spend_ one merchant's balance at another requires inter-merchant clearing — an interchange network, and a separate piece of work.

## Regulatory posture

Stated as design intent, not as legal advice.

- **No custody of user funds.** An unclaimed balance is a ledger entry — a payable, the same shape as any points programme — not an asset held on someone's behalf.
- **No custody of merchant funds.** Merchants self-custody and delegate a bounded allowance.
- **Payout, not transmission.** Withdrawals go only to the account holder's own proven address, never to an address named per request.
- **Withdrawals are off by default,** per merchant. A balance that can't leave is store credit with essentially no crypto-regulatory surface; enabling external payout is a deliberate act.
- **Never marketed as an investment.** No balance-weighted distribution, no yield, no appreciation promise. CBX is loyalty utility.
- **Sanctions screening fails closed.** Provider unreachable, list stale, or list implausibly small — all three block payouts rather than pass them.
- **Unclaimed-property law is unresolved.** Several jurisdictions treat stored value as property that must eventually be turned over, which would narrow the breakage assumption above.

## Integrating

Three calls take a marketplace from nothing to issuing cashback. See **[CBX integration](https://crossly.net/guides/cbx-integration)** for the walkthrough.

---

<sub>Source: [https://crossly.net/guides/cbx-whitepaper](https://crossly.net/guides/cbx-whitepaper). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
