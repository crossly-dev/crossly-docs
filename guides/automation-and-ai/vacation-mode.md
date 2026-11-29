<!-- Synced from https://crossly.net/guides/vacation-mode.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Vacation mode

> Read this page on crossly.net: **[crossly.net/guides/vacation-mode](https://crossly.net/guides/vacation-mode)**, the always-current version.

Vacation mode is the one switch for "I'm away and can't ship". It does three things at once:

1. **Pauses Crossly's own selling activity**: every automation rule, the share scheduler and the auto-pricer stop until you come back.
2. **Puts your marketplaces on vacation** where the marketplace has its own vacation, holiday or away mode.
3. **Auto-replies to buyers** who message you, if you write a message.

While it's on, a banner across the top of Crossly says **Vacation mode is on**, with a **Turn off** button.

## Turning it on

:::stepper
::step{title="Open Settings → Policies"}
Scroll to **Vacation mode**.
::
::step{title="Set an end date"}
Pick a **Vacation end date**. It's marked optional, but Poshmark, Depop and Grailed require one. If you leave it blank, Crossly uses 30 days from today for those marketplaces. You can change it later with **Update date**.
::
::step{title="Write an auto-reply (optional)"}
Under **Auto-reply message (optional)**, write what buyers should see, for example "Hi! I'm on vacation until next Friday and will respond when I return." Leave it blank to send no auto-reply.
::
::step{title="Turn it on"}
Click **Turn on** and confirm **Turn on vacation mode**. Crossly pauses your automations and pushes vacation mode to every connected marketplace that supports it.
::
::step{title="Check the results"}
Under **Pushed to platforms**, each marketplace shows **✓ updated**, a reason it was skipped, or an error.
::
:::

## Marketplace by marketplace

Under **Marketplace status** you see every connected marketplace with its own switch. Flip one to pause or resume just that marketplace; the main switch pushes to all of them at once. Click refresh to re-read each marketplace's current state.

eBay, Etsy and Whatnot report their real current state back to Crossly. For the others, the status shows what Crossly last asked the marketplace to do.

| Marketplace | What happens |
| --- | --- |
| **eBay** | Time Away is turned on. |
| **Etsy** | Vacation Mode is turned on. |
| **Poshmark** | Vacation Hold is turned on (needs an end date). |
| **Mercari** | Vacation mode is turned on. |
| **Depop** | Vacation Mode is turned on (needs an end date). |
| **Grailed** | Vacation is turned on (needs an end date). |
| **Vinted** | Holiday mode is turned on. |
| **Whatnot** | Away mode is turned on. |
| **Vestiaire Collective** | Vacation mode is turned on. |
| **Reverb** | Vacation Mode is turned on. |
| **BigCommerce** | **Heads up:** the whole storefront goes into maintenance mode (the site goes offline), not just checkout. |
| **Wix** | **Heads up:** the whole Wix site is set to private, not just the store. |
| **WooCommerce** | **Heads up:** a vacation banner appears on your store, but products stay browsable and checkout still works. For a hard pause, use a "coming soon" or catalog-mode plugin in WordPress. |
| **Bonanza**, **Curtsy** | Not yet supported. Pause them on the marketplace yourself. |
| **Amazon**, **Walmart**, **TikTok Shop**, **Squarespace**, **StockX** | The marketplace has no vacation switch Crossly can use. Pause them in their seller dashboards. |
| **Shopify**, **Facebook Marketplace**, **OfferUp** | The marketplace has no vacation mode. On Shopify you can password-protect your store; on OfferUp you can snooze individual listings. |

Marketplaces without a vacation switch still benefit from the first part: Crossly stops sharing, repricing and running rules there.

## Auto-replies

While vacation mode is on, the message you wrote is sent automatically to buyers who message you through the [Inbox](https://crossly.net/guides/unified-inbox). It goes out on marketplaces where Crossly can send messages. Keep it short and give a return date.

## Turning it off

Click **Turn off** on the banner or in **Settings → Policies → Vacation mode**. Crossly resumes your automations and takes your marketplaces off vacation. Check **Pushed to platforms** again to make sure each one came back.

## Automating vacation mode

The **Toggle vacation mode on / off** action in [Automation rules](https://crossly.net/guides/automation-rules) switches vacation mode for you. Pair it with:

- **Between two timestamps (start + end)** to go on vacation for a fixed trip;
- **On a cron schedule** to pause every weekend, for example from Friday evening to Monday morning;
- **Daily at a specific UTC hour** for nightly pauses.

Its settings are **Platforms** (empty means every connected marketplace with vacation support), **Enabled** (on to start vacation, off to end it) and an optional **Message** shown to buyers where the marketplace supports one.

## On the mobile app

In the Crossly seller app, go to **Settings → Vacation mode**. Turn on **Enabled**, set the end date and auto-reply message, and tap **Save vacation settings**. The screen lists the marketplaces it **Will pause on** and **Won't pause on**.

## FAQ

:::expandablegroup
:::expandable{title="Do my listings come down while I'm on vacation?"}
That depends on each marketplace's own vacation mode. Crossly itself doesn't delist anything when you go on vacation.
:::

:::expandable{title="Will orders that arrive while I'm away still show up?"}
Yes. Sale detection keeps running, so any order that gets through appears in **Orders** as usual.
:::

:::expandable{title="A marketplace says it was skipped. What do I do?"}
Turn vacation mode on directly in that marketplace's settings. The table above shows which marketplaces need that.
:::
:::

## Related

- [Automation rules](https://crossly.net/guides/automation-rules)
- [Unified inbox](https://crossly.net/guides/unified-inbox)

---

<sub>Source: [https://crossly.net/guides/vacation-mode](https://crossly.net/guides/vacation-mode). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
