<!-- Synced from https://crossly.net/docs/ref-grading.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Grading

> Read this page on crossly.net: **[crossly.net/docs/ref-grading](https://crossly.net/docs/ref-grading)**, the always-current version.

Endpoints in Grading.

- [The grading price book: every grader, its services (per-card price, minimum cards, max declared value, turnaround) and add-ons, plus Crossly handling. The same data the dashboard prices from.](https://crossly.net/docs/ref-getgradingpricebook) — GET /v1/grading/price-book
- [Grading Runs taking reservations now, soonest cutoff first. meta.open is false while runs are switched off.](https://crossly.net/docs/ref-listgradingruns) — GET /v1/grading/runs
- [Every grader and tier Crossly can send to, with the per-card price in cents (null = paused at the grader).](https://crossly.net/docs/ref-listgradingratecard) — GET /v1/grading/rate-card
- [Your cards out for grading (runs and Direct), newest first. active=1 keeps only the ones still in flight.](https://crossly.net/docs/ref-listgradingsubmissions) — GET /v1/grading/submissions
- [Worth grading? Raw value vs what each grade is worth at each grader, against the cost. Never predicts the grade.](https://crossly.net/docs/ref-getgradingworth) — GET /v1/grading/worth/{inventoryItemId}
- [Your grading defaults: defaultGrader (null = ask each time), defaultMissMode (roll_over | release, if a run does not fill), defaultReturnMode (always vault: every graded card goes into your vault) and defaultPrescreen.](https://crossly.net/docs/ref-getgradingsetting) — GET /v1/grading/settings
- [Change your grading defaults (any of defaultGrader, defaultMissMode, defaultPrescreen; defaultReturnMode is always vault, and an old "return" is saved as vault). Logged to Activity. Returns the saved defaults.](https://crossly.net/docs/ref-updategradingsetting) — PUT /v1/grading/settings
- [Hold a slot in a Grading Run. Free now; charged on your saved card only if the run locks. Full-access token and Idempotency-Key required.](https://crossly.net/docs/ref-creategradingrunreserve) — POST /v1/grading/runs/{id}/reserve
- [Pull a reserved card out of its run. Only while it is reserved; nothing was charged.](https://crossly.net/docs/ref-creategradingsubmissioncancel) — POST /v1/grading/submissions/{id}/cancel
- [Say you mailed a charged card to the hub, with optional tracking.](https://crossly.net/docs/ref-creategradingsubmissionshipped) — POST /v1/grading/submissions/{id}/shipped
- [Look a cert number up with its grader. found=false when the grader has no record.](https://crossly.net/docs/ref-creategradingverifycert) — POST /v1/grading/verify-cert
- [What you can send to grading: raw units already in your vault and inventory items, each with a declared value to start from and the reason when one cannot go.](https://crossly.net/docs/ref-listvaultmarketgradingcandidates) — GET /v1/vault-markets/grading/candidates
- [Your grading submissions, newest first. Filter by status, active, grader, tier and dates; q searches the number, card names and cert numbers.](https://crossly.net/docs/ref-listvaultmarketgradingorders) — GET /v1/vault-markets/grading/orders
- [Start a grading submission: cards (vault units or inventory items) to one grader at one service. Priced from the price book; vault units are held. Nothing is charged until you pay.](https://crossly.net/docs/ref-createvaultmarketgradingorder) — POST /v1/vault-markets/grading/orders
- [One grading submission: its timeline, every card with its grade, cert number and photos, the costs and the tracking.](https://crossly.net/docs/ref-getvaultmarketgradingorder) — GET /v1/vault-markets/grading/orders/{id}
- [Cancel a draft submission; its vault units go back on their shelf. A paid submission cannot be cancelled here.](https://crossly.net/docs/ref-createvaultmarketgradingordercancel) — POST /v1/vault-markets/grading/orders/{id}/cancel
- [Pay for a draft submission. savedCard: true charges your saved card (paid, or requires_action with a client secret for 3-D Secure). Full-access token and Idempotency-Key required.](https://crossly.net/docs/ref-createvaultmarketgradingorderpay) — POST /v1/vault-markets/grading/orders/{id}/pay
- [After a 3-D Secure step or a card form: confirm the PaymentIntent with Stripe and mark the submission paid.](https://crossly.net/docs/ref-createvaultmarketgradingorderpayconfirm) — POST /v1/vault-markets/grading/orders/{id}/pay/confirm

---

<sub>Source: [https://crossly.net/docs/ref-grading](https://crossly.net/docs/ref-grading). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
