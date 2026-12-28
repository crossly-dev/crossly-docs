<!-- Synced from https://crossly.net/docs/ref-tax.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Tax

> Read this page on crossly.net: **[crossly.net/docs/ref-tax](https://crossly.net/docs/ref-tax)**, the always-current version.

Endpoints in Tax.

- [List mileage entries, newest trip first, paged (limit up to 500). Narrow by year and/or an inclusive from/to date range.](https://crossly.net/docs/ref-listmileage) — GET /v1/mileage
- [Create a mileage entry. roundTrip doubles miles (miles is then one way); fromPlaceId/toPlaceId name saved places (miles may be left out when the pair was driven before); repeatWeeklyUntil writes one trip per week up to that date (not past today); sourcingLogRef ties the trip to a sourcing receipt (one trip per receipt, else 409).](https://crossly.net/docs/ref-createmileage) — POST /v1/mileage
- [Annual mileage totals + IRS deduction. Each trip is priced at the IRS rate on its own date (2026 has two rates, listed in `rates`); `ratePerMile` is the January rate.](https://crossly.net/docs/ref-getmileagesummary) — GET /v1/mileage/summary
- [Schedule C JSON for a tax year (default the current year), from the same P&L as GET /v1/books: line 1 gross receipts before refunds, line 2 refunds, COGS in Part III, completed sales only. GET /v1/books has the full P&L by period.](https://crossly.net/docs/ref-gettaxschedulec) — GET /v1/tax/schedule-c
- [Where Crossly collects sales tax today (its active Stripe Tax registrations).](https://crossly.net/docs/ref-listtaxcrosslycollects) — GET /v1/tax/crossly-collects
- [Crossly marketplace sales Crossly did not collect sales tax on, by jurisdiction.](https://crossly.net/docs/ref-gettaxsalestax) — GET /v1/tax/sales-tax
- [The individual Crossly sales Crossly did not collect sales tax on, newest first.](https://crossly.net/docs/ref-listtaxsalestaxnotcollected) — GET /v1/tax/sales-tax/not-collected
- [Delete a mileage entry.](https://crossly.net/docs/ref-deletemileage) — DELETE /v1/mileage/{id}
- [Update a mileage entry. Toggling roundTrip without miles keeps the one-way leg and recomputes the total.](https://crossly.net/docs/ref-updatemileage) — PATCH /v1/mileage/{id}
- [List saved mileage places (home first).](https://crossly.net/docs/ref-listmileageplaces) — GET /v1/mileage/places
- [Save a mileage place (name, address, optional lat/lng; isHome makes it the one home).](https://crossly.net/docs/ref-createmileageplace) — POST /v1/mileage/places
- [The one-way miles of the newest trip logged between two saved places (either direction); legMiles null when never driven.](https://crossly.net/docs/ref-getmileageplaceroute) — GET /v1/mileage/places/route
- [One saved mileage place.](https://crossly.net/docs/ref-getmileageplace) — GET /v1/mileage/places/{id}
- [Delete a saved mileage place.](https://crossly.net/docs/ref-deletemileageplace) — DELETE /v1/mileage/places/{id}
- [Update a saved mileage place.](https://crossly.net/docs/ref-updatemileageplace) — PATCH /v1/mileage/places/{id}
- [Suggested round trips for sourcing-log receipts that name a vendor: each with a ready POST /v1/mileage draft (from the home place to the saved place the vendor names) and the trip already logged for it, if any. Writes nothing.](https://crossly.net/docs/ref-createmileagefromsourcing) — POST /v1/mileage/from-sourcing

---

<sub>Source: [https://crossly.net/docs/ref-tax](https://crossly.net/docs/ref-tax). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
