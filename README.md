<p align="center">
  <a href="https://crossly.net"><img src="https://crossly.net/logo.png" alt="Crossly" height="64"></a>
</p>

<h1 align="center">Crossly documentation</h1>

<p align="center">The guides and API docs for Crossly, the multi-marketplace platform for resellers and shoppers, as plain Markdown you can read, search, clone, diff and feed to an AI tool.</p>

<p align="center">
  <a href="https://crossly.net"><img src="https://raw.githubusercontent.com/crossly-dev/.github/main/badges/crossly-api.svg" alt="crossly api" height="28"></a><br>
  <a href="https://github.com/crossly-dev/crossly-docs/actions/workflows/sync.yml"><img src="https://github.com/crossly-dev/crossly-docs/actions/workflows/sync.yml/badge.svg" alt="sync" height="20"></a> <a href="https://github.com/crossly-dev/crossly-docs/blob/main/LICENSE"><img src="https://img.shields.io/github/license/crossly-dev/crossly-docs" alt="License" height="20"></a>
</p>

<p align="center">
  <a href="https://crossly.net/docs">Docs</a> ·
  <a href="https://crossly.net/guides">Guide</a> ·
  <a href="https://crossly.net/register">Free account</a> ·
  <a href="https://github.com/crossly-dev">All Crossly repos</a>
</p>

## Quick start

```bash
git clone https://github.com/crossly-dev/crossly-docs
grep -ril "webhook" api/
```

Or read it on **[crossly.net/docs](https://crossly.net/docs)**, where search, navigation and the interactive API reference live.

<p align="center">
  <a href="https://crossly.net/register">Create a free account</a> ·
  <a href="https://crossly.net/guides">Seller guides</a> ·
  <a href="https://crossly.net/docs">API docs</a> ·
  <a href="https://crossly.net/shop/docs">Buyer API docs</a> ·
  <a href="https://crossly.net/shop/help">Shopper help</a> ·
  <a href="https://crossly.net/openapi/seller.json">OpenAPI</a> ·
  <a href="https://github.com/crossly-dev">SDKs &amp; tools</a> ·
  <a href="https://crossly.net/status">Status</a>
</p>

| | What's in it | Pages | Live |
|---|---|---|---|
| [**Seller guides**](guides/README.md) | Step-by-step guides for selling with Crossly: connect marketplaces, crosspost, auto-delist, ship orders and automate the busywork. | 120 | [crossly.net/guides](https://crossly.net/guides) |
| [**API docs**](api/README.md) | Crossly REST API docs: authentication, rate limits, webhooks, the TypeScript SDK and the full seller and buyer API reference. | 1055 | [crossly.net/docs](https://crossly.net/docs) |
| [**Buyer API docs**](shop-docs/README.md) | The Crossly buyer API: authenticate, search the shop, manage carts, orders and the Vault from your own app or agent. | 277 | [crossly.net/shop/docs](https://crossly.net/shop/docs) |
| [**Shopper help**](shop-help/README.md) | Help with buying on Crossly: your account, orders, shipping, returns, payments, buyer protection, the Vault and live shopping. | 24 | [crossly.net/shop/help](https://crossly.net/shop/help) |

This repository is the same content as files, for when you would rather `grep` than browse.

## For AI tools

Each space publishes an [llms.txt](https://llmstxt.org) index, copied here as `<space>/llms.txt`, and a single-file
version on the site: [guides](https://crossly.net/guides/llms-full.txt), [API](https://crossly.net/docs/llms-full.txt),
[buyer API](https://crossly.net/shop/docs/llms-full.txt), [shopper help](https://crossly.net/shop/help/llms-full.txt).
Any page is also available as Markdown at its URL plus `.md`, for example
[crossly.net/docs/api-webhooks.md](https://crossly.net/docs/api-webhooks.md).

## How this repository stays current

[`sync`](.github/workflows/sync.yml) runs on this repository's own GitHub runner every six hours (and whenever a
Crossly release asks it to): it reads each space's `llms.txt` and `llms-full.txt` and commits the difference, so
the history here is a change log of the docs. Pages removed from the site are removed here.

## Found a mistake?

[Open an issue](https://github.com/crossly-dev/crossly-docs/issues/new/choose) with the page and what's wrong. Pull
requests can't be merged, because the next sync would overwrite them, but they're a fine way to show the fix: we
apply it at the source and it comes back here. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Related

- [crossly-openapi](https://github.com/crossly-dev/crossly-openapi): the OpenAPI specs, versioned daily
- [SDKs in 12 languages](https://crossly.net/docs/api-sdks), the [CLI](https://github.com/crossly-dev/crossly-cli) and [MCP servers](https://github.com/crossly-dev/crossly-mcp)
- [crossly-postman](https://github.com/crossly-dev/crossly-postman): Postman collections for both APIs

## License

The documentation is licensed under [CC BY 4.0](LICENSE): reuse it with a link back to the page on crossly.net. The
sync script is [MIT](LICENSE-CODE). "Crossly" and the Crossly logo are trademarks and aren't covered by either license.

---

<p align="center">
  <a href="https://crossly.net"><img src="https://raw.githubusercontent.com/crossly-dev/.github/main/badges/crossly.svg" alt="Crossly"></a>
</p>
<p align="center">
  <b>Crossly</b>: list once, sell everywhere.<br>
  <a href="https://crossly.net">Website</a> · <a href="https://crossly.net/docs">API docs</a> · <a href="https://github.com/crossly-dev/crossly-sdk">SDK</a> · <a href="https://github.com/crossly-dev/crossly-cli">CLI</a> · <a href="https://github.com/crossly-dev/crossly-mcp">MCP</a> · <a href="https://github.com/crossly-dev">All repos</a>
</p>
