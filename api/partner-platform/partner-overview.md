<!-- Synced from https://crossly.net/docs/partner-overview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Partner platform overview

> Read this page on crossly.net: **[crossly.net/docs/partner-overview](https://crossly.net/docs/partner-overview)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

The partner platform lets another company offer crosslisting inside **its own product**, under its own brand. Your sellers never see Crossly: you create them from your server, they connect their marketplace accounts inside your app or your branded browser extension, and you act for them through the same seller API every Crossly integration uses.

## How it fits together

| Piece | What it is | Where it runs |
| --- | --- | --- |
| **Partner key** (`cpk_live_…`) | Your server's credential for `/v1/partner`. | Your server only. Never in an app. |
| **Managed seller** | A Crossly seller account you own, keyed by your `externalId`. It has no password and cannot sign in to crossly.net. | Created with `POST /v1/partner/sellers`. |
| **Connect session** | A one-attempt handoff that lets a seller sign in to a marketplace through **their own proxy**. | Created by your server, opened by a Connect SDK in your app. |
| **Seller token** | A 15-minute token for one seller on the normal `/v1/*` seller API. | Minted by your server, used by your server or handed to your client. |
| **Webhooks** | Signed events: connections, sales, delists, deleted sellers. | Posted to your URL. |
| **Connect SDKs** | Headless sign-in components for React Native, iOS, Android and Flutter. | Your mobile app. |
| **White-label extension** | Your branded build of the Crossly browser extension. | Your sellers' desktop browsers. |
| **Partner console** | Keys, webhooks, sellers, connection health and billing, at `crossly.net/partner`. | Your team. |

## The rule behind everything: no proxy, no login

A marketplace session that is created on one IP and then used from another is flagged and dies within hours. So every seller gets their own IP-pinned proxy, and **every marketplace login happens through it**: the Connect SDKs and the white-label extension refuse to open a login when they cannot proxy, and there is no direct fallback. When a device cannot proxy (for example, iOS older than 17), offer the extension instead. See [Connect sessions](https://crossly.net/docs/partner-connect-sessions).

What you never receive: raw proxy credentials (apps get short-lived relay tokens only) and marketplace recipes (every publish, delist and sale check runs on Crossly's servers).

## Where to go next

1. [Quickstart](https://crossly.net/docs/partner-quickstart): create a seller, open a connect session, list an item.
2. [Connect sessions](https://crossly.net/docs/partner-connect-sessions) and the [Connect SDKs](https://crossly.net/docs/partner-connect-sdks).
3. [Seller tokens](https://crossly.net/docs/partner-seller-tokens): acting for a seller on the seller API.
4. [Partner webhooks](https://crossly.net/docs/partner-webhooks) and how to verify them.
5. [White-label extension](https://crossly.net/docs/partner-extension), [Limits](https://crossly.net/docs/partner-limits) and [Billing](https://crossly.net/docs/partner-billing).

Getting access: the partner platform is a contract with Crossly, and pricing is set in your partner agreement: [contact us](https://crossly.net/partners#contact). Once it is signed, Crossly creates your partner and adds your team to the partner console, where you issue your first key.

---

<sub>Source: [https://crossly.net/docs/partner-overview](https://crossly.net/docs/partner-overview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
