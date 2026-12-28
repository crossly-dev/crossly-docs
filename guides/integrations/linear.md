<!-- Synced from https://crossly.net/guides/linear.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Linear

> Read this page on crossly.net: **[crossly.net/guides/linear](https://crossly.net/guides/linear)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Crossly can file a Linear issue when something in your store needs a person: a listing a marketplace rejected, a marketplace sign-in that stopped working, a return request, a failed automation, or an item running low. Your team works it in Linear like any other issue, and each issue links back to the right page in Crossly.

One problem gets one issue. If the same thing happens again while the issue is open, Crossly adds a comment to it instead of filing a duplicate. When you close the issue in Linear, the next time it happens Crossly files a new one.

## What it files

| Toggle | When it files an issue | One issue per |
| --- | --- | --- |
| **Crosspost failed** | A marketplace rejects a listing, or a crosspost fails after its retries | Listing and marketplace |
| **Marketplace connection lost** | A marketplace sign-in stops working and syncing pauses | Marketplace account |
| **Return requested** | A buyer asks to return an order | Return |
| **Automation failed** | A live workflow run fails | Workflow |
| **Low stock** | An item falls to its low-stock level | Item |

Each issue has a clear title (for example _Crosspost failed on eBay: "Vintage Levi's 501 32x30"_), the facts in a short table (the listing or item, SKU, marketplace, reason, time) and a button-style link back to Crossly. Crosspost failures, returns and failed automations are filed as **Medium** priority, lost connections as **High**, low stock as **Low**.

You can also create an issue by hand from any listing or order.

## Connect Linear

You need to be the store owner, an admin, or a teammate who can manage integrations. Connecting needs permission to install apps in your Linear workspace.

:::stepper
::step{title="Open the Linear page"}
In Crossly, go to **Settings → Integrations → Linear** and click **Connect Linear**.
::
::step{title="Approve Crossly in Linear"}
Linear shows what Crossly asks for. Pick the workspace and click **Authorize**. Linear sends you back to Crossly.
::
::step{title="Pick a team"}
Under **Where issues go**, choose the **Team** issues are filed in. You can also pick a **Project** and the **Labels** every issue gets.
::
::step{title="Choose what files an issue"}
Under **What files an issue**, turn each event on or off. Crosspost failed, Marketplace connection lost and Automation failed are on to start.
::
:::

Issues and comments appear in Linear as **Crossly**, not as the person who connected it.

Each Crossly store connects its own Linear workspace. If you run several stores, connect each one from its own **Settings → Integrations → Linear**.

## Create an issue from a listing or order

Open a listing (**Listings**, then the listing) or an order (**Orders**, then the order). In the **Linear** box, click **Create Linear issue**. Crossly files it in your team with the record's details and a link back, and shows a link to open it. The issues already filed for that listing or order are listed under the button.

Developers can do the same with the API (`POST /api/v1/integrations/linear/issues`), the SDK (`crossly.linear.createIssue`) or the MCP tool `linear_create_issue`.

## Closing issues

Close the issue in Linear when the problem is handled: mark it **Done** or **Canceled**, or mark it a duplicate. Crossly sees that and treats the problem as resolved, so the next occurrence files a fresh issue. Issues Crossly filed are listed under **Issues Crossly filed** on the Linear page, open or closed.

## What Crossly can access

Crossly asks Linear for three permissions:

- **Read** — your teams, projects and labels for the pickers, and the state of the issues Crossly filed.
- **Create issues** — to file an issue in the team you picked.
- **Create comments** — to add a comment to an open issue when the same problem happens again.

Crossly never reads issues it did not file, never edits or deletes your issues, and never changes anything in your workspace other than the issues and comments it creates. Its Linear access is stored encrypted and is used only to file and comment on issues for your store.

## Troubleshooting

- **The Linear page says "Not available".** This Crossly deployment has no Linear app set up yet. Contact support.
- **"Couldn't connect Linear: that link expired."** The connect link lasts ten minutes. Click **Connect Linear** again.
- **"Pick a team".** No team is chosen yet, so nothing is filed. Choose one under **Where issues go**.
- **"Reconnect needed".** Linear stopped accepting Crossly's access: the app was removed from the workspace, or the access was revoked. Click **Reconnect Linear**.
- **No issue appeared.** Check that the event's toggle is on. A repeat of an open problem adds a comment, not a new issue. A repeat within 30 minutes only counts the occurrence.

## Disconnect

On **Settings → Integrations → Linear**, click **Disconnect**. Crossly revokes its access at Linear and deletes it from Crossly. Issues already filed stay in Linear. You can also remove Crossly in Linear under **Settings → Applications**; Crossly then shows **Reconnect needed**.

## Help

Email [support@crossly.net](mailto:support@crossly.net). Privacy: [crossly.net/legal/privacy](https://crossly.net/legal/privacy).

## Related

- [Notifications](https://crossly.net/guides/notifications)
- [Basecamp](https://crossly.net/guides/basecamp)
- [Webhooks](https://crossly.net/docs/api-webhooks)

---

<sub>Source: [https://crossly.net/guides/linear](https://crossly.net/guides/linear). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
