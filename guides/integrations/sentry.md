<!-- Synced from https://crossly.net/guides/sentry.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Sentry

> Read this page on crossly.net: **[crossly.net/guides/sentry](https://crossly.net/guides/sentry)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

If you run a shop, a storefront or an app on Crossly and track your errors in Sentry, the Crossly app for Sentry ties the two together. An issue in Sentry can point at the Crossly listing, order or automation run it is about, and a Sentry alert can tell your store, or stop your automations while something is broken.

You need to be an owner or manager of the Sentry organization to install it, and the owner or an admin of the Crossly store (or a teammate with the Integrations permission) to link it.

## Install

1. In Crossly, go to [Settings → Integrations](https://crossly.net/settings/integrations) and open **Sentry** under Developer tools.
2. Click **Install in Sentry**. Sentry opens its install page for the Crossly app. Pick the organization and click **Install**.
3. Sentry sends you back to Crossly. Sign in if you are asked to. Crossly links the Sentry organization to the store you are in and confirms the install with Sentry.

When it is done, the Sentry page in Crossly shows the organization, **Connected**, and when Crossly last heard from Sentry.

One Sentry organization links to one Crossly store. Running several stores? Switch to the store first, then install. A Sentry organization that is already linked to a different Crossly account can't be taken over: uninstall it there first.

You can also start from Sentry: **Settings → Integrations**, find **Crossly**, and install it. Sentry still sends you to Crossly to finish.

## Link a Sentry issue to a Crossly record

On any issue in Sentry, open **Link Crossly record** in the issue's sidebar.

- **Link** picks an existing record: start typing a listing title or SKU, an order number or buyer, or an automation's name. Only records of the linked store show up.
- **Create** does the same and adds a note with the issue title and its Sentry link. On an order, the note is added to the order's own notes. On a listing or an automation run, it shows with the linked issue on that page.

Sentry then shows the link as **Crossly** with the record's short id (`L-…` for a listing, `O-…` for an order, `R-…` for a run), and clicking it opens the record in Crossly.

In Crossly, the record's page lists its Sentry issues with their status. When an issue is resolved, unresolved or archived in Sentry, the status in Crossly follows. **Settings → Integrations → Sentry** lists every linked issue, and **Unlink** removes one.

## Alert actions

In Sentry, add the **Crossly** action to an issue alert or a metric alert rule, and choose what Crossly does when the alert fires:

| Action | What happens |
| --- | --- |
| **Notify the store** | An in-app notification and a push to your phone, with the alert's title and your note. |
| **Pause automations** | Crossly turns off the workflow you picked, or **All active workflows**, and tells you which ones it paused. |

You can add a **Note**: it is included in the notification.

Crossly checks the settings when you save the rule in Sentry. If the workflow you picked isn't in the linked store, Sentry shows why and doesn't save.

Each alert event is acted on once. If Sentry sends the same alert again, nothing happens twice. A metric alert that resolves only sends a "Resolved" notification; it never pauses anything.

Paused workflows stay off until you turn them back on in [Automations](https://crossly.net/guides/workflows-and-scheduled-sales). Crossly doesn't turn them back on by itself, because only you know the problem is fixed.

Every alert Crossly acted on is listed under **Alert actions** on the Sentry page, with what it did. You can mute or keep Sentry alerts like any other alert in [notification settings](https://crossly.net/guides/notifications) (**Sentry alerts**, under Wholesale and apps).

## Permissions Crossly asks for

| Sentry permission | Why |
| --- | --- |
| **Issue & Event: Read** | To receive issue updates (resolved, unresolved, archived) and alert events, and to read an issue's title when you link it. |
| **Organization: Read** | To know which organization installed the app. |

Crossly asks for nothing else. It never changes your issues, projects or members in Sentry, and it never reads your event data beyond what an alert sends.

On the Crossly side, the app only ever sees the store it is linked to.

## Disconnect and uninstall

- **Disconnect** on the Sentry page in Crossly deletes Crossly's Sentry tokens straight away and stops it from acting on alerts and issue updates. Your links stay, so you can still read them.
- To remove the app from Sentry too, go to **Settings → Integrations → Crossly** in Sentry and click **Uninstall**. Sentry tells Crossly, and Crossly deletes its tokens if you hadn't disconnected yet.

To connect again later, install it again from the Sentry page in Crossly.

---

<sub>Source: [https://crossly.net/guides/sentry](https://crossly.net/guides/sentry). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
