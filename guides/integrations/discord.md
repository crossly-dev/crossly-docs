<!-- Synced from https://crossly.net/guides/discord.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Discord

> Read this page on crossly.net: **[crossly.net/guides/discord](https://crossly.net/guides/discord)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

The Crossly Discord app brings your store into Discord. Alerts come as direct messages with buttons, so you can act without opening Crossly. Commands answer questions about your store, and a few free tools work for anyone.

## Install it

There are two ways to add the app. Most people only need the first.

- **Add to your Discord account.** Commands then work in every server you are in, in DMs and in group DMs. Crossly can also send you alerts by DM. Use **Add to Discord** on [crossly.net/integrations/discord](https://crossly.net/integrations/discord) or in **Settings › Where alerts reach you › Discord**.
- **Add to a server.** You only need this for a channel feed (see below). It asks for permission to view channels, send messages and embed links, and nothing else.

## Connect your Crossly account

Alerts and store commands need a linked Crossly account. The free tools do not.

1. In Discord, run `/link`. Crossly replies with a **Connect** button that only you can see.
2. The button opens crossly.net. Sign in if you are not signed in already, then choose **Continue with Discord**.
3. Discord asks you to confirm the account. Crossly checks that the account you confirm is the one that ran `/link`. If it is a different account, nothing is linked.

Before you continue, the page shows **Join the Crossly community server**, ticked by default. Leave it ticked and Crossly adds you to its official Discord server with the **Connected** role. Untick it and you are not added to any server. You can leave the server any time; unlinking does not remove you from it.

You can also start from **Settings › Where alerts reach you › Discord › Connect Discord**.

One Discord account links to one Crossly person. If you are a teammate in someone else's store, link your own Discord account. Commands then act with your role's permissions.

## Alerts

Crossly sends alerts as a DM from the app:

| Alert | Buttons |
| --- | --- |
| A sale | **Add tracking** (carrier and number) |
| A new offer | **Accept** (asks to confirm), **Counter**, **Decline** |
| A buyer message | **Reply** |
| A delist that failed | **Retry** |
| A marketplace disconnected | **Reconnect** |
| Listings that have not sold in 90+ days | **Reprice** |

Several alerts of the same kind within a minute arrive as one message.

Run `/alerts` to see your settings. You can also change them in **Settings › Where alerts reach you › Discord**:

- `/alerts toggle` turns one kind of alert on or off for Discord.
- `/alerts mode` chooses each alert as it happens, or **one daily summary** at an hour you pick.
- `/alerts quiet` sets quiet hours. These are the same quiet hours as your phone and email alerts.

An alert you turned off for your phone never comes to Discord either.

**Not getting DMs?** Discord lets you block DMs from apps. If Crossly cannot DM you, the settings card says so. Allow direct messages from apps in Discord (**User Settings › Privacy & Safety**), or add Crossly to your account. Then run any Crossly command, and alerts start again.

## Store commands

Answers about your store are only shown to you. In a server channel, nobody else sees them.

| Command | What it does |
| --- | --- |
| `/store` | Choose which of your stores the commands act on |
| `/sales` | Sales and revenue today, this week or this month |
| `/listing search` | Find a listing and see its price, status and marketplaces, with Reprice, Delist and Mark sold |
| `/crosspost` | Crosspost a listing to your connected marketplaces (all of them, or the ones you name) |
| `/reprice` | Set a listing's price everywhere |
| `/delist` | Take a listing down everywhere (asks to confirm) |
| `/offers` | Open offers, each with Accept / Counter / Decline |
| `/orders unshipped` | Orders waiting to ship, each with Add tracking |
| `/inventory low` | Items at or below their reorder point |
| `/unlink` | Disconnect Discord from Crossly (asks to confirm) |

Anything that removes a listing, marks it sold or accepts money asks you to confirm first. Each command only does what your role in the store allows.

## Free tools

These work for anyone, with or without a Crossly account, in any server or DM:

| Command | What it does |
| --- | --- |
| `/fees` | Marketplace fees on a sale price, across marketplaces or for one |
| `/profit` | Profit after fees and shipping, from your buy and sell price |
| `/ship` | Dimensional weight and which box size bills cheapest; with ZIP codes, live rates |
| `/comps` | Recent sold prices for an item |
| `/size` | Shoe size conversion (US men, US women, UK, EU, cm) |
| `/barcode` | What a UPC or EAN is |

The free tools are rate-limited per person and per server.

## A sales feed in your server

A store can post its sales and new listings in a server channel, for example to show off sales in your community.

1. Add Crossly to the server.
2. In that server, run `/feed set` and pick the channel, and whether it posts sales, new listings or both.

Only people with **Manage Server** in Discord can set up a feed, and only if they are also an admin of the store in Crossly. Crossly posts a test message first, to check it can write in the channel.

The feed only posts public facts: the item, its price, the marketplace and the photo. It never posts the buyer, your cost or your profit.

To stop it, run `/feed off` in that server, or use **Turn off** in the settings card. If the channel is deleted or Crossly loses access to it, the feed turns itself off.

## Linked Roles

Discord's Linked Roles let a server give a role only to people who meet a condition on a connected app. Once you link, your Discord profile shows a Crossly connection, and the admins of **any** server can gate a role on it, for example a "Verified seller" role in a reseller community.

| What a server can check | What it means |
| --- | --- |
| **Verified Crossly seller** | You have at least one listing on Crossly |
| **Sales on Crossly** | Your recorded sales, as a step: 0, 1, 10, 25, 50, 100, 250, 500, 1,000, 2,500, 5,000 or 10,000. A server can ask for "at least 100", but it never sees your exact count |
| **Crossly member for** | Days since you joined Crossly |

Your plan is never shared, so nobody can tell who pays for Crossly. Crossly updates these values once a day.

**Get a linked role.** In the server, open the server name › **Linked Roles**, pick the Crossly role, and connect. Discord sends you to Crossly to confirm.

**For server admins.** In **Server Settings › Roles**, edit a role, open **Links**, add **Crossly** and set the conditions.

## What we access and why

| Discord permission | What Crossly gets | Why |
| --- | --- | --- |
| `identify` | Your Discord id, username, display name, avatar and language | To know which Discord account is yours, and to show it in Settings |
| `email` | Your Discord email, only if Discord has verified it | To match your accounts and to help you if you contact support. It is kept apart from your Crossly email and never replaces it |
| `guilds.join` | Permission to add you to one server | Only to add you to the Crossly community server, and only if you leave the box ticked |
| `role_connections.write` | Permission to set your Crossly Linked Roles values | So servers can give you Crossly roles (see above) |
| `applications.commands` | Crossly's commands in your Discord account | So `/sales`, `/fees` and the other commands work wherever you are |

Crossly does **not** ask for your server list, your connected accounts, your messages, or any privileged permission. It cannot read your messages, servers or friends.

To keep your Linked Roles values current, Crossly keeps the Discord sign-in token from linking, encrypted. It is used for nothing else.

## Remove it

- **Disconnect** in the settings card or `/unlink` in Discord unlinks your account. Alerts and store commands stop, your Crossly Linked Roles values are cleared, and Crossly deletes the Discord profile, email and token it stored. If you joined the community server, you stay in it until you leave it yourself.
- Removing the app from your Discord account (**User Settings › Authorized Apps**) unlinks it too.
- Removing the app from a server stops that server's feeds.

## For developers

The same settings are on the API (`GET /v1/discord`, `PATCH /v1/discord/alerts`, `DELETE /v1/discord`), in the SDK (`crossly.discord`) and as MCP tools (`get_discord_link`, `update_discord_alerts`).

---

<sub>Source: [https://crossly.net/guides/discord](https://crossly.net/guides/discord). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
