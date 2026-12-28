<!-- Synced from https://crossly.net/guides/detected-events.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Detected events

> Read this page on crossly.net: **[crossly.net/guides/detected-events](https://crossly.net/guides/detected-events)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

# Detected events

Marketplaces tell Crossly things all day: an item sold, a listing ended, a buyer sent an offer, a return opened, a tracking number came in. Each of these is a **detected event**. Your **rules** decide what Crossly does about each one: act on its own, ask you first, or only tell you.

Open **Settings → Detected events**.

## Overview

The Overview lists the situations Crossly handles, grouped by topic (Sales, Orders & returns, Listings, Offers & messages, Account & connections), each with one line saying what happens today. Choose a situation to open its rule. If anything is waiting on you, a line at the top says how many and links to **Needs you**.

## Rules

Every situation has a shipped rule that works out of the box. You can:

- **Change what happens** — pick another option for the situation, or **Customize actions** to choose the exact steps (delist elsewhere, lower stock, notify, send a webhook, run an automation, and more).
- **Narrow it** — limit a rule to one marketplace, one account, items with a tag, outside sales only, and so on. A narrower rule is placed above the broader one, so it wins where it applies.
- **Turn it off** — the next rule that matches decides instead.

**All rules** lists every rule in the order Crossly checks them, filterable by marketplace, account and app. The first rule that matches an event decides it.

## Test

**Test** shows what Crossly would do with an event, using your rules. It never acts.

1. **Start from** your most recent real event, one of your recent events, a ready-made scenario, or Blank.
2. Change what's different: what happened, the marketplace and account, whether the item is in Crossly, how Crossly heard, when, and stock left. **More options** has everything else.
3. Read the answer: the steps Crossly would take, any safety checks that changed them, and the rule that decided. **Change what happens here** opens that rule.

From a rule page, **Open in Test** tests the rule as you've edited it, before you save. **Copy link** shares the test; the link carries no item or buyer details.

## History

**History** is every detected event and what Crossly did, newest first. Tabs split it into All, Needs you, Acted, Failed, Undone and Ignored; filters narrow it by what happened, marketplace, account and how Crossly heard, with more under **More filters**.

Open an event to see what happened, why (the rule that decided, with links to test or change it), the steps Crossly took and when.

- **Undo** reverses what Crossly did, where the marketplace allows it.
- **Always do this** saves a rule for this marketplace (and account) that does what this event did, without asking next time.

Item, listing and order pages show their own events in an **Events** section.

## Needs you

When a rule asks first, the event waits in **Needs you** on the Activity page (and on the History tab of the same name). For each one:

- **Confirm** does the steps. If the event could be about several items, pick **Which item?** first.
- **Not this item** tells Crossly the match is wrong.
- **Dismiss** does nothing and clears it.

The notification bell shows how many things need you.

## Related settings

- Each marketplace account's settings show **Rules for this account**.
- **Notifications** decides where alerts go; each group links to the rules that send them.
- A webhook's page lists the **Rules posting here**; a workflow's settings list the rules that start it.
- **Policies → Returns** says what Crossly does when a return opens.
- Paid parcel tracking is the rule **A tracking number came in** (see [Orders and shipping](https://crossly.net/guides/orders-and-shipping)).

---

<sub>Source: [https://crossly.net/guides/detected-events](https://crossly.net/guides/detected-events). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
