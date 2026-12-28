<!-- Synced from https://crossly.net/guides/account-security.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Account and security

> Read this page on crossly.net: **[crossly.net/guides/account-security](https://crossly.net/guides/account-security)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Your Crossly account holds your marketplace connections, your buyers' addresses and, if you sell on Crossly, a route to your payouts. Most of what keeps it safe is in **Settings → Security**. This page walks through all of it.

## Signing in

You can sign in three ways:

- **Email and password.** Passwords need at least 10 characters, with upper case, lower case and a number. Crossly also refuses a password that has turned up in a known data breach.
- **Continue with Google** or **Continue with Apple.**
- **Discord**, where the Discord button is shown.

When you create an account with email and password, Crossly emails you a 6-digit code. Enter it and choose **Verify and create account** to finish. If it didn't arrive, use **Send a new code**. When signing up, there's an optional **Referral code** box if someone invited you. See [Referrals](https://crossly.net/guides/referrals).

**Forgot your password?** Choose **Forgot?** on the sign-in page. Enter your email and choose **Send code**, type the code from the email (and your authenticator or backup code, if two-factor is on), then set a new password. Saving it signs you out on every other device.

**Verify your email.** If your email isn't confirmed yet, a yellow banner shows at the top of the dashboard. Choose **Send code**, then enter the code from the email and choose **Verify**. Some actions, such as creating listings and crossposting, wait until it's verified.

## Email

**Settings → Security → Email** shows the address you sign in with and whether it's verified. Choose **Verify** to get a code if it isn't. To change it, choose **Change**, enter the new address and choose **Send code**, then enter the code we emailed to it. We tell your old address once it changes, and may ask it for a code of its own first.

## Password

**Settings → Security → Password**: enter your **Current password**, then the **New password** twice, and choose **Change password**. You stay signed in on this device, and every other device is signed out.

If you signed up with Google or Apple you have no password. To add one, use **Forgot password** and set it from the emailed code.

## Confirming it's you

Before a sensitive change, such as turning two-factor on or off or adding a passkey, Crossly may ask you to **Confirm it's you** with your password, an authenticator code or a passkey. Confirm, and the change carries on where you left it.

## Two-factor authentication

Two-factor sign-in means a stolen password isn't enough to get in. **Settings → Security** offers two second steps, side by side with **Password**: the **Authenticator app** card and the **Passkeys** card. Turn on at least one.

### Authenticator app

Use any authenticator app, such as Google Authenticator, 1Password or Authy.

:::stepper
::step{title="Start"}
On the **Authenticator app** card, choose **Set up TOTP**.
::
::step{title="Add it to your app"}
Scan the QR code with your authenticator app, or paste the secret shown beside it.
::
::step{title="Confirm"}
Enter the **6-digit code** your app shows and choose **Verify**.
::
::step{title="Save your backup codes"}
Crossly shows your **backup codes**, once. Use **Copy all** and save them somewhere safe and offline, such as a password manager or a printed sheet. Each works once, in place of an app code.
::
:::

When fewer than 3 backup codes are left, Security warns you. Choose **New backup codes** for a fresh set; your old codes stop working.

**Turning it off:** choose **Disable TOTP** and confirm. Your account falls back to password-only sign-in until you turn it back on.

### Passkeys

A passkey uses your device's fingerprint, face or PIN (Touch ID, Windows Hello), or a security key, as the second step. Nothing is typed, so it can't be phished.

1. Under **Passkeys**, give it a name you'll recognise (for example "MacBook TouchID") and choose **Add**.
2. Follow your browser's prompt.
3. You'll see _Passkey added_.

Add one for each device you sign in from. To remove one, choose the bin icon next to it and confirm **Remove**. That passkey stops being accepted at sign-in straight away.

### Signing in with two-factor on

After your password, Crossly asks for the second step. If you have both, choose **Authenticator app** or **Passkey**. With an authenticator, enter the 6-digit code, or choose **Use a backup code**. With a passkey, choose **Use passkey**.

Tick **Trust this device for 30 days** and that browser skips the second step for 30 days.

### If you lose your phone

Sign in with a **backup code**, then go to **Settings → Security**. Turn the authenticator off and set it up again on your new phone, choose **New backup codes**, remove any passkeys on the lost device, and forget the lost device under **Trusted devices**.

## Trusted devices

**Trusted devices** lists the browsers where you ticked **Trust this device for 30 days**, with when each was trusted and last used. **Forget** one and its next sign-in asks for the second step again. **Forget all** does this for every one.

## Sessions

**Sessions**, at the bottom of Security, lists the 20 most recent browsers and devices signed in to your account, for example _Chrome on Mac_, with when each was last active and how it signed in. Your current session is marked **This device**.

- **Sign out** on a row signs that session out. It loses access within a minute.
- **Sign out all others** ends every session except this one.
- **See all sessions** opens the full list: search by device, browser, IP address or place, filter by **Active** or **Expired**, device type and when it was last active, tick several and choose **Sign out selected**.

Do this if you've signed in on a shared or borrowed computer, or if anything looks unfamiliar.

The browser extension signs in with its own session, so it's listed here too. Sign it out if a computer with the extension installed is lost or sold. See [Browser extension](https://crossly.net/guides/browser-extension).

## Security emails

Crossly emails you when your account is signed in from a new device, and when your password, two-factor settings or email change. If you didn't make the change, change your password and check **Sessions** straight away.

## Approving a device sign-in

Some Crossly tools, such as command-line tools on a server, sign in by showing a short code like **BDWX-HFJT**. Open the link the tool shows (**crossly.net/atlas/oauth2/device**; older tools say **crossly.net/device**, which takes you to the same page), sign in if you're asked to, enter the code, check what the tool will be able to do, and approve or decline it.

**Nothing is approved just by opening a link.** You always have to click to approve. If you didn't start a sign-in yourself, decline it.

## Apps with access to your store

**Settings → API & developers** shows _what has access to my store_: every app you've connected through Crossly's sign-in screen. Each one shows the developer's name and when it was **Last used**.

**Disconnect** an app and its access tokens stop working immediately. Personal access tokens you created yourself are managed on the same tab. See [Personal access tokens](https://crossly.net/guides/personal-access-tokens).

## Desktop machines

Computers paired with the Crossly desktop app or the print agent are listed in **Settings → Security → Devices**. A paired machine works in your account under your own plan and its limits. Remove a machine you no longer use (**Remove machine**), and its access is revoked immediately. See [Desktop app](https://crossly.net/guides/desktop-app).

## Teammates

Teammates sign in with their **own** Crossly accounts and work in your store with the permissions you give them. Never share your password with a VA. Invite them instead. See [Teams and VAs](https://crossly.net/guides/teams-and-vas).

## A security checklist

- [ ] A unique password, stored in a password manager
- [ ] An authenticator app or a passkey turned on
- [ ] Backup codes saved offline
- [ ] No unfamiliar sessions under **Sessions** or browsers under **Trusted devices**
- [ ] Only apps you recognise under **Settings → API & developers**
- [ ] Teammates invited, not sharing your login

## FAQ

**Can I use passkeys instead of a password?** Passkeys are a second step after your password, not a replacement for it.

**What happens if I revoke the session I'm using?** Crossly asks _Sign out of this device?_ first. Confirm, and you're signed out of this browser immediately.

**Where did the extension token go?** The extension now signs in with its own session instead of a token. Find it, and sign it out, under **Sessions**.

**Is a passkey safer than an authenticator app?** Both stop a stolen password on its own from getting in. A passkey can't be typed into a fake site, so it also resists phishing.

## Related

- [Profile and preferences](https://crossly.net/guides/profile-and-preferences)
- [Notifications](https://crossly.net/guides/notifications)
- [Download your data or delete your account](https://crossly.net/guides/data-export-and-deletion)
- [Personal access tokens](https://crossly.net/guides/personal-access-tokens)

---

<sub>Source: [https://crossly.net/guides/account-security](https://crossly.net/guides/account-security). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
