<!-- Synced from https://crossly.net/docs/ref-production.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Production

> Read this page on crossly.net: **[crossly.net/docs/ref-production](https://crossly.net/docs/ref-production)**, the always-current version.

Endpoints in Production.

- [The ballot: designs waiting for a physical run, most backed first, and whether you may vote.](https://crossly.net/docs/ref-getproductionballot) — GET /v1/production/ballot
- [Crossly provenance behind a shop listing: owners on Crossly and since when (never who or for how much). Null when not bought here.](https://crossly.net/docs/ref-getshoplistingprovenance) — GET /v1/shop/listings/{slug}/provenance
- [Browse open limited-edition physical runs (graduated designs).](https://crossly.net/docs/ref-getproductionrun) — GET /v1/production/runs
- [Your designs that have graduated toward a physical run.](https://crossly.net/docs/ref-getproductioncandidate) — GET /v1/production/candidates
- [Your production lines dashboard (candidate + run + inventory).](https://crossly.net/docs/ref-getproductionline) — GET /v1/production/lines
- [Limited-edition units you own, with fulfillment status.](https://crossly.net/docs/ref-getproductiondrop) — GET /v1/production/drops
- [Your CBX earnings from physical production (royalties + balance + lines).](https://crossly.net/docs/ref-getproductionearning) — GET /v1/production/earnings
- [Read a design's production preferences (spec, brief, opt-out).](https://crossly.net/docs/ref-getproductiondesignpref) — GET /v1/production/designs/{cosmeticId}/prefs
- [Ops: list purchase orders (optionally for one candidate). Admin PAT only.](https://crossly.net/docs/ref-getproductionpo) — GET /v1/production/pos
- [Ops: reconcile a PO's actuals against the estimate. Admin PAT only.](https://crossly.net/docs/ref-getproductionporeconcile) — GET /v1/production/pos/{poId}/reconcile
- [Back (support: true) or un-back a design on the production ballot. One vote per person per design; voters must have bought on Crossly.](https://crossly.net/docs/ref-createproductioncandidatevote) — POST /v1/production/candidates/{id}/vote
- [Sell it again: a draft listing of something you bought on Crossly, carrying its purchase receipt so the next buyer inherits its provenance.](https://crossly.net/docs/ref-createreceiptrelist) — POST /v1/receipts/{id}/relist
- [Accept a graduated design's production terms (edition size, cost, holder access).](https://crossly.net/docs/ref-createproductioncandidateaccept) — POST /v1/production/candidates/{id}/accept
- [Buy a limited-edition unit of a physical run (holder pricing applies).](https://crossly.net/docs/ref-createproductionrunpurchase) — POST /v1/production/runs/{id}/purchase
- [Estimate a run's landed cost from a spec + edition size (overshoots for safety).](https://crossly.net/docs/ref-createproductionestimate) — POST /v1/production/estimate
- [Set a design's production spec (category, materials, complexity, packaging).](https://crossly.net/docs/ref-createproductiondesignspec) — POST /v1/production/designs/{cosmeticId}/spec
- [Set a design's production brief (materials, finish, box, reference images).](https://crossly.net/docs/ref-createproductiondesignbrief) — POST /v1/production/designs/{cosmeticId}/brief
- [Opt a design in or out of physical production.](https://crossly.net/docs/ref-createproductiondesignconsent) — POST /v1/production/designs/{cosmeticId}/consent
- [Ops: open a purchase order for a candidate. Admin PAT only.](https://crossly.net/docs/ref-createproductioncandidatepo) — POST /v1/production/candidates/{id}/po
- [Ops: update a PO (supplier, freight, actuals, QC, status). Admin PAT only.](https://crossly.net/docs/ref-updateproductionpo) — PATCH /v1/production/pos/{poId}

---

<sub>Source: [https://crossly.net/docs/ref-production](https://crossly.net/docs/ref-production). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
