<!-- Synced from https://crossly.net/guides/scheduled-listings.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Drafts and scheduled listings

> Read this page on crossly.net: **[crossly.net/guides/scheduled-listings](https://crossly.net/guides/scheduled-listings)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Not every listing is ready the moment you start it. Crossly lets you save a listing as a **draft** and come back later, or **schedule** it to publish itself at a time you choose: the evening drop when your buyers are online, the start of a sale, or a steady trickle of new listings through the week.

## Drafts

A draft is a saved listing that isn't live anywhere.

- **Save a draft**: in the listing editor, click **Save as Draft** ("Keep working without publishing"). If the button isn't showing, it's under **More save options** next to the main button.
- **Find your drafts**: on the **Listings** page, open the **Draft** tab.
- **Publish a draft**: open it and click **Save & List**, or publish to one marketplace from its tab with **List on [marketplace]**.

Drafts don't count toward your monthly crosspost allowance; only listings that actually go live on a marketplace do.

:::hint{style="success" kind="tip" title="Drafts from Magic List and imports"}
Listings created by [Magic List](https://crossly.net/guides/magic-list), [Bulk market listing](https://crossly.net/guides/bulk-market-listing) and imports often start as drafts so you can review them before they go live.
:::

## Scheduling a listing

:::stepper
::step{title="Fill the listing"}
Complete the Crosslister form and the marketplace tabs as usual ([Creating listings](https://crossly.net/guides/creating-listings)). Make sure every marketplace you want has its required fields filled; a scheduled publish can fail just like a manual one.
::
::step{title="Open Schedule (optional)"}
Near the bottom of the Crosslister form, **Schedule (optional)**: "Save as a draft now and auto-publish later. Pick both a time and at least one platform."
::
::step{title="Pick the time"}
Set **Publish at**: the date and time, in your own time zone.
::
::step{title="Pick the marketplaces"}
Under **Platforms to publish to**, choose where it should go. Only marketplaces you've enabled for the listing are offered ("Select platforms above to enable scheduling").
::
::step{title="Save as a draft"}
Save. The listing stays a draft until the time arrives.
::
:::

### What happens at the scheduled time

Crossly checks for due listings every minute. When yours is due, it publishes to the marketplaces you picked, exactly as if you'd clicked **Save & List**, and clears the schedule. From then on it's a normal live listing. If a marketplace rejects it, that marketplace shows the reason and the others still go live ([Fixing failed listings](https://crossly.net/guides/fixing-failed-listings)).

## Seeing what's scheduled

The **Scheduled** page lists every draft with a publish time still in the future: "Drafts that'll auto-publish to their selected platforms at the time you set." Each row shows when it will publish and which marketplaces it will go to, and opens the listing. When nothing is queued it says "Nothing scheduled".

To open it, go to the **Listings** page, click **More** in the header and choose **Scheduled listings** ("Listings queued to publish later").

### Changing or cancelling a schedule

Open the draft, change **Publish at** or **Platforms to publish to** in **Schedule (optional)**, and save. To cancel, clear the publish time and save; the listing stays a normal draft.

## Tips

- **Spread listings out.** Scheduling a batch at intervals keeps a steady flow of fresh listings, which marketplaces like Poshmark, Mercari and Depop reward.
- **Mind your plan.** Each marketplace a scheduled listing goes live on counts as a crosspost when it publishes (Free 50, Starter 500, Pro 2,000, Business 100,000, Scale 1,000,000 a month). If you've run out, Crossly skips those marketplaces instead of publishing them, shows why on the job, and sends you one notification for the month.
- **Check connections.** A scheduled publish to a marketplace whose session has expired will fail. Keep an eye on **Settings → Platforms** before a big scheduled drop.

## Related guides

:::cards{columns="2"}
::card{title="Creating listings" href="/guides/creating-listings" icon="pencil"} The Crosslister form.
::card{title="Managing listings" href="/guides/managing-listings" icon="list-checks"} Tabs, filters and row actions.
::card{title="Sale modes" href="/guides/sale-modes" icon="tag"} Auctions, duration and more.
:::

---

<sub>Source: [https://crossly.net/guides/scheduled-listings](https://crossly.net/guides/scheduled-listings). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
