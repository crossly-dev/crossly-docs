<!-- Synced from https://crossly.net/docs/api-app-health.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your app's health

> Read this page on crossly.net: **[crossly.net/docs/api-app-health](https://crossly.net/docs/api-app-health)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

Every OAuth app has a **Health** tab in Settings → API & developers → Your OAuth apps → your app. It shows the API calls your app made as Crossly saw them, so you can tell a bug in your client from a seller's account problem before your users tell you. The same data is one call away:

```bash
curl https://crossly.net/api/v1/developer/apps/{appId}/health -H "Authorization: Bearer $CROSSLY_PAT"
```

SDK: `crossly.developerApps.health(appId)`. MCP: `get_app_health`. CLI: `crossly open-platform app-health`. Scope `apps:read`, with your own token (an app's token can never read it).

## What it shows

- **Requests by status class** (2xx, 3xx, 4xx, 5xx) for the last 24 hours and 7 days, the share that failed, and how many were rate limited (429) or hit a seller's plan limit (402).
- **Top error codes** over 7 days: each code's count, its HTTP status, when it last happened, a sample route, how many installs hit it, the latest message, and what to do about it.
- **Retry storm**: one error code on one route, repeated steadily for the last hour (at least 120 failures, in at least 10 of the hour's twelve 5-minute windows), or Crossly already answering `retry_storm`. A storm almost always means a client retrying a call that cannot succeed: a 402/403 for a plan limit or a scope, a 400 for a bad body.
- **The last 50 failed requests**: time, route, status and error code.

The numbers count **write requests** (POST, PUT, PATCH, DELETE). Read requests are not recorded one by one, so they are not in these numbers.

## What you can see of other sellers' requests

Your app acts for many sellers. You see everything about your app and nothing that belongs to a seller:

|  | Requests made with your own account | Other sellers' requests |
| --- | --- | --- |
| Counts, error codes, routes, status, time | yes | yes |
| How many installs an error hit | a count | a count, never who |
| Error message | verbatim | only a template several sellers got word for word, with numbers, quoted text, emails, links and ids removed |
| Correlation id | yes | no |
| Request or response bodies, seller ids, emails, IPs | never | never |

To see the full message and correlation id for a failure, reproduce it with your own account (or a [sandbox seller](https://crossly.net/docs/api-app-sandbox)) and quote the correlation id to support.

## Retry storm emails

When your app starts a retry storm, the app's owner gets a notification and an email naming the code, the route and the count, with a link to the Health tab. At most one per app per day. An app that never storms is never emailed. Turn it off in Settings → Notifications ("Developer app problems").

---

<sub>Source: [https://crossly.net/docs/api-app-health](https://crossly.net/docs/api-app-health). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
