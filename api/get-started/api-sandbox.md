<!-- Synced from https://crossly.net/docs/api-sandbox.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Sandbox

> Read this page on crossly.net: **[crossly.net/docs/api-sandbox](https://crossly.net/docs/api-sandbox)**, the always-current version.

The sandbox is a second Crossly with its own database, Stripe in test mode, and seeded data, so your first call returns something real-shaped. Nothing you do there can reach a real store, a real buyer or a real card.

:::hint{style="info" title="Building an app?"}
To test a third-party app end to end (sandbox credentials, sandbox sellers, simulated marketplaces and simulated orders that fire real webhooks) on production Crossly, see [Testing your app in the sandbox](https://crossly.net/docs/api-app-sandbox).
:::

|  | Production | Sandbox |
| --- | --- | --- |
| Base URL | `https://crossly.net/api` | `https://sandbox.crossly.net/api` |
| Tokens accepted | `crossly_*_live_…` | `crossly_*_test_…` |
| The other kind | `401 credential_environment_mismatch` | `401 credential_environment_mismatch` |
| Payments | Stripe live | Stripe test mode: test cards, simulated payouts |
| Data | Real stores and buyers | A seeded catalogue, order book, demo seller and players; resets weekly |
| Response header | `Crossly-Environment: production` | `Crossly-Environment: sandbox` |

## Start

Sign in at `sandbox.crossly.net` (a separate account from your production one), open **Settings → API & webhooks** and mint a token. In the sandbox it is a `test` token by default, and that is the only kind that works there.

```bash
export CROSSLY_PAT=crossly_pat_test_…
curl -i https://sandbox.crossly.net/api/v1/me -H "Authorization: Bearer $CROSSLY_PAT"
# HTTP/2 200 … crossly-environment: sandbox
```

The SDKs, the MCP servers and the CLI pick the sandbox on their own when the token says `test`:

```ts
import { createClient } from '@crossly/sdk';

// A _test_ token goes to https://sandbox.crossly.net/api: no baseUrl needed.
const crossly = createClient({ pat: process.env.CROSSLY_PAT! });
```

## Seeded data

Every sandbox starts with a market catalogue in three book shapes: sneakers by size, raw trading cards by condition and graded slabs by grade. Each has asks from a demo seller and a ladder of bids from seeded players, so order-book reads, checkout and webhooks all have something to act on. The demo seller is on a paid plan, so creator and seller gates are open.

## Payments

Checkout runs against Stripe test mode: pay with `4242 4242 4242 4242`, any future expiry and any CVC. Declines, 3-D Secure and disputes use Stripe's documented test cards. Payouts to a connected account are simulated by Stripe and never move money.

## Rules

- Data resets weekly (Sunday 05:00 UTC). Keep fixtures in code, not in the sandbox.
- Webhooks fire normally. Point an endpoint at the sandbox, or forward deliveries to your machine with `crossly dev --forward http://localhost:3000/webhooks` (no tunnel needed).
- Marketplace connections (eBay, Poshmark and the rest) are disabled: the sandbox never acts on a real marketplace account.
- Rate limits and scopes are the same as production, so code that passes here behaves the same there.

:::hint{style="warning" title="Never mix the two"}
Never paste a `live` token into sandbox tooling, or the reverse. Each environment refuses the other's credentials by design, so a mix-up fails loudly instead of acting on the wrong data.
:::

The sandbox's uptime is on the [status page](https://crossly.net/status), next to the API's.

## Related

- [API quickstart](https://crossly.net/docs/api-quickstart)
- [Authentication](https://crossly.net/docs/api-authentication): live and test credentials
- [SDKs, MCP & CLI](https://crossly.net/docs/api-sdks)

---

<sub>Source: [https://crossly.net/docs/api-sandbox](https://crossly.net/docs/api-sandbox). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
