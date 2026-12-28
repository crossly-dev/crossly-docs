<!-- Synced from https://crossly.net/docs/creator-rewards.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Creator Rewards

> Read this page on crossly.net: **[crossly.net/docs/creator-rewards](https://crossly.net/docs/creator-rewards)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

A fixed share of what Crossly keeps from Crossly Carnival purchases funds a monthly pool for the experiences real players come back to. Every month is published here and reconciled to the cent against the creator ledger.

**In force now:** 5% of Crossly's take, formula v1: plain minutes. Every counted minute weighs the same. Changes are announced at least 90 days ahead.

## How the pool is split

Each month the pool is the published share of Crossly's own take on Crossly Carnival purchases (after creators are paid, net of refunds and chargebacks), plus whatever the month before could not place. It is split between eligible experiences by the engaged minutes of counted players, with largest-remainder rounding so the parts add up to the pool exactly. What no experience qualifies for carries to the next month; it is never kept. It is paid through your normal creator payouts.

- A session counts at most 60 minutes; a player at most 20 hours per experience per month.
- Not counted: the creator's own play, their team's and their revenue-split payees'; accounts linked to them by a payment card or a device; accounts under 7 days old; accounts with neither a verified email nor a purchase; banned accounts. Players sharing a card count once.
- An experience needs 5 counted players and 60 counted minutes in the month (plain minutes: weights never make an experience eligible). Crossly's own experiences are never paid from the pool.
- **Formula version 2** weights minutes: a _retained_ player (played the experience on days at least 7 days apart in the month, or also played it the month before) and a _new_ player (first ever session in the experience that month, at least 10 counted minutes) count extra; both bonuses can apply to the same player.

## Scheduled changes

Any change to the share or the formula is announced at least 90 days before it takes effect, and applies only to months from its effective date. Creators are told by email and in the app when it is announced.

| From | Share of the take | Formula | Announced | What changes |
| --- | --- | --- | --- | --- |
| 2027-02-01 | 5% | v2: retained 1.50×, new 1.25× | 2026-10-16 | Creator Rewards formula version 2: the pool is split by weighted engaged minutes. A retained player's minutes (played on days at least 7 days apart in the month, or also played the month before) count 1.5x; a new player's minutes (first ever session in the experience, at least 10 counted minutes) count 1.25x; both bonuses add. Every exclusion, cap and the 5-player / 60-minute eligibility are unchanged. Applies to months from the effective date. |

## Monthly reconciliation

Month M is calculated once its purchases are past the chargeback window (from the 3rd of month M+2). For each month: the pool funded, carried in, the pool, what was paid (the sum of the ledger credits), and what carried over. The checks: funded is the stated share of the take; pool = funded + carried in = distributed + carried over; the allocations and the ledger both equal what was distributed; and carried in equals the previous month's carry-over.

Funded so far: **$0.00**. Paid to creators: **$0.00**. Carried to the next month: **$0.00**. Every month reconciles.

| Month | Funded | Carried in | Pool | Paid | Carried over | Formula | Check |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-10 | $0.00 (5% of $0.00) | $0.00 | $0.00 | $0.00 to 0 experiences | $0.00 | v1: plain minutes | Reconciled |
| 2026-09 | $0.00 (5% of $0.00) | $0.00 | $0.00 | $0.00 to 0 experiences | $0.00 | v1: plain minutes | Reconciled |
| 2026-08 | $0.00 (5% of $0.00) | $0.00 | $0.00 | $0.00 to 0 experiences | $0.00 | v1: plain minutes | Reconciled |

Figures as of 2026-12-26, when this page was published.

## From code

The live figures need no key: `GET https://crossly.net/api/v1/public/creator-rewards/reconciliation?limit=24`, `client.creatorRewards.reconciliation()` in `@crossly/sdk`, or the MCP tool `get_creator_rewards_reconciliation`. Your own months: `GET /v1/creator-rewards/me` (scope `creator:read`), also in Creator Studio. The `world.rewards_credited` [webhook](https://crossly.net/docs/api-webhooks) fires when a month is paid.

---

<sub>Source: [https://crossly.net/docs/creator-rewards](https://crossly.net/docs/creator-rewards). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
