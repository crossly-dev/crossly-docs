<!-- Synced from https://crossly.net/docs/api-cli.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Command line (crossly)

> Read this page on crossly.net: **[crossly.net/docs/api-cli](https://crossly.net/docs/api-cli)**, the always-current version.

`crossly` has 2,346 commands in 226 groups: one for every tool of the [seller MCP server](https://crossly.net/docs/mcp-agent), plus login, live logs, webhook forwarding and MCP setup. Shoppers' apps have their own, `crossly-buyer`, with 59 commands over the buyer API ([buyer CLI](https://crossly.net/shop/docs/cli)).

:::hint{style="info" title="Not on npm yet"}
`@crossly/cli` is unreleased: the install below answers 404 until the first publish. Build it from [github.com/crossly-dev/crossly-cli](https://github.com/crossly-dev/crossly-cli) to try it now.
:::

```bash
npm i -g @crossly/cli
crossly login
crossly orders list --status pending
crossly api submit_tracking --id <uuid> --carrier usps --tracking-number 9205…   # any tool by its stable name
crossly logs -f                                                                # what Crossly did, live
```

## Two ways to reach the same thing

```bash
crossly orders submit-tracking --id <uuid> --carrier usps --tracking-number 92055
crossly api submit_tracking   --id <uuid> --carrier usps --tracking-number 92055
```

The first is for people. The second uses the registry's own tool names, stable even if a verb is renamed for readability, which is what a script or an agent wants. `crossly api --list --json` prints every tool with its JSON Schema, so an agent can discover the surface without being told about it.

The commands are generated from the same registry the MCP server serves, so help text, flags and validation are read from the tool being run and cannot disagree with it. Add an MCP tool, get a command.

## The commands worth knowing

Most commands are one API call. These are the ones that are not:

```bash
crossly logs -f                              # every platform call, live
crossly logs -f --platform depop --status failure

crossly listings publish <itemId> --to poshmark,depop
# crossposting is async: this WAITS and reports per platform, and exits 1 if any failed or is still pending

crossly orders ship <orderId>                # shows rates, buys nothing
crossly orders ship <orderId> --yes          # buys the cheapest, submits tracking

crossly inventory import items.csv           # validates only
crossly inventory import items.csv --yes     # writes
crossly inventory export items.csv

crossly dev --forward http://localhost:3000/hook
crossly mcp install                          # wire Crossly into Claude or Cursor
```

**`--yes` gates anything that spends money or writes in bulk.** `orders ship` without it prints rates and buys nothing; `inventory import` without it validates and writes nothing.

**`crossly dev` needs no tunnel.** It holds an outbound connection and re-posts each [webhook](https://crossly.net/docs/api-webhooks) event to your machine, so nothing has to be reachable from the internet. `--forward` refuses a non-localhost target unless you set `CROSSLY_DEV_ALLOW_REMOTE=1`, because those payloads carry order totals, buyer names and shipping addresses.

## Sign in

```bash
crossly login             # browser, PKCE, loopback
crossly login --device    # short code: SSH, containers, agent sandboxes
crossly whoami
crossly logout
```

The device flow is chosen automatically when there is no browser to open (`SSH_CONNECTION`, no `DISPLAY`, `CI`). `CROSSLY_PAT` takes precedence over a stored session, so CI uses a token from its own secret store and never picks up a developer's. A `test` token sends every command to the [sandbox](https://crossly.net/docs/api-sandbox).

The stored session is a mode-0600 file at `~/.crossly/auth.json`, not the OS keychain (a native keychain module is the most common reason a global `npm i -g` fails). On a shared machine, prefer `CROSSLY_PAT` from your own secret manager.

## For scripts and agents

- `--json` everywhere; `--ndjson` on lists for streaming.
- Errors go to **stderr** as `{error:{code,message,correlationId}}` when `--json` is set, so a caller parses one shape whether or not it worked.
- `--dry-run` validates and shows what would be sent, without a request.
- `--idempotency-key <key>` on writes: the server replays the first response for 24 hours.
- Unknown flags are an **error**, never ignored: a mistyped filter silently dropped would return a wrong answer that looks like a right one.

| Exit code | Meaning |
| --- | --- |
| `0` | ok |
| `1` | the request failed |
| `2` | usage: nothing was sent |
| `4` | not signed in: `crossly login` |
| `5` | the token lacks the scope: sign in again, or mint a token with it |

Output is a table when stdout is a terminal and JSON when piped. stdout is only ever the result; progress and warnings go to stderr, so `| jq` always works. `CROSSLY_NO_BANNER=1` turns off the welcome animation that bare `crossly` shows.

## Related

- [SDKs, MCP & CLI](https://crossly.net/docs/api-sdks)
- [MCP servers](https://crossly.net/docs/mcp-agent)
- [Webhooks](https://crossly.net/docs/api-webhooks)

---

<sub>Source: [https://crossly.net/docs/api-cli](https://crossly.net/docs/api-cli). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
