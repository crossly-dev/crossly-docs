<!-- Synced from https://crossly.net/docs/ref-lookbooks.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Lookbooks

> Read this page on crossly.net: **[crossly.net/docs/ref-lookbooks](https://crossly.net/docs/ref-lookbooks)**, the always-current version.

Endpoints in Lookbooks.

- [Your lookbooks: id, slug, title, published, current design version and item count.](https://crossly.net/docs/ref-listlookbooks) — GET /v1/lookbooks
- [Create a lookbook. Pass templateId (classic, editorial, hero, magazine, drop, sale, postcard) to start it from a template styled with your storefront brand kit.](https://crossly.net/docs/ref-createlookbook) — POST /v1/lookbooks
- [A lookbook design document (pages of text, photo, listing, shape and sticker elements) with live listing title/price/photo, your brand kit and rendered page images.](https://crossly.net/docs/ref-getlookbookdesign) — GET /v1/lookbooks/{id}/design
- [Save a new design version. Images must already be on the Crossly CDN; listings must be your own Crossly listings. Pass baseVersion to get a 409 instead of overwriting a newer save.](https://crossly.net/docs/ref-updatelookbookdesign) — PUT /v1/lookbooks/{id}/design
- [Make a share link for someone without a Crossly login: role view, comment or edit; expires after ttlHours (1 to 2160, default 168). The url is shown once.](https://crossly.net/docs/ref-createlookbooksharelink) — POST /v1/lookbooks/{id}/share-links
- [Your BYOK email providers (SMTP, Mailgun, SendGrid, SES, Resend, Postmark, Brevo, Mailjet, SparkPost, MailerSend, Mandrill, Plunk and more): label, from address, default, last test. Secrets are never returned.](https://crossly.net/docs/ref-listemailproviders) — GET /v1/email-providers
- [Set what an email provider sends: uses ⊆ [lookbooks, invoices, receipts]. lookbooks is always on; invoices = wholesale invoices and quotes, receipts = other buyer notices, sent from this address instead of from Crossly.](https://crossly.net/docs/ref-updateemailproviderus) — PUT /v1/email-providers/{id}/uses
- [Preview a lookbook email campaign without sending: how many of the audience can receive it (opted in, not suppressed) and the rendered HTML/text.](https://crossly.net/docs/ref-createlookbookcampaignpreview) — POST /v1/lookbook-campaigns/preview
- [Your lookbook campaigns, newest first, with sent / failed / skipped / opened / clicked / bounced / unsubscribed counts.](https://crossly.net/docs/ref-listlookbookcampaigns) — GET /v1/lookbook-campaigns
- [Email a lookbook to customers now or at scheduledAt. Audience kind subscribers | all | repeat | segment {filters} | handles {handles}; only people with marketing consent who have not unsubscribed receive it.](https://crossly.net/docs/ref-createlookbookcampaign) — POST /v1/lookbook-campaigns
- [One lookbook campaign and its counts.](https://crossly.net/docs/ref-getlookbookcampaign) — GET /v1/lookbook-campaigns/{id}
- [Per-recipient results for a campaign: status (queued, sent, failed, skipped + reason), provider message id, opens, clicks, bounce, unsubscribe.](https://crossly.net/docs/ref-listlookbookcampaignrecipients) — GET /v1/lookbook-campaigns/{id}/recipients
- [Cancel a scheduled campaign or stop one that is sending (emails already sent stay sent).](https://crossly.net/docs/ref-createlookbookcampaigncancel) — POST /v1/lookbook-campaigns/{id}/cancel
- [Print-and-mail jobs (beta): provider, format, pieces, estimate, status and per-piece results.](https://crossly.net/docs/ref-listprintmailjobs) — GET /v1/print-mail/jobs
- [Draft a printed lookbook mailing (beta): renders the print-ready PDF with bleed and estimates the cost from your per-piece price. Mails nothing until confirmed.](https://crossly.net/docs/ref-createprintmailjob) — POST /v1/print-mail/jobs
- [Confirm a drafted print job: acknowledgeCharges must be true and pieces must equal the job's piece count. Your Lob or PostGrid account is billed.](https://crossly.net/docs/ref-createprintmailjobconfirm) — POST /v1/print-mail/jobs/{id}/confirm

---

<sub>Source: [https://crossly.net/docs/ref-lookbooks](https://crossly.net/docs/ref-lookbooks). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
