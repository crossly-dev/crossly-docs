<!-- Synced from https://crossly.net/docs/ref-breaks.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Breaks

> Read this page on crossly.net: **[crossly.net/docs/ref-breaks](https://crossly.net/docs/ref-breaks)**, the always-current version.

Endpoints in Breaks.

- [Your card breaks, newest first.](https://crossly.net/docs/ref-listbreaks) — GET /v1/breaks
- [Start a break on one of your listings: pick (buyers choose a spot) or random (drawn). The seed is committed now and revealed at the draw.](https://crossly.net/docs/ref-createbreak) — POST /v1/breaks
- [A break’s board with every spot, its buyer and its hits.](https://crossly.net/docs/ref-getbreak) — GET /v1/breaks/{id}
- [Draw a sold-out random break: assigns spots from the committed seed and reveals it.](https://crossly.net/docs/ref-createbreakdraw) — POST /v1/breaks/{id}/draw
- [Record what a spot pulled.](https://crossly.net/docs/ref-createbreakspothit) — POST /v1/breaks/{id}/spots/{spotId}/hits
- [Mark the product opened on stream.](https://crossly.net/docs/ref-createbreakopened) — POST /v1/breaks/{id}/opened
- [Cancel a break before any spot is paid for; after that, refund those orders instead (409).](https://crossly.net/docs/ref-createbreakcancel) — POST /v1/breaks/{id}/cancel

---

<sub>Source: [https://crossly.net/docs/ref-breaks](https://crossly.net/docs/ref-breaks). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
