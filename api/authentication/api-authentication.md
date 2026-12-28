<!-- Synced from https://crossly.net/docs/api-authentication.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Authentication

> Read this page on crossly.net: **[crossly.net/docs/api-authentication](https://crossly.net/docs/api-authentication)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

Every call carries `Authorization: Bearer <token>`. One scope vocabulary covers every credential: personal tokens, OAuth apps, experience keys and the CLI all ask for the same 119 [scopes](https://crossly.net/docs/api-scopes).

## Credentials

| Credential | Shape | Where you get it | For |
| --- | --- | --- | --- |
| Personal access token | `crossly_pat_<env>_<prefix>_<secret>` | Settings → API & developers | Your own scripts, CI and agents acting as you. |
| OAuth access token | A JWT (`eyJ…`) from `https://crossly.net/atlas/oauth2/token` | An app you authorise (8 h, refreshable) | A third-party app acting for a seller or a buyer, with the scopes they consented to. The old `crossly_oat_…` tokens are no longer accepted: refresh at the URL above, or send the seller through authorization again. |
| Experience key | `crossly_ek_<env>_…` | Creator Studio, or `POST /v1/creator/experience-keys` | Creator back-ends and CI: the creator API only (worlds, items, game packages, entitlements), and only from the key's IP allowlist. |
| Publishable key | `crossly_pk_<env>_<hex>` | Settings → API & developers → Embed keys, or `POST /v1/embeds/keys` | Public web pages: the catalog and buy button. Reads one storefront; nothing else. |
| Webhook signing secret | 64 hex characters, shown once | Settings → API & developers → Webhooks | [Verifying deliveries](https://crossly.net/docs/api-webhooks); never sent back to Crossly. |

`<env>` is `live` or `test` (see [Live and test](#live-and-test)). Most of this page is about the **personal access token** (PAT): it acts on behalf of the user who created it, with whatever subset of scopes you grant.

## Token format

```
crossly_pat_<env>_<prefix>_<secret>
```

| Segment | Length | Notes |
| --- | --- | --- |
| `crossly_pat` | fixed | Literal prefix — lets you grep tokens out of logs. |
| `<env>` | `live` or `test` | Enforced: a `test` token acts only on a [sandbox seller](https://crossly.net/docs/api-app-sandbox), a `live` one never on one. See [Live and test](#live-and-test). |
| `<prefix>` | 8 hex chars | Public identifier. Safe to log and display in UIs. |
| `<secret>` | 32 lowercase alphanumerics | The actual secret. Crossly keeps no readable copy of it. |

Example: `crossly_pat_live_a3b1c2d4_8x7yqo2nf3kl9d1mv6jr8b0teucp4hs2`

A token is only shown to you **once**, at creation time. If you lose it, revoke it and mint a new one — Crossly cannot recover it.

## Creating a token (UI)

1. Open the dashboard at [crossly.net](https://crossly.net)
2. **Settings → API & developers**
3. Click **Create token**
4. Name it (e.g. `production server`, `mcp agent`, `bookkeeping export`)
5. Tick the scopes you need (see below)
6. Pick an optional expiry (your own tokens are `live`; a `test` token is minted for a [sandbox seller](https://crossly.net/docs/api-app-sandbox))
7. Copy the token immediately — it won't show again

The dashboard also lists existing tokens with their prefix, scopes, last-used timestamp, and a revoke button. The full token never appears in the list.

## Creating a token (programmatic)

From a signed-in dashboard session (what the **Create token** button calls):

```
POST /api/pat
Authorization: cookie session (signed-in user)

{
  "name": "my-mcp-agent",
  "scopes": ["inventory:read", "listings:write", "orders:write"],
  "environment": "live",
  "expiresAt": "2027-01-01T00:00:00Z"
}
```

Response:

```json
{
  "id": "9f1c3b7d-4a2e-4901-bdc5-12ab34cd56ef",
  "prefix": "a3b1c2d4",
  "token": "crossly_pat_live_a3b1c2d4_8x7yqo2nf3kl9d1mv6jr8b0teucp4hs2",
  "name": "my-mcp-agent",
  "scopes": ["inventory:read", "listings:write", "orders:write"],
  "environment": "live"
}
```

`expiresAt` is optional; omit it (or send `null`) for a token that never expires until manually revoked. `environment` is optional too and defaults to `live`; asking for `test` here is `403 credential_environment_mismatch`, because a test token belongs to a sandbox seller (mint it on the seller: [Sandbox](https://crossly.net/docs/api-app-sandbox)).

With a token instead of a session, the same body and answer are at `POST /api/v1/pat` (scope `accounts:write`), but only with scopes that token holds itself (`*` only if it has `*`); an OAuth app's access token can never mint one (`403 insufficient_scope`). `GET /api/v1/pat` lists your tokens (prefix, scopes, last used, never the secret) and `DELETE /api/v1/pat/{id}` revokes one. A token a team member mints inside the owner's account acts as that member, with their seat's permissions, and stops working when their membership ends.

## Sending the token

Every `/api/v1/*` request needs a Bearer header:

```bash
curl https://crossly.net/api/v1/inventory \
  -H "Authorization: Bearer crossly_pat_live_a3b1c2d4_8x7yqo2nf3kl9d1mv6jr8b0teucp4hs2"
```

The TypeScript SDK does this automatically:

```ts
const crossly = createClient({ pat: process.env.CROSSLY_PAT! });
```

## Scopes

Scopes are checked per endpoint. A request with the wrong scope gets a `403`, not a `401` (see [401 vs 403](#401-vs-403)). There are 85 seller scopes and 30 buyer scopes; every one of them, what it grants and whether a third-party app may ask for it is on [Scopes](https://crossly.net/docs/api-scopes), generated from the registry the consent screen and every route read. The same list is served at `GET /api/pat/scopes`.

### Picking scopes

Follow least privilege. A bookkeeping export script needs `analytics:read` and maybe `sales:read` — nothing else. A crossposter agent needs `inventory:read` + `listings:write`. Reserve `*` for the MCP agent that genuinely runs your whole store.

## Live and test

The environment word in a credential is enforced, and both kinds use the same base URL, `https://crossly.net/api`. A `test` credential acts only on a [sandbox seller](https://crossly.net/docs/api-app-sandbox) (a test token minted for it, a sandbox app's token, a test publishable key); a `live` credential never acts on one. The wrong pairing is refused with `403 credential_environment_mismatch` before anything else runs, and the message says which kind you sent and what it may act on. Every response names its environment in the `Crossly-Environment` header (`sandbox` when a test credential answered).

## OAuth apps

Crossly's OAuth 2.0 / OpenID Connect authorization server is at `https://crossly.net/atlas` (the issuer). It requires PKCE (S256), issues refresh tokens and offers the device flow for consoles and terminals. Register an app under **Settings → API & developers → Your OAuth apps**: you get its `client_id` and, for a confidential app, its secret (shown once). The same app has a public profile you design, and it can be listed in the Crossly app directories (`/seller-apps`, `/buyer-apps`) after review: see [Listing your app in the app directory](https://crossly.net/docs/api-app-directory).

Discovery: `https://crossly.net/atlas/.well-known/openid-configuration` (also at `/.well-known/oauth-authorization-server/atlas` and, for clients that only look at the host, `/.well-known/oauth-authorization-server`). The API's own metadata (RFC 9728) is `/.well-known/oauth-protected-resource/api/v1`, and a `401` from `/api/v1` points there in `WWW-Authenticate`.

**1. Send the seller to authorize.** Name the API as the `resource`, include `openid` (required on every request) and ask for `offline_access` to get a refresh token:

```
https://crossly.net/atlas/oauth2/authorize?response_type=code&client_id=APP_ID
  &redirect_uri=https%3A%2F%2Fapp.example%2Fcb&resource=https%3A%2F%2Fcrossly.net%2Fapi%2Fv1
  &scope=openid%20listings:read%20listings:write%20inventory:write%20orders:read%20orders:write%20webhooks:write%20offline_access
  &state=…&code_challenge=…&code_challenge_method=S256
```

The seller signs in to Crossly if needed and sees Crossly's consent screen: your app, its developer, every scope in plain words, and your revenue-share terms if you take one.

**2. Exchange the code.** A confidential app authenticates with HTTP Basic (`client_secret_basic`); a public app sends only `client_id`:

```bash
curl -X POST https://crossly.net/atlas/oauth2/token -u "$APP_ID:$APP_SECRET"   -d grant_type=authorization_code -d code=$CODE -d code_verifier=$VERIFIER   -d redirect_uri=https://app.example/cb -d resource=https://crossly.net/api/v1
```

The answer is `{ access_token, token_type: "Bearer", expires_in, refresh_token, scope }`. The access token is a JWT (`aud` = `https://crossly.net/api/v1`, `token_use` = `access_token`) that lives 8 hours; send it as `Authorization: Bearer` on `/api/v1`. Refresh with `grant_type=refresh_token` at the same endpoint (the refresh token rotates: keep the new one; a retry with the previous one within 30 seconds returns the same new token, after that it ends the grant). Revoke with `POST https://crossly.net/atlas/oauth2/revoke`. Who the seller is: `GET https://crossly.net/atlas/oauth2/userinfo` with `openid` in your scopes.

**Disconnecting.** When the seller disconnects your app (Settings → API & developers → Connected apps), its tokens stop working at once, its refresh token is revoked and the webhooks it registered for that seller are deleted.

Apps authorised before 2026-11-12 used `https://crossly.net/oauth/authorize` and `https://crossly.net/api/oauth/token`. Those URLs keep working (they hand over to the server above) until 2027-01-15; move to the URLs above. A shopper's app uses the same flow with `buyer:*` scopes: see [Buyer API authentication](https://crossly.net/shop/docs/authentication).

:::hint{style="warning" title="Scopes an app cannot have"}
Thirteen scopes are never grantable to a third-party app (the `THIRD_PARTY_FORBIDDEN_SCOPES` set in the scope registry): `*`, `billing:write`, `team:read`, `team:manage`, `payouts:write`, `funding:write`, `funding:approve`, `apps:read`, `apps:write`, `worlds:stats:read`, `worlds:versions:publish`, `worlds:badges:write` and `worlds:messaging:publish`; and first-party scopes only to Crossly's own clients: the [scope table](https://crossly.net/docs/api-scopes) marks both. `worlds:play`, `worlds:publish` and `worlds:monetize` open to other people only after [app review](https://crossly.net/docs/app-review).
:::

## 401 vs 403

These two error codes mean different things and the API distinguishes them carefully.

**`401 Unauthorized`** means the server could not verify _who_ you are:

```json
{ "error": { "code": "missing_authorization", "message": "Bearer token required. Send `Authorization: Bearer <token>`: a personal access token (crossly_pat_…) or an app access token from https://crossly.net/atlas/oauth2/token." } }
```

```json
{ "error": { "code": "invalid_token", "message": "Token is invalid, expired, or revoked." } }
```

Causes:

- Header missing entirely
- Header value malformed (not `Bearer crossly_pat_...`)
- Token doesn't match any row in the database (you mistyped / mid-rotation)
- Token has `revoked_at` set (you revoked it)
- Token has `expires_at` in the past
- A `test` token on a live account, or a `live` one on a sandbox seller: `credential_environment_mismatch`

A `503` with `atlas_unavailable` means Crossly could not check the token just then. It is not a verdict on the token: retry after a short wait, and don't ask the user for a new one.

**`403 Forbidden`** means the server knows who you are but the PAT lacks the scope this endpoint requires:

```json
{
  "error": {
    "code": "insufficient_scope",
    "message": "This action requires scope listings:write. Your PAT has: inventory:read, listings:read.",
    "required": "listings:write",
    "have": ["inventory:read", "listings:read"]
  }
}
```

The response includes both the missing scope (`error.required`) and what you actually have (`error.have`), so an MCP agent can decide whether to ask the user to mint a wider token.

An OAuth app can also get a `403` for a [review-gated scope](https://crossly.net/docs/app-review) it holds but has not earned yet: `app_not_verified`, `app_not_certified` or `app_revoked`, with the scope in `error.required`.

## Rotation

There's no automatic rotation. To rotate:

1. Mint a new token at the dashboard with the same scopes
2. Roll it out to the consumer (deploy / update secret manager)
3. Once traffic on the old prefix drops to zero (the **last-used** timestamp stops moving), revoke the old one

For environments where you can't briefly run two tokens at once (single-server scripts), revoke immediately and accept the seconds of downtime — verification has a 60-second in-process cache, so a revoked token may still verify for up to a minute. That's the only window where a stale token works after revocation.

## Revocation

UI: hit the trash icon next to the token. API, with a token that holds `accounts:write`:

```bash
curl -X DELETE https://crossly.net/api/v1/pat/9f1c3b7d-4a2e-4901-bdc5-12ab34cd56ef \
  -H "Authorization: Bearer $CROSSLY_PAT"
```

Revoked tokens stay listed (with `revokedAt` set) for audit purposes — they just stop verifying. Crossly auto-busts the in-process verify cache on revocation so the window of acceptance is at most ~1 minute even on cache-warm instances.

## Storing tokens safely

- Use a secret manager (1Password Connect, AWS Secrets Manager, Vault, etc.). Never commit a token to git
- In Node, read from `process.env.CROSSLY_PAT`
- In a browser, never embed a PAT in client JS — use a thin backend proxy
- The `prefix` is safe to log for audit ("PAT a3b1c2d4 issued listing.create"). Never log the secret
- Rotate any PAT you suspect was exposed (Slack paste, screenshare, etc.)

## Related

- [Quickstart](https://crossly.net/docs/api-quickstart)
- [Scopes](https://crossly.net/docs/api-scopes)
- [App review](https://crossly.net/docs/app-review): verification and client certification
- [App directory](https://crossly.net/docs/api-app-directory): your app’s public profile and listing it for sellers and shoppers
- [Sandbox](https://crossly.net/docs/api-app-sandbox)
- [Rate limits](https://crossly.net/docs/api-rate-limits)
- [Errors](https://crossly.net/docs/api-errors)

---

<sub>Source: [https://crossly.net/docs/api-authentication](https://crossly.net/docs/api-authentication). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
