<!-- Synced from https://crossly.net/docs/ref-worlds-http.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Worlds Http

> Read this page on crossly.net: **[crossly.net/docs/ref-worlds-http](https://crossly.net/docs/ref-worlds-http)**, the always-current version.

Endpoints in Worlds Http.

- [Http settings: declared domains with their review state, secret names (never values), limits and rules.](https://crossly.net/docs/ref-getworldexperiencehttp) — GET /v1/worlds/experiences/{experienceId}/http
- [Declare a domain server scripts may call (example.com or *.example.com). It is reviewed by a person before it works.](https://crossly.net/docs/ref-createworldexperiencehttpdomain) — POST /v1/worlds/experiences/{experienceId}/http/domains
- [Remove a domain: scripts lose access at once.](https://crossly.net/docs/ref-deleteworldexperiencehttpdomain) — DELETE /v1/worlds/experiences/{experienceId}/http/domains/{domainId}
- [Set a secret (UPPER_SNAKE name). Scripts reference it as Http.secret("NAME"); the value is never returned.](https://crossly.net/docs/ref-updateworldexperiencehttpsecret) — PUT /v1/worlds/experiences/{experienceId}/http/secrets/{name}
- [Delete a secret.](https://crossly.net/docs/ref-deleteworldexperiencehttpsecret) — DELETE /v1/worlds/experiences/{experienceId}/http/secrets/{name}

---

<sub>Source: [https://crossly.net/docs/ref-worlds-http](https://crossly.net/docs/ref-worlds-http). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
