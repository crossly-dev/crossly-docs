<!-- Synced from https://crossly.net/docs/ref-wallet.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Wallet

> Read this page on crossly.net: **[crossly.net/docs/ref-wallet](https://crossly.net/docs/ref-wallet)**, the always-current version.

Endpoints in Wallet.

- [Your default wallet per purpose (royalties, deploys, drops, game rewards, staking, CBX withdrawals), with per-collection and per-game overrides and what each resolves to today.](https://crossly.net/docs/ref-listwalletdefaults) — GET /v1/wallet/defaults
- [Set the default wallet for a purpose, or an override for one collection (`ref: { kind: "collection", chain, contract }`) or game (`ref: { kind: "game", experienceId }`). The wallet must be yours, verified, and on a network the purpose accepts.](https://crossly.net/docs/ref-updatewalletdefault) — PUT /v1/wallet/defaults
- [Clear a default (the purpose falls back to your only wallet, or none) or one override (`refKind` + `refKey`).](https://crossly.net/docs/ref-deletewalletdefault) — DELETE /v1/wallet/defaults

---

<sub>Source: [https://crossly.net/docs/ref-wallet](https://crossly.net/docs/ref-wallet). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
