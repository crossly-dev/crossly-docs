<!-- Synced from https://crossly.net/docs/ref-payout.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Payout

> Read this page on crossly.net: **[crossly.net/docs/ref-payout](https://crossly.net/docs/ref-payout)**, the always-current version.

Endpoints in Payout.

- [What one platform nets at a given price, after fees and shipping.](https://crossly.net/docs/ref-getpayoutestimate) — GET /v1/payout/estimate
- [Rank platforms by what they net at a given price. Defaults to connected ones.](https://crossly.net/docs/ref-listpayoutcompare) — GET /v1/payout/compare
- [The gross price needed to clear a target net on one platform.](https://crossly.net/docs/ref-getpayoutgrossfornet) — GET /v1/payout/gross-for-net
- [Your Stripe payout account: status, country, agreement and payout currency.](https://crossly.net/docs/ref-getpayoutconnect) — GET /v1/payout/connect
- [Your payout wallet: balances, schedule, next payout, instant-payout quote, methods, payouts, transactions.](https://crossly.net/docs/ref-getpayoutwallet) — GET /v1/payout/wallet
- [Start or resume payout-account onboarding; returns a Stripe-hosted URL.](https://crossly.net/docs/ref-createpayoutconnectonboard) — POST /v1/payout/connect/onboard
- [Pay out now: instant (fee, minutes, to an eligible card/bank) or standard (free, manual schedule only).](https://crossly.net/docs/ref-createpayoutpayout) — POST /v1/payout/payouts
- [Change the automatic payout schedule.](https://crossly.net/docs/ref-updatepayoutschedule) — PUT /v1/payout/schedule
- [Stripe's verification of your payout account: status and what Stripe still needs, in plain words.](https://crossly.net/docs/ref-getpayoutidentity) — GET /v1/payouts/identity
- [Continue with Stripe: a one-time Stripe-hosted link that collects what Stripe needs.](https://crossly.net/docs/ref-createpayoutidentitylink) — POST /v1/payouts/identity/link

---

<sub>Source: [https://crossly.net/docs/ref-payout](https://crossly.net/docs/ref-payout). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
