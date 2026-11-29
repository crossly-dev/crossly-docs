<!-- Synced from https://crossly.net/guides/ai-listing-tools.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# AI listing tools

> Read this page on crossly.net: **[crossly.net/guides/ai-listing-tools](https://crossly.net/guides/ai-listing-tools)**, the always-current version.

Crossly's AI tools fill in listing details from your photos, write and rewrite descriptions, tailor each marketplace's tab, and even generate product photos. They all run on **your own AI provider key**: you add a key from a provider such as OpenAI, Anthropic or Google in **Settings → AI**, and each AI request is billed to that provider account, not added to your Crossly bill.

[Magic List](https://crossly.net/guides/magic-list) and [Bulk market listing](https://crossly.net/guides/bulk-market-listing) use the same key and have their own guides.

## Set up your AI key

:::stepper
::step{title="Get a key from a provider"}
Create an API key on your chosen provider's website. Each provider in Crossly has a **Get key** link that opens the right page.
::
::step{title="Add it to Crossly"}
Go to **Settings → AI**. Under **Provider keys**, open **Add a provider key…** and pick your provider. Paste the key.
::
::step{title="Test and save"}
Click **Test**. You'll see **Key works**, or **Invalid key or endpoint unreachable**. Then click **Save**. Your first saved key becomes the **global default**, which every AI feature uses unless you choose otherwise.
::
::step{title="Check the actions list"}
Scroll to **Actions**. Each row is an AI feature with a status badge. A provider name means the feature is ready to use. **Needs vision provider** or **No provider available** means it isn't.
::
:::

### Which provider to pick

| Provider | Reads photos (vision) | Can make images |
| --- | --- | --- |
| OpenAI | Yes | Yes |
| Anthropic (Claude) | Yes | No |
| Google (Gemini) | Yes | Yes |
| xAI (Grok) | Yes | Yes |
| OpenRouter | Yes | No |
| Groq | No | No |
| Together AI | No | Yes |
| Custom (Ollama, vLLM) | Only if you tick **Vision capable** | No |

Many of Crossly's best tools read your photos, so pick at least one provider that supports vision. Each saved key shows **Text + Vision** or **Text only**.

**Custom (Ollama, vLLM)** is for your own model: enter its **Base URL** and **Text model** (and optionally a **Vision model (opt)**).

## Settings → AI, section by section

### Provider keys

Every key you've added, with **Text + Vision** or **Text only** and which one is the **global default**. Use the trash icon to remove a key.

### AI images

"Generates listing photos from the item's details (listing form → Add image → Generate with AI), on your own key." Image generation is chosen separately from your text provider, because some providers write well but can't draw.

- **Image provider.** **Automatic** uses your main provider if it can make images, otherwise the first image-capable key you saved. Or pick a provider to always use it.
- **Model** (optional). Leave it blank for the provider's default.
- Click **Save**.

If none of your keys can make images, Crossly tells you which providers to add.

### Actions

Each AI feature gets its own row, grouped as **Listing copy**, **Photo + vision**, **Magic List** and **Support**. For each one you can:

- switch it on or off,
- choose a **Primary provider** (or **Use global default**),
- **Add fallback…** providers. "If the primary fails (no key, rate limit, error), each provider in this list is tried in order."

| Action | What it does |
| --- | --- |
| **Title enhancement** | Rewrites listing titles with search keywords. |
| **Description rewrite** | Writes buyer-friendly descriptions with bullet points and keywords. |
| **Full listing rewrite** | Rewrites title, description and tags in one go. |
| **Listing translation** | Translates your listings for buyers who read another language (see below). |
| **Import duplicate tie-break** | When an import finds a pair it can't call (same item or not?), decides it and gives the reason. Only runs on those unsure pairs. |
| **Generate listing from photos** | Reads brand, colour, condition, category and size from your photos to fill the form. |
| **Category guess from photo** | Guesses the category (and other empty details) from the first photo: the **Guess category from photo** button on the listing form. |
| **Receipt OCR** | Reads vendor, items and prices from a receipt photo (mobile **Sourcing → Receipt scan**). |
| **Bulk card identify** | Reads each photo in a [Bulk market listing](https://crossly.net/guides/bulk-market-listing) batch: set code and number on cards, style codes, barcodes, LEGO set numbers. |
| **Card condition estimate** | Estimates corners, edges and surface from close-ups when you grade cards in Bulk market listing. |
| **Serial check in packing videos** / **Item match in packing videos** | Compares the frames of a packing video with the serials or photos recorded for the item. |
| **Magic List draft synthesis** | Builds the [Magic List](https://crossly.net/guides/magic-list) draft from your matches. |
| **Magic List photo aspect extraction** | Reads size, brand and material off your Magic List photos. |
| **In-app help Q&A** | Answers questions about Crossly from its help guides. |
| **Inbox triage + suggested replies** | Classifies every incoming buyer message (intent, urgency, scam score) and drafts a one-click reply. It's **on by default** and runs automatically on each message with your AI key; switch it off here to stop it. See [Unified inbox](https://crossly.net/guides/unified-inbox). |

Every action is on by default. Most only run when you click a button; inbox triage and listing translation run on their own, so switch those off if you don't want them using your key. Turning an action off makes its button report that it "is disabled in Settings → AI."

## AI in the listing form

Open any listing in the [listing form](https://crossly.net/guides/creating-listings). These tools only fill the form. Nothing is published until you save and publish.

### Auto-fill from photos

Once you've added **two or more photos**, an **Auto-fill from photos** button appears under them. Crossly reads all your photos and fills category, brand, condition, size, material, style, pattern, department, gender, item type, colours and tags, plus a suggested title, description and price.

- Title, description and price are only filled if they're empty, so your own writing is never replaced.
- Other fields can be replaced. When that happens you'll see **AI overwrote filled fields** naming them, with "Undo with Ctrl/Cmd+Z."
- It needs a vision-capable provider. Without one, the button is greyed out with "AI vision is disabled — this needs a vision-capable provider in Settings → AI."

### Guess category from photo

With at least one photo, **Guess category from photo** picks the category from your first photo and fills any other details it's confident about that you left empty. It needs a vision-capable provider.

### Fill with AI (per section)

The **Item Details** and **Package Details** sections each have a **Fill with AI** button in the top-right corner. It fills only that section, using what's already in the form:

- **Item Details:** category, subcategory, brand, size, material, style, pattern, department, gender, item type and size system.
- **Package Details:** weight and dimensions. A weight is only required where a label is priced from the package (a calculated shipping policy, or a marketplace prepaid label such as Whatnot, Vinted, Mercari or Depop), so check the estimate there. See [Creating listings](https://crossly.net/guides/creating-listings).

Empty fields fill quietly ("Section filled"). If it changes something you'd already entered, the toast lists what it overwrote.

### Description: write or rewrite

Next to **Description**:

- With an empty description, the button reads **Write with AI** and writes one from the item's brand, condition and category.
- With text already there, the **AI** button offers **Generate new** ("Fresh from brand, condition & category") or **Rewrite** ("Polish the text you already have").

There's no separate title button in the form. Titles are written by **Auto-fill from photos** (when the title is empty) and by Magic List.

### Rewrite for one marketplace

On each marketplace's tab, the description has a **Rewrite for [marketplace]** button. It "Rewrites the description in [marketplace]'s voice + format" and saves the result as that marketplace's own description, leaving your main description alone. See [Crossposting](https://crossly.net/guides/crossposting) for how marketplace tabs work.

### Magic Fill

**Magic Fill** completes a whole marketplace tab: its category and the marketplace-specific details that marketplace asks for.

1. Save the listing at least once.
2. Open a marketplace's tab.
3. In the bottom bar, open the arrow next to the save button and choose **Magic Fill** ("Auto-fill empty fields from your item details").
4. In **Magic Fill [marketplace]**, optionally fill **Anything we should know?** For example, "it's the 1968 reissue, not the 1964 — and it's youth sizing." "Your word beats what we guessed from the title."
5. Click **Magic Fill**.

It "Fills this tab's empty fields from your master info. Never overwrites anything you've already set."

## AI product photos

You can have AI make a listing photo, either from scratch or by restaging your own photo.

:::stepper
::step{title="Open the generator"}
In the photos area, click the **Add image** tile and choose **Generate with AI**. With no photos yet, click **No photos yet? Generate one with AI**.
::
::step{title="Pick a style"}
**Studio** (seamless light backdrop, softbox lighting), **Lifestyle** (a real-world setting that fits the item), **Flat lay** (top-down on a neutral surface) or **Detail** (close-up of materials, labels and finish).
::
::step{title="Restage your real item (recommended)"}
Turn on **Use my first photo as the reference**. It "Keeps your real item and changes the background and lighting." Without a photo, the AI draws the item from your listing details.
::
::step{title="Add direction (optional)"}
Use **Anything to add?** (for example "on a walnut table, morning light"). Open **Prompt** to see or edit exactly what's sent. **Reset to the suggested prompt** undoes your edits.
::
::step{title="Generate"}
Click **Generate**. Then choose **Use image** to add it, or **Try again**.
::
:::

Generated photos are marked with an **AI** chip in your photo grid, and "Listings with generated photos show buyers an 'AI images' label." Restaging your real photo is the safest choice: buyers expect to see the actual item, and marketplaces have their own rules about AI-generated images.

If no image-capable key is set up you'll see **Add an image-capable AI key**, with an **Open AI settings** button.

### Removing a background

Background removal isn't an AI-key feature. Open a photo with **Edit photo** and click **Remove Background**. It runs in your browser and doesn't use your AI provider. See [Photos](https://crossly.net/guides/inventory-photos).

## Listing translation

When **Listing translation** is on and you have a text-capable key, Crossly translates the title and description of your listings on Crossly's own shop for buyers who read another language. It only translates a listing after a buyer with that language has viewed it, and it translates again if you edit the listing. Supported languages are Spanish, French, German, Japanese, Portuguese, Italian, Korean and Chinese. It runs automatically about once an hour. Without a key, listings simply aren't translated.

## Troubleshooting

| You see | Fix |
| --- | --- |
| "No AI provider is configured" or "Connect an AI provider in Settings → AI" | Add a key under **Provider keys**. |
| **Vision not available**, or "Provider doesn't support vision" | Add a vision-capable key, or set a vision-capable **Primary provider** for that action. |
| "No API key saved for [provider]" | That action is set to a provider you've removed. Pick another in **Actions**. |
| "[Feature] is disabled in Settings → AI" | Switch that action back on in **Actions**. |

## FAQ

:::expandablegroup
:::expandable{title="Does Crossly charge me for AI?"}
AI requests run on your own provider key, so the provider bills you for usage. Magic List and Bulk market listing photo reads also count toward your plan's monthly allowance. See [Magic List](https://crossly.net/guides/magic-list).
:::

:::expandable{title="Is my AI key safe?"}
Crossly stores your key encrypted and uses it only for the AI actions you have switched on.
:::

:::expandable{title="Can I use different providers for different jobs?"}
Yes. Set a **Primary provider** and fallbacks per action under **Actions**, and choose a separate provider for **AI images**.
:::

:::expandable{title="Will AI overwrite what I typed?"}
Your title, description and price are never replaced by **Auto-fill from photos**, and **Magic Fill** never overwrites a set field. **Fill with AI** and auto-fill can replace other fields, and always tell you which ones. Press Ctrl/Cmd+Z to undo.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Magic List" href="/guides/magic-list" icon="wand"} Turn a photo into a listing draft.
::card{title="Creating listings" href="/guides/creating-listings" icon="pencil"} The listing form these tools fill in.
::card{title="Photos" href="/guides/inventory-photos" icon="image"} Upload, edit and remove backgrounds.
::card{title="Crossposting" href="/guides/crossposting" icon="share-2"} Marketplace tabs and publishing.
:::

---

<sub>Source: [https://crossly.net/guides/ai-listing-tools](https://crossly.net/guides/ai-listing-tools). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
