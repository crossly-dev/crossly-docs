<!-- Synced from https://crossly.net/docs/ref-accounts.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Accounts

> Read this page on crossly.net: **[crossly.net/docs/ref-accounts](https://crossly.net/docs/ref-accounts)**, the always-current version.

Endpoints in Accounts.

- [List your connected platform accounts.](https://crossly.net/docs/ref-listaccounts) — GET /v1/accounts
- [Connect a new platform account (kicks off OAuth or extension handshake).](https://crossly.net/docs/ref-createaccount) — POST /v1/accounts
- [List OAuth-connected API platforms, each flagged with whether this store (X-Storefront-Id) uses it.](https://crossly.net/docs/ref-listconnections) — GET /v1/connections
- [Each marketplace account with its expiry forecast and what depends on it (automations, detection rules, listings at risk).](https://crossly.net/docs/ref-listconnectionhealth) — GET /v1/connections/health
- [Check if the browser extension is online.](https://crossly.net/docs/ref-getconnectionextensiononline) — GET /v1/connections/extension-online
- [eBay free-tier + Etsy fees aggregate.](https://crossly.net/docs/ref-getplatformlimit) — GET /v1/platforms/limits
- [List marketplaces with their availability (connect, own_app, coming_soon) and capability chips.](https://crossly.net/docs/ref-listplatforms) — GET /v1/platforms
- [Get one platform account's order-history import window (how far back its past sales and active listings import): days null = All time, 0 = None, N = the last N days; chosen=false = never chosen.](https://crossly.net/docs/ref-getchannelaccounthistoryimport) — GET /v1/channel-accounts/{accountId}/history-import
- [Set one platform account's order-history import window (how far back its past sales and active listings import). Runs the one-time backfill now when the account has not had it yet.](https://crossly.net/docs/ref-updatechannelaccounthistoryimport) — PUT /v1/channel-accounts/{accountId}/history-import
- [Disconnect a platform account.](https://crossly.net/docs/ref-deleteaccount) — DELETE /v1/accounts/{id}
- [Revive or initiate connection for a cookie platform.](https://crossly.net/docs/ref-createplatformaccountconnect) — POST /v1/platform-accounts/{platform}/connect
- [Disconnect every account of a platform (archives the rows and deletes their stored sessions).](https://crossly.net/docs/ref-createplatformaccountdisconnect) — POST /v1/platform-accounts/{platform}/disconnect
- [Run on-demand healthchecks across cookie accounts.](https://crossly.net/docs/ref-createplatformaccountrefreshstatus) — POST /v1/platform-accounts/refresh-status
- [Set how far back to backfill order history + active listings for a platform account (or every pending account of the platform), and run it now.](https://crossly.net/docs/ref-createplatformaccounthistoryimport) — POST /v1/platform-accounts/{platform}/history-import
- [Disconnect a specific OAuth connection by id.](https://crossly.net/docs/ref-deleteconnectionbyid) — DELETE /v1/connections/by-id/{id}
- [Update per-platform connection preferences.](https://crossly.net/docs/ref-updateplatformpreference) — PATCH /v1/platforms/{platform}/preferences
- [Return the OAuth authorize URL for an API-track platform.](https://crossly.net/docs/ref-getoauthinit) — GET /v1/oauth/{platform}/init
- [List the marketplaces you can connect with your own developer app, and what you've saved.](https://crossly.net/docs/ref-listconnectionownapps) — GET /v1/connections/own-apps
- [Save your own developer app for a marketplace (client id, secret and any required parameters).](https://crossly.net/docs/ref-updateconnectionownapp) — PUT /v1/connections/own-apps/{platform}
- [Remove your own developer app for a marketplace; the connections it authorized are switched off.](https://crossly.net/docs/ref-deleteconnectionownapp) — DELETE /v1/connections/own-apps/{platform}
- [List email connections (mailboxes Crossly reads marketplace email from).](https://crossly.net/docs/ref-listconnectionemail) — GET /v1/connections/email
- [One email connection: health, last scan, the marketplaces it watches and its 7-day counts.](https://crossly.net/docs/ref-getconnectionemail) — GET /v1/connections/email/{id}
- [Disconnect an email connection.](https://crossly.net/docs/ref-deleteconnectionemail) — DELETE /v1/connections/email/{id}
- [Change an email connection: label, watchedPlatforms (null = every marketplace), isActive (false pauses it), or an IMAP server / username / password (the sign-in is verified first).](https://crossly.net/docs/ref-updateconnectionemail) — PATCH /v1/connections/email/{id}
- [An email connection's inbox: the marketplace emails Crossly picked up from it and what it did with each, newest first. Filter by platform, type, matched/unmatched and date; page with next_cursor.](https://crossly.net/docs/ref-listconnectionemailemails) — GET /v1/connections/email/{id}/emails
- [Disconnect an email connection.](https://crossly.net/docs/ref-deleteconnectionemailimap) — DELETE /v1/connections/email/imap/{id}
- [Change an email connection: label, watchedPlatforms (null = every marketplace), isActive (false pauses it), or an IMAP server / username / password (the sign-in is verified first).](https://crossly.net/docs/ref-updateconnectionemailimap) — PATCH /v1/connections/email/imap/{id}
- [Check an email connection now: sign in to it live (IMAP login, or a working Gmail / Outlook token) and, when that works and it is not paused, scan it straight away. data.ok false carries a plain reason.](https://crossly.net/docs/ref-createconnectionemailcheck) — POST /v1/connections/email/{id}/check
- [Add an IMAP mailbox. The sign-in is verified before it is saved; most providers need an app password. watchedPlatforms picks the marketplaces it is read for (null = all).](https://crossly.net/docs/ref-createconnectionemailimap) — POST /v1/connections/email/imap
- [Check IMAP credentials without saving them. A failure is a 400 with a plain reason.](https://crossly.net/docs/ref-createconnectionemailimaptest) — POST /v1/connections/email/imap/test
- [Connect CardNexus with a personal API key (validated live before it is stored).](https://crossly.net/docs/ref-createconnectioncardnexusapikey) — POST /v1/connections/cardnexus/api-key
- [Your stores and which marketplace accounts each may use (its default per platform, and the store each account was connected from).](https://crossly.net/docs/ref-getconnectionstore) — GET /v1/connections/stores
- [Let this store (X-Storefront-Id) use one of your marketplace accounts.](https://crossly.net/docs/ref-createconnectionstoreattach) — POST /v1/connections/stores/attach
- [Stop this store using a marketplace account. The account stays connected for your other stores.](https://crossly.net/docs/ref-createconnectionstoredetach) — POST /v1/connections/stores/detach
- [Let several of your stores use a marketplace account at once.](https://crossly.net/docs/ref-createconnectionstorecopy) — POST /v1/connections/stores/copy
- [One of a marketplace account's settings panels: every field's saved value, else its default.](https://crossly.net/docs/ref-getconnectionsetting) — GET /v1/connections/{accountId}/settings/{panelId}
- [Change some fields of a marketplace account's settings panel (null puts a field back to its default).](https://crossly.net/docs/ref-updateconnectionsetting) — PATCH /v1/connections/{accountId}/settings/{panelId}
- [Run a settings panel's action (sync_business_policies: import the eBay account's business policies as Crossly policies).](https://crossly.net/docs/ref-createconnectionsettingaction) — POST /v1/connections/{accountId}/settings/{panelId}/actions/{actionId}
- [Whether an eBay account uses Business Policies (off, turning_on, on), and the publishes waiting for them.](https://crossly.net/docs/ref-getconnectionebaybusinesspolicy) — GET /v1/connections/{accountId}/ebay-business-policies
- [Turn on eBay Business Policies for an eBay account: opts it in (eBay can take up to 24 h), then Crossly sets up shipping, return and payment policies and publishes the listings that were waiting. Already on: no change.](https://crossly.net/docs/ref-createconnectionebaybusinesspolicyturnon) — POST /v1/connections/{accountId}/ebay-business-policies/turn-on
- [List eBay and Etsy accounts with whether Crossly manages their policies.](https://crossly.net/docs/ref-listconnectionpolicymanagement) — GET /v1/connections/policy-management
- [Turn Crossly policy management on or off for one eBay or Etsy account.](https://crossly.net/docs/ref-updateconnectionpolicymanagement) — PUT /v1/connections/policy-management/{connectionId}
- [List the live options a marketplace policy field offers (e.g. Allegro delivery methods).](https://crossly.net/docs/ref-getconnectionpolicymanagementoption) — GET /v1/connections/policy-management/{connectionId}/options/{source}
- [Connect Lightspeed X-Series with a personal token (Setup → Personal tokens, Plus plan) and the store prefix.](https://crossly.net/docs/ref-createconnectionlightspeedxtoken) — POST /v1/connections/lightspeed_x/token

---

<sub>Source: [https://crossly.net/docs/ref-accounts](https://crossly.net/docs/ref-accounts). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
