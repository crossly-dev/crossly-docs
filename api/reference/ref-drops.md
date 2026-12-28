<!-- Synced from https://crossly.net/docs/ref-drops.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Drops

> Read this page on crossly.net: **[crossly.net/docs/ref-drops](https://crossly.net/docs/ref-drops)**, the always-current version.

Endpoints in Drops.

- [A drop: its listings, units, times, eligibility, the sha256 seed commitment and the entry count. After release also the revealed seed, the sorted entry ids and the draw order (recompute it with drawWinners(seed, dropId, entryIds, units)).](https://crossly.net/docs/ref-getdrop) — GET /v1/drops/{id}
- [Call a drop off before its line opens.](https://crossly.net/docs/ref-deletedrop) — DELETE /v1/drops/{id}
- [Change a drop before its line opens (any of the set-up fields).](https://crossly.net/docs/ref-updatedrop) — PATCH /v1/drops/{id}
- [Upcoming, open and just-released drops on a Crossly World street, one per shop, soonest first, with the plot (or live stall spot) each line forms at.](https://crossly.net/docs/ref-liststreetdrops) — GET /v1/streets/{slug}/drops
- [Your drops, latest release first, with entries, winners, claims, the waitlist and expired holds.](https://crossly.net/docs/ref-listdropmine) — GET /v1/drops/mine
- [Set up a drop: { title, listingIds (1-10 of your live Crossly listings), units (at most their stock), opensLineAt, releaseAt (ISO), eligibility: "signed_in" | "verified" }. The line opens at opensLineAt with a published seed commitment; the draw runs at releaseAt.](https://crossly.net/docs/ref-createdrop) — POST /v1/drops

---

<sub>Source: [https://crossly.net/docs/ref-drops](https://crossly.net/docs/ref-drops). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
