<!-- Synced from https://crossly.net/docs/api-changelog.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# API changelog

> Read this page on crossly.net: **[crossly.net/docs/api-changelog](https://crossly.net/docs/api-changelog)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

Generated from the OpenAPI specs at every release: what was added, changed, deprecated or removed in the seller and buyer APIs. Product news for sellers is in the [Crossly changelog](https://crossly.net/changelog); this page is the API's own record.

`/v1` is additive-only. A removal or a newly required field is a defect, and anything listed under **Breaking** is reverted or moved to `/v2`. Breaking changes go to `/v2` with at least six months' notice, announced with `Deprecation` and `Sunset` headers on the affected operations.

Subscribe with RSS: [crossly.net/feeds/api-changelog.xml](https://crossly.net/feeds/api-changelog.xml).

## 2026-10-11: Brand drops, creator print and the hub overhaul

Spec range `e4b911e2c..62c5f2f9e`.

### Seller API

53 added, 1 changed, 0 deprecated, 0 removed.

**Added (53)**

- `DELETE /v1/tcg/{game}/queue`: Leave the ranked queue.
- `DELETE /v1/tcg/decks/{id}`: Delete one of your decks.
- `GET /v1/brand-drops`: Your brand drops, newest start time first. Filter with ?status=draft|pending_review|scheduled|live|sold_out|ended|cancelled. Empty when you are not a partner.
- `GET /v1/brand-drops/{id}`: One of your brand drops, with its status and any note from Crossly’s review.
- `GET /v1/brand-drops/{id}/listings`: The listings a brand drop releases when it goes live.
- `GET /v1/brand-drops/partner`: Your drop-partner terms (fee, promotion tier, monthly allowance, whether you may schedule without review) and how many drops you have created this month. partner is null when you are not an approved partner — apply at crossly.net/drops/apply.
- `GET /v1/tcg/{game}/cards`: The game's card pool: every card with its rules text, stats, rarity and collector number.
- `GET /v1/tcg/{game}/ladder`: The season's ranked leaderboard for a game: place, rating, tier and record (named only where the player chose to be).
- `GET /v1/tcg/{game}/ladder/me`: Your ranked rating, tier, place and record this season, and whether you are queued.
- `GET /v1/tcg/{game}/matches`: Your recent matches, and open challenges you could join.
- `GET /v1/tcg/{game}/me`: Your starter faction, collection (card id -> copies), decks and earned packs.
- `GET /v1/tcg/{game}/nfts`: Your card NFTs for a Crossly TCG game: each copy, its mint status, asset id and whether it is soulbound (starter).
- `GET /v1/tcg/{game}/print`: Print files for one of Crossly's own card games: a card proof (template), 3 x 3 Letter/A4 home sheets with crop marks, and the set's print file (63 x 88 mm, 3 mm bleed).
- `GET /v1/tcg/{game}/tournaments`: A game's recent and upcoming Swiss tournaments (free to enter; prizes are earned packs).
- `GET /v1/tcg/creator/games`: Live creator card games: name, set, description, typical match length, frame colours, thumbnail.
- `GET /v1/tcg/creator/games/{id}`: One live creator card game: its set, every card (rules text, rarity, art URL, game data) and its COSM prices.
- `GET /v1/tcg/creator/games/{id}/collection`: Your playable copies of a creator game: card id -> copies (free starter plus every COSM copy you hold).
- `GET /v1/tcg/creator/games/{id}/packs`: Your unopened boosters of a creator game.
- `GET /v1/tcg/creator/games/{id}/popularity`: The set's progress toward going on chain: distinct collectors, packs opened and resales against the bar; when it passes, every holder may mint their cards as NFTs.
- `GET /v1/tcg/creator/games/{id}/print`: Print file links for your own creator card game (owner only): the set's print file, home sheets and a proof, for its newest version.
- `GET /v1/tcg/creator/games/{id}/print/{kind}`: A PDF of your own creator card game (owner only): kind set | sheet | proof; ?version=, ?paper=letter|a4, ?card= for a proof. Binary (application/pdf).
- `GET /v1/tcg/creator/games/{id}/shelf`: The game's COSM shelf: the booster and every single, each with its COSM design id (buy via /api/v1/cosm/cosmetics/:id/buy), price, edition cap and copies issued.
- `GET /v1/tcg/creator/mine`: Your creator card games and every version with its review state and note.
- `GET /v1/tcg/games`: Crossly's own card games: id, name, seats and card count.
- `GET /v1/tcg/matches/{id}`: Your view of a match (no hidden information) and, on your turn, every legal move.
- `GET /v1/tcg/tournaments/{id}`: A tournament's standings (points, opponents' and game win %), this round's pairings and your seat.
- `GET /v1/wallet/crossly`: Your Crossly wallet (self-custody Solana): status, address, whether it is configured, and your card NFT counts by status.
- `GET /v1/world/avatar/basics`: The free basic wardrobe every account owns: 25 garments (tees, hoodie, overshirt, polo, jacket, vest, jeans, shorts, skirt, sneakers, boots, loafers, caps...) by slot, each with its colourways. Wear one by saving appearance.outfit = { top, outer, bottom, shoes, hat } as "garment:colour" (outer and hat may be "none") with PUT /v1/world/avatar/look.
- `GET /v1/world/pulse`: Crossly World's pulse, aggregated with no people in it: the public world shops that made a sale today (slugs only -- never counts, amounts or buyers), the times the world's shops passed each sales milestone today (each fires a fireworks show), and what Crossly Cares took in this month against the Commons fountain's mark.
- `PATCH /v1/brand-drops/{id}`: Edit a brand drop and/or change its status: draft (withdraw / unschedule), pending_review (submit for review), scheduled (only with canSelfPublish — 403 drop_review_required otherwise), cancelled. Editing name, time or description of a reviewed drop sends it back to review. Live and finished drops cannot be changed.
- `POST /v1/brand-drops`: Create a brand drop as a draft (name, dropAt in the future, optional description, cover image and Crossly platform-listing ids). Approved partners only (403 drop_partner_required); counts against your monthly allowance (403 drop_quota_exhausted).
- `POST /v1/orders/{id}/link-listing`: Link an unmatched sale to one of your listings (marks it sold, delists it elsewhere).
- `POST /v1/tcg/{game}/challenges`: Open a 1v1 challenge with one of your decks; another player joins it.
- `POST /v1/tcg/{game}/decks`: Create (no id) or update a deck: its lead (Crew Boss, Mastermind or Keeper) and 40 cards you own, checked against the deck rules of its game.
- `POST /v1/tcg/{game}/practice`: Start a practice match against the house bot with one of your decks.
- `POST /v1/tcg/{game}/queue`: Join the ranked queue with an owned, legal deck (free). Returns the match at once when an opponent fits.
- `POST /v1/tcg/{game}/starter`: Claim the free starter deck for a game, choosing its faction (once per account; account-bound, untradeable).
- `POST /v1/tcg/{game}/table`: Sit at a table with your free starter deck (claimed now if you never did: starter names it, else one is picked for you): joins the oldest open 1v1 challenge, or opens one; already waiting, your own seat back.
- `POST /v1/tcg/{game}/tournaments`: Host a Swiss tournament: name, optional top cut (4 or 8), round length, player cap and start time.
- `POST /v1/tcg/creator/games`: Submit a card-game package version for review: game.json, cards.json, rules/game.js, thumb.png, art/*.png as { path, base64 }. Checked, conformance-run, art quarantined, then reviewed by a person.
- …and 13 more, all in the [API reference](https://crossly.net/docs/ref-crossly-seller-api).

**Changed (1)**

- `PUT /v1/world/avatar/look`: description updated

## 2026-10-10: International selling, sold comps and catalogue matches

Spec range `684e75cf7..e4b911e2c`.

### Seller API

21 added, 4 changed, 0 deprecated, 0 removed.

**Added (21)**

- `GET /v1/catalog-matches`: Pending catalog-match suggestions: inventory items that look like a catalog product, awaiting your confirm.
- `GET /v1/imports/sites`: Which sites (eBay marketplaces) an account's listings are on, with counts — to choose what an import brings in.
- `GET /v1/inventory/{id}/catalog-matches`: One inventory item's catalog binding (if confirmed) and its pending match suggestions.
- `GET /v1/payout/connect`: Your Stripe payout account: status, country, agreement and payout currency.
- `GET /v1/pricing/sold-comps`: What one catalog product (market_sku_id, in one condition) actually sold for across Crossly in the last 180 days: median, p25/p75, p10/p90 (null under 10 sales), sale count, last sold, and days from listing to sale (median, p25, p75). Pass marketSkuId (+ optional condition) or one of your listingIds. comps is null until there are 3+ sales from 2+ sellers; holdCode says why there is nothing (no_market_sku, mixed_inventory, below_privacy_floor) — the same reasons a sold_median reprice rule holds.
- `GET /v1/reference/countries`: Every country with its delivery-address rules.
- `GET /v1/storefront/shipping`: Your Crossly shipping policy (domestic and international services, which countries you ship to) and your default ship-from address.
- `GET /v1/world/avatar/look`: Your world look on the account: the handle you chose (null if anonymous) and your appearance; null if you never made one.
- `GET /v1/world/games/templates/{kind}`: A fresh game package from a template (table, arena, object; collection is an NFT capability declaration), as { path, base64 } files: the world-kit init, for an agent with no local kit. ?id=my-game&name=My Game.
- `PATCH /v1/listings/{id}/platform-listings/{plId}`: Set one marketplace copy's price (e.g. the ebay.com copy of a listing also live on ebay.co.uk), in that copy's own currency.
- `POST /v1/catalog-matches/{id}/confirm`: Confirm a catalog-match suggestion: links the item to the catalog product (sets its market_sku_id), so sold comps and market pricing apply to it.
- `POST /v1/catalog-matches/{id}/dismiss`: Dismiss a catalog-match suggestion. That product is never suggested for this item again.
- `POST /v1/customers/{handle}/refresh-profile`: Queue a fresh read of a customer's buyer profiles on every platform they ordered on.
- `POST /v1/inventory/{id}/catalog-matches/refresh`: Run catalog matching for one item now. An identifier (UPC, style code, catalogue number) that resolves to exactly one product links it; otherwise likely products are returned as suggestions to confirm.
- `POST /v1/inventory/merge`: Merge inventory items that are the same physical item into one (stock is not summed).
- `POST /v1/listings/merge`: Merge the same item listed on different marketplaces into one listing; all stay live.
- `POST /v1/payout/connect/onboard`: Start or resume payout-account onboarding; returns a Stripe-hosted URL.
- `POST /v1/world/games/packages/check`: Validate a game package exactly as a submission is checked (the shared intake report, your version still free) without storing, uploading or queuing anything: world-kit validate for an agent. Same files body as submit.
- `PUT /v1/listings/{id}/customs`: Set a listing’s customs: HS code (6–10 digits), country of origin, and countries this item must not ship to on Crossly. Omitted fields are left alone; null (or [] for restrictedCountries) clears.
- `PUT /v1/storefront/shipping`: Set your shipping policy (international.enabled, shipsTo worldwide or ISO codes, excludes) and/or your default ship-from address (any country; 422 for a sanctioned origin).
- `PUT /v1/world/avatar/look`: Save your world look to the account, so every device starts from it. look: null stays anonymous.

**Changed (4)**

- `DELETE /v1/listings/{id}`: new parameter `platformListingIds` (query)
- `GET /v1/customers`: description updated
- `GET /v1/customers/{handle}`: description updated
- `GET /v1/inventory`: new parameter `platforms` (query); new parameter `platformMode` (query)

### Buyer API

1 added, 1 changed, 0 deprecated, 0 removed.

**Added (1)**

- `GET /v1/buyer/listings/{slug}/landed-cost`: Import duties, taxes and fees to a country (landed cost).

**Changed (1)**

- `GET /v1/buyer/catalog/browse`: new parameter `shipsTo` (query)

## 2026-10-09: Vault Markets round 12, spatial warehouse and live shows

Spec range `31921f949..684e75cf7`.

### Seller API

703 added, 5 changed, 0 deprecated, 0 removed.

**Added (703)**

- `DELETE /v1/live-streams/{id}/pin-launch`: Unpin the launch from your live show. Returns `{ ok }`.
- `DELETE /v1/spatial/scenes/{id}/grants/{grantId}`: Take somebody's access to your room away, or kill an invite nobody has used yet.
- `DELETE /v1/spatial/scenes/{id}/nodes`: Remove units (by id, up to 500) from one of your warehouse rooms.
- `DELETE /v1/spatial/scenes/{id}/warehouse/stock`: Take an inventory item (or unit) off its rack.
- `DELETE /v1/spatial/streets/requests/{id}`: Withdraw a street request you made that has not been founded yet.
- `DELETE /v1/vault-markets/agent/watches/{id}`: Cancel a live price watch. Returns the watch.
- `DELETE /v1/vault-markets/alerts/{id}`: Delete a price alert. Returns `{ ok }`.
- `DELETE /v1/vault-markets/bullion/family-pegs/{id}`: Stop a family-wide quote: every leg order comes off the book; what filled stays filled.
- `DELETE /v1/vault-markets/bullion/pegs/{id}`: Stop a spot-pegged quote: its resting order comes off the book; what filled stays filled.
- `DELETE /v1/vault-markets/dealer/bands`: Stop a band on a key; its standing bid comes off.
- `DELETE /v1/vault-markets/entities/{id}/members/{memberId}`: Admin: remove a member (or leave, yourself). An entity always keeps one admin.
- `DELETE /v1/vault-markets/follows/copy-watch/{handle}`: Stop copy-watching a collector.
- `DELETE /v1/vault-markets/indexes/{slug}`: Delete an index of your own. Returns `{ ok }`.
- `DELETE /v1/vault-markets/locates/{id}`: Release a live locate before it lapses.
- `DELETE /v1/vault-markets/opening/{slug}/waitlist`: Leave a key's waitlist.
- `DELETE /v1/vault-markets/price-widgets/{id}`: Delete a widget. Pages that still paste it show that it is no longer available. Returns `{ id, archived }`.
- `DELETE /v1/vault-markets/pro/quotes`: Pull your quote on a book key, or every quote. Returns `{ pulled }`.
- `DELETE /v1/vault-markets/profiles/{handle}/follow`: Stop following someone.
- `DELETE /v1/vault-markets/recurring/{id}`: Stop a recurring buy for good; its history stays.
- `DELETE /v1/vault-markets/set-goals/{id}`: Remove a set goal. A working basket bid is cancelled first; what filled stays in your vault.
- `DELETE /v1/vault-markets/share-cards/{id}`: Take a share card down: its link and image stop working. Returns `{ ok }`.
- `DELETE /v1/vault-markets/supply/round-up`: Stop the round-up (its history stays; an armed buy is cancelled).
- `DELETE /v1/vault-markets/units/{id}/evidence/{evidenceId}`: Take back a scan you added to your vault unit (intake evidence stays).
- `DELETE /v1/vault-markets/watchlist`: Stop watching a book key (`?bookKey=`). Returns `{ bookKey, watching }`.
- `DELETE /v1/vault-markets/widget/tokens`: Turn the widget off on every phone: revokes all your widget tokens. Returns `{ revoked }`, how many.
- `DELETE /v1/vault-markets/widget/tokens/{id}`: Turn the widget off on one phone: revokes that widget token at once. Only a widget token can be revoked here.
- `DELETE /v1/web3/holder-perks/{id}`: Remove a holder perk. Returns `{ ok }`.
- `DELETE /v1/web3/launches/{id}`: Delete a launch draft that never went live. Returns `{ ok }`.
- `DELETE /v1/web3/launches/{id}/follow-creator`: Stop following the creator of a launch. Returns `{ following }`.
- `DELETE /v1/world/blocks/{id}`: Unblock somebody (by the block id from GET /v1/world/blocks).
- `DELETE /v1/world/collections/{chain}/{contract}/capabilities`: Withdraw your declaration for a collection.
- `DELETE /v1/world/follows/{userId}`: Unfollow somebody. Idempotent.
- `DELETE /v1/world/hall/loans/{id}`: Take one of your loans off show in the Hall of Grails.
- `DELETE /v1/world/homes/{slug}/guestbook/{id}`: As the home owner, hide a guestbook entry.
- `DELETE /v1/world/interactive/designs/{id}`: Delete a draft design, or archive a submitted one (off sale; owned copies keep working).
- `DELETE /v1/world/jobs/shifts/{id}`: Cancel a shift you posted that nobody has worked yet.
- `DELETE /v1/world/parties/{id}/wishlist/{listingId}`: Take a listing you added off the party wishlist; answers the wishlist.
- `DELETE /v1/world/places/{slug}/bans/{userId}`: Lift a ban from a place you own; they can walk in again right away.
- `DELETE /v1/world/spaces/{slug}`: As host, close a Space.
- `DELETE /v1/world/spaces/{slug}/events/{id}`: As host or co-host, cancel an event.
- …and 663 more, all in the [API reference](https://crossly.net/docs/ref-crossly-seller-api).

**Changed (5)**

- `GET /v1/inventory`: new parameter `kind` (query)
- `GET /v1/listings`: new parameter `kind` (query)
- `GET /v1/taxonomy/{platform}/suggest`: description updated
- `GET /v1/world/avatar/loadout`: description updated
- `POST /v1/listings/bulk-hard-delete`: description updated

### Buyer API

15 added, 1 changed, 0 deprecated, 0 removed.

**Added (15)**

- `DELETE /v1/buyer/agent/sessions/{id}`: Delete a conversation.
- `GET /v1/buyer/agent/sessions`: Your shopping agent conversations, newest first.
- `GET /v1/buyer/agent/sessions/{id}`: A conversation: its brief and turns, with each turn’s options re-read live.
- `GET /v1/buyer/vault-markets/history`: Your Vault Markets value by day at the marks (oldest first, today live) over `days` (default 90), and today’s change against yesterday’s close.
- `GET /v1/buyer/vault-markets/holdings`: Each unit you hold in the vault at its market price, with the mark’s quality (A or B reliable, C indicative, none), cost, P&L and where it stands (stored, listed, lent, pledged, at the grader); `meta` carries the totals and the units you have out on loan.
- `GET /v1/buyer/vault-markets/indexes`: Crossly indexes over vault book keys (category, brand, curated, composite, segment, and your own), each with its level now and change since the last daily close. Index levels are valued only from the book’s marks.
- `GET /v1/buyer/vault-markets/indexes/{slug}`: One index with its published daily closes (oldest first, `days` default 365) and its level now.
- `GET /v1/buyer/vault-markets/instant-exit`: Instant Exit quotes for what you hold, one per book key: the best resting bid (yours left out), its share of the mark, the bid levels, units held and which are free to sell, and why a key cannot be sold instantly. A quote, not an order.
- `GET /v1/buyer/vault-markets/instant-exit/{id}`: The Instant Exit quote for one vault unit you hold, and whether it can be sold now.
- `GET /v1/buyer/vault-markets/watchlist`: The book keys you watch, with mark and its quality, 24 h and 7 d change, and the last 30 daily marks.
- `GET /v1/buyer/vault-markets/worth`: What your vault is worth now: value at the market prices (marks come only from trades) split into reliable and indicative marks, cost and P&L, today’s change, and an estimate of what the units free to sell would fetch from the bids resting on the book now. Read only.
- `POST /v1/buyer/agent/sessions`: Start a shopping agent conversation.
- `POST /v1/buyer/agent/sessions/{id}/act`: Act on an option: save, cart, alert, registry, price (real-sales check), offer (prepare / confirm), or buy (quote — complete with POST /api/v1/buyer/checkout). Needs the action’s own scope too.
- `POST /v1/buyer/agent/sessions/{id}/react`: Like or dislike an option; the next search leans toward likes and drops dislikes.
- `POST /v1/buyer/agent/sessions/{id}/turns`: Say something to the agent: what you want, a critique of the options ("cheaper", "more like #2"), or send a photo (imageBase64) to find things like it. Returns its reply and the new numbered options.

**Changed (1)**

- `POST /v1/buyer/vault/{id}/withdraw`: description updated

---

<sub>Source: [https://crossly.net/docs/api-changelog](https://crossly.net/docs/api-changelog). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
