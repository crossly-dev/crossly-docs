<!-- Synced from https://crossly.net/guides/basecamp.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Basecamp

> Read this page on crossly.net: **[crossly.net/guides/basecamp](https://crossly.net/guides/basecamp)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Crossly can post a line in a Basecamp project chat when something happens in your store. Your team sees it where they already talk.

It works through a Basecamp **chatbot**. There is no Basecamp sign-in to grant and no OAuth. You give Crossly the chatbot's URL, and Crossly posts to it.

## What it can post

Anything a Crossly workflow can start on. Common ones:

| Trigger | When it runs |
| --- | --- |
| **When an item sells** | A sale is detected on any marketplace |
| **When an order comes in** | A new order arrives |
| **When an order ships** | An order is marked shipped |
| **When a buyer sends an offer** | A buyer sends an offer |
| **When a buyer sends a message** | A buyer messages you |
| **When a listing goes live** | A listing is published on a marketplace |
| **When publishing a listing fails** | A marketplace rejects a listing or a crosspost fails |
| **When stock runs low** | An item's quantity drops below your threshold |
| **When an item sells out** | An item reaches zero |
| **When a marketplace disconnects** | A marketplace connection drops |

You write the message yourself, so you choose what each line says.

## Set it up

:::stepper
::step{title="Add a chatbot in Basecamp"}
In Basecamp, open the project and go to its **Chat**. Click the **…** menu, choose **Configure chatbots**, then **Add a new chatbot**. Give it a name, such as "Crossly", and save.
::
::step{title="Copy the chatbot URL"}
Basecamp shows a URL for the chatbot. It looks like `https://3.basecamp.com/1234567/integrations/…/buckets/…/chats/…/lines`. Copy it. Treat it like a password: anyone with it can post in that chat.
::
::step{title="Add it to Crossly"}
In Crossly, go to **Settings → API & developers → Webhooks** and click **New webhook**. Pick **Basecamp**. Paste the URL into **Chatbot URL**, give it a **Name**, and click **Add webhook**.
::
::step{title="Send a test"}
Click **Test** next to the webhook on the **Webhooks** list. A line saying "Test from Crossly" appears in the Basecamp chat.
::
::step{title="Use it in a workflow"}
Go to **Automation**. Click **Quick automation**, or open a workflow. Pick a trigger under **When**, then pick **Post to Basecamp** under **Then**. Choose your chatbot under **Basecamp chatbot**, write the **Message**, and save. Turn the workflow on.
::
:::

Crossly checks the URL as you paste it. It must start with `https://3.basecamp.com/` and end with `/lines`.

## Example message

A workflow that starts on **When an item sells**, with this message:

```text
Sold on {{ $platformName($json.platform) }} for {{ $money($json.saleAmountCents) }} to {{ $json.buyerUsername }}
SKU {{ $json.sku }}
```

posts a line like this in the chat:

> Sold on eBay for $45.00 to vintagefan42 SKU TEE-001

Each line break in your message is kept. Crossly sends the text as plain text, so a `<` or `&` in a listing title shows as typed.

You can also send to Basecamp from the **Send to a webhook destination** step. That one adds a bold title and an optional link back to Crossly.

## Event delivery

A Basecamp webhook can also post every time a chosen event happens, without a workflow. When you add or edit the webhook, choose the events it should hear. Each event posts a short line: what happened, the item, the price and the marketplace. Buyer addresses are never posted.

## Troubleshooting

- **"Paste the chatbot URL from Basecamp."** The URL is not a chatbot URL. Copy it again from **Configure chatbots**. A project or chat page address will not work.
- **The test fails with "no longer exists" (HTTP 404).** The chatbot was deleted in Basecamp, or the URL was cut short. Add a new chatbot and update the URL in Crossly.
- **The test fails with HTTP 401 or 403.** Basecamp refused the URL. Copy a fresh one from **Configure chatbots**.
- **Nothing appears, but the test worked.** Check that the workflow is turned on and that its trigger has happened. **Automation → Runs** shows each run, and a failed run shows what Basecamp answered.
- **The webhook is turned off.** A workflow step will not send to a webhook that is off. Turn it back on in **Settings → API & developers → Webhooks**.

## Remove it

- **Stop one workflow:** turn it off in **Automation**, or delete its **Post to Basecamp** step.
- **Disconnect Basecamp from Crossly:** delete the webhook in **Settings → API & developers → Webhooks**. Workflows that point to it fail on their next run, so update or turn them off first.
- **Revoke the URL in Basecamp:** remove the chatbot in **Configure chatbots**. The old URL stops working at once.

## Related

- [Workflows and scheduled sales](https://crossly.net/guides/workflows-and-scheduled-sales)
- [Notifications](https://crossly.net/guides/notifications)
- [Webhooks](https://crossly.net/docs/api-webhooks)

---

<sub>Source: [https://crossly.net/guides/basecamp](https://crossly.net/guides/basecamp). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
