<!-- Synced from https://crossly.net/docs/ref-worlds-rewards.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Worlds rewards

> Read this page on crossly.net: **[crossly.net/docs/ref-worlds-rewards](https://crossly.net/docs/ref-worlds-rewards)**, the always-current version.

Endpoints in Worlds rewards.

- [The funded reward pool: balance, reserved (owed) value, caps, today's grants, the reward catalogue and the published rates.](https://crossly.net/docs/ref-getworldexperiencereward) — GET /v1/worlds/experiences/{experienceId}/rewards
- [Set the pool's daily caps: total value per day, value and grant count per player per day.](https://crossly.net/docs/ref-updateworldexperiencerewardpool) — PATCH /v1/worlds/experiences/{experienceId}/rewards/pool
- [Move available Crossly Carnival earnings into the pool ($1-$10,000). Owner only; idempotent on idempotencyKey.](https://crossly.net/docs/ref-createworldexperiencerewarddeposit) — POST /v1/worlds/experiences/{experienceId}/rewards/deposits
- [Close the pool: the unspent balance returns to your Crossly Carnival earnings. Free rewards keep working.](https://crossly.net/docs/ref-createworldexperiencerewardclose) — POST /v1/worlds/experiences/{experienceId}/rewards/close
- [Add a reward scripts can grant: pin, emote, decor, item (your own COSM design), cosm or cbx (with an amount).](https://crossly.net/docs/ref-createworldexperiencerewarddefinition) — POST /v1/worlds/experiences/{experienceId}/rewards/definitions
- [Edit a reward: name, description, image, amount, per-player daily cap, on/off. Key and kind never change.](https://crossly.net/docs/ref-updateworldexperiencerewarddefinition) — PATCH /v1/worlds/experiences/{experienceId}/rewards/definitions/{rewardId}
- [Every grant, newest first: reward, player sub, amount, cost, status. Cursor-paged; ?sub= for one player.](https://crossly.net/docs/ref-listworldexperiencerewardgrants) — GET /v1/worlds/experiences/{experienceId}/rewards/grants
- [The pool's own ledger: deposits, grant draw-downs, refunds. Cursor-paged.](https://crossly.net/docs/ref-listworldexperiencerewardledger) — GET /v1/worlds/experiences/{experienceId}/rewards/ledger
- [Card top-ups of the reward pool, newest first: amount into the pool, card fee, status, what went back to the card.](https://crossly.net/docs/ref-listworldexperiencerewardtopups) — GET /v1/worlds/experiences/{experienceId}/rewards/topups
- [Open a card top-up ($5-$10,000 into the pool; the 2.9% + 30¢ card fee is added on top). Returns checkoutUrl, where the owner pays with Crossly checkout; the pool is credited once when the payment lands. Owner only.](https://crossly.net/docs/ref-createworldexperiencerewardtopup) — POST /v1/worlds/experiences/{experienceId}/rewards/topups
- [One card top-up: its status (open, paying, paid, cancelled, expired, refused), amounts and the pool it funds.](https://crossly.net/docs/ref-getworldrewardtopup) — GET /v1/worlds/rewards/topups/{topupId}
- [Cancel an unpaid top-up sheet.](https://crossly.net/docs/ref-createworldrewardtopupcancel) — POST /v1/worlds/rewards/topups/{topupId}/cancel

---

<sub>Source: [https://crossly.net/docs/ref-worlds-rewards](https://crossly.net/docs/ref-worlds-rewards). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
