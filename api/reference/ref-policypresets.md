<!-- Synced from https://crossly.net/docs/ref-policypresets.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# PolicyPresets

> Read this page on crossly.net: **[crossly.net/docs/ref-policypresets](https://crossly.net/docs/ref-policypresets)**, the always-current version.

Endpoints in PolicyPresets.

- [Check whether a shipping policy ships to an address.](https://crossly.net/docs/ref-creategeolocationcheck) — POST /v1/geo/location-check
- [List the seller's return / shipping / payment / pricing policy presets (no kind = the three listing kinds). meta.migrationNotices lists defaults the policy migration demoted (kind still has no default).](https://crossly.net/docs/ref-listpolicypresets) — GET /v1/policy-presets
- [Create a return / shipping / payment / pricing policy preset.](https://crossly.net/docs/ref-createpolicypreset) — POST /v1/policy-presets
- [The connected platform accounts a policy can apply to ("Where this applies").](https://crossly.net/docs/ref-listpolicypresetaccounts) — GET /v1/policy-presets/accounts
- [One policy: its fields, how many listings use it, where it applies per platform account (use this policy / the marketplace's own setting / default for that marketplace) with what each marketplace receives, and its history.](https://crossly.net/docs/ref-getpolicypreset) — GET /v1/policy-presets/{id}
- [Delete a policy preset. Listings that used it switch to the default preset of its kind.](https://crossly.net/docs/ref-deletepolicypreset) — DELETE /v1/policy-presets/{id}
- [Update a policy preset.](https://crossly.net/docs/ref-updatepolicypreset) — PATCH /v1/policy-presets/{id}
- [Settings that fit no policy kind: vacation mode (schedule, scope, message, auto-actions).](https://crossly.net/docs/ref-getpolicygeneral) — GET /v1/policies/general
- [Save vacation mode: on now or scheduled, everywhere or chosen accounts, message, auto-actions.](https://crossly.net/docs/ref-updatepolicygeneral) — PUT /v1/policies/general
- [The store's shipping / return / payment policy presets by kind, with each kind's default (X-Storefront-Id, else the default store).](https://crossly.net/docs/ref-getpolicy) — GET /v1/policies
- [Copy a policy preset ("<name> (copy)", never the default; a pricing copy applies nowhere yet).](https://crossly.net/docs/ref-createpolicypresetduplicate) — POST /v1/policy-presets/{id}/duplicate
- [Replace where a policy applies: per platform account, push (use this policy), marketplace (the marketplace's own setting, optionally an eBay business policy id) or off (pricing), and isDefault (default for that marketplace).](https://crossly.net/docs/ref-updatepolicypresetapplication) — PUT /v1/policy-presets/{id}/applications

---

<sub>Source: [https://crossly.net/docs/ref-policypresets](https://crossly.net/docs/ref-policypresets). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
