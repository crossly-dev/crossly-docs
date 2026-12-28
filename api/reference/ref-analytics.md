<!-- Synced from https://crossly.net/docs/ref-analytics.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Analytics

> Read this page on crossly.net: **[crossly.net/docs/ref-analytics](https://crossly.net/docs/ref-analytics)**, the always-current version.

Endpoints in Analytics.

- [Headline KPIs for the last N days (the same numbers as the analytics overview).](https://crossly.net/docs/ref-getanalyticsummary) — GET /v1/analytics/summary
- [Sales, net sales, fees and net profit by platform for the last N days.](https://crossly.net/docs/ref-getanalyticbyplatform) — GET /v1/analytics/by-platform
- [Sales and net sales over the last N days, zero-filled, one row per calendar day.](https://crossly.net/docs/ref-getanalytictimesery) — GET /v1/analytics/timeseries
- [Composite dashboard: KPIs + breakdowns + recent activity.](https://crossly.net/docs/ref-getanalyticdashboard) — GET /v1/analytics/dashboard
- [Today's checklist + 14-day activity streak.](https://crossly.net/docs/ref-getanalytictoday) — GET /v1/analytics/today
- [Per-item P&L for sold inventory.](https://crossly.net/docs/ref-getanalyticitem) — GET /v1/analytics/items
- [Monthly P&L + per-platform breakdown for a calendar year.](https://crossly.net/docs/ref-getanalyticbookkeeping) — GET /v1/analytics/bookkeeping
- [Platform velocity + margin insight (90-day window): units, net sales, median days to sell, ASP and net after the real marketplace fees.](https://crossly.net/docs/ref-listinsightbyplatform) — GET /v1/insights/by-platform
- [Automation impact: runs, touches, attributed orders and net profit, offers accepted and cost per workflow.](https://crossly.net/docs/ref-getanalyticautomation) — GET /v1/analytics/automation
- [One workflow's automation impact with a daily series.](https://crossly.net/docs/ref-getanalyticautomationbyworkflowid) — GET /v1/analytics/automation/{workflowId}
- [KPIs with deltas (net sales, net profit, units, ASP, margin, sell-through, median days to sell, active listings, take rate), the trend series, by-marketplace split, top categories, brands and items, sell-through cohort, data health and insights.](https://crossly.net/docs/ref-getanalyticoverview) — GET /v1/analytics/overview
- [Per-listing performance: channels, views, favorites, offers and conversations in the period, units sold, net sales and profit, margin, days to sell and a 0-100 health score, paged and sortable.](https://crossly.net/docs/ref-getanalyticperformance) — GET /v1/analytics/performance
- [One listing in depth: channels with views, favorites and offers, the merged timeline, engagement series, price history, comps, money waterfall, days on market, offers, messages, experiments and suggestions.](https://crossly.net/docs/ref-getanalyticitembylistingid) — GET /v1/analytics/items/{listingId}
- [Compare 2-4 of your listings: columns of price, quality, channels, views, favorites, offers and outcome, engagement curves, the fields that differ, and observational tests of favorite rate, view-to-offer rate and views per day.](https://crossly.net/docs/ref-getanalyticcompare) — GET /v1/analytics/compare
- [Every marketplace side by side: net sales and profit, units, ASP, take rate, margin, shipping subsidy, days to sell, sell-through, cancel and return rates, offers and engagement; with vs=2-3 platforms, a head-to-head over listings live on all of them.](https://crossly.net/docs/ref-getanalyticmarketplace) — GET /v1/analytics/marketplaces
- [One marketplace in depth: its row, the money series, fee breakdown, days-to-sell and price-realization histograms, categories, top items, at-risk listings, a day-by-hour sales heatmap and offer stats.](https://crossly.net/docs/ref-getanalyticmarketplacebyplatform) — GET /v1/analytics/marketplaces/{platform}
- [Niches along one dimension: listed and active counts, units sold, cohort sell-through, median days to sell, net sales and profit, margin, ROI, ASP and discount from ask; rows under minN are flagged lowSample.](https://crossly.net/docs/ref-getanalyticsegment) — GET /v1/analytics/segments
- [One niche in depth: its row, series, by-marketplace split, days-to-sell histogram, price bands, top items and the 10 oldest unsold listings in it.](https://crossly.net/docs/ref-getanalyticsegmentbykey) — GET /v1/analytics/segments/{dim}/{key}
- [Offers analytics: offers received and sent, accept rate, average offer vs ask, conversion to a sale, sales and net profit from offers and the discount given, with a series, a split by marketplace, by who answered (you, a workflow, a rule, a detected-event policy, the marketplace) and by discount band, and the band that earns the most per offer.](https://crossly.net/docs/ref-getanalyticoffer) — GET /v1/analytics/offers
- [Unsold stock: aging buckets with cost, listed value and market value, the 20 listings most in need of attention, shelf value over time, cohort sell-through at the chosen maturity, listed vs sold velocity and data health.](https://crossly.net/docs/ref-getanalyticinventory) — GET /v1/analytics/inventory
- [Your listing A/B experiments, newest first, with status, days running and the current verdict.](https://crossly.net/docs/ref-getanalyticexperiment) — GET /v1/analytics/experiments
- [Start a listing experiment. split: 2-4 live platform listings observed over the same window; sequential: one platform listing, before vs after changeAt (optionally applying a new price).](https://crossly.net/docs/ref-createanalyticexperiment) — POST /v1/analytics/experiments
- [One experiment: arms with their windows, exposure and rates, the primary-metric test per arm against A, guardrail tests, the daily series and what to do next.](https://crossly.net/docs/ref-getanalyticexperimentbyid) — GET /v1/analytics/experiments/{id}
- [Delete an experiment. The listings are untouched.](https://crossly.net/docs/ref-deleteanalyticexperiment) — DELETE /v1/analytics/experiments/{id}
- [Rename an experiment or change its hypothesis, notes or planned end.](https://crossly.net/docs/ref-updateanalyticexperiment) — PATCH /v1/analytics/experiments/{id}
- [Your store's goals: a target for net profit, net sales, units sold, listings or sell-through per week, month, quarter or year.](https://crossly.net/docs/ref-getanalyticgoal) — GET /v1/analytics/goals
- [Set a goal: metric (profit, revenue, units_sold, listings_created, sell_through), period (week, month, quarter, year) and targetValue in the metric unit (integer cents, a count, or a fraction 0-1 for sell_through).](https://crossly.net/docs/ref-createanalyticgoal) — POST /v1/analytics/goals
- [Each active goal this period: actual to date, where you should be by now (straight line and by your usual day-of-week pattern), the projection and ahead / on_pace / behind / achieved.](https://crossly.net/docs/ref-getanalyticgoalprogress) — GET /v1/analytics/goals/progress
- [How your sell-through (90 days), days to sell, take rate and average offer discount compare with similar sellers (same marketplace, top-level category and size band): your value, the cohort p25 / p50 / p75 and the share of the cohort you beat, overall, per marketplace and per category. A cohort under 20 sellers is hidden. Empty with sharing false when you opted out.](https://crossly.net/docs/ref-getanalyticbenchmark) — GET /v1/analytics/benchmarks
- [Whether your numbers are shared, anonymously, in seller benchmarks (default on).](https://crossly.net/docs/ref-getanalyticbenchmarksharing) — GET /v1/analytics/benchmarks/sharing
- [Turn sharing your numbers in the anonymous seller benchmarks on or off. Off: your numbers leave every cohort and you see no benchmarks.](https://crossly.net/docs/ref-updateanalyticbenchmarksharing) — PUT /v1/analytics/benchmarks/sharing
- [One program's report over a date range (default the last 30 days, at most 366): KPIs, a daily trend and a breakdown table. Money in integer cents.](https://crossly.net/docs/ref-getanalyticprogram) — GET /v1/analytics/programs/{program}
- [Stop an experiment: no more data is counted after now.](https://crossly.net/docs/ref-createanalyticexperimentstop) — POST /v1/analytics/experiments/{id}/stop
- [Record the outcome: a winning arm, no difference, or inconclusive. Concludes the experiment.](https://crossly.net/docs/ref-createanalyticexperimentdeclare) — POST /v1/analytics/experiments/{id}/declare
- [Delete a goal.](https://crossly.net/docs/ref-deleteanalyticgoal) — DELETE /v1/analytics/goals/{id}
- [Change a goal’s target or start date, pause it (active false) or resume it.](https://crossly.net/docs/ref-updateanalyticgoal) — PATCH /v1/analytics/goals/{id}

---

<sub>Source: [https://crossly.net/docs/ref-analytics](https://crossly.net/docs/ref-analytics). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
