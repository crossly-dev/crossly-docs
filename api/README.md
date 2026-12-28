# Crossly API

Crossly REST API docs: authentication, rate limits, webhooks, the TypeScript SDK and the full seller and buyer API reference.

Live at **[crossly.net/docs](https://crossly.net/docs)**. Every page below links to its live version.

## Get started

- [API quickstart](get-started/api-quickstart.md): Your first authenticated call to the Crossly REST API in under a minute.
- [Sandbox](get-started/api-app-sandbox.md): Test against sandbox sellers on crossly.net/api: test tokens, sandbox app credentials, seeded stores, simulated marketplaces, and simulated orders, cancellations, refunds and stock changes that fire real webhooks. Nothing reaches a real seller, buyer, marketplace or card.

## Authentication

- [Authentication](authentication/api-authentication.md): Personal access tokens, OAuth apps, publishable keys and webhook secrets: live and test credentials, rotation, and the difference between 401 and 403.
- [Scopes](authentication/api-scopes.md): Every scope a Crossly token or OAuth app can hold, what it grants, and which ones a third-party app may ask for. Generated from the registry the API checks.
- [App review: verification and client certification](authentication/app-review.md): How a third-party app earns the review-gated scopes: app verification for worlds:publish and worlds:monetize, and Crossly Carnival client certification for worlds:play.
- [Listing your app in the Crossly app directory](authentication/api-app-directory.md): Put your OAuth app in front of Crossly sellers and shoppers: which directory it lists in, the profile you design (banner, icon, screenshots, description, docs links, pricing), the Listed publicly switch and when it needs review, what people see before they install, and the API, SDK and MCP calls that do the same.

## Working with the API

- [Managing orders as a channel app](working-with-the-api/api-channel-orders.md): Connect a seller tool (AutoDS-style) to a Crossly account over OAuth and run its orders: read, ship, cancel, refund, and answer buyers — with the scopes, money rules and webhooks that make it safe.
- [Rate limits](working-with-the-api/api-rate-limits.md): Per-minute quotas per token and per app-and-seller, the quota headers, and how to handle 429s without backing off the wrong way.
- [Your app's health](working-with-the-api/api-app-health.md): Request counts, top error codes, retry storms and your app's failed requests, in Settings and over the API, and exactly what you can see of other sellers' requests.
- [Pagination](working-with-the-api/api-pagination.md): How list endpoints paginate, default page sizes, max limits, and how to walk an entire collection.
- [Errors and idempotency](working-with-the-api/api-errors.md): Error envelope, status code semantics, common error codes, and the Idempotency-Key header for safe retries.
- [Creating listings as a channel app](working-with-the-api/api-channel-listings.md): For tools that treat Crossly as a sales channel (AutoDS-style product pushers): connect over OAuth, pick a category, fill item specifics, attach policies, and push products in bulk without duplicates.
- [Reference data](working-with-the-api/api-reference-data.md): Crossly's canonical category tree and brand index — useful for building listing forms against the same taxonomy the dashboard uses.
- [The Crossly graph](working-with-the-api/api-graph.md): How listings, items, storefronts, orders, the market catalogue, cards, worlds and wallets reference each other in the API, derived from the OpenAPI schemas.
- [API changelog](working-with-the-api/api-changelog.md): Every addition, change, deprecation and removal in the Crossly seller and buyer APIs, generated from the OpenAPI specs at each release.

## Webhooks

- [Webhooks](webhooks/api-webhooks.md): Subscribe to events, verify HMAC signatures, handle retries, and every event payload Crossly emits.

## SDKs, MCP & CLI

- [SDKs, MCP & CLI](sdks-mcp-and-cli/api-sdks.md): Every way to call Crossly from code: the TypeScript SDKs, generated SDKs in every major language, the MCP servers for AI agents, the CLI and the embed.
- [TypeScript SDK](sdks-mcp-and-cli/api-sdk.md): Install, configure, and use the official @crossly/sdk client — error handling, idempotency, retries, types.
- [MCP servers](sdks-mcp-and-cli/mcp-agent.md): Connect Claude Desktop, Cursor or any MCP client to Crossly: the seller and buyer MCP servers, set-up, what an agent can do, and the confirm step for destructive actions.
- [Command line (crossly)](sdks-mcp-and-cli/api-cli.md): Crossly from the terminal: one command for every MCP tool, browser or device login, live logs, webhook forwarding without a tunnel, and output built for scripts and agents.

## Resources

- [Inventory](resources/api-inventory.md): Reference for /v1/inventory — list, get, create, update, archive, restore, the per-item activity log, plus every bulk, label, unit and stock-insight endpoint.
- [Listings](resources/api-listings.md): Crosspost, edit, and delist across every connected marketplace, plus how to poll the resulting platform jobs.
- [App-managed listings](resources/api-app-managed-listings.md): Link listings your app already runs on a marketplace into Crossly: direct vs relayed channels, the inbound events contract, commands, webhooks, unlinking, the Crossly Shop-only fee and every error code.
- [Orders](resources/api-orders.md): Read orders, submit tracking, issue refunds, and understand the order ↔ sale relationship.
- [Sales](resources/api-sales.md): Read-only sale records — the immutable accounting log of what sold, when, where, and for how much.
- [Returns](resources/api-returns.md): Initiate, update, and close a physical-return workflow — including restocking back into inventory.
- [Automation](resources/api-automation.md): CRUD on automation rules — the trigger / condition / action schema, the live catalog, and config examples.
- [Customers](resources/api-customers.md): Aggregated buyer records — total orders, total spend, platforms, recent order history — plus private notes, profile refresh, blocklist and CSV export.
- [Analytics](resources/api-analytics.md): Headline KPIs, per-platform breakdowns, time series, the analytics pages, goals and experiments, mileage, and the Schedule C export.
- [Inbox](resources/api-inbox.md): List conversations, read messages, reply, and respond to buyer offers across every connected marketplace.
- [Accounts and connections](resources/api-accounts.md): Add, list, and remove cookie-platform accounts and OAuth API connections, plus the Stripe overage flow.
- [Imports](resources/api-imports.md): Bulk-pull every existing listing from a connected marketplace into Crossly's inventory in one job.
- [Description templates](resources/api-templates.md): CRUD on the seller's saved listing and description templates, bulk apply, sharing, plus the {token} substitution syntax.
- [AI helpers](resources/api-ai.md): Rewrite listing copy, generate a listing from photos, read a sourcing receipt, categorize from a photo, draft store copy, and bring your own AI key.
- [Crossly World](resources/api-world.md): Find items on shelves across the world, read your rooms' numbers, run your crew and message friends — /v1/world/* with the SDK and MCP.
- [Vault price widgets](resources/api-vault-price-widgets.md): Embed live vault prices or a Crossly index level on your own site: make, preview, change and delete widgets with /v1/vault-markets/price-widgets, the SDK and MCP.

## Creator platform

- [The Crossly creator platform](creator-platform/creator-platform.md): Make wearables, decor, card sets and games, sell them through the marketplace that sells sneakers and slabs, and reach every player on the web, the phone apps and the native client.
- [Items & decor](creator-platform/creator-items.md): Interactive objects and decor designs for Crossly World homes and boutiques, built on crossly.net or from your own tools through the creator API, sold through ops review.
- [Bring your own card game](creator-platform/creator-card-games.md): Cards, art and rules on the engine that runs Crossly's own games: matches, deck builder, boosters and the shelf, then COSM sales, NFT mints and print runs.
- [Build a game for Crossly World](creator-platform/world-build-games.md): Make a 3D game people play in Crossly World: npx @crossly/world-kit init, play it locally with dev, check it with validate, and publish it for review.
- [Classic game packages: the spec](creator-platform/world-game-packages.md): The full spec for Classic games: the package layout, game.json, the MML sandbox, budgets, review and versioning. Mini-games that run in Crossly World on the web and the native app.
- [Crossly Carnival tutorials](creator-platform/carnival-tutorials.md): One walkthrough per Crossly Carnival template, from New game to a published game, in Carnival Studio or from code with the CLI and the API.
- [Creator Rewards](creator-platform/creator-rewards.md): The Creator Rewards formula, changes scheduled 90 days ahead, and every month reconciled to the cent against the creator ledger.
- [Make your NFTs and COSM items do things](creator-platform/world-nft-capabilities.md): Declare what a collection's tokens (or a COSM design's copies) do in Crossly World: wearables, displays, furniture, themes, emotes, pets, portals, gates, quests, game passes and shop perks.
- [Skill contests](creator-platform/world-contests.md): Run a skill contest on a game in your place: free, sponsored or paid entry, prizes by place in CBX, COSM, design editions, items or pins.
- [Carnival game API keys](creator-platform/carnival-game-api-keys.md): Keys scoped to one Crossly Carnival game: read its stats, publish versions from CI, manage its badges and message its live servers. Shown once, hashed at rest, revocable.
- [Creator Studio from code](creator-platform/creator-studio.md): Make and sell items, decor, interactive objects and card sets from your own tools: a token with creator scopes, the world-kit CLI, template uploads, the SDK, the v1 API, MCP and webhooks.

## Partner platform

- [Partner platform overview](partner-platform/partner-overview.md): Run Crossly's crosslisting under your own brand: managed sellers, proxied marketplace connections from your app, signed webhooks and per-seller tokens.
- [Partner quickstart](partner-platform/partner-quickstart.md): From a partner key to a connected marketplace account: create a managed seller, open a connect session, hand it to the Connect SDK, then act for the seller.
- [Connect sessions](partner-platform/partner-connect-sessions.md): How a managed seller signs in to a marketplace through their own proxy: the ConnectSession object, upload tokens, relay renewal, statuses and failures.
- [Partner webhooks](partner-platform/partner-webhooks.md): The events Crossly posts about your managed sellers, the payload, retries, and how to verify the Crossly-Signature header.
- [Seller tokens](partner-platform/partner-seller-tokens.md): Act for one managed seller on the Crossly seller API with a 15-minute, scoped token minted from your partner key.
- [Connect SDKs](partner-platform/partner-connect-sdks.md): Headless marketplace sign-in for React Native, iOS (Swift Package), Android (net.crossly.connect) and Flutter (crossly_connect), all through the seller's own proxy.
- [White-label extension](partner-platform/partner-extension.md): Your branded build of the Crossly browser extension: the brand config, publishing under your own store listing, linking it with seller tokens, and the minimum version.
- [Partner limits](partner-platform/partner-limits.md): The caps on a partner (proxied sellers, account slots, connect sessions, relay traffic and call rate), the errors they raise, and how to raise them.
- [Partner billing](partner-platform/partner-billing.md): How partner billing works: monthly active sellers (MAS) and the metered extras, how each is counted, the monthly minimum, invoices and the past-due grace.

## API reference

3497 pages: see **[API reference](reference/README.md)**.
