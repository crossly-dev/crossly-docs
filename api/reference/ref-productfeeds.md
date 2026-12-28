<!-- Synced from https://crossly.net/docs/ref-productfeeds.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# ProductFeeds

> Read this page on crossly.net: **[crossly.net/docs/ref-productfeeds](https://crossly.net/docs/ref-productfeeds)**, the always-current version.

Endpoints in ProductFeeds.

- [List the store’s hosted product feeds (Google, Meta, TikTok, Pinterest, Bing, Snapchat, RSS/Atom, JSON, CSV) with their URLs and last-fetch stats.](https://crossly.net/docs/ref-listproductfeeds) — GET /v1/product-feeds
- [Create a hosted product feed in the store for a channel. Returns its secret URL.](https://crossly.net/docs/ref-createproductfeed) — POST /v1/product-feeds
- [One feed: its settings, URLs, store and domain, and when it was last fetched and by whom.](https://crossly.net/docs/ref-getproductfeed) — GET /v1/product-feeds/{id}
- [Delete a feed. Its URL stops answering immediately.](https://crossly.net/docs/ref-deleteproductfeed) — DELETE /v1/product-feeds/{id}
- [Edit a feed: name, format, on/paused, which listings (filters), field mapping, currency and region, images, UTM, refresh schedule.](https://crossly.net/docs/ref-updateproductfeed) — PATCH /v1/product-feeds/{id}
- [Give the feed a new secret URL. The old URL keeps answering for graceHours (default: the feed’s setting; 0 = stops at once).](https://crossly.net/docs/ref-createproductfeedrotate) — POST /v1/product-feeds/{id}/rotate
- [End a rotation’s grace window now: the previous URL stops answering.](https://crossly.net/docs/ref-createproductfeedrevokeprevious) — POST /v1/product-feeds/{id}/revoke-previous
- [Drop a scheduled feed’s stored copy so the next fetch builds it fresh.](https://crossly.net/docs/ref-createproductfeedrefresh) — POST /v1/product-feeds/{id}/refresh
- [Copy the feed’s settings to other stores as new feeds, each with its own URL.](https://crossly.net/docs/ref-createproductfeedcopy) — POST /v1/product-feeds/{id}/copy
- [Validate a feed: counts per issue, items with errors (held back) and warnings (sent, limited reach), sample items, store domain and currency.](https://crossly.net/docs/ref-getproductfeedreport) — GET /v1/product-feeds/{id}/report
- [The feed’s flagged items one page at a time, by issue code and severity. Pass nextCursor back as after.](https://crossly.net/docs/ref-getproductfeedissue) — GET /v1/product-feeds/{id}/issues
- [A page of the feed exactly as the channel reads it: every column per item, and the raw document text.](https://crossly.net/docs/ref-getproductfeedpreview) — GET /v1/product-feeds/{id}/preview
- [Who fetched the feed and when (90 days): the channel, status, served from copy or live, item count, size.](https://crossly.net/docs/ref-getproductfeedfetch) — GET /v1/product-feeds/{id}/fetches
- [The feed’s per-item overrides (title, GTIN, category, custom labels… for this feed only).](https://crossly.net/docs/ref-getproductfeeditem) — GET /v1/product-feeds/{id}/items
- [Set one listing’s override in this feed (the listing itself is unchanged). All fields empty removes it.](https://crossly.net/docs/ref-updateproductfeeditem) — PUT /v1/product-feeds/{id}/items/{listingId}
- [Remove one listing’s override from this feed.](https://crossly.net/docs/ref-deleteproductfeeditem) — DELETE /v1/product-feeds/{id}/items/{listingId}

---

<sub>Source: [https://crossly.net/docs/ref-productfeeds](https://crossly.net/docs/ref-productfeeds). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
