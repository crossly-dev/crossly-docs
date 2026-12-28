<!-- Synced from https://crossly.net/guides/browser-extension.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Browser extension

> Read this page on crossly.net: **[crossly.net/guides/browser-extension](https://crossly.net/guides/browser-extension)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Some marketplaces, including Poshmark, Mercari, Depop, Vinted, Grailed, Whatnot, Vestiaire Collective, Facebook Marketplace, OfferUp and Curtsy, don't offer sellers an official way to connect other apps. Crossly works with them using your own signed-in session. The browser extension is how that session gets from your browser to Crossly.

Once a marketplace is connected, Crossly does the work on its own servers: publishing, editing, delisting, syncing orders, messages and offers. **No marketplace tab needs to stay open, and your computer doesn't need to be on.** The extension's job is small. It hands over your login when you connect, and passes along fresh sessions when the marketplace renews them.

eBay, Etsy, Shopify and the other marketplaces with official connections don't need the extension. See [Platform overview](https://crossly.net/guides/platform-overview).

## Install it

The extension works in **Chrome, Edge, Brave, Opera and other Chromium browsers**. Firefox and Safari aren't supported.

Our Chrome Web Store listing is in review. Until it's approved, install the extension directly from Crossly:

:::stepper
::step{title="Download"}
Go to **crossly.net/downloads** and download the extension zip. Unzip it somewhere you'll keep it. Don't delete the folder afterwards, because the browser loads the extension from it.
::
::step{title="Open your extensions page"}
Type **chrome://extensions** in the address bar (Edge: edge://extensions).
::
::step{title="Turn on Developer mode"}
Use the switch in the top right.
::
::step{title="Load it"}
Click **Load unpacked** and choose the unzipped folder.
::
::step{title="Pin it and sign in"}
Pin Crossly from the puzzle-piece menu, then click it and choose **Sign in to Crossly**.
::
:::

**Sign in to Crossly** opens the Crossly sign-in page in a tab. Sign in there the way you normally do. The extension links itself to your account and the popup updates on its own. There's nothing to copy or paste.

### Updating

While you're on the downloaded version, updates don't arrive automatically. When a new version is out, download the new zip from the same page, replace the folder's contents, and click the reload arrow on the extension's card in chrome://extensions. Once the store listing is approved, the downloads page will send you to the store instead, and updates will be automatic.

## Connect a marketplace

:::stepper
::step{title="Start from Crossly"}
In Crossly, go to **Settings → Platforms** and choose **Connect** on the marketplace.
::
::step{title="Sign in to the marketplace"}
The extension opens the marketplace in a tab. If you're already signed in, it's picked up straight away. If not, sign in on the marketplace's own page, as normal.
::
::step{title="Done"}
The extension sends the session to Crossly, where it's stored encrypted, and the marketplace shows as connected in **Settings → Platforms** and in the popup.
::
:::

You can also connect from the popup: it lists each marketplace with **Connect**, **Reconnect** or **Disconnect**.

## The popup

| You see | Meaning |
| --- | --- |
| **Connected** | Crossly has a working session |
| **Not connected** | Never connected, or disconnected |
| **Session expired** | The marketplace ended the session. Choose **Reconnect**. |
| **All expired** | Every connected marketplace needs reconnecting |
| **Signed out** | The extension isn't linked to your Crossly account. Choose **Sign in to Crossly**. |

- **Refresh** re-checks every platform.
- **Sign out** unlinks the extension from your account.
- **Emergency: disable proxy**: see below.

## Permissions, and why

| Permission | Why |
| --- | --- |
| **Cookies** | Read your session on the supported marketplaces when you connect, and pass it on when the marketplace renews it |
| **Storage** | Remember your settings and connection state |
| **Tabs** and **Scripting** | Open a marketplace tab when you connect, and check whether you're signed in there |
| **Alarms** | Run the periodic session check |
| **Notifications** | Tell you when a session needs attention |
| **Proxy**, **Web request**, **Declarative net request** | Route marketplace tabs the same way Crossly's servers reach that marketplace for you (see below) |

**Site access** is limited to the supported marketplaces and crossly.net.

### What it never sees

- **Your marketplace passwords.** You type them into the marketplace's own sign-in page. The extension reads the session the marketplace sets afterwards, not the password.
- **Other websites.** It has no access outside the marketplaces listed above and crossly.net.
- **Your browsing history, bookmarks or downloads.** It doesn't ask for them.

### Why there's a proxy

When Crossly acts on your account, it reaches the marketplace through an internet address assigned to you. Marketplaces notice when one account suddenly appears from two very different places, and they sign it out or flag it.

So the extension uses that same address only at the moments it matters:

- **While you connect or reconnect** a marketplace, so your new session starts on the address Crossly will use.
- **When you choose "Browse safely"** on a marketplace (see below), for that one tab.

The rest of the time your browser goes straight to the internet as normal, including every website that isn't a marketplace.

**Emergency: disable proxy.** If the proxy ever breaks your browsing, turn this on in the popup. It clears the proxy immediately and stops the extension re-applying one until you turn it back off (**Proxy disabled — turn back on**). Marketplace sessions you create while it's off may not last, so turn it back on when you can. While it's on, the extension also stops showing the warning page described below.

## When you open a marketplace yourself

If you go to a marketplace you've connected to Crossly, for example by clicking a Poshmark link or typing mercari.com, the extension shows a short Crossly page first:

> **Heads up: you're opening Poshmark outside Crossly.** Browsing Poshmark from your own internet connection can log Crossly out of your Poshmark account sooner.

You choose what happens next:

| Option | What it does |
| --- | --- |
| **Browse safely through your Crossly connection** (recommended) | Opens the page through the same connection Crossly uses for your account, so your browsing and Crossly look like one seller. It lasts while that tab stays on the marketplace, and ends when you close the tab, leave the marketplace, or stop using it for a while. |
| **Continue anyway** | Opens the page from your own internet connection, in that tab only. The page loads and you can use it. Other marketplace tabs and background activity stay protected, so if you have the marketplace open in another tab, that tab won't stay signed in for you there. |
| **Open in Crossly instead** | Takes you to the matching page in Crossly. For example, a closet or listing goes to **Listings**, messages and offers go to **Inbox**, and sales go to **Orders**. |

Tick **Don't ask again for 24 hours** to have the same choice made for you on that marketplace for the next day. Each marketplace remembers its own choice. After 24 hours the page asks again.

A few other things the extension does while a marketplace is protected:

- **Tabs you already had open.** A marketplace tab that was open before you connected, or when the extension started, is moved to this page, and it keeps the link you were on.
- **Marketplace content on other sites.** Things like a Facebook "Like" button or a Facebook tracking pixel on another site still load, but without your marketplace sign-in attached.
- **Connecting.** The page never appears while you're connecting or reconnecting from Crossly.

The page never shows the address Crossly connects through or any login details.

**This only covers this browser.** It can't protect the marketplace's phone app, other browsers or other computers. Use Crossly there, or use **Browse safely** in this browser.

## Connection health

**Settings → Platforms** shows a connection health panel, grouped as:

- **Needs your attention**: something is wrong and there's a step that fixes it, usually reconnecting.
- **Crossly is looking at these**: your connection is fine. The problem is on Crossly's side and there's nothing for you to do.
- **Working**: signed in and syncing, or switched off on purpose.
- **Not measured**: Crossly has never received a session for these.

It also shows whether the extension is reporting in (**Extension active**, or **No recent heartbeat**).

## Signing the extension in and out

The extension has its own Crossly session, the same kind your browser gets when you sign in. Click **Sign in to Crossly** in its popup, or sign in on crossly.net with the extension installed and it signs itself in as you. It never sees your password.

That session is listed under **Settings → Security → Sessions**. Sign it out there if you've lost a computer that had the extension installed, or click **Sign out** in the popup. Signing out of crossly.net in the same browser signs the extension out too.

Updating from version 1.5 or earlier? Sign in once from the popup after the update: the old extension token no longer works.

## Troubleshooting

**A marketplace keeps showing "Session expired".** The marketplace ended the session. Sign in on the marketplace in your browser, then **Reconnect**. Staying signed in to marketplaces you use often helps. The [desktop app](https://crossly.net/guides/desktop-app) can keep sessions alive overnight.

**The popup shows "Signed out" though I'm signed in to Crossly.** Choose **Sign in to Crossly**, sign in on the tab it opens, and wait a moment for the popup to update.

**"Your Crossly connection address is not available right now"** The address Crossly assigned to you is temporarily unavailable, so a sign-in now wouldn't stick. Try again in a few minutes.

**Sites other than marketplaces are slow or won't load.** That shouldn't happen, because other sites always go straight to the internet. Use **Emergency: disable proxy**, then tell support.

**A marketplace page loads but parts of it don't work.** You probably chose **Continue anyway**, or the tab was open before you connected. Background activity on a connected marketplace is held back outside Crossly's connection. Reload the page and choose **Browse safely**.

**"Crossly's connection isn't available right now" on the warning page.** **Browse safely** couldn't start because the connection Crossly uses for your account is temporarily unavailable. Try again in a few minutes, or choose **Open in Crossly instead**.

**Sales aren't showing up.** Sales are found by Crossly's servers, not the extension. Check **Settings → Platforms** for a connection that needs attention and reconnect it. Email sale detection is a backup: see [Sale detection](https://crossly.net/guides/sale-detection).

**I removed the extension. Do my connections stop?** Existing connections keep working until the marketplace ends the session. To reconnect afterwards you'll need the extension, or the desktop app.

## Related

- [Cookie platforms](https://crossly.net/guides/cookie-platforms)
- [Desktop app](https://crossly.net/guides/desktop-app)
- [Platform overview](https://crossly.net/guides/platform-overview)
- [Account and security](https://crossly.net/guides/account-security)

---

<sub>Source: [https://crossly.net/guides/browser-extension](https://crossly.net/guides/browser-extension). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
