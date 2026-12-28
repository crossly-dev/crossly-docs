<!-- Synced from https://crossly.net/docs/ref-hub.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Hub

> Read this page on crossly.net: **[crossly.net/docs/ref-hub](https://crossly.net/docs/ref-hub)**, the always-current version.

Endpoints in Hub.

- [The store’s agent changes, newest first: `status` open (pending + approved, default) | all | pending | approved | rejected | applied | failed | cancelled | expired; `page`, `pageSize` (≤ 100). This is the Hub’s attention queue for agents.](https://crossly.net/docs/ref-listhubagentchanges) — GET /v1/hub/agent-changes
- [Stage a Hub write for the seller to approve instead of running it: `tool` (discount_code_create, discount_code_update, discount_code_archive, promo_rule_create, sale_create, sale_end, drop_create, drop_schedule, live_show_create, campaign_send, gift_card_issue, review_reply, brand_kit_update, wholesale_lot_create, campaigns_create, campaigns_send), `params` (path ids the tool needs), `fields` (the body its own /v1 route takes), `summary` (one line the seller reads) and `reason`. Refused (400 agent_guardrail) past the store’s agent guardrails. The seller is asked on their phone; apply it once approved.](https://crossly.net/docs/ref-createhubagentchange) — POST /v1/hub/agent-changes
- [One agent change: what it does, its status, the decision and, once applied, the route’s answer.](https://crossly.net/docs/ref-gethubagentchange) — GET /v1/hub/agent-changes/{id}
- [Run an APPROVED agent change: its /v1 route runs now with this token (only the token that staged it). `statusCode` and `response` are that route’s answer; a 4xx marks the change failed, a 5xx leaves it approved to try again. 409 agent_change_state while it is not approved.](https://crossly.net/docs/ref-createhubagentchangeapply) — POST /v1/hub/agent-changes/{id}/apply
- [Withdraw an agent change nobody applied yet (pending or approved): it never runs.](https://crossly.net/docs/ref-createhubagentchangewithdraw) — POST /v1/hub/agent-changes/{id}/withdraw
- [The store’s agent guardrails: `maxDiscountPct` (the biggest discount an agent may stage), `offerFloorPct` (no price under this % of list), `maxBatchItems` (most items one change touches), `expiryHours` (how long a change waits for a decision). The seller sets them in the app.](https://crossly.net/docs/ref-gethubagentguardrail) — GET /v1/hub/agent-guardrails

---

<sub>Source: [https://crossly.net/docs/ref-hub](https://crossly.net/docs/ref-hub). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
