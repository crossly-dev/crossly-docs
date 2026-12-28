<!-- Synced from https://crossly.net/docs/ref-toolbox.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Toolbox

> Read this page on crossly.net: **[crossly.net/docs/ref-toolbox](https://crossly.net/docs/ref-toolbox)**, the always-current version.

Endpoints in Toolbox.

- [Search the Toolbox: models, scripts, sounds, images, packages. Free and paid; `owned` says whether you may insert it now.](https://crossly.net/docs/ref-listtoolboxassets) — GET /v1/toolbox/assets
- [Publish an asset (place nodes). Scanned (lint, text, credits, uploads) then reviewed. Free by default; paid needs Pro and a verified identity.](https://crossly.net/docs/ref-createtoolboxasset) — POST /v1/toolbox/assets
- [One asset: versions, credits (assets it includes), licence, contents, your purchase.](https://crossly.net/docs/ref-gettoolboxasset) — GET /v1/toolbox/assets/{assetId}
- [Edit name, description, tags, thumbnail or price.](https://crossly.net/docs/ref-updatetoolboxasset) — PATCH /v1/toolbox/assets/{assetId}
- [Get the asset's nodes stamped with its id for a place you can edit; insert:true also inserts them into the place's live session. Paid assets need the experience owner's licence.](https://crossly.net/docs/ref-createtoolboxassetuse) — POST /v1/toolbox/assets/{assetId}/use
- [Open a Crossly checkout for a paid asset. Nothing is charged here: a person pays at checkoutUrl. The author earns 80% of net; the licence is use in your own experiences.](https://crossly.net/docs/ref-createtoolboxassetpurchase) — POST /v1/toolbox/assets/{assetId}/purchase
- [Ratings of an asset: average stars, breakdown, recent reviews, yours, and whether you may rate it.](https://crossly.net/docs/ref-gettoolboxassetrating) — GET /v1/toolbox/assets/{assetId}/ratings
- [Rate an asset you bought or installed: 1–5 stars and an optional review (1000 characters). Not your own.](https://crossly.net/docs/ref-updatetoolboxassetratingmine) — PUT /v1/toolbox/assets/{assetId}/ratings/mine
- [Remove your rating of an asset.](https://crossly.net/docs/ref-deletetoolboxassetratingmine) — DELETE /v1/toolbox/assets/{assetId}/ratings/mine
- [A purchase: status, price, tax, refundable until.](https://crossly.net/docs/ref-gettoolboxpurchase) — GET /v1/toolbox/purchases/{purchaseId}
- [Refund a licence within 14 days while no published version of yours uses the asset. Ends the licence; the author's share is reversed.](https://crossly.net/docs/ref-createtoolboxpurchaserefund) — POST /v1/toolbox/purchases/{purchaseId}/refund
- [Assets you may insert: licences you bought, your own, free ones you used.](https://crossly.net/docs/ref-listtoolboxlibrary) — GET /v1/toolbox/library
- [Your published assets: review state, reviewer note, what each earned you.](https://crossly.net/docs/ref-listtoolboxmine) — GET /v1/toolbox/mine
- [Your Toolbox sales: gross, net, your 80% share after refunds. Never who bought.](https://crossly.net/docs/ref-listtoolboxsales) — GET /v1/toolbox/sales
- [A new version (reviewed); the live one keeps serving until it is approved.](https://crossly.net/docs/ref-createtoolboxassetversion) — POST /v1/toolbox/assets/{assetId}/versions
- [Take an asset off the store for good. Licences already sold keep working.](https://crossly.net/docs/ref-createtoolboxassetretire) — POST /v1/toolbox/assets/{assetId}/retire

---

<sub>Source: [https://crossly.net/docs/ref-toolbox](https://crossly.net/docs/ref-toolbox). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
