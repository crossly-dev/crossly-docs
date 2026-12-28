<!-- Synced from https://crossly.net/guides/slack.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Slack

> Read this page on crossly.net: **[crossly.net/guides/slack](https://crossly.net/guides/slack)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

The Crossly app for Slack posts your store's events to a channel your team already reads: sales, new offers, failed publishes and stock running out. Some of those messages carry buttons, so you can accept a $42 offer or retry a publish that failed on eBay without opening Crossly.

It's not a second copy of Crossly. You won't edit listings from Slack. You'll hear about the things that need a decision, make the quick ones there, and open Crossly for the rest.

## Add Crossly to Slack

1. In Crossly, open **Settings → Integrations → Slack**.
2. Check the store name at the top of the page. A Slack workspace connects to **one store**, so switch stores first if you meant another one.
3. Click **Add to Slack**, pick your workspace on Slack's page and click **Allow**.
4. Back in Crossly, choose the **channel** Crossly posts to.
5. In that channel, type `/invite @Crossly`. Crossly only posts in channels it has been invited to.
6. Click **Send test**. A test message appears in the channel.

You can also start from the Slack Marketplace: **Add** there sends you to crossly.net, where you sign in and land on the same settings page.

To post a second store's events to Slack, switch to that store and add the app again. The same workspace can serve several stores, each with its own channel.

Adding the app needs the **Integrations** permission in the store. Owners and admins have it. Teammates need a role that includes Integrations.

## Choose what Crossly posts

Each kind of event has its own switch on **Settings → Integrations → Slack**, and on the app's Home tab in Slack.

| Event | What it means | On by default |
| --- | --- | --- |
| **Sales** | Something sold on any marketplace. | Yes |
| **New offers** | A buyer made an offer. Comes with **Accept**, **Counter** and **Decline**. | Yes |
| **Publish failed** | A listing could not be published on a marketplace. Comes with **Retry**. | Yes |
| **Low stock and sold out** | An item is down to its last 2 units, or has sold out. | Yes |
| **Marketplace disconnected** | A marketplace connection dropped, so syncing stops until you reconnect. | Yes |
| **Order shipped** | An order was marked shipped or the carrier scanned it. | No |
| **Buyer messages** | A buyer sent you a message. | No |
| **Listing published** | A listing went live on a marketplace. | No |

Every message has an **Open in Crossly** button that goes to the order, listing, conversation or connection it's about.

Messages never include a buyer's address, phone number or email.

## Buttons on messages

| Button | What it does | Who can press it |
| --- | --- | --- |
| **Accept** | Accepts the offer on the marketplace, after you confirm. | Store owner, or a teammate whose role includes the inbox |
| **Counter** | Opens a box for your price, then sends the counteroffer. | Same as Accept |
| **Decline** | Declines the offer. | Same as Accept |
| **Retry** | Publishes the listing to that marketplace again, with the same checks as publishing from Crossly. | Store owner, or a teammate whose role includes listings |

When a button works, the message updates to say what happened and who did it, and the buttons go away so nobody presses them twice. If the offer was already answered somewhere else, the message says so.

Anyone in a Slack channel can see the buttons, but pressing one only works for people who have connected their Slack account to Crossly and whose role allows it. Everyone else gets a private reply explaining why.

Retry won't go over a marketplace's selling limit or your plan's limits. If it would, it says so privately, and you choose what to do from Crossly.

## Who can use it

Everyone in the workspace can use `/crossly` and the Home tab as soon as the app is added. They can read the store's sales, stats and listings; replies are private to the person who asked. Nobody needs a Crossly account for that.

To keep that to people with a Crossly account, turn off **Everyone in this workspace can use /crossly** in [Settings → Integrations → Slack](https://crossly.net/settings/integrations/slack). People who haven't connected then get a connect link instead.

The buttons that change something (accept, counter or decline an offer, retry a publish) always need a connected Crossly account whose role allows it.

## Connect your Slack account

Whoever added the app is connected automatically. Everyone else, to use the buttons:

1. In Slack, type `/crossly connect`.
2. Open the link Crossly sends you. Only you can see it, and it works for 15 minutes.
3. Sign in to Crossly if asked, check the workspace name and click **Connect**.

Only open a connect link you asked for yourself. Connecting ties that Slack user to your Crossly account.

## The /crossly command

Replies are private. Only the person who typed the command sees them, so store numbers never land in a channel.

| Command | What you get |
| --- | --- |
| `/crossly help` | The list of commands. |
| `/crossly sales today` | Sales count, revenue and the top marketplaces. Also `week` (last 7 days) and `month` (last 30). |
| `/crossly find <text>` | Up to five listings whose title or SKU contains the text. |
| `/crossly listing <id>` | One listing: price, stock and where it's live. Paste the id or the listing's Crossly link. |
| `/crossly stats` | Today at a glance: sales, revenue, open offers and active listings. |
| `/crossly connect` | A link to connect your Slack account to Crossly. |

Sales and stats need a role that includes sales. Find and listing need a role that includes listings.

## The Home tab

Open the Crossly app in Slack's sidebar and choose **Home** to see:

- your store's sales and revenue today, open offers and active listings
- the channel picker and the event switches, if your role can manage integrations

Changes made there are the same settings as in Crossly, and both show up in the store's Activity log.

## Links to your shop

Paste a link to a listing or a store on crossly.net/shop into Slack and Crossly shows a preview: the title, price, photo and store name. Previews only show what anyone can see on the public page. Drafts, sold or removed listings, members-only and trade-drop listings, and stores that aren't live get no preview.

## What the app can access, and why

Slack asks you to approve these permissions when you add the app:

| Permission | Why Crossly needs it |
| --- | --- |
| Send messages as @Crossly (`chat:write`) | To post store events in the channel you chose, and to update a message after a button is pressed. |
| Add the /crossly command (`commands`) | For `/crossly` and its private replies. |
| View links to crossly.net (`links:read`) | To notice when someone shares a Crossly shop link. |
| Preview links to crossly.net (`links:write`) | To show the preview of that shop link. |
| View basic channel information (`channels:read`) | To list public channels in the channel picker and show the channel's name. |
| View basic private-channel information (`groups:read`) | To list the private channels @Crossly was invited to in the channel picker. |
| Start direct messages (`im:write`) | To reply to you privately when a counteroffer is sent from a pop-up box that has no channel. |

Crossly can't read messages in your channels, can't see your workspace's members and doesn't join channels by itself. It only sees the links to crossly.net that Slack passes it, and the commands and buttons you use.

## Disconnect and data deletion

To disconnect a workspace, open **Settings → Integrations → Slack** and click **Disconnect**. You can also remove the app in Slack, from **Apps → Crossly → Configuration → Remove App**. Either way:

- Slack revokes Crossly's access, and Crossly deletes the stored access tokens at once.
- Crossly deletes the links between Slack users and Crossly accounts for that workspace.
- Crossly stops posting, and the buttons on older messages stop working.
- Messages already posted stay in Slack. Delete them there if you want them gone.

Crossly keeps a record that the workspace was connected and disconnected, with the workspace name, in the store's Activity log.

## The Slack webhook

Before the app, Slack alerts came from a webhook. You'll still find it under **Settings → API & developers → Webhooks → Slack**, and it still works. Its messages have no buttons and there's no `/crossly` command, so the app is the better choice for most stores.

## Troubleshooting

| What you see | What to do |
| --- | --- |
| Nothing is posted | Check that a channel is chosen and the event's switch is on, then type `/invite @Crossly` in the channel. **Send test** tells you if Crossly isn't in it. |
| "Connect your Crossly account first" | Run `/crossly connect` and open the link. |
| "Your Crossly role does not allow this" | Ask the store owner to give your role the inbox (offers), listings (Retry) or integrations (settings) permission. |
| The channel setting went blank | The channel was archived or deleted. Pick another one. |
| "Slack is not set up on this Crossly deployment" | Slack isn't available on this version of Crossly yet. |

---

<sub>Source: [https://crossly.net/guides/slack](https://crossly.net/guides/slack). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
