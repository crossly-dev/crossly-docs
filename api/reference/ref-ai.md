<!-- Synced from https://crossly.net/docs/ref-ai.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# AI

> Read this page on crossly.net: **[crossly.net/docs/ref-ai](https://crossly.net/docs/ref-ai)**, the always-current version.

Endpoints in AI.

- [BYO-key state for the calling user.](https://crossly.net/docs/ref-getaistatus) — GET /v1/ai/status
- [Static catalog of supported AI providers.](https://crossly.net/docs/ref-getaiprovider) — GET /v1/ai/providers
- [Save a BYO-key for an AI provider on the store and make it the store's default.](https://crossly.net/docs/ref-updateaikey) — PUT /v1/ai/key
- [Remove the store's BYO-key for a provider.](https://crossly.net/docs/ref-deleteaikey) — DELETE /v1/ai/key
- [Live-ping a candidate BYO-key.](https://crossly.net/docs/ref-createaitestkey) — POST /v1/ai/test-key
- [SEO-rewrite a listing title.](https://crossly.net/docs/ref-createaienhancetitle) — POST /v1/ai/enhance-title
- [SEO-rewrite a listing description.](https://crossly.net/docs/ref-createaienhancedescription) — POST /v1/ai/enhance-description
- [Rewrite title + description + tags in one call.](https://crossly.net/docs/ref-createaienhancelisting) — POST /v1/ai/enhance-listing
- [Structured data extraction from a receipt photo.](https://crossly.net/docs/ref-createaiextractreceipt) — POST /v1/ai/extract-receipt
- [Generate full listing fields from up to 4 image URLs.](https://crossly.net/docs/ref-createaigeneratelisting) — POST /v1/ai/generate-listing
- [Generate full listing fields from base64 photos.](https://crossly.net/docs/ref-createaimagiclisting) — POST /v1/ai/magic-listing
- [Taxonomy guess from a single image URL.](https://crossly.net/docs/ref-createaicategorize) — POST /v1/ai/categorize
- [Taxonomy guess from a single base64 image.](https://crossly.net/docs/ref-createaicategorizefromimage) — POST /v1/ai/categorize-from-image
- [In-app help Q&A grounded in supplied docs.](https://crossly.net/docs/ref-createaihelp) — POST /v1/ai/help
- [Draft store copy (ads, branding, policy wording, lookbook copy) from the facts you give, on your AI key.](https://crossly.net/docs/ref-createaicopy) — POST /v1/ai/copy
- [The store's AI provider keys with their scopes and priority (never the key).](https://crossly.net/docs/ref-getaikey) — GET /v1/ai/keys
- [Connect an AI provider key to the store, with scopes and priority.](https://crossly.net/docs/ref-createaikey) — POST /v1/ai/keys
- [Which key runs each AI feature (store providers, your personal key, Crossly credits) and its calls in the last 30 days.](https://crossly.net/docs/ref-getaikeyresolution) — GET /v1/ai/keys/resolution
- [Test an AI provider key before saving it.](https://crossly.net/docs/ref-createaikeytest) — POST /v1/ai/keys/test
- [Disconnect an AI provider key.](https://crossly.net/docs/ref-deleteaikeybyid) — DELETE /v1/ai/keys/{id}
- [Edit an AI key: replace it, rename it, or change its scopes, priority and models.](https://crossly.net/docs/ref-updateaikeybyid) — PATCH /v1/ai/keys/{id}
- [Re-test a saved AI key.](https://crossly.net/docs/ref-createaikeytestbyid) — POST /v1/ai/keys/{id}/test
- [Which AI provider serves each feature of the store, in order, and whether it is on.](https://crossly.net/docs/ref-getairouting) — GET /v1/ai/routing
- [Set one AI feature's provider chain, model or on/off.](https://crossly.net/docs/ref-updateairouting) — PUT /v1/ai/routing/{scope}
- [Build the AI product-photo prompt for a listing (no image is generated).](https://crossly.net/docs/ref-createlistingaiimageprompt) — POST /v1/listings/ai-image/prompt
- [Generate a listing photo with the caller's own image-provider key; the result is marked AI-generated.](https://crossly.net/docs/ref-createlistingaiimage) — POST /v1/listings/ai-image
- [Choose the AI image provider/model, independently of the text provider.](https://crossly.net/docs/ref-updateaiimageconfig) — PUT /v1/ai/image-config

---

<sub>Source: [https://crossly.net/docs/ref-ai](https://crossly.net/docs/ref-ai). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
