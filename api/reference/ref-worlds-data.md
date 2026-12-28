<!-- Synced from https://crossly.net/docs/ref-worlds-data.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Worlds data

> Read this page on crossly.net: **[crossly.net/docs/ref-worlds-data](https://crossly.net/docs/ref-worlds-data)**, the always-current version.

Endpoints in Worlds data.

- [Live quotas and usage: CCU, request budgets per minute, DataStore storage, MemoryStore memory.](https://crossly.net/docs/ref-getworldexperiencedatausage) — GET /v1/worlds/experiences/{experienceId}/data/usage
- [The DataStores of an experience, with key counts and bytes.](https://crossly.net/docs/ref-listworldexperiencedatastores) — GET /v1/worlds/experiences/{experienceId}/datastores
- [Keys of a DataStore in key order; ?prefix=&scope=&cursor=&limit=.](https://crossly.net/docs/ref-listworldexperiencedatastoreentries) — GET /v1/worlds/experiences/{experienceId}/datastores/{store}/entries
- [The current value of a key: version (ETag "v<n>"), userIds and attributes.](https://crossly.net/docs/ref-getworldexperiencedatastoreentry) — GET /v1/worlds/experiences/{experienceId}/datastores/{store}/entries/{key}
- [Write a new version. If-Match "v<n>" (or ifVersion) writes only at that version; If-None-Match: * only if absent. 412 on a mismatch.](https://crossly.net/docs/ref-updateworldexperiencedatastoreentry) — PUT /v1/worlds/experiences/{experienceId}/datastores/{store}/entries/{key}
- [Remove a key (a tombstone version; history stays readable for 30 days). Honours If-Match.](https://crossly.net/docs/ref-deleteworldexperiencedatastoreentry) — DELETE /v1/worlds/experiences/{experienceId}/datastores/{store}/entries/{key}
- [Atomically add `by` to a numeric key (absent counts as 0).](https://crossly.net/docs/ref-createworldexperiencedatastoreentryincrement) — POST /v1/worlds/experiences/{experienceId}/datastores/{store}/entries/{key}/increment
- [Versions of a key, newest first (30-day history; the current version is kept).](https://crossly.net/docs/ref-listworldexperiencedatastoreentryversions) — GET /v1/worlds/experiences/{experienceId}/datastores/{store}/entries/{key}/versions
- [One version of a key, including a removed one.](https://crossly.net/docs/ref-getworldexperiencedatastoreentryversion) — GET /v1/worlds/experiences/{experienceId}/datastores/{store}/entries/{key}/versions/{version}
- [An OrderedStore page ranked by value; ?order=desc|asc&min=&max=&cursor=&limit=.](https://crossly.net/docs/ref-getworldexperienceordered) — GET /v1/worlds/experiences/{experienceId}/ordered/{store}
- [One OrderedStore entry.](https://crossly.net/docs/ref-getworldexperienceorderedentry) — GET /v1/worlds/experiences/{experienceId}/ordered/{store}/entries/{key}
- [Set an OrderedStore entry to a whole number.](https://crossly.net/docs/ref-updateworldexperienceorderedentry) — PUT /v1/worlds/experiences/{experienceId}/ordered/{store}/entries/{key}
- [Remove an OrderedStore entry.](https://crossly.net/docs/ref-deleteworldexperienceorderedentry) — DELETE /v1/worlds/experiences/{experienceId}/ordered/{store}/entries/{key}
- [Atomically add `by` to an OrderedStore entry.](https://crossly.net/docs/ref-createworldexperienceorderedentryincrement) — POST /v1/worlds/experiences/{experienceId}/ordered/{store}/entries/{key}/increment
- [Add an item to a MemoryStore queue (ttlSeconds ≤ 45 days, priority 0-1000).](https://crossly.net/docs/ref-createworldexperiencememoryqueueitem) — POST /v1/worlds/experiences/{experienceId}/memory/queues/{queue}/items
- [Read and hide up to `count` queue items for invisibilitySeconds; remove them with the readId.](https://crossly.net/docs/ref-createworldexperiencememoryqueueread) — POST /v1/worlds/experiences/{experienceId}/memory/queues/{queue}/read
- [Remove the items of one read (409 if the read lapsed).](https://crossly.net/docs/ref-deleteworldexperiencememoryqueueread) — DELETE /v1/worlds/experiences/{experienceId}/memory/queues/{queue}/reads/{readId}
- [Queue length (visible, in flight) and the head, without hiding anything.](https://crossly.net/docs/ref-getworldexperiencememoryqueue) — GET /v1/worlds/experiences/{experienceId}/memory/queues/{queue}
- [Items of a MemoryStore hash map (cursor-paged, unordered).](https://crossly.net/docs/ref-getworldexperiencememorymap) — GET /v1/worlds/experiences/{experienceId}/memory/maps/{map}
- [One MemoryStore hash map item with its version and expiry.](https://crossly.net/docs/ref-getworldexperiencememorymapbykey) — GET /v1/worlds/experiences/{experienceId}/memory/maps/{map}/{key}
- [Set a hash map item (ttlSeconds required; ifVersion for compare-and-set).](https://crossly.net/docs/ref-updateworldexperiencememorymap) — PUT /v1/worlds/experiences/{experienceId}/memory/maps/{map}/{key}
- [Remove a hash map item.](https://crossly.net/docs/ref-deleteworldexperiencememorymap) — DELETE /v1/worlds/experiences/{experienceId}/memory/maps/{map}/{key}
- [A MemoryStore sorted map in order (sortKey, then key); ?order=&cursor=&limit=.](https://crossly.net/docs/ref-getworldexperiencememorysorted) — GET /v1/worlds/experiences/{experienceId}/memory/sorted/{map}
- [One sorted map item.](https://crossly.net/docs/ref-getworldexperiencememorysortedbykey) — GET /v1/worlds/experiences/{experienceId}/memory/sorted/{map}/{key}
- [Set a sorted map item (ttlSeconds, optional sortKey and ifVersion).](https://crossly.net/docs/ref-updateworldexperiencememorysorted) — PUT /v1/worlds/experiences/{experienceId}/memory/sorted/{map}/{key}
- [Remove a sorted map item.](https://crossly.net/docs/ref-deleteworldexperiencememorysorted) — DELETE /v1/worlds/experiences/{experienceId}/memory/sorted/{map}/{key}
- [Publish a message (≤ 1 KB) to every live server of the experience subscribed to the topic.](https://crossly.net/docs/ref-createworldexperiencemessaging) — POST /v1/worlds/experiences/{experienceId}/messaging/{topic}

---

<sub>Source: [https://crossly.net/docs/ref-worlds-data](https://crossly.net/docs/ref-worlds-data). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
