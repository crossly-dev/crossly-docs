<!-- Synced from https://crossly.net/docs/ref-automation.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Automation

> Read this page on crossly.net: **[crossly.net/docs/ref-automation](https://crossly.net/docs/ref-automation)**, the always-current version.

Endpoints in Automation.

- [List automation rules.](https://crossly.net/docs/ref-listautomationrules) — GET /v1/automation/rules
- [Create an automation rule.](https://crossly.net/docs/ref-createautomationrule) — POST /v1/automation/rules
- [Export the user's full rule library as a portable recipe bundle.](https://crossly.net/docs/ref-getautomationruleexport) — GET /v1/automation/rules/export
- [Get a single automation rule.](https://crossly.net/docs/ref-getautomationrule) — GET /v1/automation/rules/{id}
- [Update an automation rule (full replace).](https://crossly.net/docs/ref-updateautomationrule) — PUT /v1/automation/rules/{id}
- [Delete an automation rule.](https://crossly.net/docs/ref-deleteautomationrule) — DELETE /v1/automation/rules/{id}
- [Export a single automation rule as a portable recipe.](https://crossly.net/docs/ref-getautomationruleexportbyid) — GET /v1/automation/rules/{id}/export
- [Supported triggerType / actionType / conditionType values for automation rules.](https://crossly.net/docs/ref-getautomationcatalog) — GET /v1/automation/catalog
- [Per-fire history for automation rules and workflow chain runs.](https://crossly.net/docs/ref-listautomationruns) — GET /v1/automation/runs
- [Get the store's automation guardrails.](https://crossly.net/docs/ref-getautomationguardrail) — GET /v1/automation/guardrails
- [Update the store's automation guardrails.](https://crossly.net/docs/ref-updateautomationguardrail) — PUT /v1/automation/guardrails
- [Get today's automation usage against the daily limits.](https://crossly.net/docs/ref-getautomationguardrailusage) — GET /v1/automation/guardrails/usage
- [What your sharing and engagement bots did, what runs next, and today's cap usage.](https://crossly.net/docs/ref-getautomationactivity) — GET /v1/automation/activity
- [The activity tracker: every share, relist, bump, offer and follow your automations made.](https://crossly.net/docs/ref-listautomationactivityevents) — GET /v1/automation/activity/events
- [What sharing and relisting earned: likes, offers and sales in the 72 hours after.](https://crossly.net/docs/ref-getautomationactivityoutcome) — GET /v1/automation/activity/outcomes
- [Reprice decisions, newest first: applied, held at a floor, or pending approval (pending=true for only those waiting).](https://crossly.net/docs/ref-listrepriceevents) — GET /v1/reprice-events
- [Apply a pending reprice proposal: the recorded price goes to the recorded platform listing. Proposals older than three days expire instead.](https://crossly.net/docs/ref-createrepriceeventapprove) — POST /v1/reprice-events/{id}/approve
- [Skip a pending reprice proposal; the price stays as it is.](https://crossly.net/docs/ref-createrepriceeventskip) — POST /v1/reprice-events/{id}/skip
- [The repricing strategies with the settings each takes, the settings every strategy takes, how often an assignment can check, and the approval modes.](https://crossly.net/docs/ref-getrepricingstrategy) — GET /v1/repricing/strategies
- [Repricing assignments: which listings are repriced with which strategy, floor and approval mode, with the last price moved, the next check and how many changes wait for approval.](https://crossly.net/docs/ref-listrepricingassignments) — GET /v1/repricing/assignments
- [Reprice a listing set, a saved listings view or a category with one strategy. The floor is never breached (breakEvenFloor raises it to cover cost); approvalMode "ask" records each change for approval instead of applying it.](https://crossly.net/docs/ref-createrepricingassignment) — POST /v1/repricing/assignments
- [Stop a repricing assignment. Its past decisions stay in /v1/reprice-events.](https://crossly.net/docs/ref-deleterepricingassignment) — DELETE /v1/repricing/assignments/{id}
- [Change a repricing assignment (any field; a new strategy starts from the params sent with it), or pause / resume it with enabled.](https://crossly.net/docs/ref-updaterepricingassignment) — PATCH /v1/repricing/assignments/{id}
- [Every marketplace a sharing schedule can run on, with what it supports: share and/or bump, parties, follow-back and return shares.](https://crossly.net/docs/ref-listautomationsharingscheduleoptions) — GET /v1/automation/sharing-schedules/options
- [Sharing schedules: per marketplace, what is shared or bumped, in which order and pace, in which active window, how many rounds a day, with on/off, the last and the next run.](https://crossly.net/docs/ref-listautomationsharingschedules) — GET /v1/automation/sharing-schedules
- [Create a sharing schedule for one marketplace: action (share | bump), source (closet | party with partyIds), order, pace, perRunCap, dailyCap, window { start, end }, days (0 = Sunday), roundsPerDay, timezone, filters, followBack, returnShare. Unsent settings default; it starts on unless enabled is false.](https://crossly.net/docs/ref-createautomationsharingschedule) — POST /v1/automation/sharing-schedules
- [One sharing schedule.](https://crossly.net/docs/ref-getautomationsharingschedule) — GET /v1/automation/sharing-schedules/{id}
- [Remove a sharing schedule. Its workflow is archived; its runs stay readable.](https://crossly.net/docs/ref-deleteautomationsharingschedule) — DELETE /v1/automation/sharing-schedules/{id}
- [Change a sharing schedule (any setting; the marketplace is fixed), or pause / resume it with enabled.](https://crossly.net/docs/ref-updateautomationsharingschedule) — PATCH /v1/automation/sharing-schedules/{id}
- [Share now: run one round of the schedule right away (the store's automation guardrails still apply).](https://crossly.net/docs/ref-createautomationsharingschedulerun) — POST /v1/automation/sharing-schedules/{id}/run
- [Flip an automation rule between active and inactive.](https://crossly.net/docs/ref-createautomationruletoggle) — POST /v1/automation/rules/{id}/toggle
- [Fire an automation rule immediately.](https://crossly.net/docs/ref-createautomationrulerunnow) — POST /v1/automation/rules/{id}/run-now
- [Import one or more rules from recipe JSON (single or bundle).](https://crossly.net/docs/ref-createautomationruleimport) — POST /v1/automation/rules/import
- [Dry-run validate one or more recipes against the live catalog.](https://crossly.net/docs/ref-createautomationrulevalidaterecipe) — POST /v1/automation/rules/validate-recipe
- [Pause every automation of the store.](https://crossly.net/docs/ref-createautomationpause) — POST /v1/automation/pause
- [Resume the store's automations.](https://crossly.net/docs/ref-createautomationresume) — POST /v1/automation/resume
- [Whether labels print automatically: enabled, workflowId, lastPrintedAt, printedToday.](https://crossly.net/docs/ref-getautomationautoprint) — GET /v1/automation/auto-print
- [Turn auto-print labels on or off. On creates the one "Auto-print labels" workflow (or re-enables it); it never buys a label; labels print once per parcel and only while your print agent is online. Pause and quiet hours apply.](https://crossly.net/docs/ref-updateautomationautoprint) — PUT /v1/automation/auto-print

---

<sub>Source: [https://crossly.net/docs/ref-automation](https://crossly.net/docs/ref-automation). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
