<!-- Synced from https://crossly.net/docs/ref-stalls.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Stalls

> Read this page on crossly.net: **[crossly.net/docs/ref-stalls](https://crossly.net/docs/ref-stalls)**, the always-current version.

Endpoints in Stalls.

- [Today's pop-up stalls on a street (each with its live listings, awning, sign and seller), plus the spots still free today. meta carries the street, the phase (day / night_market / swap_meet) and the free spots.](https://crossly.net/docs/ref-liststreetstalls) — GET /v1/streets/{slug}/stalls
- [Current and upcoming street events (Night Market, Swap Meet) on a street, soonest first.](https://crossly.net/docs/ref-liststreetevents) — GET /v1/streets/{slug}/events
- [Quote a stall: street, spot, and either unit=day with start (YYYY-MM-DD) and days, or unit=event with events (comma-separated event ids). Returns the line items in cents, the rails the spot accepts and whether it is bookable.](https://crossly.net/docs/ref-getstallquote) — GET /v1/stalls/quote
- [Your stall bookings, newest first, with visits, offers and sales while the stall was up.](https://crossly.net/docs/ref-liststallmine) — GET /v1/stalls/mine
- [Book and pay for a pop-up stall: { street, spotIndex, rail, unit: "day", startDate, days } or { ..., unit: "event", eventIds }, optional booth { canopy, pattern, lights, counter, piece } (premium values need holding; checked before paying). Paid up front; full-access token and Idempotency-Key required.](https://crossly.net/docs/ref-createstallbook) — POST /v1/stalls/book
- [Change a booked stall before or while it is up: listingIds (up to 6 of your live listings), awning { colour, pattern }, booth { canopy, pattern, lights, counter, piece } (premium values need holding), sign, attendant.](https://crossly.net/docs/ref-updatestallbooking) — PATCH /v1/stalls/bookings/{id}
- [Cancel a stall before it opens: a full refund on the rail it was paid on. Final once it has opened.](https://crossly.net/docs/ref-createstallbookingcancel) — POST /v1/stalls/bookings/{id}/cancel
- [A street from above for booking: every spot with its owner, booth size, counter capacity and price, the street events, and who is booked on each date.](https://crossly.net/docs/ref-getstallstreetaerial) — GET /v1/stalls/streets/{slug}/aerial
- [Search ANY of your live Crossly listings for a stall counter or convention booth: q, category, min, max (cents), street (marks what its terms allow), limit, offset.](https://crossly.net/docs/ref-liststalllistingsearch) — GET /v1/stalls/listing-search
- [A stall counter: the listings you picked (in order), its booth kind and capacity.](https://crossly.net/docs/ref-getstallbookingcounter) — GET /v1/stalls/bookings/{id}/counter

---

<sub>Source: [https://crossly.net/docs/ref-stalls](https://crossly.net/docs/ref-stalls). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
