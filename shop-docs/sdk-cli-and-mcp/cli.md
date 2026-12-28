<!-- Synced from https://crossly.net/shop/docs/cli.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Command line (crossly-buyer)

> Read this page on crossly.net: **[crossly.net/shop/docs/cli](https://crossly.net/shop/docs/cli)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

`@crossly/buyer-cli` installs the `crossly-buyer` command: your own Crossly shopping from a terminal, a script or CI.

```bash
npm i -g @crossly/buyer-cli
crossly-buyer login --token $CROSSLY_BUYER_TOKEN   # a buyer OAuth access token from Atlas
crossly-buyer cart get
```

## Two binaries, because two APIs

`crossly` (from `@crossly/cli`) manages a seller's store. `crossly-buyer` manages a person's own shopping. They take different credentials, so they are different programs rather than one with a `--buyer` flag. If only a seller `CROSSLY_PAT` is set, `crossly-buyer` tells you so and points you to the other tool.

## Commands

```
profile    get
orders     list
cashback   list
cart       get  add  remove  quote
wishlists  list  items  create  add
activity   report  list  preferences
offers     make
agent      list  start  get  delete  say  react  act
vault      worth  holdings  history  watchlist  exits  exit  indexes  index
```

Every command takes `--help`, and `--help` never touches the network or needs a token.

```bash
crossly-buyer offers make --help
crossly-buyer offers make --listingSlug vintage-levis-501 --amountCents 4500
```

## Signing in

```bash
crossly-buyer login --token <access token>   # stored with 0600 permissions at ~/.crossly/buyer-auth.json
crossly-buyer whoami
crossly-buyer logout
```

`login` takes a buyer OAuth access token (the JWT Crossly's authorization server, Atlas, issues for `buyer:*` scopes: see [Authentication](https://crossly.net/shop/docs/authentication)); it does not run a browser sign-in itself. `CROSSLY_BUYER_TOKEN` in the environment takes precedence over the stored file, so CI needs no file and a shell can override a stale token without logging out. The buyer CLI keeps its token in its own file, separate from the seller CLI's, so the two never overwrite each other. A seller PAT is refused at `login`, not at first use.

## For scripts and agents

- `--json` on everything, byte-for-byte what the API returned.
- `--ndjson` on lists, one object per line.
- `--dry-run` prints what would be sent and sends nothing.

In table output, columns ending in `Cents` render as money (`$45.00`). `--json` leaves the integers alone, so `jq` pipelines see exactly what the API sent.

## Exit codes

| Code | Meaning | What to do |
| --- | --- | --- |
| `0` | OK |  |
| `1` | The API said no, or the network failed | Read the message |
| `2` | You typed something wrong; nothing was sent | Fix the command |
| `4` | Not authenticated | `crossly-buyer login` |
| `5` | Authenticated, but missing a scope | Re-consent, not re-login |

Code `5` exists because "your token expired" and "you were never granted this scope" need different fixes.

## Nothing here spends money

`cart quote` prices a basket and `offers make` proposes a number. No command completes a purchase; paying happens on Crossly, with you present.

---

<sub>Source: [https://crossly.net/shop/docs/cli](https://crossly.net/shop/docs/cli). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
