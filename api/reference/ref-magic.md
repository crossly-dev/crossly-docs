<!-- Synced from https://crossly.net/docs/ref-magic.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Magic

> Read this page on crossly.net: **[crossly.net/docs/ref-magic](https://crossly.net/docs/ref-magic)**, the always-current version.

Endpoints in Magic.

- [Recent Magic List scans for this seller.](https://crossly.net/docs/ref-listmagicrecent) — GET /v1/magic/recent
- [Get a synthesized Magic List draft.](https://crossly.net/docs/ref-getmagicdraft) — GET /v1/magic/drafts/{draftId}
- [The seller’s Magic List automated-matching mode.](https://crossly.net/docs/ref-getmagicautosetting) — GET /v1/magic/auto/settings
- [Set the Magic List automated-matching mode (off | auto | review_all).](https://crossly.net/docs/ref-updatemagicautosetting) — PUT /v1/magic/auto/settings
- [Every match decision round (automated and seller) for a Magic List run.](https://crossly.net/docs/ref-listmagicautorundecisions) — GET /v1/magic/auto/runs/{runId}/decisions
- [Run a Magic List scan from photos (imageUrls) or a retail product link (retailUrl: its photos and title stand in for yours; the reply carries retailProduct). Optional matchMode (off | auto | review_all) sets this scan's automated matching; omitted = your remembered default. Optional photos ([{ url, role }], role = front | back | tag | label | sole | side | top | box | detail | flaw) says what each photo shows so tags and labels are read for text first; optional condition (new | like_new | good | fair | poor) marks comps of the same condition and puts them first. The reply adds kind, photoSlots, condition and readText, and every topHits entry carries conditionClass, conditionLabel and conditionMatch.](https://crossly.net/docs/ref-createmagicscan) — POST /v1/magic/scan
- [Synthesize a draft from confirmed matches.](https://crossly.net/docs/ref-createmagicscansynthesize) — POST /v1/magic/scan/{runId}/synthesize
- [Score a Magic List run automatically; a confident match in auto mode becomes a draft.](https://crossly.net/docs/ref-createmagicautorun) — POST /v1/magic/auto/runs/{runId}
- [Scan one item and match it automatically (drafts only, never publishes).](https://crossly.net/docs/ref-createmagicautoitem) — POST /v1/magic/auto/items
- [Record a seller swipe session (kept and rejected match keys) for a Magic List run.](https://crossly.net/docs/ref-createmagicautorunswipe) — POST /v1/magic/auto/runs/{runId}/swipes
- [Undo an automated Magic List decision, deleting its unpublished draft.](https://crossly.net/docs/ref-createmagicautodecisionundo) — POST /v1/magic/auto/decisions/{decisionId}/undo

---

<sub>Source: [https://crossly.net/docs/ref-magic](https://crossly.net/docs/ref-magic). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
