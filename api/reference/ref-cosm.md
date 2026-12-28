<!-- Synced from https://crossly.net/docs/ref-cosm.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# COSM

> Read this page on crossly.net: **[crossly.net/docs/ref-cosm](https://crossly.net/docs/ref-cosm)**, the always-current version.

Endpoints in COSM.

- [Buy a dollar-priced cosmetic, paying in CBX.](https://crossly.net/docs/ref-createcosmcosmeticbuycbx) — POST /v1/cosm/cosmetics/{id}/buy-cbx
- [Claim a stake-exclusive cosmetic once tenure qualifies.](https://crossly.net/docs/ref-createcosmcosmeticclaim) — POST /v1/cosm/cosmetics/{id}/claim
- [How long a subject has held a stake continuously, in days.](https://crossly.net/docs/ref-getcosmstaketenure) — GET /v1/cosm/stake-tenure
- [Set (or clear) what a cosmetic unlocks spatially.](https://crossly.net/docs/ref-updatecosmcosmeticunlock) — PUT /v1/cosm/cosmetics/{id}/unlock
- [Claim a vanity handle, burning COSM.](https://crossly.net/docs/ref-createcosmhandle) — POST /v1/cosm/handles
- [Release a handle. NOTHING IS REFUNDED.](https://crossly.net/docs/ref-deletecosmhandle) — DELETE /v1/cosm/handles
- [What one shop-employee conversation will cost, in COSM.](https://crossly.net/docs/ref-getcosmemployeefeequote) — GET /v1/cosm/employee/fee-quote
- [A subject's COSM balance and the earn rate in force.](https://crossly.net/docs/ref-getcosmbalance) — GET /v1/cosm/balance
- [Total supply — minted, burned, circulating.](https://crossly.net/docs/ref-getcosmsupply) — GET /v1/cosm/supply
- [Per-epoch emission against the backstop.](https://crossly.net/docs/ref-listcosmsupplyepochs) — GET /v1/cosm/supply/epochs
- [The published emission taper. Fixed years ahead.](https://crossly.net/docs/ref-listcosmsupplyschedule) — GET /v1/cosm/supply/schedule
- [The cosmetics catalogue.](https://crossly.net/docs/ref-listcosmcosmetics) — GET /v1/cosm/cosmetics
- [Buy an earned-tier cosmetic. The COSM is DESTROYED.](https://crossly.net/docs/ref-createcosmcosmeticbuy) — POST /v1/cosm/cosmetics/{id}/buy
- [Cosmetics a subject holds.](https://crossly.net/docs/ref-listcosminventory) — GET /v1/cosm/inventory
- [Which spatial cosmetic values this subject may apply.](https://crossly.net/docs/ref-listcosmunlocks) — GET /v1/cosm/unlocks
- [Open auction listings, priced in COSM.](https://crossly.net/docs/ref-listcosmauction) — GET /v1/cosm/auction
- [List an owned cosmetic for COSM.](https://crossly.net/docs/ref-createcosmauction) — POST /v1/cosm/auction
- [Buy an open listing.](https://crossly.net/docs/ref-createcosmauctionbuy) — POST /v1/cosm/auction/{id}/buy
- [Fuse two cosmetics plus COSM into a rarer one.](https://crossly.net/docs/ref-createcosmfusion) — POST /v1/cosm/fusion/{recipeId}
- [What an auction listing would cost in fees.](https://crossly.net/docs/ref-getcosmauctionquote) — GET /v1/cosm/auction/quote
- [Is this handle available, and what does it cost?](https://crossly.net/docs/ref-getcosmhandle) — GET /v1/cosm/handles/{handle}
- [Community burn goal progress.](https://crossly.net/docs/ref-listcosmgoals) — GET /v1/cosm/goals
- [Withdrawal history, and whether withdrawals are open at all.](https://crossly.net/docs/ref-listcosmwithdrawals) — GET /v1/cosm/withdrawals
- [Request a withdrawal to your own proven wallet. REFUSES today.](https://crossly.net/docs/ref-createcosmwithdrawal) — POST /v1/cosm/withdrawals
- [Published Merkle commitments. What you can check instead of trusting us.](https://crossly.net/docs/ref-listcosmattestations) — GET /v1/cosm/attestations
- [A Merkle inclusion proof for one subject, against a published root.](https://crossly.net/docs/ref-getcosmattestationproof) — GET /v1/cosm/attestations/{id}/proof
- [Record a signature for a commitment anchored BY HAND.](https://crossly.net/docs/ref-createcosmattestationanchor) — POST /v1/cosm/attestations/{id}/anchor
- [CBX-pegged listings and why each last moved.](https://crossly.net/docs/ref-listcosmpegs) — GET /v1/cosm/pegs
- [Set or update a CBX price peg. OFF unless you turn it on.](https://crossly.net/docs/ref-updatecosmpeg) — PUT /v1/cosm/pegs
- [Stop repricing. The current ask stays where it is.](https://crossly.net/docs/ref-deletecosmpeg) — DELETE /v1/cosm/pegs/{listingId}

---

<sub>Source: [https://crossly.net/docs/ref-cosm](https://crossly.net/docs/ref-cosm). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
