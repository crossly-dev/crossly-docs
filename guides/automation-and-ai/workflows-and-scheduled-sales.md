<!-- Synced from https://crossly.net/guides/workflows-and-scheduled-sales.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Workflows and scheduled sales

> Read this page on crossly.net: **[crossly.net/guides/workflows-and-scheduled-sales](https://crossly.net/guides/workflows-and-scheduled-sales)**, the always-current version.

A [rule](https://crossly.net/guides/automation-rules) does one thing when something happens. Some jobs need a sequence: thank the buyer, wait a week, then send a repeat-buyer discount. Others need a start and an end: 20% off everything this weekend, then back to normal. This guide covers the three other tabs of **Automation**: **Workflows**, **Sales** and **History**.

## Workflows

A workflow is a trigger followed by an ordered list of steps. Each step is an action, a wait, or a check. For example:

> When a sale comes in → wait 1 day → send a thank-you message → wait 7 days → send a 15% offer to past buyers.

Workflows use the same triggers and actions as rules, so anything in the [Automation rules](https://crossly.net/guides/automation-rules) guide can be a step.

### Building a workflow

:::stepper
::step{title="Open Automation → Workflows"}
Click **New Workflow** (or **Create your first workflow**).
::
::step{title="Name it and make it active"}
Enter a **Name**, for example "Post-sale thank-you + repeat-buyer offer". Leave **Active — runs when the trigger fires** ticked to switch it on when you save.
::
::step{title="Choose the trigger"}
Under **Trigger** ("When this happens…"), pick the event that starts the workflow and fill in its settings.
::
::step{title="Add steps"}
Under **Steps**, click **Add step** and choose its type:

- **Action**: pick an action and fill in its settings.
- **Wait**: a **Wait amount** and a **Unit** (**Minutes**, **Hours** or **Days**). The wait must be more than zero.
- **If…**: pick a condition (**If this is true**). Under **If false, skip ahead**, enter how many steps to skip when it isn't true: 0 carries on as normal, 1 skips the next step, a large number ends the workflow.
::
::step{title="Order the steps"}
Use **Move up** and **Move down** to reorder, and **Remove step** to delete one. Then save.
::
:::

Crossly checks the workflow before saving and tells you what's missing: no name, no trigger, no steps, a step without an action or condition, or a wait of zero.

### Running and stopping workflows

Every workflow on the **Workflows** tab shows its trigger and when it last ran (or **never run**). From there you can:

- **Run now** to start it immediately;
- **Cancel pending/waiting/running runs**, for example if a workflow is part-way through a long wait and you've changed your mind;
- edit or delete it. Deleting a workflow also cancels any runs still in progress.

Each time the trigger fires, a new run of the workflow starts, with its own waits.

### Workflow ideas

- **Post-sale follow-up**: When a listing sells → wait 1 day → send a post-sale thank-you → wait 14 days → send a templated message inviting them back.
- **Late-shipment alert**: When an order is due to ship within 24h → send a Telegram message → email yourself.
- **Stale stock ladder**: When a listing crosses an age threshold (30 days) → lower the price 10% → wait 14 days → lower the price 10% again → wait 14 days → cross-post to more platforms.

## Sales (timed markdowns)

The **Sales** tab runs a percentage off across the marketplaces you choose, for a set window. When the window ends, every price goes back to exactly what it was before.

:::stepper
::step{title="Schedule a sale"}
On **Automation → Sales**, fill in **Name** (for example "Spring clearance"), **% off**, **Starts** and **Ends**.
::
::step{title="Pick the marketplaces"}
Under **Marketplaces**, tick where the sale should run. Crossly is ticked by default; the list shows every marketplace you're connected to.
::
::step{title="Save"}
The sale appears in the list with its window. While it runs it's marked **Live**; afterwards **ended · prices restored**.
::
:::

To stop a sale early, end it from the list. Crossly asks you to confirm and then puts the prices back.

### How each marketplace handles a sale

- **Crossly**: the discount is applied as buyers view your shop. Your saved price never changes.
- **eBay, Etsy, Shopify, Poshmark, Mercari, Depop, Vinted, Facebook Marketplace, OfferUp and Whatnot**: the lower price is really sent to the marketplace and really put back when the sale ends.
- **Grailed** can't be included. On Grailed, a price drop can never be raised again on the same listing, so a sale would mark those listings down for good. The marketplace is shown but can't be ticked, with the reason.
- **Any other marketplace** is unavailable until Crossly has confirmed that prices there can be put back up. Better to leave it out than to strand your prices.

:::hint{style="warning" title="Grailed and price-drop rules"}
The same Grailed limit applies to any price-lowering automation. A price drop on Grailed is permanent for that listing, so think twice before including Grailed in a **Lower the listing price** or repricing rule.
:::

## History

**Automation → History** shows **Recent runs**: one line for every time a rule or workflow fired, the 100 most recent first. Click **Refresh** to update it. Each run shows its result:

| Result | Meaning |
| --- | --- |
| **Success** | Everything the run tried worked. |
| **Partial** | Some of it worked: for example, 40 of 50 shares went through. |
| **Failure** | It didn't work. The summary and error say why. |
| **Skipped** | The run had nothing to do, or was deliberately held back. |

### The reprice log

The history page also shows every price a repricing rule changed, held, or is asking you about. If a rule is set to **Require approval**, its proposals wait here as **Waiting for you** with **Apply** and **Skip** buttons. Each entry ends up **Applied**, **Skipped**, **Expired**, **Held** or **Not applied**. You also get a **Price change to approve** notification on your phone, and you can answer from Telegram.

## FAQ

:::expandablegroup
:::expandable{title="Does a scheduled sale change my price in Crossly?"}
No. Your inventory and listing prices stay as they are. The marketplace prices are lowered for the window and restored afterwards.
:::
:::

## Related

- [Automation rules](https://crossly.net/guides/automation-rules)
- [Vacation mode](https://crossly.net/guides/vacation-mode): pauses rules and workflows' scheduled work while you're away
- [Notifications](https://crossly.net/guides/notifications)

---

<sub>Source: [https://crossly.net/guides/workflows-and-scheduled-sales](https://crossly.net/guides/workflows-and-scheduled-sales). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
