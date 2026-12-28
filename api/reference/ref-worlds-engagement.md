<!-- Synced from https://crossly.net/docs/ref-worlds-engagement.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Worlds engagement

> Read this page on crossly.net: **[crossly.net/docs/ref-worlds-engagement](https://crossly.net/docs/ref-worlds-engagement)**, the always-current version.

Endpoints in Worlds engagement.

- [Notification templates: key, title and body with {placeholders}, review status (approved ones can be sent).](https://crossly.net/docs/ref-listworldexperiencenotificationtemplates) — GET /v1/worlds/experiences/{experienceId}/notification-templates
- [Create or reword a template. Clean words with no link are approved at once; anything the text filter flags, or any link, waits for Crossly review (24 h). Rewording re-reviews.](https://crossly.net/docs/ref-updateworldexperiencenotificationtemplate) — PUT /v1/worlds/experiences/{experienceId}/notification-templates/{key}
- [Retire a template: sends by its key stop.](https://crossly.net/docs/ref-createworldexperiencenotificationtemplateretire) — POST /v1/worlds/experiences/{experienceId}/notification-templates/{key}/retire
- [Send an approved template to one player (sub) or up to 100 (subs). Only players who turned notifications on, 13+, not banned, at most 2 a day per player and outside their quiet hours receive it; every other send is logged as suppressed with its reason.](https://crossly.net/docs/ref-createworldexperiencenotification) — POST /v1/worlds/experiences/{experienceId}/notifications
- [Sends over the last N days (default 7, max 90): delivered, suppressed by reason, per template, and how many players turned notifications on.](https://crossly.net/docs/ref-getworldexperiencenotificationreport) — GET /v1/worlds/experiences/{experienceId}/notifications/report
- [Your scheduled Experience Events (upcoming, live and the last 30 days) with RSVP counts.](https://crossly.net/docs/ref-listworldexperienceexperienceevents) — GET /v1/worlds/experiences/{experienceId}/experience-events
- [Schedule an Experience Event shown on the game's card: title, description, start/end (5 min–14 days, ≤ 180 days ahead), thumbnail, place. With liveEventId it follows that live-ops event's schedule.](https://crossly.net/docs/ref-createworldexperienceexperienceevent) — POST /v1/worlds/experiences/{experienceId}/experience-events
- [Change an event. A started event keeps its start; a new start time earns RSVPs a new reminder.](https://crossly.net/docs/ref-updateworldexperienceexperienceevent) — PATCH /v1/worlds/experiences/{experienceId}/experience-events/{eventId}
- [Cancel an event (it disappears from the game's card; no reminder goes out).](https://crossly.net/docs/ref-createworldexperienceexperienceeventcancel) — POST /v1/worlds/experiences/{experienceId}/experience-events/{eventId}/cancel
- [Whether you turned this experience's notifications on.](https://crossly.net/docs/ref-getworldexperiencenotificationoptin) — GET /v1/worlds/experiences/{experienceId}/notifications/opt-in
- [Turn this experience's notifications on or off for you. timeZone (IANA) keeps them out of your night.](https://crossly.net/docs/ref-updateworldexperiencenotificationoptin) — PUT /v1/worlds/experiences/{experienceId}/notifications/opt-in
- [Every experience whose notifications you turned on.](https://crossly.net/docs/ref-listworldmenotificationoptins) — GET /v1/worlds/me/notification-opt-ins
- [Events you are going to that have not ended.](https://crossly.net/docs/ref-listworldmeexperienceevents) — GET /v1/worlds/me/experience-events
- [RSVP (going: true) or take it back. remind: true also turns the experience's notifications on, so the 15-minute reminder can reach you.](https://crossly.net/docs/ref-createworldexperienceexperienceeventrsvp) — POST /v1/worlds/experiences/{experienceId}/experience-events/{eventId}/rsvp
- [An experience's upcoming and live events as players see them, with whether you are going.](https://crossly.net/docs/ref-listworldexperienceexperienceeventupcoming) — GET /v1/worlds/experiences/{experienceId}/experience-events/upcoming
- [Events across public experiences in the next 7 days (and live now), soonest first — the Carnival Plaza's "Coming up" board.](https://crossly.net/docs/ref-listworldexperienceeventupcoming) — GET /v1/worlds/experience-events/upcoming

---

<sub>Source: [https://crossly.net/docs/ref-worlds-engagement](https://crossly.net/docs/ref-worlds-engagement). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
