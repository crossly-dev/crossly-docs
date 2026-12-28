<!-- Synced from https://crossly.net/docs/ref-creator-rewards.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Creator Rewards

> Read this page on crossly.net: **[crossly.net/docs/ref-creator-rewards](https://crossly.net/docs/ref-creator-rewards)**, the always-current version.

Endpoints in Creator Rewards.

- [Public monthly reconciliation of Creator Rewards (no auth): per month the pool funded from Crossly's take, carried in, distributed, paid (from the ledger), carried over, the formula version and weights, eligible experiences and every check; plus the formula in force and scheduled changes (90-day notice).](https://crossly.net/docs/ref-getpubliccreatorrewardreconciliation) — GET /v1/public/creator-rewards/reconciliation
- [The Creator Rewards formula: the pool's share of Crossly's Crossly Carnival take in force, the counting rules, and any scheduled change (announced at least 90 days ahead).](https://crossly.net/docs/ref-getcreatorrewardformula) — GET /v1/creator-rewards/formula
- [Every calculated month: Crossly's take, the funded share, the pool, what was distributed and carried, counted minutes and exclusions by reason.](https://crossly.net/docs/ref-listcreatorrewardmonths) — GET /v1/creator-rewards/months
- [Your Creator Rewards: each month, each experience you own or are paid for (counted minutes and players, exclusions, its amount, your part).](https://crossly.net/docs/ref-listcreatorrewardme) — GET /v1/creator-rewards/me
- [One month of your Creator Rewards (YYYY-MM).](https://crossly.net/docs/ref-getcreatorrewardme) — GET /v1/creator-rewards/me/{month}

---

<sub>Source: [https://crossly.net/docs/ref-creator-rewards](https://crossly.net/docs/ref-creator-rewards). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
