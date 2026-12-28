<!-- Synced from https://crossly.net/guides/workflows-and-scheduled-sales.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Workflows and scheduled sales

> Read this page on crossly.net: **[crossly.net/guides/workflows-and-scheduled-sales](https://crossly.net/guides/workflows-and-scheduled-sales)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

A workflow does the work for you. It starts with a **trigger** (a sale comes in, a listing turns 30 days old, every Monday at 9am) and then runs **steps**: drop a price, send an offer, thank the buyer, wait a week, ask you first. One step or twenty, it is the same tool. Everything lives under **Automation**, in four tabs: **Workflows**, **Templates**, **Runs** and **Approvals** (shown while something waits for you).

## Workflows

The **Workflows** tab lists every workflow you have. Each card shows the steps as a strip of icons, an on/off switch, how the last run went and a small chart of the last 7 days of runs. Search finds a workflow by its name, tags or the steps in it, and the filters narrow the list to **On**, **Off**, **Last run failed**, or one tag or trigger.

To start one:

- **New workflow** opens an empty canvas.
- **Quick automation** builds a simple one in a single sheet: pick **When** (the trigger), then **Then** (one action) and its settings. You can open it in the editor afterwards.
- **Templates** has ready-made workflows by category: sales and markdowns, offers, pricing, shipping, inventory, messaging, marketplace growth, alerts and AI listing. **Use template** asks the few things it needs and creates the workflow.

:::hint{style="warning" title="Converted automations that need review"}
Rules and chains you made before workflows were converted into workflows for you. A converted automation that could not be made valid carries the **needs-review** tag and does nothing until you fix it. When you have any, the Workflows tab shows a banner: click **Show them**, open each one, fix what the editor flags, then turn it on.
:::

## Building a workflow

:::stepper
::step{title="Add the trigger"}
On a new canvas, click **Add first step** and pick what starts the workflow. Search by name, or browse the groups. Each entry shows which of your marketplaces support it.
::
::step{title="Add steps"}
Click the **+** on the right of any step to add the next one; it is connected for you. The **+** in the middle of a line inserts a step between two others, and dragging a line into empty space also opens the step picker. The picker suggests steps that fit what the previous step produces.
::
::step{title="Set up each step"}
Double-click a step (or select it and press Enter) to open its details and fill in its settings. See [Step details](#step-details).
::
::step{title="Test it"}
Click **Test workflow**, or use its arrow for **Safe test** (nothing changes) or **Test with sample data**. See [Testing](#testing).
::
::step{title="Save and turn it on"}
Save with Ctrl/Cmd+S, then turn on the **Active** switch in the top bar. Crossly checks the workflow first and lists anything to fix: a missing setting, a step that is not connected, an expression with an error.
::
:::

### On the canvas

- Drag steps to move them; Shift-drag to select several. Delete or Backspace removes the selection, Ctrl/Cmd+D duplicates it, and Ctrl/Cmd+C / Ctrl/Cmd+V copy and paste steps, even into another workflow.
- **D** turns a step off without deleting it; **F2** renames it. Renaming updates every expression that names the step.
- Ctrl/Cmd+Z undoes and Ctrl/Cmd+Shift+Z redoes. **Shift+L** tidies the layout and **1** fits the whole workflow on screen. Press **?** for every shortcut.
- Sticky notes hold your own notes on the canvas.
- Steps that cannot be undone or that spend money wear a badge, so the risky ones stand out.

If you leave with unsaved changes, Crossly asks first. Your draft is also kept in this browser: open the workflow again and the editor offers to restore it.

### Step details

A step's details have three columns:

- **Input**, on the left: the items that reached this step in the last run (or its pinned data). View them as **Schema**, **Table** or **JSON**, and choose which earlier step's data to show.
- **Parameters**, in the middle: the step's settings. Its **Settings** tab holds **Retry on error**, **Timeout (seconds)**, **When a step fails** (**Stop the workflow**, **Continue**, or **Send to an error output**), **Execute once** and notes.
- **Output**, on the right: what the step produced, one tab per output (for example **True** and **False** after an **If**).

The header shows the step's status in the run you are looking at: **Succeeded**, **Failed**, **Running**, **Pinned data**, **Safe test**, **Waiting** (the run paused here and carries on from this step) or **Skipped** (the run was stopped before this step finished; it did not fail). The book icon opens this guide.

### Expressions

Every setting has a **Fixed** / **Expression** switch. A fixed value is typed as usual. An expression is written between `{{ }}` and is worked out for each item when the step runs:

- `{{ $json.title }}`: a field of the item this step received. Drag a field from the Input column into a setting to insert it.
- `{{ $node("Get listing").json.priceCents }}`: a field from an earlier step, by its name.
- `{{ $trigger.platform }}`: a field of the item that started the run.
- `{{ $vars.floorCents }}`: a workflow variable (set them in the workflow's **Settings**).
- Helpers such as `$money(cents)`, `$applyPercent(cents, -15)`, `$roundPrice(cents)`, `$daysSince(date)`, `$addDuration(date, 2, "days")` and `$coalesce(a, b)`.

The editor suggests fields, step names and helpers as you type, and shows the result for the current input item right under the setting, or the error if there is one.

### Pinned data

**Pin** on the Output column keeps the output a step produced. Later tests reuse the pinned items instead of running that step again, which is handy for a slow lookup or a step that sends something. **Set test data** or **Edit pinned data** lets you type the items yourself. Pinned data is only used while testing: a live run always runs the step.

### Testing

- **Test step** (in a step's details, or Shift+Enter) runs just that step, using the data that reached it.
- **Test workflow** runs the whole canvas now, unsaved edits included. Steps run for real, except pinned ones.
- **Safe test** changes nothing: steps that write, cannot be undone or spend money only say what they would have done. A new workflow is worth a safe test first.
- **Test with sample data** starts from the trigger's example item, for when you have no real event to hand.

While a test runs, each step shows a spinner, then a green check with how many items it produced, or the error in red. Lines between steps show item counts. Click a step to see its data from that run.

### Workflow settings

The menu in the top bar has **Settings**, **Import steps…**, **Export JSON**, **Duplicate** and **Delete workflow**. **Settings** covers the **Time zone** schedules use, **Runs at once**, an **Error workflow** to run when this one fails, **Keep data of successful runs**, **Variables ($vars)** and **Tell me when a run fails** (on by default). **Version history** lists every saved version, and you can restore any of them.

### Workflow files

**Export JSON** downloads the workflow as `<name>.crossly-workflow.json`. Passwords, API keys and other credentials are blanked, connected integrations are cleared (they belong to your account), and pinned test data is left out. Keep the `.crossly-workflow.json` ending when you save or share a file: VS Code, JetBrains IDEs and other editors recognise it and check the file against the published schema, [crossly.net/schemas/workflow-v1.json](https://crossly.net/schemas/workflow-v1.json), underlining a misspelled field or a value out of range as you type. Each export also names that schema in its `$schema` field, so editors check it even under another name.

**Import steps…** takes a file or pasted JSON: an exported workflow (any `.json` works, including older `.workflow.json` exports), or steps copied from another canvas. The steps are added to the canvas beside what is there. An exported file has its integrations cleared, so pick them again before you turn the workflow on.

## Step reference

### Triggers

A trigger starts the workflow. They come in a few kinds:

- **Events**: something happened, such as a sale, an offer, a new message, a listing ended on a marketplace, a tracking update or a return.
- **Schedules**: every few hours, daily at a time, weekly on chosen days, monthly, or a custom cron, in the workflow's time zone.
- **Scans**: Crossly checks regularly and starts a run for each new match, such as listings older than 30 days, an order unshipped after 24 hours or an offer about to expire.
- **Manual**: a test, **Run now**, or the API.
- **Webhook**: another service calls the workflow's private URL.
- **From another workflow**: started by **Run a workflow** in another workflow, or when another workflow fails.

Most event triggers take filters, for example only certain marketplaces or a minimum amount.

### Logic steps

These steps decide where items go and when:

- **If** and **Switch** send items down different outputs; **Filter** drops the items that do not match.
- **Wait** pauses for a time, until a date, or until something happens. **During hours** holds items until a time window opens.
- **Ask for approval** pauses until you approve or reject, from the **Approvals** tab, a notification, Telegram or email. It can time out and take its own path.
- **Loop in batches**, **Limit**, **Throttle**, **A/B split** and **Merge** shape how many items move and how paths join.
- **Run a workflow** starts another workflow; **Stop this path** and **Fail the run** end things on purpose.
- Data steps reshape items: **Edit fields**, **Split into items**, **Combine into one item**, **Summarize**, **Sort**, **Remove duplicates**, **Compare datasets**, **Calculate**, **Date & time**, **Text**, **CSV**, **JSON** and more.

### Action steps

Everything else does or looks up something in your business, grouped in the step picker: listings, pricing, sales, inventory, orders, shipping, offers, inbox, social, account, money, AI, notifications and integrations. A step only offers the marketplaces that support it.

## Sales (timed markdowns)

A sale is a workflow step. **Start a sale** puts a percent off, or one sale price, on the listings you choose (**The listings from the previous step**, **All my listings** or a product set) across the marketplaces you pick. It starts **Now** or at a date and time, and ends after a while or at a date and time. When it ends, every price goes back to exactly what it was. **Extend a sale** and **End a sale now** change one that is running. The sales and markdowns templates are the quickest start.

Live and upcoming sales show at the top of the **Workflows** tab with their discount, marketplaces and when they end or start. **End now** ends a sale and puts the prices back; on an upcoming sale, **Cancel** stops it before it starts.

### How each marketplace handles a sale

- **Crossly**: the discount is applied as buyers view your shop. Your saved price never changes.
- **eBay, Etsy, Shopify, Poshmark, Mercari, Depop, Vinted, Facebook Marketplace, OfferUp and Whatnot**: the lower price is really sent to the marketplace and really put back when the sale ends.
- **Grailed** can't be included. On Grailed, a price drop can never be raised again on the same listing, so a sale would mark those listings down for good.
- **Any other marketplace** is left out until Crossly has confirmed that prices there can be put back up. Better to leave it out than to strand your prices.

:::hint{style="warning" title="Grailed and price drops"}
The same Grailed limit applies to any step that lowers a price. A price drop on Grailed is permanent for that listing, so think twice before including Grailed in a price drop or repricing step.
:::

## Runs

**Automation → Runs** lists every run, newest first: which workflow, its status (**Queued**, **Running**, **Waiting**, **Succeeded**, **Failed** or **Cancelled**), when it started, how long it took and whether it was live, a test or a safe test. Filter by workflow, status or mode. Open a run to see the canvas with that run's data on every step. From there:

- **Retry** runs it again from the step that failed.
- **Copy to editor** pins the run's data into the editor, so you can rework the workflow against what really happened.
- **Stop the run** cancels one that is still going or waiting.

A run's item data is kept for a limited time. After that the run and its step statuses stay, and a step's details say its data is no longer kept rather than showing zero items.

## Approvals

When a workflow reaches **Ask for approval**, it waits for you. The **Approvals** tab shows what it is about, the items it holds and when it times out. **Approve** or **Reject**, with an optional note, and the workflow carries on down that path. You also get a notification, and you can answer from the Crossly app or Telegram.

## FAQ

:::expandablegroup
:::expandable{title="Does a scheduled sale change my price in Crossly?"}
No. Your inventory and listing prices stay as they are. The marketplace prices are lowered for the sale and restored afterwards.
:::

:::expandable{title="Can I edit workflows on my phone?"}
Yes. The Crossly seller app shows each workflow as a top-to-bottom list of steps. You can add, change, turn off and test steps (a safe test by default), answer approvals and end sales.
:::
:::

## Related

- [Automation rules](https://crossly.net/guides/automation-rules)
- [Vacation mode](https://crossly.net/guides/vacation-mode): pauses workflows' scheduled work while you're away
- [Notifications](https://crossly.net/guides/notifications)

---

<sub>Source: [https://crossly.net/guides/workflows-and-scheduled-sales](https://crossly.net/guides/workflows-and-scheduled-sales). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
