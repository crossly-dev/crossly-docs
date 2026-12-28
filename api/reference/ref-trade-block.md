<!-- Synced from https://crossly.net/docs/ref-trade-block.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Trade Block

> Read this page on crossly.net: **[crossly.net/docs/ref-trade-block](https://crossly.net/docs/ref-trade-block)**, the always-current version.

Endpoints in Trade Block.

- [Browse open Trade Block posts (wants + offers) on the Crossly Market.](https://crossly.net/docs/ref-gettradeblockpost) — GET /v1/trade-block/posts
- [Get one Trade Block post with its items and open-offer count.](https://crossly.net/docs/ref-gettradeblockpostbyid) — GET /v1/trade-block/posts/{id}
- [List the trades you are a party to, newest first.](https://crossly.net/docs/ref-gettradeblocktrade) — GET /v1/trade-block/trades
- [List your Trade Evolution unlocks — completed swaps that unlocked an evolved or set-master NFT you can mint by burning COSM.](https://crossly.net/docs/ref-gettradeblockevolution) — GET /v1/trade-block/evolutions
- [Close one of your posts so it stops taking offers.](https://crossly.net/docs/ref-createtradeblockpostclose) — POST /v1/trade-block/posts/{id}/close
- [Respond to a post with a concrete swap: items on each side (0..N), optional cash.](https://crossly.net/docs/ref-createtradeblockpostoffer) — POST /v1/trade-block/posts/{id}/offers
- [Accept, decline, counter, or withdraw a Trade Block offer.](https://crossly.net/docs/ref-createtradeblockofferrespond) — POST /v1/trade-block/offers/{id}/respond
- [Burn COSM and mint the evolved (or set-master) NFT for one of your unlocks.](https://crossly.net/docs/ref-createtradeblockevolutionclaim) — POST /v1/trade-block/evolutions/{id}/claim
- [Author a Trade Evolution recipe (a graded item or pair that, when swapped, unlocks a cosmetic you designed). Born unreviewed until ops approves.](https://crossly.net/docs/ref-createtradeblockevolutionrecipe) — POST /v1/trade-block/evolution-recipes
- [Author a set-completion recipe (a set of items that, once assembled through trading, unlocks a set-master cosmetic you designed). Born unreviewed until ops approves.](https://crossly.net/docs/ref-createtradeblocksetrecipe) — POST /v1/trade-block/set-recipes

---

<sub>Source: [https://crossly.net/docs/ref-trade-block](https://crossly.net/docs/ref-trade-block). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
