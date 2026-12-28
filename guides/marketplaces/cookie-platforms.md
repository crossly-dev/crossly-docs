<!-- Synced from https://crossly.net/guides/cookie-platforms.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Browser-connected marketplaces

> Read this page on crossly.net: **[crossly.net/guides/cookie-platforms](https://crossly.net/guides/cookie-platforms)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Ten of the marketplaces Crossly supports have no API for sellers: Poshmark, Mercari, Facebook Marketplace, Depop, Grailed, Vinted, Whatnot, Vestiaire Collective, OfferUp and Curtsy. Crossly connects to them through your own logged-in session, which the Crossly browser extension hands over when you connect. After that, everything runs on Crossly's servers: you don't need a tab open, and your computer can be off.

## How it works

1. You install the Crossly browser extension on a desktop Chrome-based browser and sign in to it with your Crossly account. See [Browser extension](https://crossly.net/guides/browser-extension).
2. In **Settings → Platforms**, you click **Connect** on the marketplace (choosing a country where the marketplace has several).
3. The extension opens the marketplace's sign-in. You log in exactly as you normally would. Crossly never sees or stores your marketplace password.
4. Once you're signed in, the extension passes your session to Crossly, and the card turns **Connected**.
5. From then on, Crossly publishes, edits, delists and checks for sales using that session, from its own servers.

Each connected account always reaches the marketplace from the same region and the same connection address, so the marketplace sees a consistent seller rather than logins hopping around the world. That's also why some marketplaces ask you to pick a country when connecting: choose the one your account is registered in.

If the extension isn't installed, the card shows **Install Extension**; if it's installed but not signed in to Crossly, it shows **Sign in to extension** (click the Crossly icon in your browser toolbar and sign in with the same email you use here).

**On a phone:** mobile browsers don't support extensions, so the card shows **Connect on desktop**. Open crossly.net on a computer to install the extension and connect; the Crossly seller app is coming soon. A marketplace you've already connected can still be disconnected from your phone.

## Countries

| Marketplace | Countries you can connect in |
| --- | --- |
| Poshmark | United States, Canada, Australia |
| Mercari | United States, Japan |
| Facebook Marketplace | United States, United Kingdom, Canada, Australia, Germany, France, Italy, Spain |
| Depop | United States, United Kingdom, Australia, Italy, Europe (other) |
| Vinted | 23 countries, from the US and UK to most of the EU |
| Whatnot | United States, United Kingdom, Germany, France |
| Vestiaire Collective | United States, United Kingdom, France, Germany, Italy, Spain, Australia, Hong Kong, Singapore, South Korea, Japan |
| Grailed, OfferUp, Curtsy | One site |

If a country in the menu says **no IPs yet**, Crossly can't connect from there at the moment.

## What Crossly can do on each

|  | Poshmark | Mercari | Facebook | Depop | Grailed | Vinted | Whatnot | Vestiaire | OfferUp | Curtsy |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Create listings | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Limited |
| Edit listings | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Limited |
| Delist | Yes | Yes | Yes | Yes | Yes | Yes | Yes (pause) | Yes | Yes | Yes |
| Sale detection | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| Buyer address on orders | Yes | Yes | No | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| Add tracking | Yes | No | No | Yes | Yes | Yes | Yes | Yes | No | No |
| Messages in Inbox | Yes (bundle comments) | Yes | Yes | Yes | Yes | Yes | Yes | No | Yes | Yes |
| Offers in Crossly | Yes (incl. counter) | Visible only | No | Yes | Send from Inbox | No | No | No | No | No |
| Vacation mode | Yes | Yes | No | Yes | Yes | Yes | Yes | Yes | No | No |
| Video | Yes | No | Yes | No | No | No | No | No | No | No |

Details, fields and quirks are in each marketplace's own guide.

## When things run

- **Sales** on browser-connected marketplaces are checked about **every 30 minutes**. When one is found, the item is delisted everywhere else ([Auto-delist](https://crossly.net/guides/auto-delist)). If you connect an email inbox, sale emails act as a faster backup ([Sale detection](https://crossly.net/guides/sale-detection)).
- **Messages** sync about every 30 minutes.
- **Publishing, edits and delists** run as soon as you trigger them, one after another per account so the marketplace never sees a burst.

## Keeping connections healthy

Marketplaces sign sessions out: after a password change, a security check, a new-device prompt, or simply time. Crossly keeps sessions alive where the marketplace allows it, and tells you when one stops working.

- **On the card.** An account whose session has ended shows as disconnected with a **Reconnect** button ("Reconnect this account"). Reconnecting signs you back in on the same account slot and the same connection address, so nothing changes from the marketplace's point of view.
- **Connection health.** Each browser-connected card shows a status dot and one line when an account needs you, such as **Signed out in your browser · Fix**. **Fix** opens the detail: which sign-in cookies Crossly looked for (names only, never their values), what to do, and **Copy diagnostics** to send to support. Crossly also tells you in **Activity** and with a notification when an account is signed out in your browser, hasn't synced for a week, keeps refusing its sign-in, or when the extension goes quiet. A closed laptop alone is not a fault. Turn these off under **Marketplace connection needs attention** in your notification settings.
- **Restrictions.** Sometimes the session is fine but the marketplace is refusing an action (Vinted blocking new listings, for example). Crossly shows the restriction on the card so you know before you publish.

:::hint{style="success" kind="tip" title="Disconnect means disconnect"}
**Disconnect** on a browser-connected account also clears that marketplace's session from your browser, so the next **Connect** asks you to log in again rather than silently reusing the old session.
:::

## FAQ

:::expandablegroup
:::expandable{title="Do I need to keep my browser open?"}
No. The browser and extension are only needed when you connect or reconnect. Everything else runs on Crossly's servers.
:::

:::expandable{title="Can I still use the marketplace myself?"}
Yes. Keep using the marketplace's website and app as normal. Crossly works alongside you.
:::

:::expandable{title="The Connect button is greyed out"}
Make sure the extension is installed and signed in to your Crossly account (the card says **Install Extension** or **Checking extension…** otherwise). If it's signed in and the button is still disabled, Crossly briefly has no connection capacity; try again shortly.
:::

:::expandable{title="\"Update the Crossly extension to connect …\""}
Your extension version doesn't know this marketplace yet. Update the extension and try again.
:::

:::expandable{title="\"Couldn't open … sign-in\""}
Crossly couldn't route the sign-in through your account's connection address, so a login now wouldn't stick. Try again in a minute; if it keeps happening, contact support.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Connecting marketplaces" href="/guides/platform-overview" icon="plug"} All marketplaces, statuses and settings.
::card{title="Browser extension" href="/guides/browser-extension" icon="puzzle"} Install and sign in to the extension.
::card{title="Poshmark" href="/guides/poshmark" icon="shopping-cart"} The deepest browser-connected integration.
::card{title="Sale detection" href="/guides/sale-detection" icon="bell"} How sales reach Crossly.
:::

---

<sub>Source: [https://crossly.net/guides/cookie-platforms](https://crossly.net/guides/cookie-platforms). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
