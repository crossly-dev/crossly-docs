<!-- Synced from https://crossly.net/docs/ref-offers.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Offers

> Read this page on crossly.net: **[crossly.net/docs/ref-offers](https://crossly.net/docs/ref-offers)**, the always-current version.

Endpoints in Offers.

- [List buyer offers on your Crossly marketplace listings, including bundles.](https://crossly.net/docs/ref-getoffer) — GET /v1/offers
- [The lowest price an offer may be accepted or countered at for this listing on a platform: grossCents, origin (listing | item | break_even | null), text, and the same as floorCents + floorSource.](https://crossly.net/docs/ref-getlistingofferfloor) — GET /v1/listings/{id}/offer-floor
- [List offer rules: one rule set per marketplace with its price bands, exclusions, delay and follow-ups.](https://crossly.net/docs/ref-listofferrules) — GET /v1/offer-rules
- [Make offer rules for a marketplace.](https://crossly.net/docs/ref-createofferrule) — POST /v1/offer-rules
- [What the offer rules did, newest first: one row per like or watch, with the offer sent or why it was skipped.](https://crossly.net/docs/ref-listofferruleactivity) — GET /v1/offer-rules/activity
- [Run the offer rules now on the open incoming offers: a preview, or with `confirm: true` the answers.](https://crossly.net/docs/ref-createofferrulerunnow) — POST /v1/offer-rules/run-now
- [One offer rule set.](https://crossly.net/docs/ref-getofferrule) — GET /v1/offer-rules/{id}
- [Remove offer rules. Their past runs stay in the workflow history.](https://crossly.net/docs/ref-deleteofferrule) — DELETE /v1/offer-rules/{id}
- [Change offer rules (name, the whole config) or turn them on / off with `active`.](https://crossly.net/docs/ref-updateofferrule) — PATCH /v1/offer-rules/{id}
- [Copy offer rules to other marketplaces.](https://crossly.net/docs/ref-createofferrulecopy) — POST /v1/offer-rules/{id}/copy
- [Accept, decline, or counter a buyer offer on a Crossly marketplace listing. The response carries floorCents and floorSource (listing | item | break_even | null): your floor for that listing, null for a bundle.](https://crossly.net/docs/ref-createofferrespond) — POST /v1/offers/{id}/respond

---

<sub>Source: [https://crossly.net/docs/ref-offers](https://crossly.net/docs/ref-offers). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
