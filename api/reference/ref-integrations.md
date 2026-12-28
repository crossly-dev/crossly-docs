<!-- Synced from https://crossly.net/docs/ref-integrations.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Integrations

> Read this page on crossly.net: **[crossly.net/docs/ref-integrations](https://crossly.net/docs/ref-integrations)**, the always-current version.

Endpoints in Integrations.

- [Deprecated (one release; use GET /api/v1/webhooks): every webhook of the seller as an old-style notification destination (provider slack/discord/webhook, plus kind), and any destination not yet copied to webhooks.](https://crossly.net/docs/ref-listnotificationintegrations) — GET /v1/notification-integrations
- [Deprecated alias: add a Slack/Discord/JSON webhook for automations. Use POST /api/v1/webhooks with kind.](https://crossly.net/docs/ref-createnotificationintegration) — POST /v1/notification-integrations
- [The store's Linear connection: workspace, team, project, labels, event toggles and status (never a token). `configured` is false when this deployment has no Linear app.](https://crossly.net/docs/ref-getintegrationlinear) — GET /v1/integrations/linear
- [Disconnect Linear from the store: the token is revoked at Linear and deleted from Crossly.](https://crossly.net/docs/ref-deleteintegrationlinear) — DELETE /v1/integrations/linear
- [Set the team issues are filed in (`teamId`, null stops automatic issues), the project and labels, and which store events file an issue (`events`).](https://crossly.net/docs/ref-updateintegrationlinear) — PATCH /v1/integrations/linear
- [Teams in the connected Linear workspace, for `teamId`.](https://crossly.net/docs/ref-listintegrationlinearteams) — GET /v1/integrations/linear/teams
- [A Linear team's projects, for `projectId`.](https://crossly.net/docs/ref-listintegrationlinearteamprojects) — GET /v1/integrations/linear/teams/{teamId}/projects
- [A Linear team's labels and the workspace's labels, for `labelIds`.](https://crossly.net/docs/ref-listintegrationlinearteamlabels) — GET /v1/integrations/linear/teams/{teamId}/labels
- [Linear issues Crossly filed for the store (newest first): by store events and by hand. Filter by `recordType` + `recordId`, or `state`.](https://crossly.net/docs/ref-listintegrationlinearissues) — GET /v1/integrations/linear/issues
- [Create a Linear issue from a listing, order, inventory item, workflow or marketplace connection, in the connection's team (or `teamId`). The body links back to the record in Crossly.](https://crossly.net/docs/ref-createintegrationlinearissue) — POST /v1/integrations/linear/issues
- [Your Crossly Discord app link: Discord account, whether DMs reach you, install links, alert settings and channel feeds.](https://crossly.net/docs/ref-getdiscord) — GET /v1/discord
- [Disconnect your Discord account: alerts and store commands stop.](https://crossly.net/docs/ref-deletediscord) — DELETE /v1/discord
- [Which alerts reach you in Discord, and instant or one daily summary at an hour of your timezone.](https://crossly.net/docs/ref-updatediscordalert) — PATCH /v1/discord/alerts
- [Turn off a store feed you set up in a Discord channel.](https://crossly.net/docs/ref-deletediscordfeed) — DELETE /v1/discord/feeds/{id}
- [Deprecated alias: delete a notification destination. Use DELETE /api/v1/webhooks/{id}.](https://crossly.net/docs/ref-deletenotificationintegration) — DELETE /v1/notification-integrations/{id}
- [Deprecated alias: edit a notification destination. Use PATCH /api/v1/webhooks/{id}.](https://crossly.net/docs/ref-updatenotificationintegration) — PATCH /v1/notification-integrations/{id}
- [Deprecated alias: send a test message to a destination. Use POST /api/v1/webhooks/{id}/test.](https://crossly.net/docs/ref-createnotificationintegrationtest) — POST /v1/notification-integrations/{id}/test
- [Decide a notification action from its signed token (an offer, a reprice, a label buy, a workflow approval). Single use; the token must be your own. Errors: expired (410), already decided (409).](https://crossly.net/docs/ref-createnotifyaction) — POST /v1/notify/actions
- [Every connected integration of the store (AI, CRM, email senders, design apps) as uniform rows.](https://crossly.net/docs/ref-getintegration) — GET /v1/integrations
- [The store's Sentry integration: configured, install link, linked org and status.](https://crossly.net/docs/ref-getintegrationsentry) — GET /v1/integrations/sentry
- [Disconnect the store's Sentry integration (its tokens are deleted).](https://crossly.net/docs/ref-deleteintegrationsentry) — DELETE /v1/integrations/sentry
- [Sentry issues linked to the store's listings, orders and workflow runs.](https://crossly.net/docs/ref-listintegrationsentrylinks) — GET /v1/integrations/sentry/links
- [Unlink one Sentry issue from its Crossly record.](https://crossly.net/docs/ref-deleteintegrationsentrylink) — DELETE /v1/integrations/sentry/links/{id}
- [The Sentry Alert Action log: each alert event Crossly acted on and what it did.](https://crossly.net/docs/ref-listintegrationsentryactions) — GET /v1/integrations/sentry/actions
- [Connect an email sender (16 providers). The key is encrypted; the event webhook URL is returned once.](https://crossly.net/docs/ref-createemailprovider) — POST /v1/email-providers
- [The store's CRM connections: provider, name, sync settings, health. Secrets are redacted.](https://crossly.net/docs/ref-listcrmintegrations) — GET /v1/crm/integrations
- [Connect a custom webhook CRM or Mailchimp. HubSpot, Salesforce, Pipedrive and Zoho connect by signing in from the dashboard.](https://crossly.net/docs/ref-createcrmintegration) — POST /v1/crm/integrations
- [Disconnect a CRM. Buyers stop flowing to it; its delivery log goes with it.](https://crossly.net/docs/ref-deletecrmintegration) — DELETE /v1/crm/integrations/{id}
- [Rename, pause, re-key or change what a CRM receives (sources, opted-in only, field mapping). Blank secrets keep the stored ones.](https://crossly.net/docs/ref-updatecrmintegration) — PATCH /v1/crm/integrations/{id}
- [Send a sample buyer to the CRM and report whether it arrived, in one sanitized line.](https://crossly.net/docs/ref-createcrmintegrationtest) — POST /v1/crm/integrations/{id}/test
- [A CRM connection's delivery log, newest first, paged; filter by status.](https://crossly.net/docs/ref-listcrmintegrationlogs) — GET /v1/crm/integrations/{id}/logs
- [Disconnect an email sender. The next newest becomes the default.](https://crossly.net/docs/ref-deleteemailprovider) — DELETE /v1/email-providers/{id}
- [Edit an email sender: label, from address, reply-to, default, settings. Blank secrets keep the stored ones.](https://crossly.net/docs/ref-updateemailprovider) — PATCH /v1/email-providers/{id}
- [Send a real test email through the sender; the result is one sanitized line.](https://crossly.net/docs/ref-createemailprovidertest) — POST /v1/email-providers/{id}/test
- [Make a new event webhook URL for the sender (the old one stops working). It is returned once.](https://crossly.net/docs/ref-createemailproviderwebhookurl) — POST /v1/email-providers/{id}/webhook-url
- [Whether Figma or Canva is connected for the store, and as whom. Never the token.](https://crossly.net/docs/ref-getdesigntool) — GET /v1/design-tools/{tool}
- [Connect Figma with a personal access token, or save your own Canva Connect app (client id + secret; finish the Canva sign-in in the dashboard).](https://crossly.net/docs/ref-updatedesigntool) — PUT /v1/design-tools/{tool}
- [Disconnect Figma or Canva for the store.](https://crossly.net/docs/ref-deletedesigntool) — DELETE /v1/design-tools/{tool}
- [Import Figma frames or Canva pages as images on the Crossly CDN, for the site editor, share cards, ad creatives, Branding drops or lookbooks.](https://crossly.net/docs/ref-createdesigntoolimport) — POST /v1/design-tools/import
- [The store's Lob and PostGrid accounts: mode, key as last 4, return address, per-piece prices.](https://crossly.net/docs/ref-listprintmailcredentials) — GET /v1/print-mail/credentials
- [Save a Lob or PostGrid key (tested against the provider first), with the return address and your per-piece prices.](https://crossly.net/docs/ref-createprintmailcredential) — POST /v1/print-mail/credentials
- [Check a Lob or PostGrid key with the provider before saving it. Saves nothing, mails nothing.](https://crossly.net/docs/ref-createprintmailcredentialtest) — POST /v1/print-mail/credentials/test
- [Remove a print and mail account.](https://crossly.net/docs/ref-deleteprintmailcredential) — DELETE /v1/print-mail/credentials/{id}
- [Change a print and mail account: label, return address, per-piece prices (cents per format).](https://crossly.net/docs/ref-updateprintmailcredential) — PATCH /v1/print-mail/credentials/{id}
- [Re-check a saved Lob or PostGrid key; the result is one sanitized line.](https://crossly.net/docs/ref-createprintmailcredentialtestbyid) — POST /v1/print-mail/credentials/{id}/test
- [Estimate a printed lookbook send: pieces × the seller's own per-piece price, per format the account's provider prints.](https://crossly.net/docs/ref-getprintmailestimate) — GET /v1/print-mail/estimate
- [The store's Slack workspaces: channel, event toggles and status (never a token). `configured` is false when this deployment has no Slack app.](https://crossly.net/docs/ref-getintegrationslack) — GET /v1/integrations/slack
- [Channels the Crossly bot can see in that workspace (public, and private ones it was invited to).](https://crossly.net/docs/ref-getintegrationslackchannel) — GET /v1/integrations/slack/{id}/channels
- [Disconnect a Slack workspace from the store: Slack revokes the bot token and Crossly deletes it.](https://crossly.net/docs/ref-deleteintegrationslack) — DELETE /v1/integrations/slack/{id}
- [Set the channel Crossly posts to (`channelId`, null to stop) and which events it posts (`notify`).](https://crossly.net/docs/ref-updateintegrationslack) — PATCH /v1/integrations/slack/{id}
- [Post a test message to the chosen channel.](https://crossly.net/docs/ref-createintegrationslacktest) — POST /v1/integrations/slack/{id}/test
- [Supabase sync status: the project, the crossly schema version, last sync, row counts per table, the last error.](https://crossly.net/docs/ref-getintegrationsupabase) — GET /v1/integrations/supabase
- [Disconnect Supabase: Crossly forgets its tokens and stops syncing. The crossly tables stay in the project.](https://crossly.net/docs/ref-deleteintegrationsupabase) — DELETE /v1/integrations/supabase
- [The Supabase consent URL to open in a browser. After consent the seller lands on Settings › Integrations › Supabase to pick a project.](https://crossly.net/docs/ref-createintegrationsupabaseconnecturl) — POST /v1/integrations/supabase/connect-url
- [The connected Supabase account's projects (ref, name, region, status), to pick one.](https://crossly.net/docs/ref-listintegrationsupabaseprojects) — GET /v1/integrations/supabase/projects
- [Sync into this Supabase project: creates the crossly schema there now and queues the first full sync.](https://crossly.net/docs/ref-updateintegrationsupabaseproject) — PUT /v1/integrations/supabase/project
- [Sync now: queue a full sync (every row upserted, rows gone from Crossly removed).](https://crossly.net/docs/ref-createintegrationsupabasesync) — POST /v1/integrations/supabase/sync
- [The store's Notion sync: workspace, parent page, the Crossly databases, last sync, rows per database, the last error.](https://crossly.net/docs/ref-getintegrationnotion) — GET /v1/integrations/notion
- [Disconnect Notion for this store: Crossly revokes and forgets its token and stops syncing. The databases stay in Notion.](https://crossly.net/docs/ref-deleteintegrationnotion) — DELETE /v1/integrations/notion
- [The Notion consent URL to open in a browser. Share one page in Notion's picker; Crossly makes its databases there.](https://crossly.net/docs/ref-createintegrationnotionconnecturl) — POST /v1/integrations/notion/connect-url
- [The Notion pages shared with Crossly (id, title, url, icon), to pick the one the databases go under.](https://crossly.net/docs/ref-listintegrationnotionpages) — GET /v1/integrations/notion/pages
- [Sync under this Notion page: makes the Crossly Sales and Inventory databases (and Listings, when on) there now and queues the first full sync.](https://crossly.net/docs/ref-updateintegrationnotionpage) — PUT /v1/integrations/notion/page
- [Turn the optional Crossly Listings database on or off.](https://crossly.net/docs/ref-updateintegrationnotionsetting) — PATCH /v1/integrations/notion/settings
- [Sync now: queue a full sync (changed rows written, rows gone from Crossly moved to the Notion trash).](https://crossly.net/docs/ref-createintegrationnotionsync) — POST /v1/integrations/notion/sync
- [The store's QuickBooks Online connection: company, settings, last sync, failed and out-of-sync documents, the last error.](https://crossly.net/docs/ref-getintegrationquickbook) — GET /v1/integrations/quickbooks
- [Disconnect QuickBooks for this store: Crossly revokes and forgets its tokens and stops posting. Posted documents stay in QuickBooks.](https://crossly.net/docs/ref-deleteintegrationquickbook) — DELETE /v1/integrations/quickbooks
- [Intuit's consent URL to open in a browser. Connecting lands on the QuickBooks settings page.](https://crossly.net/docs/ref-createintegrationquickbookconnecturl) — POST /v1/integrations/quickbooks/connect-url
- [The QuickBooks company's active accounts (id, name, type), for the account mapping.](https://crossly.net/docs/ref-listintegrationquickbookaccounts) — GET /v1/integrations/quickbooks/accounts
- [The QuickBooks company's tax codes (companies outside the US pick the exempt one every line carries).](https://crossly.net/docs/ref-listintegrationquickbooktaxcodes) — GET /v1/integrations/quickbooks/tax-codes
- [Change the sync settings: summary or per-order mode, start date, time zone, clearing account mode, COGS posting, the account mapping (role → QuickBooks account id) and the tax code.](https://crossly.net/docs/ref-updateintegrationquickbooksetting) — PATCH /v1/integrations/quickbooks/settings
- [Create the default accounts and items the company is missing (Marketplace Sales, Marketplace Fees, …) and map them.](https://crossly.net/docs/ref-createintegrationquickbookaccountdefault) — POST /v1/integrations/quickbooks/accounts/defaults
- [Start syncing with the current settings: posts every sale since the start date, then keeps posting daily.](https://crossly.net/docs/ref-createintegrationquickbookstart) — POST /v1/integrations/quickbooks/start
- [Sync now: queue a sync (new sales and refunds assigned and posted, failed documents retried).](https://crossly.net/docs/ref-createintegrationquickbooksync) — POST /v1/integrations/quickbooks/sync
- [Sync history: the QuickBooks documents Crossly posted or will post, newest first, with status and error. Page with `cursor`.](https://crossly.net/docs/ref-listintegrationquickbookdocs) — GET /v1/integrations/quickbooks/docs
- [Post a failed document, or one deleted or voided in QuickBooks, again (queued with the next sync).](https://crossly.net/docs/ref-createintegrationquickbookdocrepost) — POST /v1/integrations/quickbooks/docs/{id}/repost

---

<sub>Source: [https://crossly.net/docs/ref-integrations](https://crossly.net/docs/ref-integrations). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
