<!-- Synced from https://crossly.net/guides/vacation-mode.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Vacation mode

> Read this page on crossly.net: **[crossly.net/guides/vacation-mode](https://crossly.net/guides/vacation-mode)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Vacation mode is the one switch for "I'm away and can't ship". It lives in **Settings → Policies → Vacation**. Under **When it is on** you choose what it does:

1. **Closes your shop** to new orders on Crossly.
2. **Pauses automations**: every automation rule, the share scheduler and the auto-pricer stop until you come back.
3. **Auto-replies to buyers** who message you, using your away message.
4. **Tells your marketplaces**: puts them on vacation where the marketplace has its own vacation, holiday or away mode.

While it's on, a banner across the top of Crossly says **Vacation mode is on**, with a **Turn off** button.

## Turning it on

:::stepper
::step{title="Open Settings → Policies → Vacation"}
The **Vacation mode** section is the only place it is set.
::
::step{title="Choose where it applies"}
Under **Applies to**, pick **Everywhere**, or **Chosen accounts** and switch on each marketplace account to pause. A future start date turns vacation on by itself that day, and the end date turns it off.
::
::step{title="Set the dates"}
Under **Schedule**, pick a start and an end. Leave the start blank to start when you save; a future start schedules it. The end is optional, but Poshmark, Depop and Grailed require one. If you leave it blank, Crossly uses 30 days from today for those marketplaces.
::
::step{title="Write an away message (optional)"}
Under **Away message**, write what buyers should see, for example "Hi! I'm away until next Friday and will reply when I'm back." Leave it blank to send no auto-reply.
::
::step{title="Pick what it does, then save"}
Turn on **Vacation mode**, check the switches under **When it is on**, and click **Save**. Confirm, and Crossly does what you ticked.
::
::step{title="Check the results"}
Under **Your marketplaces**, each one shows its current state and what the last save did there.
::
:::

## Marketplace by marketplace

Under **Your marketplaces** you see every connected marketplace and whether it is on vacation right now. Click **Refresh** to re-read each marketplace's current state. To pause only some marketplaces, set **Applies to** to **Chosen accounts**.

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

Click **Turn off** on the banner, or turn off **Vacation mode** in **Settings → Policies → Vacation** and save. Crossly resumes your automations and takes your marketplaces off vacation. Check **Your marketplaces** again to make sure each one came back.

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
