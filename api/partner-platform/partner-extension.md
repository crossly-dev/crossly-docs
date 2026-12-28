<!-- Synced from https://crossly.net/docs/partner-extension.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# White-label extension

> Read this page on crossly.net: **[crossly.net/docs/partner-extension](https://crossly.net/docs/partner-extension)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

On desktop, sellers connect marketplaces through a browser extension. As a partner you ship **your own** build of Crossly's extension: the same code and version, under your name, icons and colors, published on your own Chrome Web Store and Firefox Add-ons accounts. Your sellers never see Crossly in it, except the disclosure page, which names you and says plainly that connections run on Crossly.

## 1. Send Crossly your brand config

| Key | What |
| --- | --- |
| `name`, `shortName`, `description` | Store and toolbar text (up to 45, 12 and 132 characters). |
| `icons` | PNGs at 16, 32, 48 and 128 px. |
| `colors` | `primary` and `accent`, as `#rrggbb`. |
| `supportUrl`, `homepageUrl`, `privacyUrl` | https. `homepageUrl` is your web app. |
| `partnerOrigins` | The exact https origins of your web app: the **only** pages that can link the extension. |
| `firefoxId` | Your add-on id on addons.mozilla.org (`name@your-domain`). |

The config is public build input: it never holds a secret. Crossly builds and hands you two zips, one for Chrome and one for Firefox.

## 2. Publish it

Upload the zips to your own Chrome Web Store and AMO developer accounts, as your own listing (name, screenshots, privacy policy and permission justifications). The stores assign the extension ids; send them to Crossly, which registers them for your partner. The partner console's **Extension** page then shows the registration.

Every Crossly extension release is a new build of yours: Crossly hands you the new zips and you upload them.

## 3. Link it from your web app

The extension has no login of its own. Your web app links it with a [seller token](https://crossly.net/docs/partner-seller-tokens) minted by your server for the signed-in seller, from a page on one of your `partnerOrigins`:

```ts
// Any browser (the extension's bridge script forwards it):
window.postMessage(
  { source: 'crossly-partner-page', type: 'PARTNER_SET_SELLER_TOKEN', token, expiresAt },
  location.origin,
);

// Chromium, directly:
chrome.runtime.sendMessage(EXTENSION_ID, { type: 'PARTNER_SET_SELLER_TOKEN', token, expiresAt });
```

The extension answers `{ source: 'crossly-partner-extension', type: 'PARTNER_TOKEN_RESULT', ok, error? }`. Detect it with `document.documentElement.dataset.partnerExt === 'true'`.

**Keep it linked:** before the token expires (or on a `401`) the extension posts `{ source: 'crossly-partner-extension', type: 'PARTNER_TOKEN_REQUEST' }` into every open tab of your app. Listen for it and answer with a fresh `PARTNER_SET_SELLER_TOKEN`. With none of your tabs open and a dead token, the extension signs out. Sign out explicitly with `type: 'PARTNER_SIGN_OUT'`.

The extension refuses a token issued to another partner and signs out on `partner_suspended` or `seller_suspended`.

## 4. Connect buttons

Your Connect buttons talk to the extension like crossly.net's do:

```ts
window.postMessage({ direction: 'to-extension', type: 'SYNC_OR_LOGIN', payload: { platform: 'poshmark' } });
```

The extension opens the marketplace in a tab routed through the seller's proxy, then hands the signed-in session to Crossly. As in the [Connect SDKs](https://crossly.net/docs/partner-connect-sdks): relay only, never direct. A proxy failure fails the connect closed.

## Minimum version

Set the lowest build your sellers may run on the partner console's **Extension** page. A build below it gets no proxy and is refused by the API (`extension_outdated`) until your store update reaches the seller. Raise it when a release must reach everyone, such as a security or proxy fix, after the store has approved the new version.

---

<sub>Source: [https://crossly.net/docs/partner-extension](https://crossly.net/docs/partner-extension). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
