# Crossly Buyer API

The Crossly buyer API: authenticate, search the shop, manage carts, orders and the Vault from your own app or agent.

Live at **[crossly.net/shop/docs](https://crossly.net/shop/docs)**. Every page below links to its live version.

## Get started

- [Introduction to the Buyer API](get-started/introduction.md): The Crossly Buyer API acts on a person's own shopping: cart, orders, wishlists, offers, cases, monitors and more.
- [Quickstart](get-started/quickstart.md): Register an app, get a buyer token through consent, and make your first Buyer API calls.

## Authentication

- [Authentication](authentication/authentication.md): Buyer OAuth tokens: the consent screen, PKCE, token lifetimes, refresh rotation and revocation.
- [Scopes](authentication/scopes.md): Every buyer:* scope, what the shopper reads on the consent screen, and how to choose the narrowest set.

## Working with the API

- [Responses and pagination](working-with-the-api/responses-and-pagination.md): The data envelope, page-based and cursor-based pagination, ETags, and why money is always integer cents.
- [Errors](working-with-the-api/errors.md): The error envelope, stable error codes, and what to do about each HTTP status on the Buyer API.
- [Rate limits](working-with-the-api/rate-limits.md): Per-token read and write quotas on the Buyer API, the X-Quota headers, and how to back off on a 429.
- [Idempotency](working-with-the-api/idempotency.md): Retry Buyer API writes safely with an Idempotency-Key, and why endpoints that spend money require one.

## Purchases on a shopper's behalf

- [Purchases on a shopper's behalf](purchases-on-a-shopper-s-behalf/checkout-controls.md): How unattended checkout works, the buyer:checkout:write scope, and the per-key spending controls that limit it.

## Monitors & webhooks

- [Monitors](monitors-and-webhooks/monitors.md): Watch a search, a price or a restock and get a signed webhook or a poll feed when it matches.
- [Verifying webhook signatures](monitors-and-webhooks/webhook-signatures.md): Check the Crossly-Signature header on monitor deliveries: HMAC-SHA256 over the timestamp and raw body.

## SDK, CLI & MCP

- [TypeScript SDK](sdk-cli-and-mcp/sdk.md): @crossly/buyer-sdk: a typed client for the Buyer API with scope-aware errors and money in cents.
- [Command line (crossly-buyer)](sdk-cli-and-mcp/cli.md): Your Crossly shopping from the terminal: cart, orders, wishlists, offers, the shopping agent and your vault.
- [MCP server for AI agents](sdk-cli-and-mcp/mcp.md): @crossly/buyer-mcp gives an AI agent tools over a shopper's own cart, orders, wishlists, offers and vault.

## API reference

263 pages: see **[API reference](api-reference/README.md)**.
