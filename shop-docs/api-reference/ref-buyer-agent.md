<!-- Synced from https://crossly.net/shop/docs/ref-buyer-agent.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Buyer Agent

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-buyer-agent](https://crossly.net/shop/docs/ref-buyer-agent)**, the always-current version.

Endpoints in Buyer Agent.

- [Your shopping agent conversations, newest first.](https://crossly.net/shop/docs/ref-listbuyeragentsessions) — GET /v1/buyer/agent/sessions
- [Start a shopping agent conversation.](https://crossly.net/shop/docs/ref-createbuyeragentsession) — POST /v1/buyer/agent/sessions
- [A conversation: its brief and turns, with each turn’s options re-read live.](https://crossly.net/shop/docs/ref-getbuyeragentsession) — GET /v1/buyer/agent/sessions/{id}
- [Delete a conversation.](https://crossly.net/shop/docs/ref-deletebuyeragentsession) — DELETE /v1/buyer/agent/sessions/{id}
- [Say something to the agent: what you want, a critique of the options ("cheaper", "more like #2"), or send a photo (imageBase64) to find things like it. Returns its reply and the new numbered options.](https://crossly.net/shop/docs/ref-createbuyeragentsessionturn) — POST /v1/buyer/agent/sessions/{id}/turns
- [Like or dislike an option; the next search leans toward likes and drops dislikes.](https://crossly.net/shop/docs/ref-createbuyeragentsessionreact) — POST /v1/buyer/agent/sessions/{id}/react
- [Act on an option: save, cart, alert, registry, price (real-sales check), offer (prepare / confirm), or buy (quote — complete with POST /api/v1/buyer/checkout). Needs the action’s own scope too.](https://crossly.net/shop/docs/ref-createbuyeragentsessionact) — POST /v1/buyer/agent/sessions/{id}/act

---

<sub>Source: [https://crossly.net/shop/docs/ref-buyer-agent](https://crossly.net/shop/docs/ref-buyer-agent). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
