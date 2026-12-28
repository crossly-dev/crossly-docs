<!-- Synced from https://crossly.net/guides/desktop-app.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Desktop app

> Read this page on crossly.net: **[crossly.net/guides/desktop-app](https://crossly.net/guides/desktop-app)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Crossly for desktop is a small app that sits in your tray on the computer you sell from. You don't list from it — you keep listing on the website. It's there for the jobs that need a machine of yours to be awake and reachable: keeping marketplace sessions signed in overnight, driving a label printer, drafting when the internet is out, and opening a real browser window when a marketplace wants to see one.

If you're deciding whether you need it, the short version: **you need it if you print labels, or if your cookie-platform sessions keep dying.** Everything else it does is a bonus.

## What it does while it sits there

|  | What it's for |
| --- | --- |
| **Keeps sessions warm** | Marketplace sessions expire when nothing renews them — a Vinted token is good for two hours, Whatnot's for five minutes. The app renews them quietly so you don't come back to five "reconnect" banners. |
| **Label printer, scanner, scale** | The printer agent is built in. Print a thermal label straight from an order, scan cards into inventory, read a postal scale for a real shipping weight. |
| **Drafts with no connection** | The whole drafting UI works offline — type it now, and it syncs to your account when you're back. |
| **Watch a photo folder** | Point it at the folder your camera dumps into and each new batch becomes a draft listing with the photos already attached. |
| **Signs in to marketplaces here** | Opens a genuine browser window inside the app, routed through your assigned IP, and hands the resulting session to Crossly. You type your password into the marketplace's own login page; nothing intercepts it. |
| **Clears anti-bot checks** | Some marketplaces show a "checking your browser" page that only a real browser can get through. The app has one. |
| **Password vault** | Optionally keeps a marketplace password in your computer's own keychain (Windows Credential Manager / macOS Keychain / Secret Service). It never leaves the machine, and no part of the app can read one back out to show you. |
| **Barcode lookup** | Scan a UPC or EAN with a USB scanner and Crossly fills in a draft for you to check. |
| **AI access** | Registers Crossly as an MCP server with Claude Desktop or Cursor, so you can run your store from a prompt. See [MCP agent](https://crossly.net/docs/mcp-agent). |

Two of these are new enough that they haven't had much real-world mileage: clearing anti-bot challenges locally, and syncing a batch of offline drafts after a long disconnect. They're built and tested, but if either misbehaves, tell us — you're likely among the first to run it against a live marketplace.

## Do I still need the browser extension?

They overlap on exactly one job — getting your marketplace session cookies to Crossly — and each does something the other can't.

|  | Browser extension | Desktop app |
| --- | --- | --- |
| Harvests session cookies | Yes, from your normal browser | Yes, from its own window |
| Keeps sessions alive when your browser is closed | No | Yes |
| Label printer / scanner / scale | No | Yes |
| Works when the internet is down | No | Yes, for drafting |
| Routes marketplace tabs through your IP | Yes, for tabs you browse | Yes, for logins it opens |
| Needs a browser open | Yes | No |

Most sellers run both, and that's fine — they don't fight. Keep the extension if you like browsing Poshmark in your own browser and want those cookies picked up automatically. Keep the app if you want things to still be true in the morning. If you only ever want one, the app is the one that covers more.

See [Browser extension](https://crossly.net/guides/browser-extension) for the extension's own setup and troubleshooting.

## Which computers it runs on

Be aware of what actually exists today, because it's less than the roadmap:

|  | Status |
| --- | --- |
| **Windows 10 / 11** | The only platform that has ever been built. |
| **macOS** | Not available. macOS builds need an Apple Developer ID and Apple's notarization, which we haven't bought; without them macOS refuses to open the app at all. |
| **Linux** | Not available. Never built. |

There's no cross-compile trick for the macOS one — it needs a Mac and a paid Apple membership, and we'd rather say so than list a download that doesn't work.

## Installing it

Downloads live at **crossly.net/downloads** and in Crossly under **Settings → Security → Devices**. If that panel says no installer is published yet, that's literal — the first public build hasn't shipped, and there is nothing behind the button. The command-line agent covers the printer and scanner half in the meantime; the same panel has the one-liner for it.

### About the Windows warning

When the installer does exist, Windows will show **"Windows protected your PC"** the first time you run it. Click **More info → Run anyway**.

That warning is not a sign that something is wrong with the file. It's SmartScreen telling you the installer isn't signed with a code-signing certificate — we haven't purchased one yet. We'd rather you hear it here than meet it cold and assume you downloaded malware. When we buy a certificate the warning goes away on its own; nothing about your install changes.

## Pairing it with your account

One code, one machine, about thirty seconds.

1. In Crossly on any device, open **Settings → Security → Devices**
2. Click **Generate pairing code**. It's good for a few minutes, and the countdown is on screen
3. Open Crossly on the computer you're pairing, find **Pair this machine**, paste the code, press **Pair**

That's the whole setup. The printer agent ships inside the app and starts itself — there's no second install. The machine then appears in the Devices list with a green dot when it's connected, and the capabilities it actually found: how many printers, whether a scanner answered, whether a scale answered. A scale only shows up if one genuinely replied during pairing, so its absence means the app couldn't see it, not that it hasn't looked.

Pairing a second computer? Generate a second code. Codes are single-use, and an expired one shows **Generate a new code**.

The paired machine keeps its own sign-in key in your computer's secure store (Windows Credential Manager, macOS Keychain or Secret Service), never in a plain file. A machine paired with an older version moves itself to this on its next start; you don't need to pair it again.

### If you'd rather not run the app

A shop PC in a cupboard with a label printer bolted to it doesn't need a window. The same Devices panel has a **Pair it from a terminal** section with a one-line installer and a `pair --code` command for the headless agent. It gives that machine printing, scanning and weighing — but none of the session-keeping, offline or browser features, which are the app's reason to exist.

## Turning off start-at-login

The app switches itself on at login the first time you pair it, because staying resident _is_ the feature — sessions expire overnight when nothing is running to renew them.

To turn it off: open the app and switch off **Start with this computer**. Turning it off doesn't unpair the machine or delete anything; it just means the app only runs when you open it, and sessions go back to expiring while it's closed.

If you installed from the Microsoft Store, that switch lives in Windows itself instead — **Settings → Apps → Startup** — because Store-packaged apps aren't allowed to manage their own startup entry.

## Removing a machine

From **Settings → Security → Devices**, click the bin icon on the machine. Its access is revoked immediately and any print job waiting for it is cancelled. The app on that computer stops working until you pair it again with a fresh code.

Uninstalling the app doesn't remove it from this list — revoke it here as well if you're getting rid of the computer.

## Updates

The app updates itself. Updates are signed with our own key and checked before they're applied, so a tampered update won't install. There's nothing to do and no reinstall when a new version ships.

If you installed from the Microsoft Store, the Store handles updates instead and the app's own updater is switched off — two update mechanisms in one app is a Store rejection.

## Related docs

- [Browser extension](https://crossly.net/guides/browser-extension) — the other half, and when you need both
- [Cookie platforms](https://crossly.net/guides/cookie-platforms) — why these sessions expire in the first place
- [Card scanners](https://crossly.net/guides/card-scanners) — scanning cards into inventory
- [Orders and shipping](https://crossly.net/guides/orders-and-shipping) — printing labels from an order
- [MCP agent](https://crossly.net/docs/mcp-agent) — running your store from a prompt

---

<sub>Source: [https://crossly.net/guides/desktop-app](https://crossly.net/guides/desktop-app). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
