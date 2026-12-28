<!-- Synced from https://crossly.net/docs/ref-team.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Team

> Read this page on crossly.net: **[crossly.net/docs/ref-team](https://crossly.net/docs/ref-team)**, the always-current version.

Endpoints in Team.

- [List pending team invitations + active members.](https://crossly.net/docs/ref-getteam) — GET /v1/team
- [List team members with the stores each staffs (search, store, preset, permission, status, last active).](https://crossly.net/docs/ref-listteammembers) — GET /v1/team/members
- [List team invitations with the stores each adds the person to.](https://crossly.net/docs/ref-listteaminvites) — GET /v1/team/invites
- [Invite someone to one or more stores, each with its permissions; returns the one-time accept URL.](https://crossly.net/docs/ref-createteaminvite) — POST /v1/team/invites
- [The stores whose team you may see, invite to and manage.](https://crossly.net/docs/ref-listteamstores) — GET /v1/team/stores
- [One team member: added, last active and the stores they staff.](https://crossly.net/docs/ref-getteammember) — GET /v1/team/members/{id}
- [A member's permissions and limits in one store (`all` = all current and future stores).](https://crossly.net/docs/ref-getteammemberstore) — GET /v1/team/members/{id}/stores/{store}
- [Set a member's permissions and limits in one store.](https://crossly.net/docs/ref-updateteammemberstore) — PUT /v1/team/members/{id}/stores/{store}
- [Remove a team member from one store (their other stores stay).](https://crossly.net/docs/ref-deleteteammemberstore) — DELETE /v1/team/members/{id}/stores/{store}
- [List the saved custom team roles, each with how many store grants follow it.](https://crossly.net/docs/ref-listteamroles) — GET /v1/team/roles
- [Save a custom team role: a name and the store permissions it holds.](https://crossly.net/docs/ref-createteamrole) — POST /v1/team/roles
- [One saved team role with the store grants following it.](https://crossly.net/docs/ref-getteamrole) — GET /v1/team/roles/{id}
- [Delete a saved team role; grants following it keep what they hold, as custom grants.](https://crossly.net/docs/ref-deleteteamrole) — DELETE /v1/team/roles/{id}
- [Change a saved team role; a permission change reaches every store grant following it.](https://crossly.net/docs/ref-updateteamrole) — PATCH /v1/team/roles/{id}
- [The team's two-step sign-in rule, with which teammates have a second factor.](https://crossly.net/docs/ref-getteamsecurity) — GET /v1/team/security
- [Require (or stop requiring) two-step sign-in of every teammate.](https://crossly.net/docs/ref-updateteamsecurity) — PATCH /v1/team/security
- [A teammate's access window (end date) and working hours.](https://crossly.net/docs/ref-getteammembergovernance) — GET /v1/team/members/{id}/governance
- [Set or clear a teammate's access window (end date) and working hours.](https://crossly.net/docs/ref-updateteammembergovernance) — PATCH /v1/team/members/{id}/governance
- [Who gets each alert group of a store: the owner, routed teammates, and the teammates' channels.](https://crossly.net/docs/ref-getteamalertrouting) — GET /v1/team/alert-routing
- [Set who gets one alert group's alerts in a store (teammates, the owner, channels).](https://crossly.net/docs/ref-updateteamalertrouting) — PATCH /v1/team/alert-routing
- [The teammates work can be assigned to (active seats; isMe marks yours).](https://crossly.net/docs/ref-getassignee) — GET /v1/assignees
- [Issue a team invitation; returns the one-time accept URL (nothing is emailed).](https://crossly.net/docs/ref-createteaminvite2) — POST /v1/team/invite
- [Accept a team invitation by the raw token from its link.](https://crossly.net/docs/ref-createteamaccept) — POST /v1/team/accept
- [Revoke a pending invite OR an active team member.](https://crossly.net/docs/ref-createteamrevoke) — POST /v1/team/revoke
- [Leave every team this user is currently a member of.](https://crossly.net/docs/ref-createteamleave) — POST /v1/team/leave
- [Update a team member's scopes (owner only).](https://crossly.net/docs/ref-updateteam) — PATCH /v1/team/{memberId}
- [Add a team member to a store with its permissions.](https://crossly.net/docs/ref-createteammemberstore) — POST /v1/team/members/{id}/stores

---

<sub>Source: [https://crossly.net/docs/ref-team](https://crossly.net/docs/ref-team). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
