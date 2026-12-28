<!-- Synced from https://crossly.net/guides/notifications.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Notifications

> Read this page on crossly.net: **[crossly.net/guides/notifications](https://crossly.net/guides/notifications)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

A sale you don't hear about is a parcel that ships late. Crossly can reach you in several ways, and you choose which events are worth an interruption. This guide covers each channel and how to set it up.

| Channel | Best for | Where to set it up |
| --- | --- | --- |
| **Which events reach you** | Choosing what's worth an interruption, on every channel below | **Settings → Account & notifications → Alerts** |
| **Phone notifications** (Crossly seller app, coming soon) | Sales, offers and deadlines while you're out | The app's **Settings → Account & notifications** |
| **Browser notifications** | Sales while the Crossly tab is closed | **Settings → Account & notifications → Where alerts reach you** |
| **Email** | Sales and ship-by reminders | **Settings → Account & notifications → Alerts** (the **Email** switches) |
| **Telegram** | Alerts plus answering offers from a chat | **Settings → Account & notifications → Where alerts reach you → Telegram** |
| **Email, Slack, Discord, webhooks** | Alerts you design yourself with automation rules | [Automation rules](https://crossly.net/guides/automation-rules) plus **Settings → API & developers → Webhooks** |
| **In Crossly itself** | Everything, live, while the dashboard is open | Nothing to set up |

## Choosing which events reach you

The **Alerts** page in **Settings → Account & notifications** lists the events below in groups (**Sales and buyers**, **Listings**, **Marketplaces and account** and so on), each with a switch for **Email**, **Push** and **In-app**. It decides what reaches your phone and your browser, your email for sales and ship-by reminders, and Telegram if you've linked it. Everything still shows in the bell at the top of the page. Turning a single event off is better than muting everything, which would take your sale alerts with it.

| Event | What it means | On by default |
| --- | --- | --- |
| **Item sold** | Something of yours sold on any marketplace. | Yes |
| **Ship-by reminder** | An order's shipping deadline is approaching. | Yes |
| **Dispute opened** | A buyer opened a case or requested a return. | Yes |
| **Offer received** | A buyer made an offer on one of your listings. | Yes |
| **Marketplace disconnected** | A marketplace session expired. Nothing syncs for that marketplace until you reconnect. | Yes |
| **Price change to approve** | A reprice rule set to ask first wants to change a price. | Yes |
| **Automation failed** | A rule you set up stopped working. | Yes |
| **Video request** | A buyer asked for a video of one of your items. Answering with a clip often closes the sale. | Yes |
| **Buyer message** | A buyer messaged you. Busy inboxes fire this a lot. | No |
| **Listing came down** | A marketplace removed one of your listings. A delist you asked for triggers it too. | No |
| **Developer app problems** | An app you built keeps failing the same call. At most once a day per app, and only if you build apps. | Yes |

## Phone notifications

The Crossly seller app is coming soon. Once you have it:

:::stepper
::step{title="Install and sign in"}
Install the Crossly seller app and sign in with your Crossly account.
::
::step{title="Allow notifications"}
In the app, open **Settings → Account & notifications**. Under **Notifications**, tap **Enable push** (or **Open system settings** if you declined earlier).
::
::step{title="Test it"}
Under **This account's devices**, check your phone is listed, then tap **Send test push**.
::
:::

## Browser notifications

The phone app only helps if your phone is with you. Browser notifications reach your computer even when the Crossly tab is closed. Go to **Settings → Account & notifications → Where alerts reach you**: under **This browser**, the card **Get told when something sells** asks your browser for permission. Once granted, it shows **Notifications on**. If you blocked notifications earlier, it shows **Blocked — re-enable in browser settings**: allow notifications for crossly.net in your browser's site settings, then reload.

## Telegram

Link the Crossly bot to your Telegram and you get the same alerts as the phone app, plus you can answer offers and check sales from the chat.

:::stepper
::step{title="Get a code"}
Go to **Settings → Account & notifications → Where alerts reach you**, and on the **Telegram** card click **Connect Telegram**. Crossly shows a one-time code: **Send this code to the bot**. It expires in 10 minutes and works once.
::
::step{title="Send it"}
Click **Open Telegram** and send the code to the bot. The settings page updates on its own and shows **Connected**.
::
::step{title="Try a command"}
Send `/help` to the bot to see what it can do.
::
:::

To stop, click **Disconnect** on the card. See [Telegram](https://crossly.net/guides/telegram) for the bot's commands.

## Email, Slack, Discord and webhooks

For anything more specific, such as "tell my team in Slack when anything over $200 sells" or "email me if an order hasn't shipped after two days", build an [automation rule](https://crossly.net/guides/automation-rules) with a notification action:

- **Email yourself**: an email to your account address with your own subject and body.
- **Send a Telegram message**: to your linked Telegram chat.
- **Send a Slack message** / **Send a Discord message**: to a channel.
- **Post to Basecamp**: a line in a Basecamp project chat, through a chatbot. See [Basecamp](https://crossly.net/guides/basecamp).
- **POST to a custom webhook**: to any tool that accepts webhooks, such as Zapier, Make or n8n.

Messages can include `{{listingTitle}}`, `{{price}}`, `{{buyerName}}`, `{{platform}}` and `{{saleAmount}}`.

### Adding a Slack, Discord or webhook destination

:::stepper
::step{title="Create the incoming webhook"}
In Slack or Discord, create an incoming webhook for the channel and copy its address.
::
::step{title="Add it to Crossly"}
Notification destinations are webhooks now. Go to **Settings → API & developers → Webhooks** and click **New webhook**. Pick the type (**Slack**, **Discord**, or **JSON (signed)** for your own endpoint), paste the address into **Webhook URL**, give it a **Name**, and click **Add webhook**. A **JSON (signed)** webhook gets a **Signing secret**, shown once, so your system can check each message came from Crossly.
::
::step{title="Test it"}
Click **Test** next to the webhook on the **Webhooks** list.
::
::step{title="Use it in a rule"}
Pick the destination in the **Send a Slack message**, **Send a Discord message** or **POST to a custom webhook** action.
::
:::

If you delete a destination, any rule that points to it starts failing on its next run, and you get an **Automation failed** notification.

## Inside Crossly

While the dashboard is open, sales, messages and status changes appear live without refreshing. The **Activity Log** in the sidebar keeps a record of what happened on your account. See [Teams and VAs](https://crossly.net/guides/teams-and-vas#the-activity-log).

## FAQ

:::expandablegroup
:::expandable{title="I'm not getting sale alerts on my phone"}
Check that **Push** is on for **Item sold** under **Sales and buyers** in **Settings → Account & notifications → Alerts**, that your phone appears under **This account's devices** in the app, and that notifications for the app are allowed in your phone's settings. Then use **Send test push**.
:::

:::expandable{title="Can I get a daily summary instead of every sale?"}
Turn off **Item sold** and send `/sales` to the Telegram bot whenever you want to see what sold today and the total. The Analytics page also shows each day's sales.
:::
:::

## Related

- [Telegram](https://crossly.net/guides/telegram)
- [Automation rules](https://crossly.net/guides/automation-rules)
- [Teams and VAs](https://crossly.net/guides/teams-and-vas)

---

<sub>Source: [https://crossly.net/guides/notifications](https://crossly.net/guides/notifications). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
