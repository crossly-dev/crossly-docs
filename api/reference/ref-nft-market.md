<!-- Synced from https://crossly.net/docs/ref-nft-market.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# NFT Market

> Read this page on crossly.net: **[crossly.net/docs/ref-nft-market](https://crossly.net/docs/ref-nft-market)**, the always-current version.

Endpoints in NFT Market.

- [Browse open on-platform NFT listings (Crossly cosmetics for resale in CBX/SOL).](https://crossly.net/docs/ref-getnftmarketlisting) — GET /v1/nft-market/listings
- [List an NFT you own for resale on the Crossly marketplace.](https://crossly.net/docs/ref-createnftmarketlisting) — POST /v1/nft-market/listings
- [Cancel one of your open NFT listings.](https://crossly.net/docs/ref-createnftmarketlistingcancel) — POST /v1/nft-market/listings/{id}/cancel
- [Ops: record a finalized on-Crossly NFT sale (verifies the royalty landed, funds the pot). Admin PAT only.](https://crossly.net/docs/ref-createnftmarketlistingconfirmsale) — POST /v1/nft-market/listings/{id}/confirm-sale
- [Ops: record a Crossly NFT resold on ANY marketplace — maps mint → design and funds the pot. Admin PAT only.](https://crossly.net/docs/ref-createnftmarketexternalresale) — POST /v1/nft-market/external-resale

---

<sub>Source: [https://crossly.net/docs/ref-nft-market](https://crossly.net/docs/ref-nft-market). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
