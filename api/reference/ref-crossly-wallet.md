<!-- Synced from https://crossly.net/docs/ref-crossly-wallet.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Crossly wallet

> Read this page on crossly.net: **[crossly.net/docs/ref-crossly-wallet](https://crossly.net/docs/ref-crossly-wallet)**, the always-current version.

Endpoints in Crossly wallet.

- [Your Crossly wallet (self-custody Solana): status, address, whether it is configured, and your card NFT counts by status.](https://crossly.net/docs/ref-getwalletcrossly) — GET /v1/wallet/crossly
- [Create your Crossly wallet now (it is otherwise created for you in the background). Idempotent.](https://crossly.net/docs/ref-createwalletcrossly) — POST /v1/wallet/crossly
- [Your card NFTs for a Crossly TCG game: each copy, its mint status, asset id and whether it is soulbound (starter).](https://crossly.net/docs/ref-listtcgnfts) — GET /v1/tcg/{game}/nfts
- [Re-read your wallets on chain so your card counts follow what you hold (cards you moved away leave; cards you received join).](https://crossly.net/docs/ref-createtcgnftreconcile) — POST /v1/tcg/nfts/reconcile

---

<sub>Source: [https://crossly.net/docs/ref-crossly-wallet](https://crossly.net/docs/ref-crossly-wallet). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
