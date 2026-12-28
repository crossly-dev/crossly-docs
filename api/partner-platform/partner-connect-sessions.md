<!-- Synced from https://crossly.net/docs/partner-connect-sessions.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Connect sessions

> Read this page on crossly.net: **[crossly.net/docs/partner-connect-sessions](https://crossly.net/docs/partner-connect-sessions)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

A connect session is **one attempt** by one seller to connect one marketplace account. Your server creates it with the partner key; your app opens it with a [Connect SDK](https://crossly.net/docs/partner-connect-sdks); Crossly verifies the result server-side and tells you through a webhook.

## Create

```
POST /v1/partner/sellers/:id/connect-sessions        scope connect:write
{ "platform": "poshmark", "accountId"?: "<uuid>", "newAccount"?: false }
```

- `platform`: a Crossly platform id (`poshmark`, `mercari`, `depop`, `vinted`, `ebay`, …).
- `accountId`: reconnect this existing account (after `connection.needs_reauth` or `connection.parked`).
- `newAccount: true`: add another account on the same marketplace, a new slot within your [limits](https://crossly.net/docs/partner-limits).

Creating a session leases the seller's proxy if they do not hold one yet. That is the only moment a proxy is leased.

```json
{
  "data": {
    "id": "6f0c…",
    "platform": "poshmark",
    "accountId": "c1a9…",
    "status": "open",
    "expiresAt": "2026-12-02T18:15:00.000Z",
    "login": {
      "url": "https://poshmark.com/login",
      "cookieDomains": ["poshmark.com"],
      "loggedInMatchers": ["!login", "poshmark\\.com/(feed|closet)"]
    },
    "relay": {
      "host": "<relay host>", "port": 443, "scheme": "https",
      "username": "crossly", "password": "<sealed relay token>",
      "hosts": ["poshmark.com", "*.poshmark.com"],
      "expiresAt": "2026-12-02T18:15:00.000Z"
    },
    "oauth": null,
    "uploadToken": "<shown once>"
  }
}
```

For OAuth marketplaces `login` and `relay` are `null` and `oauth.authorizeUrl` is set: open it in an auth session or the system browser; Crossly receives the callback itself.

## Hand it to the app, never your key

Send the whole object to your app. The app needs nothing else: the SDK applies `relay` as the WebView's proxy for `relay.hosts` only, opens `login.url`, detects sign-in with `loggedInMatchers`, reads the cookies for `cookieDomains` and uploads them. Treat the object as a secret: do not log it.

The `uploadToken` authorizes the two calls the app makes, as `Authorization: Bearer <uploadToken>`:

| Call | Use |
| --- | --- |
| `POST /v1/partner/connect-sessions/:id/cookies` | The signed-in session: `{ cookies: [{ name, value, domain, path?, expires? (epoch ms), httpOnly?, secure?, sameSite? }], userAgent, platformUser? }`. **Single use**, within 15 minutes. |
| `POST /v1/partner/connect-sessions/:id/relay` | A fresh relay route when the current one nears expiry. Reusable while the session is open. |

The SDKs make both calls for you. Create a **new** session for every attempt: one whose upload token was used or expired cannot be reopened (`connect_session_closed`, `connect_session_expired`).

## Statuses

| `status` | Meaning |
| --- | --- |
| `open` | Created; waiting for the app. |
| `uploaded` | The app handed the session over; Crossly is verifying it from the seller's proxy. |
| `active` | Verified. The account is connected; `connection.active` was sent. |
| `failed` | Verification failed (`failure` says why); `connection.failed` was sent. |
| `expired` | Nothing was uploaded before `expiresAt`. |

`GET /v1/partner/connect-sessions/:id` answers the current status. The SDK's "connected" result means only that the hand-over succeeded; `active` is the final word.

## Errors you should handle

| Code | When |
| --- | --- |
| `seller_cap_reached` | Your partner holds as many proxied sellers as its cap allows. |
| `account_cap_reached` | The seller has no free account slot for `newAccount`. |
| `proxy_unavailable` | No proxy could be leased in the seller's region right now; retry later. |
| `platform_not_supported` | That platform cannot be connected this way. |
| `seller_suspended` / `partner_suspended` | The seller or your partner is suspended. |
| `connect_session_busy` | An upload for this session is already running. |
| `relay_unavailable` | The relay could not issue a route; the SDK blocks the login. |

## No proxy, no login

The SDKs never open a cookie-marketplace login without the relay applied, and there is no option to. Devices that cannot proxy (iOS older than 17, Android WebViews without proxy override, Expo Go) get a `blocked` result before any page loads; offer your [white-label extension](https://crossly.net/docs/partner-extension) on desktop instead.

## Parked accounts

An account whose seller made no successful marketplace call for 30 days is **parked**: its proxy returns to the pool, the account becomes `needs_reauth` and you receive `connection.parked`. Reconnect it with a new session and its `accountId`.

---

<sub>Source: [https://crossly.net/docs/partner-connect-sessions](https://crossly.net/docs/partner-connect-sessions). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
