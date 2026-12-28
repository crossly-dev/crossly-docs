<!-- Synced from https://crossly.net/docs/ref-marketing.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Marketing

> Read this page on crossly.net: **[crossly.net/docs/ref-marketing](https://crossly.net/docs/ref-marketing)**, the always-current version.

Endpoints in Marketing.

- [The store’s email list, newest first. Filters: `q` (email or name), `source`, `status` (subscribed | unsubscribed | all; default subscribed), `tag`, `sort` (newest | oldest | email), `page`, `pageSize` (≤ 100).](https://crossly.net/docs/ref-listmarketingsubscribers) — GET /v1/marketing/subscribers
- [Add one address to the store’s list: `{ email, name?, tags?, attested: true }`. `attested` confirms the person agreed to get the store’s emails. Someone who unsubscribed cannot be re-added.](https://crossly.net/docs/ref-createmarketingsubscriber) — POST /v1/marketing/subscribers
- [Import up to 5,000 addresses: `{ rows: [{ email, name?, tags? }], tags?, attested: true }`. Answers how many were added and updated, and each skipped row (invalid, duplicate, or a person who unsubscribed).](https://crossly.net/docs/ref-createmarketingsubscriberimport) — POST /v1/marketing/subscribers/import
- [Replace a subscriber’s tags: `{ tags: string[] }` (≤ 20).](https://crossly.net/docs/ref-updatemarketingsubscribertag) — PUT /v1/marketing/subscribers/{id}/tags
- [Take a subscriber off the store’s list. Only the person can join again, from the store’s site.](https://crossly.net/docs/ref-createmarketingsubscriberunsubscribe) — POST /v1/marketing/subscribers/{id}/unsubscribe
- [The store’s segments, newest first, each with its rules and last member count.](https://crossly.net/docs/ref-listmarketingsegments) — GET /v1/marketing/segments
- [Create a segment: `{ name, rules: { match: all|any, conditions: [{ field, op, value }], includeHandles?, includeEmails? } }`. Fields: orders_count, total_spent_cents, last_order_days, loyalty_tier, watched_not_bought, bought_category, bought_brand, subscriber_source, subscribed, subscriber_tag, store_credit_cents, rental_customer, wholesale_buyer.](https://crossly.net/docs/ref-createmarketingsegment) — POST /v1/marketing/segments
- [Count who a rule set would hold, without saving it: `{ count, subscribedCount, sample, truncated }`.](https://crossly.net/docs/ref-createmarketingsegmentpreview) — POST /v1/marketing/segments/preview
- [One segment.](https://crossly.net/docs/ref-getmarketingsegment) — GET /v1/marketing/segments/{id}
- [Rename a segment or replace its rules: `{ name?, rules? }`. The member count is refreshed.](https://crossly.net/docs/ref-updatemarketingsegment) — PUT /v1/marketing/segments/{id}
- [Delete a segment. A discount code kept to it stops applying until another segment is picked.](https://crossly.net/docs/ref-deletemarketingsegment) — DELETE /v1/marketing/segments/{id}
- [Add customers to a segment by hand: `{ handles?: string[], emails?: string[] }` (≤ 500 each). They are members whatever the conditions say.](https://crossly.net/docs/ref-createmarketingsegmentmember) — POST /v1/marketing/segments/{id}/members
- [The store’s email campaigns, newest first, each with its status and counts (sent, opened, clicked, unsubscribed). Filters: `q` (name), `status`, `page`, `pageSize` (≤ 100).](https://crossly.net/docs/ref-listmarketingcampaigns) — GET /v1/marketing/campaigns
- [Create a draft campaign: `{ name, subject?, preheader?, blocks?, audience?: { kind: subscribers } | { kind: segment, segmentId }, footerAddress?, credentialId? }`. Blocks: hero, text, listings (picks, newest or a saved listings view), discount (a code), live (a show), drop, button. Nothing is sent until …/send.](https://crossly.net/docs/ref-createmarketingcampaign) — POST /v1/marketing/campaigns
- [Preview unsaved campaign content (`{ edits }`: any create fields): who would get it and the rendered email, plus blocks that do not resolve. Nothing is saved.](https://crossly.net/docs/ref-createmarketingcampaignpreview) — POST /v1/marketing/campaigns/preview
- [One campaign: its content, audience, status and counts.](https://crossly.net/docs/ref-getmarketingcampaign) — GET /v1/marketing/campaigns/{id}
- [Change a draft campaign (any field of create). A scheduled campaign must be unscheduled (…/cancel) first.](https://crossly.net/docs/ref-updatemarketingcampaign) — PUT /v1/marketing/campaigns/{id}
- [Delete a draft or canceled campaign. A sent campaign keeps its results.](https://crossly.net/docs/ref-deletemarketingcampaign) — DELETE /v1/marketing/campaigns/{id}
- [Who would get it (eligible, skipped) and the email rendered for one sample address, plus any block that does not resolve (a code that ended, a show that is over). `{ edits? }` previews unsaved changes.](https://crossly.net/docs/ref-createmarketingcampaignpreviewbyid) — POST /v1/marketing/campaigns/{id}/preview
- [Send the campaign to one address (`{ email }`), subject marked [Test], from the store’s own sender.](https://crossly.net/docs/ref-createmarketingcampaigntest) — POST /v1/marketing/campaigns/{id}/test
- [Send a draft now or schedule it: `{ scheduledAt? }` (ISO time, at most 60 days ahead; omitted = now). It emails real people from the store’s own sender: agents stage it as the campaigns_send agent change for a person to approve.](https://crossly.net/docs/ref-createmarketingcampaignsend) — POST /v1/marketing/campaigns/{id}/send
- [Unschedule a scheduled campaign (it goes back to draft) or stop one that is sending (what went stays sent).](https://crossly.net/docs/ref-createmarketingcampaigncancel) — POST /v1/marketing/campaigns/{id}/cancel
- [The per-recipient log: each address with its status (queued, sent, skipped and why, failed) and when it was opened and clicked. `?status&page&pageSize` (≤ 200).](https://crossly.net/docs/ref-listmarketingcampaignsends) — GET /v1/marketing/campaigns/{id}/sends
- [The store’s five prebuilt email flows (abandoned cart, browse abandonment, win-back, back in stock, post-purchase): on or off, delay, auto-code, subject and intro.](https://crossly.net/docs/ref-listmarketingflows) — GET /v1/marketing/flows
- [Change a flow: `{ enabled?, delay?, autoCode?: { enabled, percentOff }, subject?, intro?, footerAddress? }`. Delay is in the flow’s unit (hours, or days for win-back and post-purchase). Switching on needs a postal address and an email sender for the store.](https://crossly.net/docs/ref-updatemarketingflow) — PUT /v1/marketing/flows/{kind}

---

<sub>Source: [https://crossly.net/docs/ref-marketing](https://crossly.net/docs/ref-marketing). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
