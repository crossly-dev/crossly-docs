<!-- Synced from https://crossly.net/docs/partner-limits.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Partner limits

> Read this page on crossly.net: **[crossly.net/docs/partner-limits](https://crossly.net/docs/partner-limits)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

Every partner has caps, set in its contract. The defaults:

| Cap | Default | What happens at the cap |
| --- | --- | --- |
| Sellers holding a proxy at once | 500 | A connect session for a seller without a proxy answers `seller_cap_reached`. |
| Marketplace accounts per seller | 1 | `newAccount: true` answers `account_cap_reached`. |
| Connect sessions per seller per day | 10 | Further sessions that day answer `429 rate_limited` with `details.cap`. |
| Relay traffic per day | 20 GB | The relay refuses new traffic until the next UTC day. |
| Concurrent relay tunnels | 400 | The relay refuses new tunnels above it; the login cannot load until one frees up. |
| Marketplace calls per minute | 600 | Server-side marketplace calls above it wait for the next minute. |

Your own caps are on the partner console's **Overview** page. Ask your Crossly contact to raise one.

## How proxies are counted

A seller holds a proxy from their first connect session. Proxies are released when:

- an account is idle 30 days (no successful marketplace call): it is **parked** and you get `connection.parked`;
- you delete the seller (`DELETE /v1/partner/sellers/:id`);
- your partner is terminated.

Suspending a seller does not release the proxy. Delete sellers who leave your product.

## Rate limits on the API

`/v1/partner` and seller tokens follow the API's normal rate limits ([Rate limits](https://crossly.net/docs/api-rate-limits)): a `429` carries `Retry-After`. Limits on seller-token calls key on both the seller and your partner, so one busy seller does not starve the others.

## Suspension

A suspended partner's keys and seller tokens answer `401 partner_suspended` and its sellers' marketplace work stops. Crossly suspends a partner by hand, or automatically when an invoice stays unpaid past its 7-day grace ([Billing](https://crossly.net/docs/partner-billing)); paying the invoice lifts an automatic suspension.

---

<sub>Source: [https://crossly.net/docs/partner-limits](https://crossly.net/docs/partner-limits). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
