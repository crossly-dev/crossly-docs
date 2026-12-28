<!-- Synced from https://crossly.net/docs/ref-worlds-packages.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Worlds packages

> Read this page on crossly.net: **[crossly.net/docs/ref-worlds-packages](https://crossly.net/docs/ref-worlds-packages)**, the always-current version.

Endpoints in Worlds packages.

- [Your package library: reusable models and modules, newest first, with how many places hold copies.](https://crossly.net/docs/ref-listworldpackages) — GET /v1/worlds/packages
- [Create a package (v1) from one node (place JSON) or from a node in a place — which then becomes copy v1, auto-updating.](https://crossly.net/docs/ref-createworldpackage) — POST /v1/worlds/packages
- [A package with its versions.](https://crossly.net/docs/ref-getworldpackage) — GET /v1/worlds/packages/{packageId}
- [Archive a package. Copies in places keep working; they just stop receiving updates.](https://crossly.net/docs/ref-deleteworldpackage) — DELETE /v1/worlds/packages/{packageId}
- [Rename a package or change its description.](https://crossly.net/docs/ref-updateworldpackage) — PATCH /v1/worlds/packages/{packageId}
- [Publish a new version; every auto-updating, unmodified copy in your places is updated through its co-editing session. Returns what happened per place.](https://crossly.net/docs/ref-createworldpackageversion) — POST /v1/worlds/packages/{packageId}/versions
- [One version, with its payload (one root node in place JSON).](https://crossly.net/docs/ref-getworldpackageversion) — GET /v1/worlds/packages/{packageId}/versions/{number}
- [List the latest version in the Toolbox as an asset of kind package (Toolbox review and pricing rules apply).](https://crossly.net/docs/ref-createworldpackagetoolbox) — POST /v1/worlds/packages/{packageId}/toolbox
- [Package copies in a place: version, newest version, modified, auto-update.](https://crossly.net/docs/ref-listworldexperienceplacepackages) — GET /v1/worlds/experiences/{experienceId}/places/{placeId}/packages
- [Insert a copy of a package (default: the newest version, auto-update on).](https://crossly.net/docs/ref-createworldexperienceplacepackage) — POST /v1/worlds/experiences/{experienceId}/places/{placeId}/packages
- [Update a copy to a version (default newest). A copy edited in the place needs force: true (its edits are replaced).](https://crossly.net/docs/ref-createworldexperienceplacepackageupdate) — POST /v1/worlds/experiences/{experienceId}/places/{placeId}/packages/{nodeId}/update
- [Turn auto-update on or off for one copy.](https://crossly.net/docs/ref-updateworldexperienceplacepackage) — PATCH /v1/worlds/experiences/{experienceId}/places/{placeId}/packages/{nodeId}

---

<sub>Source: [https://crossly.net/docs/ref-worlds-packages](https://crossly.net/docs/ref-worlds-packages). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
