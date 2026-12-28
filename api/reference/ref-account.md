<!-- Synced from https://crossly.net/docs/ref-account.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Account

> Read this page on crossly.net: **[crossly.net/docs/ref-account](https://crossly.net/docs/ref-account)**, the always-current version.

Endpoints in Account.

- [Identity check — authenticated user + PAT scopes + account state.](https://crossly.net/docs/ref-getme) — GET /v1/me
- [Get the currently-pending deletion request, if any.](https://crossly.net/docs/ref-getaccountdeletionstatus) — GET /v1/account/deletion-status
- [What closing the account will and will not do, before you request it.](https://crossly.net/docs/ref-getaccountclosurechecklist) — GET /v1/account/closure-checklist
- [List, search and filter your sign-in sessions.](https://crossly.net/docs/ref-listauthsessions) — GET /v1/auth/sessions
- [Revoke all active browser sessions.](https://crossly.net/docs/ref-deleteauthsession) — DELETE /v1/auth/sessions
- [Which notifications reach you, per event and channel (email, push, in-app).](https://crossly.net/docs/ref-getaccountnotificationpreference) — GET /v1/account/notification-preferences
- [Turn notifications on or off per event and channel (email, push, in-app).](https://crossly.net/docs/ref-updateaccountnotificationpreference) — PUT /v1/account/notification-preferences
- [Set quiet hours and the daily or weekly digest, for you or for one store you work in.](https://crossly.net/docs/ref-updateaccountnotificationpreference2) — PATCH /v1/account/notification-preferences
- [How you sign in (Atlas): linked providers, password, passkeys, two-step.](https://crossly.net/docs/ref-getaccountsigninidentity) — GET /v1/account/sign-in-identity
- [The caller's Crossly One membership status and benefits.](https://crossly.net/docs/ref-getmembership) — GET /v1/membership
- [List third-party OAuth apps with access to this account, each with its publisher (the store that owns it). Optional: q, scope, lastUsed (7d|30d|90d|never|stale), page, pageSize.](https://crossly.net/docs/ref-listconnectedapps) — GET /v1/connected-apps
- [Disconnect a third-party app. Its tokens stop working immediately.](https://crossly.net/docs/ref-deleteconnectedapp) — DELETE /v1/connected-apps/{grantId}
- [Your identity verification: one status for the whole account, read by every feature that needs ID.](https://crossly.net/docs/ref-getaccountidentityverification) — GET /v1/account/identity-verification
- [Start the identity check (photo ID + selfie). Returns a Stripe-hosted URL the person completes.](https://crossly.net/docs/ref-createaccountidentityverificationstart) — POST /v1/account/identity-verification/start
- [Schedule account deletion after a grace period. Requires confirmEmail.](https://crossly.net/docs/ref-createaccountrequestdeletion) — POST /v1/account/request-deletion
- [Confirm again a deletion paused because the account was in use.](https://crossly.net/docs/ref-createaccountreconfirmdeletion) — POST /v1/account/reconfirm-deletion
- [Cancel a pending account deletion.](https://crossly.net/docs/ref-createaccountcanceldeletion) — POST /v1/account/cancel-deletion
- [Revoke every browser auth session for this user.](https://crossly.net/docs/ref-createaccountlogoutall) — POST /v1/account/logout-all
- [Sign out several sessions at once.](https://crossly.net/docs/ref-createauthsessionsignout) — POST /v1/auth/sessions/sign-out
- [Revoke a single browser session by id.](https://crossly.net/docs/ref-deleteauthsessionbysessionid) — DELETE /v1/auth/sessions/{sessionId}

---

<sub>Source: [https://crossly.net/docs/ref-account](https://crossly.net/docs/ref-account). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
