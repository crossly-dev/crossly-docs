<!-- Synced from https://crossly.net/docs/ref-worlds-team.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Worlds team

> Read this page on crossly.net: **[crossly.net/docs/ref-worlds-team](https://crossly.net/docs/ref-worlds-team)**, the always-current version.

Endpoints in Worlds team.

- [The team: owner, collaborators with roles (owner, admin, editor, scripter, builder, tester, analyst), your role and permissions, the plan cap.](https://crossly.net/docs/ref-getworldexperienceteam) — GET /v1/worlds/experiences/{experienceId}/team
- [Invite a Crossly handle with a role. Owner or admin; only the owner makes admins. Counts against the owner's plan cap.](https://crossly.net/docs/ref-createworldexperiencecollaborator) — POST /v1/worlds/experiences/{experienceId}/collaborators
- [Remove a collaborator, or leave (your own user id). Their revenue share returns to the owner from next month.](https://crossly.net/docs/ref-deleteworldexperiencecollaborator) — DELETE /v1/worlds/experiences/{experienceId}/collaborators/{userId}
- [Change a collaborator's role.](https://crossly.net/docs/ref-updateworldexperiencecollaborator) — PATCH /v1/worlds/experiences/{experienceId}/collaborators/{userId}
- [Experiences you are invited to or work on, with your role.](https://crossly.net/docs/ref-listworldcollaborations) — GET /v1/worlds/collaborations
- [Accept an invitation.](https://crossly.net/docs/ref-createworldcollaborationaccept) — POST /v1/worlds/collaborations/{experienceId}/accept
- [Decline an invitation.](https://crossly.net/docs/ref-createworldcollaborationdecline) — POST /v1/worlds/collaborations/{experienceId}/decline
- [Activity history, newest first: who changed what, when, from where (studio, api, mcp, cli); instance changes are revertible.](https://crossly.net/docs/ref-listworldexperienceactivity) — GET /v1/worlds/experiences/{experienceId}/activity
- [Revert an instance change: its undo is applied as a new edit by you; anything changed since by others is left alone.](https://crossly.net/docs/ref-createworldexperienceactivityrevert) — POST /v1/worlds/experiences/{experienceId}/activity/{activityId}/revert
- [Revenue split of the creator share: current, scheduled, history.](https://crossly.net/docs/ref-getworldexperiencesplit) — GET /v1/worlds/experiences/{experienceId}/splits
- [Owner only: split the creator share (70% of net) in basis points summing to 10000. Takes effect the 1st of next month; every party is notified. The 70% total never changes.](https://crossly.net/docs/ref-updateworldexperiencesplit) — PUT /v1/worlds/experiences/{experienceId}/splits
- [The live co-editing document of a place (node ids every editor shares), its op sequence and your role.](https://crossly.net/docs/ref-getworldexperienceplacecollab) — GET /v1/worlds/experiences/{experienceId}/places/{placeId}/collab
- [Ops after a sequence number, grouped by batch. 409 resync when they are no longer kept: reload the session.](https://crossly.net/docs/ref-getworldexperienceplacecollabop) — GET /v1/worlds/experiences/{experienceId}/places/{placeId}/collab/ops
- [Apply a batch of ops (insert, delete, move, prop, attr, name, tags, world) in server order. Each op is checked against your role; a retried batch id is answered, not re-applied.](https://crossly.net/docs/ref-createworldexperienceplacecollabop) — POST /v1/worlds/experiences/{experienceId}/places/{placeId}/collab/ops
- [Write the session into the place draft now (publishing and cloud tests do this themselves).](https://crossly.net/docs/ref-createworldexperienceplacecollabsave) — POST /v1/worlds/experiences/{experienceId}/places/{placeId}/collab/save
- [Your script drafts in this place, with whether someone committed since you started.](https://crossly.net/docs/ref-listworldexperienceplacecollabscripts) — GET /v1/worlds/experiences/{experienceId}/places/{placeId}/collab/scripts
- [Save your own draft of a script (needs edit scripts).](https://crossly.net/docs/ref-updateworldexperienceplacecollabscript) — PUT /v1/worlds/experiences/{experienceId}/places/{placeId}/collab/scripts/{nodeId}
- [Discard your draft of a script.](https://crossly.net/docs/ref-deleteworldexperienceplacecollabscript) — DELETE /v1/worlds/experiences/{experienceId}/places/{placeId}/collab/scripts/{nodeId}
- [Commit your draft with a three-way merge. 409 merge_conflict carries the merged text with conflict blocks and the current source.](https://crossly.net/docs/ref-createworldexperienceplacecollabscriptcommit) — POST /v1/worlds/experiences/{experienceId}/places/{placeId}/collab/scripts/{nodeId}/commit

---

<sub>Source: [https://crossly.net/docs/ref-worlds-team](https://crossly.net/docs/ref-worlds-team). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
