<!-- Synced from https://crossly.net/docs/ref-billing.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Billing

> Read this page on crossly.net: **[crossly.net/docs/ref-billing](https://crossly.net/docs/ref-billing)**, the always-current version.

Endpoints in Billing.

- [List the plans with their prices, limits and features.](https://crossly.net/docs/ref-listbillingplans) — GET /v1/billing/plans
- [Your listing allowances through OAuth apps (used of limit, per app, with its platform scope).](https://crossly.net/docs/ref-listbillingappallowances) — GET /v1/billing/app-allowances
- [A store's plan and its usage against the plan's limits (used of limit, per metered limit).](https://crossly.net/docs/ref-getbillingusage) — GET /v1/billing/usage
- [A store's usage policy: what happens at 100% of a monthly plan limit.](https://crossly.net/docs/ref-getbillingusagepolicy) — GET /v1/billing/usage-policy
- [Set a store's usage policy: what happens at 100% of a monthly plan limit.](https://crossly.net/docs/ref-updatebillingusagepolicy) — PUT /v1/billing/usage-policy
- [List a store's plan invoices, newest first, with search and filters.](https://crossly.net/docs/ref-listbillinginvoices) — GET /v1/billing/invoices
- [Start an upgrade of a store's plan.](https://crossly.net/docs/ref-createbillingupgrade) — POST /v1/billing/upgrade

---

<sub>Source: [https://crossly.net/docs/ref-billing](https://crossly.net/docs/ref-billing). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
