<!-- Synced from https://crossly.net/docs/ref-group-buys.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Group buys

> Read this page on crossly.net: **[crossly.net/docs/ref-group-buys](https://crossly.net/docs/ref-group-buys)**, the always-current version.

Endpoints in Group buys.

- [One group buy: progress towards each tier, committed buyers (masked), time left, revenue at the current tier and the activity feed.](https://crossly.net/docs/ref-getgroupbuy) — GET /v1/group-buys/{id}
- [Edit a group buy. Copy, visibility, placement and the per-buyer max change any time; tiers, goal, minimum, payment mode and goal-miss policy only before anyone commits.](https://crossly.net/docs/ref-updategroupbuy) — PATCH /v1/group-buys/{id}
- [Move the deadline later by N days (authorize-now pools run at most 6 days, pay-now pools 30).](https://crossly.net/docs/ref-creategroupbuyextend) — POST /v1/group-buys/{id}/extend
- [Close a group buy now: every buyer pays the price reached (the minimum and goal-miss policy still apply).](https://crossly.net/docs/ref-creategroupbuyclose) — POST /v1/group-buys/{id}/close
- [Cancel a group buy: every hold is released and every charge refunded.](https://crossly.net/docs/ref-creategroupbuycancel) — POST /v1/group-buys/{id}/cancel
- [Send a notification to every buyer committed to the group buy.](https://crossly.net/docs/ref-creategroupbuymessage) — POST /v1/group-buys/{id}/message
- [Every participant of a group buy as CSV: quantity, status, amounts and ship-to.](https://crossly.net/docs/ref-getgroupbuyparticipants-csv) — GET /v1/group-buys/{id}/participants.csv
- [Your group buys, open ones first: tiers, buyers joined, the price reached and when it ends.](https://crossly.net/docs/ref-listgroupbuys) — GET /v1/group-buys
- [Run a group buy on a listing with stock: price tiers by committed quantity, a goal and minimum to proceed, a per-buyer max, a deadline, authorize-now or pay-now-refund-the-difference, a goal-miss policy (cancel, proceed, extend once), visibility, placement and share copy. The original body (tiers by buyer count, minBuyers, days) is still accepted.](https://crossly.net/docs/ref-creategroupbuy) — POST /v1/group-buys

---

<sub>Source: [https://crossly.net/docs/ref-group-buys](https://crossly.net/docs/ref-group-buys). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
