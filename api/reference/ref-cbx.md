<!-- Synced from https://crossly.net/docs/ref-cbx.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# CBX

> Read this page on crossly.net: **[crossly.net/docs/ref-cbx](https://crossly.net/docs/ref-cbx)**, the always-current version.

Endpoints in CBX.

- [Identity check — which merchant this key belongs to, and its terms.](https://crossly.net/docs/ref-getcbxme) — GET /v1/cbx/me
- [Map one of your user ids to a CBX subject.](https://crossly.net/docs/ref-createcbxsubject) — POST /v1/cbx/subjects
- [Record cashback a user earned, in cents.](https://crossly.net/docs/ref-createcbxaccrual) — POST /v1/cbx/accruals
- [Claw back a pending accrual — a refund, a cancellation, fraud.](https://crossly.net/docs/ref-createcbxaccrualreverse) — POST /v1/cbx/accruals/{accrualId}/reverse
- [What a subject holds: pending cents and available CBX.](https://crossly.net/docs/ref-getcbxsubjectbalance) — GET /v1/cbx/subjects/{subjectId}/balance
- [A subject's CBX ledger, newest first.](https://crossly.net/docs/ref-listcbxsubjectledger) — GET /v1/cbx/subjects/{subjectId}/ledger
- [Your most recent reserve reconciliation.](https://crossly.net/docs/ref-getcbxtreasury) — GET /v1/cbx/treasury
- [Start wallet verification. Returns a message for the user to sign.](https://crossly.net/docs/ref-createcbxwalletchallenge) — POST /v1/cbx/wallets/challenge
- [Complete wallet verification with the user's signature.](https://crossly.net/docs/ref-createcbxwalletverify) — POST /v1/cbx/wallets/verify
- [The verified payout address for a subject, if any.](https://crossly.net/docs/ref-getcbxsubjectwallet) — GET /v1/cbx/subjects/{subjectId}/wallet
- [What a claim would cost, without committing to it.](https://crossly.net/docs/ref-createcbxclaimquote) — POST /v1/cbx/claims/quote
- [Reserve a claim. Debits the balance and queues the transfer.](https://crossly.net/docs/ref-createcbxclaim) — POST /v1/cbx/claims
- [Send a reserved claim on chain.](https://crossly.net/docs/ref-createcbxclaimsend) — POST /v1/cbx/claims/{claimId}/send
- [A claim's current state.](https://crossly.net/docs/ref-getcbxclaim) — GET /v1/cbx/claims/{claimId}
- [Register your reserve after granting the payout allowance. Verified on chain: mint, delegate and allowance are read from the token account.](https://crossly.net/docs/ref-createcbxreserve) — POST /v1/cbx/reserve
- [Your events-pool balance.](https://crossly.net/docs/ref-getcbxpool) — GET /v1/cbx/pool
- [Your campaigns, newest first.](https://crossly.net/docs/ref-listcbxcampaigns) — GET /v1/cbx/campaigns
- [Create a campaign in draft.](https://crossly.net/docs/ref-createcbxcampaign) — POST /v1/cbx/campaigns
- [Compute the recipient list without paying it.](https://crossly.net/docs/ref-createcbxcampaignpreview) — POST /v1/cbx/campaigns/{campaignId}/preview
- [Approve the previewed recipient list.](https://crossly.net/docs/ref-createcbxcampaignapprove) — POST /v1/cbx/campaigns/{campaignId}/approve
- [Pay an approved campaign.](https://crossly.net/docs/ref-createcbxcampaignexecutebycampaignid) — POST /v1/cbx/campaigns/{campaignId}/execute
- [What a campaign actually paid, with the weight behind each amount.](https://crossly.net/docs/ref-listcbxcampaignpayouts) — GET /v1/cbx/campaigns/{campaignId}/payouts
- [Redeem a user's CBX against an order.](https://crossly.net/docs/ref-createcbxspend) — POST /v1/cbx/spends
- [Refund a spend — give the tokens back and claw the skim back.](https://crossly.net/docs/ref-createcbxspendreverse) — POST /v1/cbx/spends/{externalId}/reverse
- [Total CBX a subject has spent in your marketplace.](https://crossly.net/docs/ref-getcbxsubjectspent) — GET /v1/cbx/subjects/{subjectId}/spent
- [Operator revenue accrued and not yet withdrawn.](https://crossly.net/docs/ref-getcbxrevenue) — GET /v1/cbx/revenue
- [Move accrued revenue from the reserve to your revenue wallet.](https://crossly.net/docs/ref-createcbxrevenuesweep) — POST /v1/cbx/revenue/sweep
- [Earn terms on offer — longer maturation, higher rate.](https://crossly.net/docs/ref-listcbxearntiers) — GET /v1/cbx/earn-tiers
- [Define an earn term.](https://crossly.net/docs/ref-createcbxearntier) — POST /v1/cbx/earn-tiers
- [Your funded cashback boosts, newest first.](https://crossly.net/docs/ref-listcbxboosts) — GET /v1/cbx/boosts
- [Fund elevated cashback on matching items.](https://crossly.net/docs/ref-createcbxboost) — POST /v1/cbx/boosts
- [Stop a boost from matching further orders.](https://crossly.net/docs/ref-createcbxboostpause) — POST /v1/cbx/boosts/{boostId}/pause
- [What would this order earn, and why.](https://crossly.net/docs/ref-createcbxratequote) — POST /v1/cbx/rates/quote
- [Accrue cashback for an order at the resolved rate.](https://crossly.net/docs/ref-createcbxaccrualpurchase) — POST /v1/cbx/accruals/purchase
- [Staking tiers — what locking tokens buys.](https://crossly.net/docs/ref-listcbxstaketiers) — GET /v1/cbx/stake-tiers
- [Define a staking tier.](https://crossly.net/docs/ref-createcbxstaketier) — POST /v1/cbx/stake-tiers
- [A subject's staking state and spendable balance.](https://crossly.net/docs/ref-getcbxsubjectstake) — GET /v1/cbx/subjects/{subjectId}/stake
- [Lock a subject's tokens for a tier.](https://crossly.net/docs/ref-createcbxsubjectstake) — POST /v1/cbx/subjects/{subjectId}/stake
- [Start the cooldown. Tokens unlock when it elapses.](https://crossly.net/docs/ref-createcbxsubjectstakeunstake) — POST /v1/cbx/subjects/{subjectId}/stake/unstake
- [Services payable in CBX, and the discount each carries.](https://crossly.net/docs/ref-listcbxredemptionservices) — GET /v1/cbx/redemptions/services
- [What a service costs in tokens right now.](https://crossly.net/docs/ref-createcbxredemptionquote) — POST /v1/cbx/redemptions/quote
- [Pay for a service in CBX.](https://crossly.net/docs/ref-createcbxredemption) — POST /v1/cbx/redemptions
- [Threshold rules that fire community distributions.](https://crossly.net/docs/ref-listcbxdisbursementrules) — GET /v1/cbx/disbursement-rules
- [Fire a distribution when the events pool crosses a threshold.](https://crossly.net/docs/ref-createcbxdisbursementrule) — POST /v1/cbx/disbursement-rules
- [Evaluate a rule now. Fires it if every gate passes.](https://crossly.net/docs/ref-createcbxdisbursementrulecheck) — POST /v1/cbx/disbursement-rules/{ruleId}/check
- [Enable or disable a rule.](https://crossly.net/docs/ref-createcbxdisbursementruleactive) — POST /v1/cbx/disbursement-rules/{ruleId}/active
- [How close each rule is to firing — the public counter.](https://crossly.net/docs/ref-listcbxdisbursementprogress) — GET /v1/cbx/disbursement-progress
- [Unspent advertising credit, in cents.](https://crossly.net/docs/ref-getcbxadcredit) — GET /v1/cbx/ad-credit
- [What a given number of tokens buys in ad credit.](https://crossly.net/docs/ref-createcbxadcreditquote) — POST /v1/cbx/ad-credit/quote
- [Claim ad credit against a CBX transfer you sent.](https://crossly.net/docs/ref-createcbxadcreditpurchase) — POST /v1/cbx/ad-credit/purchase
- [Consume credit for a billing period.](https://crossly.net/docs/ref-createcbxadcreditspend) — POST /v1/cbx/ad-credit/spend
- [Ad-credit movements, newest first.](https://crossly.net/docs/ref-listcbxadcreditledger) — GET /v1/cbx/ad-credit/ledger
- [All three balances a subject holds.](https://crossly.net/docs/ref-getcbxsubjectbalancebysubjectid) — GET /v1/cbx/subjects/{subjectId}/balances
- [Which balances would pay for a spend, and in what order.](https://crossly.net/docs/ref-createcbxsubjectspendplan) — POST /v1/cbx/subjects/{subjectId}/spend-plan
- [Live grants, soonest-expiring first.](https://crossly.net/docs/ref-listcbxsubjectgrants) — GET /v1/cbx/subjects/{subjectId}/grants
- [Issue grant credit — in-platform, non-withdrawable.](https://crossly.net/docs/ref-createcbxsubjectgrant) — POST /v1/cbx/subjects/{subjectId}/grants
- [A seller's wholesale credit line.](https://crossly.net/docs/ref-getcbxcredit) — GET /v1/cbx/credit
- [Recompute a limit from trading history and stake.](https://crossly.net/docs/ref-createcbxcreditrefresh) — POST /v1/cbx/credit/refresh
- [Draw against a line, receiving grant credit.](https://crossly.net/docs/ref-createcbxcreditdraw) — POST /v1/cbx/credit/draw
- [Apply a repayment to a line.](https://crossly.net/docs/ref-createcbxcreditrepay) — POST /v1/cbx/credit/repay
- [Stop new draws. Leaves the drawn balance on its terms.](https://crossly.net/docs/ref-createcbxcreditfreeze) — POST /v1/cbx/credit/freeze
- [Build a transfer for the buyer to sign themselves.](https://crossly.net/docs/ref-createcbxwalletpaymentquote) — POST /v1/cbx/wallet-payments/quote
- [Present the signature. Returns a ship / do-not-ship decision.](https://crossly.net/docs/ref-createcbxwalletpaymentconfirm) — POST /v1/cbx/wallet-payments/confirm
- [Payments held for a human — the ops queue.](https://crossly.net/docs/ref-listcbxwalletpaymentreview) — GET /v1/cbx/wallet-payments/review
- [A human decides on a held payment.](https://crossly.net/docs/ref-createcbxwalletpaymentresolve) — POST /v1/cbx/wallet-payments/{paymentId}/resolve

---

<sub>Source: [https://crossly.net/docs/ref-cbx](https://crossly.net/docs/ref-cbx). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
