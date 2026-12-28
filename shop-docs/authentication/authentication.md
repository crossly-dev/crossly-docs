<!-- Synced from https://crossly.net/shop/docs/authentication.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Authentication

> Read this page on crossly.net: **[crossly.net/shop/docs/authentication](https://crossly.net/shop/docs/authentication)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

Every Buyer API request carries a **buyer OAuth access token** in the `Authorization` header:

```http
Authorization: Bearer eyJ…
```

The access token is a JWT issued by Crossly's authorization server (Atlas, issuer `https://crossly.net/atlas`) for the resource `https://crossly.net/api/v1`, carrying the `buyer:*` scopes the shopper agreed to. There is no buyer equivalent of a seller Personal Access Token. Buyer scopes are granted by a person agreeing to them on Crossly's consent screen, so the only way to get a buyer token is the OAuth flow below — for your own account as much as anyone else's.

:::hint{style="warning" title="Old crossly_oat_ tokens no longer work"}
Tokens shaped `crossly_oat_…` (and refresh tokens `crossly_ort_…`) came from Crossly's previous OAuth server, which has been retired. The API no longer accepts a `crossly_oat_…` access token. Refresh at `https://crossly.net/atlas/oauth2/token`, or send the shopper through authorization again.
:::

## Why a separate principal

Buyers and sellers are the same Crossly account, but they prove who they are differently. A shopper often signs in with a link emailed to them, which is the right bar for buying things and the wrong bar for handing an app standing access to a store. So Crossly works out **how** the session that clicked Allow was proved: a shopping session can grant `buyer:*` scopes and nothing else, and a seller PAT is refused by every Buyer API endpoint.

The official SDK, CLI and MCP server check this before sending anything: hand them a `crossly_pat_…` and they stop with a message that names the token you need.

## The flow

Crossly's OAuth 2.0 / OpenID Connect authorization server is Atlas, at the issuer `https://crossly.net/atlas`: authorization code grant with PKCE, refresh tokens, and the device flow for terminals. The sign-in and consent screens the shopper sees are Crossly's own.

| Step | Endpoint |
| --- | --- |
| Authorize (browser) | `https://crossly.net/atlas/oauth2/authorize` |
| Token exchange and refresh | `POST https://crossly.net/atlas/oauth2/token` |
| Revocation (RFC 7009) | `POST https://crossly.net/atlas/oauth2/revoke` |
| Device flow (terminals) | `POST https://crossly.net/atlas/oauth2/device_authorization` |
| Discovery | `GET https://crossly.net/atlas/.well-known/openid-configuration` (also `/.well-known/oauth-authorization-server/atlas`) |
| The API's metadata (RFC 9728) | `GET https://crossly.net/.well-known/oauth-protected-resource/api/v1` |

1. **Register an app** in the dashboard under **Settings → API & developers → OAuth apps** ([crossly.net/settings/api/apps](https://crossly.net/settings/api/apps)). You set a name, description, homepage, logo, up to ten redirect URIs and the scopes the app may request. Crossly registers the app with Atlas for you: you get its `client_id` and, for a confidential app, a client secret, shown once; you can rotate it later. A public app (mobile, browser, CLI) has no secret.
2. **Redirect to `https://crossly.net/atlas/oauth2/authorize`** with `client_id`, `redirect_uri`, `response_type=code`, `resource=https://crossly.net/api/v1`, `scope` (space-separated: `openid`, the `buyer:*` scopes you need, and `offline_access` for a refresh token), `state`, and a PKCE `code_challenge` with `code_challenge_method=S256`. A request without `openid` is refused.
3. **The shopper decides.** They sign in to Crossly if needed, then Crossly's consent screen names your app, its developer and every scope in plain words. An invalid `client_id` or an unregistered `redirect_uri` never redirects back to you; the request ends on an error page.
4. **Exchange the code.** The code is single-use. POST it to `https://crossly.net/atlas/oauth2/token` with `grant_type=authorization_code`, the `redirect_uri`, your `code_verifier` and `resource=https://crossly.net/api/v1`. A confidential app authenticates with HTTP Basic (`client_secret_basic`); a public app sends only `client_id`.

### PKCE is required

Use PKCE with an `S256` challenge on every authorization request, including from confidential server-side apps. Authorization codes leak through referrers, logs and proxies more often than people expect, and PKCE makes a leaked code useless.

## Tokens and lifetimes

| Token | Shape | Lifetime |
| --- | --- | --- |
| Access token | A JWT (`eyJ…`): `aud` = `https://crossly.net/api/v1`, `token_use` = `access_token` | 8 hours |
| Refresh token | Opaque; only issued when you asked for `offline_access` | 90 days, rotates on every use |
| Authorization code | — | single use, short-lived |

Token responses follow RFC 6749 (`access_token`, `token_type`, `expires_in`, `refresh_token`, `scope`), and token-endpoint errors use the OAuth shape `{ "error", "error_description" }` rather than the API's usual envelope, so any OAuth client library can parse them. Treat the access token as opaque in your app: send it, don't parse it to make decisions.

## Refreshing

```bash
curl -X POST https://crossly.net/atlas/oauth2/token \
  -u "$CLIENT_ID:$CLIENT_SECRET" \
  -d grant_type=refresh_token \
  -d refresh_token=$REFRESH_TOKEN
```

A public app sends `-d client_id=$CLIENT_ID` instead of `-u`. Refresh tokens **rotate**: redeeming one returns a new refresh token and the old one stops working. Store the new one every time. Presenting a refresh token that was already used (more than 30 seconds after it was redeemed; a retry inside that window gets the same new token back) is treated as theft and ends the whole grant, because the real client and a thief cannot both be holding it innocently. In practice this means: never refresh the same token from two processes at once.

## Revoking

When the person signs out of your app, revoke its refresh token so the grant ends rather than sitting idle:

```bash
curl -X POST https://crossly.net/atlas/oauth2/revoke \
  -u "$CLIENT_ID:$CLIENT_SECRET" \
  -d token=$REFRESH_TOKEN \
  -d token_type_hint=refresh_token
```

Revoking the refresh token also stops the access tokens issued from it within seconds.

## What the shopper can see and revoke

Shoppers see every app connected to their account at **/shop/settings/connected-apps**, with what each can do and a **Disconnect** button. Disconnecting takes effect immediately. Each connection is labelled with whose access it carries, so a person tidying their shopping apps can tell them apart from apps connected to a store they run.

Plan for disconnection: a refresh that fails with `invalid_grant`, or a `401` with `invalid_token` from the API, means the person has revoked access, and the right response is to send them back through consent, not to retry.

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
