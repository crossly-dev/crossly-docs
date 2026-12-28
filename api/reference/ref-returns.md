<!-- Synced from https://crossly.net/docs/ref-returns.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Returns

> Read this page on crossly.net: **[crossly.net/docs/ref-returns](https://crossly.net/docs/ref-returns)**, the always-current version.

Endpoints in Returns.

- [List returns. Default: your return records (the physical-return workflow), status=open|closed|<exact>. source=request: the OPEN return requests buyers made on the Crossly marketplace, newest first; accept or decline each with POST /v1/returns/{id}/accept | decline.](https://crossly.net/docs/ref-listreturns) — GET /v1/returns
- [Open a return record on an order (rejects if another open return exists).](https://crossly.net/docs/ref-createreturn) — POST /v1/returns
- [Get one return record.](https://crossly.net/docs/ref-getreturn) — GET /v1/returns/{id}
- [Transition return status (received/inspected/restocked) and bump inventory on restock.](https://crossly.net/docs/ref-updatereturn) — PATCH /v1/returns/{id}
- [What a refund on this return sends back, in cents: what is left on the order (capCents less refundedCents) less the restocking fee, plus the fee the store return policy would set (policy.percent / policy.cents).](https://crossly.net/docs/ref-getreturnrefundquote) — GET /v1/returns/{id}/refund-quote
- [What an inspected or restocked return can do next ("Back to selling"): relist on the marketplaces it came off (restockPrompt: republish with POST /v1/restock-prompts/{id}/republish), the condition downgrades (apply with the listing bulk update), and whether grading (worth >= $100), rentals and wholesale apply. choices lists what applies now. Read-only.](https://crossly.net/docs/ref-getreturnbacktoselling) — GET /v1/returns/{id}/back-to-selling
- [Returns Crossly buyers opened under your return policy or try at home; filter by orderId.](https://crossly.net/docs/ref-listpolicyreturns) — GET /v1/policy-returns
- [Mark a return received: refunds the buyer, less the restocking or try fee you keep. `refundAs: "store_credit"` refunds it as store credit at your store (plus your return bonus) instead of to the card.](https://crossly.net/docs/ref-createpolicyreturnreceived) — POST /v1/policy-returns/{id}/received
- [Accept a Crossly-marketplace return request: a prepaid return label to your return address (the buyer has 14 days to ship), a return record linked to it, and optionally a refund now (refund: { amount? } in dollars; needs orders:refund). Without one, the rest is refunded when the return is delivered. Safe to repeat. Crossposted orders: not_supported_on_platform.](https://crossly.net/docs/ref-createreturnaccept) — POST /v1/returns/{id}/accept
- [Decline a Crossly-marketplace return request with a reason (required, 8-2000 chars), posted to the buyer as your response. It does not close the request: the buyer can reply or ask Crossly to decide. Not after the label is issued.](https://crossly.net/docs/ref-createreturndecline) — POST /v1/returns/{id}/decline
- [Buy a prepaid return label for a return record on any order (the order addresses swapped, paid from the shipping wallet). Returns the buyer-shareable label link; sendToBuyer posts it to the buyer through the order messages. A return that has its label returns it (alreadyPurchased).](https://crossly.net/docs/ref-createreturnlabel) — POST /v1/returns/{id}/label
- [Send a return record's label link to the buyer through the order messages.](https://crossly.net/docs/ref-createreturnlabelsend) — POST /v1/returns/{id}/label/send
- [Assign many returns to a teammate, round robin across several, or unassign them (null).](https://crossly.net/docs/ref-updatereturnassignee) — PATCH /v1/returns/assignee
- [Assign one return to a teammate, or unassign it (null).](https://crossly.net/docs/ref-updatereturnassigneebyid) — PATCH /v1/returns/{id}/assignee

---

<sub>Source: [https://crossly.net/docs/ref-returns](https://crossly.net/docs/ref-returns). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
