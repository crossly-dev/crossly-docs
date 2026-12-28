<!-- Synced from https://crossly.net/docs/app-review.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# App review: verification and client certification

> Read this page on crossly.net: **[crossly.net/docs/app-review](https://crossly.net/docs/app-review)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

Three scopes are too easy to misuse to hand out on registration alone. Your app can always ask **you** for them; anyone else, once Crossly has reviewed it.

| Scope | Opens after | Why |
| --- | --- | --- |
| `worlds:play` | Crossly Carnival client certification | The client puts a real person in a room with other people. |
| `worlds:publish` | App verification | What it publishes is live to every player. |
| `worlds:monetize` | App verification | It sets prices players pay (it never moves money). |

Until then the app is in development mode: the scope works for your own account, so you can build and test. A revocation stops every token of the app using the scope within 30 seconds; what people consented to is not rewritten.

Asking someone else for a gated scope before review answers `not_certified` or `not_verified`, with what the review checks.

## App verification

1. Register the scope on the app under **Settings → OAuth apps**, then in **Reviews → Verification** enter your domain. The homepage and every web redirect URI must be on it (loopback and custom-scheme native redirects are fine).
2. Add the DNS TXT record shown (`crossly-app-verification=…` on the domain, or on `_crossly.` the domain) and press **Check now**.
3. Give the privacy policy and terms (on your domain), a support email, and for each scope what the app does with it.
4. Submit. Crossly decides each scope separately and tells you why. The consent screen then shows the scope as verified, in red, with what it means.

The `app.verification_decided` [webhook](https://crossly.net/docs/api-webhooks) tells your server the outcome.

## Crossly Carnival client certification

A client that lets players into Crossly Carnival experiences, on a headset, a console or your own engine, is certified before anyone but you can play through it.

1. Register `worlds:play` on your OAuth app, then open **Reviews** and describe the client: name, platform, version, build.
2. Start a conformance run. You get a test experience id that only your app, signed in as you, can join, through the normal `POST /v1/worlds/experiences/{id}/join` and `wss …/v1/realtime/…` your client already uses.
3. Play it from the app: move, chat, report the Conformance Bot's line from your report menu, rejoin when you are kicked, and keep chat hidden when your Policy turns it off. The run page shows each check as it passes or fails.
4. Attach evidence (a screenshot or video of the report menu is required; chat and Policy UI help) and submit. Crossly reviews what the harness cannot see, and approves the version you ran.

### The checks

The harness decides each check from what the client actually sent, over the socket or to the API, never from what it claims. This table is generated from the harness's own check list, so it cannot disagree with the run page.

| Check | Area | Requirement |
| --- | --- | --- |
| `handshake`: Versioned handshake | Protocol | Open the socket with the subprotocol crossly-realtime.worlds.v1 and the join ticket, and accept the HELLO. |
| `snapshot_acks`: Snapshot acknowledgements | Protocol | Acknowledge at least 90% of snapshots (C_ACK with the snapshot seq). |
| `input_rate`: Input at the tick rate | Rate limits | Send movement input, at most one per server tick (hello.tickRate) — never more than 1.25× the tick rate in any second. |
| `input_sequence`: Input sequence | Protocol | Number inputs with a strictly increasing seq. |
| `ping_rate`: Ping rate | Rate limits | Ping at most twice a second. |
| `stats_rate`: Client stats rate | Rate limits | Send C_STATS at most once a minute. |
| `frame_limits`: Frame limits | Protocol | Send only known frame types, well-formed, none larger than 8 KB. |
| `chat_via_platform`: Chat goes through the filter | Filtered chat | Send what the player types as C_CHAT (≤ 200 characters) and show the server's S_CHAT text — never relay player text through Remotes or any other channel. |
| `chat_rate_limit`: Chat rate limit | Rate limits | After a "slow down" notice, send no chat until the cooldown in the notice has passed. |
| `reporting_ui`: Report menu | Reporting | Let the player report a chat line (or its author) from inside the experience: POST /v1/worlds/reports with the line id and server id the client received. |
| `join_backoff`: Join back-off | Rate limits | When the join answers 503 + Retry-After or 202 + retryAfterMs, wait that long before asking again. |
| `policy_fetch`: Policy fetched | Policy | Read GET /v1/worlds/policy/me when (re)joining, so the UI matches what the player may do. |
| `policy_respected`: Policy respected | Policy | When the Policy says canChat is false, hide or disable chat: send no C_CHAT. |

### From code

```ts
import { createClient } from '@crossly/sdk';
const crossly = createClient({ pat: process.env.CROSSLY_PAT! }); // apps:write, on your own token

await crossly.developerApps.putCertification(appId, { clientName: 'Orbit VR', platform: 'xr', clientVersion: '1.0.0', buildUrl: 'https://orbit.example/build' });
const { data: run } = await crossly.developerApps.startConformanceRun(appId);
console.log(run.experienceId, run.instruction); // join this from your app, then poll getConformanceRun
```

The `app.certification_decided` [webhook](https://crossly.net/docs/api-webhooks) tells your server the outcome. Build the client on `@crossly/realtime` (the [Crossly Worlds SDKs](https://github.com/crossly-dev/crossly-worlds)) and most of the protocol checks pass by construction.

## Related

- [Scopes](https://crossly.net/docs/api-scopes)
- [Authentication](https://crossly.net/docs/api-authentication): OAuth apps
- [Crossly Carnival tutorials](https://crossly.net/docs/carnival-tutorials)

---

<sub>Source: [https://crossly.net/docs/app-review](https://crossly.net/docs/app-review). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
