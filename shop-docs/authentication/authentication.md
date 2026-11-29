<!-- Synced from https://crossly.net/shop/docs/authentication.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Authentication

> Read this page on crossly.net: **[crossly.net/shop/docs/authentication](https://crossly.net/shop/docs/authentication)**, the always-current version.

Every Buyer API request carries a **buyer OAuth access token** in the `Authorization` header:

```http
Authorization: Bearer crossly_oat_…
```

There is no buyer equivalent of a seller Personal Access Token. Buyer scopes are granted by a person agreeing to them on Crossly's consent screen, so the only way to get a buyer token is the OAuth flow below — for your own account as much as anyone else's.

## Why a separate principal

Buyers and sellers are the same Crossly account, but they prove who they are differently. A shopper often signs in with a link emailed to them, which is the right bar for buying things and the wrong bar for handing an app standing access to a store. So Crossly works out **how** the session that clicked Allow was proved: a shopping session can grant `buyer:*` scopes and nothing else, and a seller PAT is refused by every Buyer API endpoint.

The official SDK, CLI and MCP server check this before sending anything: hand them a `crossly_pat_…` and they stop with a message that names the token you need.

## The flow

Crossly is a standard OAuth 2.0 authorization server (authorization code grant with PKCE).

| Step | Endpoint |
| --- | --- |
| Consent (browser) | `https://crossly.net/oauth/authorize` |
| Token exchange and refresh | `POST https://crossly.net/api/oauth/token` |
| Revocation (RFC 7009) | `POST https://crossly.net/api/oauth/revoke` |
| Discovery | `GET https://crossly.net/api/oauth/.well-known/oauth-authorization-server` |

1. **Register an app** in the dashboard under **Settings → API & webhooks → OAuth apps**. You set a name, description, homepage, logo, up to ten redirect URIs and the scopes the app may request. Confidential apps get a client secret, shown once; you can rotate it later.
2. **Redirect to `/oauth/authorize`** with `client_id`, `redirect_uri`, `response_type=code`, `scope` (space-separated), `state`, and a PKCE `code_challenge` with `code_challenge_method=S256`.
3. **The shopper decides.** The consent screen names your app, its developer and every scope in plain words. An invalid `client_id` or an unregistered `redirect_uri` never redirects back to you; the request ends on a Crossly page.
4. **Exchange the code.** The code is single-use and expires after 60 seconds. POST it to `/api/oauth/token` with `grant_type=authorization_code`, the `redirect_uri`, your `code_verifier`, and client credentials (in the body or a Basic header).

### PKCE is required

PKCE is required for every client, including confidential server-side apps. A `plain` challenge is refused; use `S256`. Authorization codes leak through referrers, logs and proxies more often than people expect, and PKCE makes a leaked code useless.

## Tokens and lifetimes

| Token | Prefix | Lifetime |
| --- | --- | --- |
| Access token | `crossly_oat_` | 8 hours |
| Refresh token | `crossly_ort_` | 90 days |
| Authorization code | — | 60 seconds, single use |

Token responses follow RFC 6749 exactly (`access_token`, `token_type`, `expires_in`, `refresh_token`, `scope`), and token-endpoint errors use the OAuth shape `{ "error", "error_description" }` rather than the API's usual envelope, so any OAuth client library can parse them.

## Refreshing

```bash
curl -X POST https://crossly.net/api/oauth/token \
  -d grant_type=refresh_token \
  -d refresh_token=crossly_ort_… \
  -d client_id=crossly_app_… \
  -d client_secret=crossly_secret_…
```

Refresh tokens **rotate**: redeeming one returns a new refresh token and burns the old one. Store the new one every time. If a burnt refresh token is presented again, Crossly revokes the whole grant, because the real client and a thief cannot both be holding it innocently. In practice this means: never refresh the same token from two processes at once.

## What the shopper can see and revoke

Shoppers see every app connected to their account at **/shop/settings/connected-apps**, with what each can do and a **Disconnect** button. Disconnecting takes effect immediately. Each connection is labelled with whose access it carries, so a person tidying their shopping apps can tell them apart from apps connected to a store they run.

Plan for disconnection: a `401` with `invalid_token` after a refresh fails means the person has revoked access, and the right response is to send them back through consent, not to retry.

## 401 versus 403

- **`401`** — Crossly cannot tell who you are: no token (`missing_authorization`) or a token that is invalid, expired or revoked (`invalid_token`). Refresh, or re-authorise.
- **`403` with `insufficient_scope`** — the token is fine but was not granted the scope this endpoint needs. The body names the scope it wanted (`required`) and the scopes you have (`have`). This needs **re-consent** for a wider scope, not a fresh login.

The SDK exposes this as `err.isMissingScope`, and the CLI exits with code `5` (rather than `4`) so a wrapper can tell the two apart.

## Storing tokens

- Keep tokens server-side or in the OS keychain. Never ship a client secret in a mobile or browser app; register those as public clients and rely on PKCE.
- The buyer CLI stores its token at `~/.crossly/buyer-auth.json` with `0600` permissions, separate from the seller CLI's file. `CROSSLY_BUYER_TOKEN` in the environment takes precedence.
- Don't log the `Authorization` header.

---

<sub>Source: [https://crossly.net/shop/docs/authentication](https://crossly.net/shop/docs/authentication). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
