<!-- Synced from https://crossly.net/docs/ref-partner.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Partner

> Read this page on crossly.net: **[crossly.net/docs/ref-partner](https://crossly.net/docs/ref-partner)**, the always-current version.

Endpoints in Partner.

- [List managed sellers](https://crossly.net/docs/ref-listpartnersellers) — GET /v1/partner/sellers
- [Create a managed seller (idempotent on externalId)](https://crossly.net/docs/ref-createpartnerseller) — POST /v1/partner/sellers
- [A managed seller and its marketplace connections](https://crossly.net/docs/ref-getpartnerseller) — GET /v1/partner/sellers/{id}
- [Delete a managed seller and its data (GDPR)](https://crossly.net/docs/ref-deletepartnerseller) — DELETE /v1/partner/sellers/{id}
- [Suspend or resume a managed seller](https://crossly.net/docs/ref-updatepartnerseller) — PATCH /v1/partner/sellers/{id}
- [Mint a 15-minute seller token](https://crossly.net/docs/ref-createpartnersellertoken) — POST /v1/partner/sellers/{id}/tokens
- [Start connecting a managed seller to a marketplace](https://crossly.net/docs/ref-createpartnersellerconnectsession) — POST /v1/partner/sellers/{id}/connect-sessions
- [A connect session's status](https://crossly.net/docs/ref-getpartnerconnectsession) — GET /v1/partner/connect-sessions/{id}
- [Upload the signed-in session (from the app, with the upload token)](https://crossly.net/docs/ref-createpartnerconnectsessioncooky) — POST /v1/partner/connect-sessions/{id}/cookies
- [Renew the relay route (from the app, with the upload token)](https://crossly.net/docs/ref-createpartnerconnectsessionrelay) — POST /v1/partner/connect-sessions/{id}/relay
- [The partner webhook URL](https://crossly.net/docs/ref-getpartnerwebhook) — GET /v1/partner/webhook
- [Set the partner webhook URL](https://crossly.net/docs/ref-updatepartnerwebhook) — PUT /v1/partner/webhook
- [Rotate the webhook signing secret](https://crossly.net/docs/ref-createpartnerwebhookrotatesecret) — POST /v1/partner/webhook/rotate-secret
- [Set the partner's AI key (BYOK)](https://crossly.net/docs/ref-updatepartneraikey) — PUT /v1/partner/ai-key
- [Daily usage and month-to-date monthly active sellers](https://crossly.net/docs/ref-getpartnerusage) — GET /v1/partner/usage

---

<sub>Source: [https://crossly.net/docs/ref-partner](https://crossly.net/docs/ref-partner). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
