<!-- Synced from https://crossly.net/guides/ai-listing-tools.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# AI listing tools

> Read this page on crossly.net: **[crossly.net/guides/ai-listing-tools](https://crossly.net/guides/ai-listing-tools)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Crossly's AI tools fill in listing details from your photos, write and rewrite descriptions, tailor each marketplace's tab, and even generate product photos. They all run on **your own AI provider key**: you add a key from a provider such as OpenAI, Anthropic or Google in **Settings → Integrations**, and each AI request is billed to that provider account, not added to your Crossly bill.

[Magic List](https://crossly.net/guides/magic-list) and [Bulk market listing](https://crossly.net/guides/bulk-market-listing) use the same key and have their own guides.

## Set up your AI key

:::stepper
::step{title="Pick your provider"}
Go to **Settings → Integrations** and click **Connect AI provider**. Pick your provider from the list.
::
::step{title="Paste and test the key"}
Create an API key on your provider's website (the **Where to get a key** link under the key field opens the right page). Paste it in **API key**, optionally give it a **Name**, and click **Test key**. When the provider accepts it, you move on to the next step. If it refuses, the reason shows under the field.
::
::step{title="Choose scopes and priority, then save"}
Under **Scopes and priority**, leave **All AI features** ticked to let this key serve everything, or pick single features instead. Each ticked scope gets a priority (**Primary**, **Fallback 1**…) and an optional model. Click **Save**. Your first key is **Primary** for all features, and each key you add later backs up the ones before it.
::
::step{title="Check AI routing"}
The key now has its own row under **AI providers**. Below the rows, open **AI routing** to see which provider serves each feature, in order. A feature that can't run says why, for example **None of these providers can read photos.**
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
| Custom endpoint (Ollama, vLLM, LiteLLM) | Only if you enter a **Vision model** | No |

Many of Crossly's best tools read your photos, so pick at least one provider that supports vision.

**Custom endpoint** is for your own model behind any OpenAI-compatible endpoint: enter its **Base URL** and **Text model**, optionally a **Vision model**, and switch on **Supports JSON mode** if it does.

## Where each AI control lives

Everything AI is in **Settings → Integrations**, in the **AI providers** section. AI keys belong to the store, so each of your stores has its own.

### AI providers: your keys

Each key is one row with its provider, a status (**Connected**, **Failing** or **Needs attention**), chips for the scopes it serves (such as **All** or **Listing copy**) and when it was last used. A key that serves nothing says **Serves nothing: pick scopes in Edit.**

- **Edit** opens the key: rename it, **Replace key** (the new key is tested when you save), **Test again**, change its **Scopes and priority**, and switch the **Features that run on their own** on or off.
- **Disconnect** removes the key. The features it served move to the next key in their order; with no key left, AI features stay off.

To add another provider, click **Connect AI provider** again. One store holds one key per provider.

### AI routing: which provider serves each feature

**AI routing** sits under the key rows (it appears once you have a key). It lists every AI feature in groups: **Listing copy**, **Photo + vision**, **Magic List**, **Support**, **Workflows**, **Images**, **Creator + Worlds** and **Ads, branding + store copy**. Each group shows how many of its features are on. Each feature shows its provider chain (for example "OpenAI → Anthropic") and has an on/off switch.

Click a feature to edit it:

- **On**: switch the feature on or off. Features that run on their own say so.
- **Provider order**: the feature's own keys, first to last. Move them up or down, remove one, or **Add a key**. If one fails, the next is tried. After them come the keys that serve **All AI features**, shown but edited from each key's **Edit**.
- **Model** (optional): used for every step that has no model of its own. Leave it blank for each provider's default.

### AI images

Image generation is the **AI images** feature in the **Images** group of **AI routing**. It's routed separately from text features, because some providers write well but can't draw. With no key of its own it uses your main provider if that can make images, otherwise the first image-capable key you saved. To pin a provider, put its key in the feature's **Provider order** (or tick **AI images** in that key's scopes), and set a **Model** if you want one. If none of your keys can make images, the feature says which providers to add.

### The features

| Feature | What it does |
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
| **Inbox triage + suggested replies** | Classifies every incoming buyer message (intent, urgency, scam score) and drafts a one-click reply. It's **on by default** and runs automatically on each message with your AI key; switch it off in **AI routing** to stop it. See [Unified inbox](https://crossly.net/guides/unified-inbox). |

**AI routing** lists more features than this table, such as workflow AI steps, the Crossly World AI attendant and ad copy. Almost every feature is on by default; **Magic List automatic drafts (AI write-up)** stays off until you switch it on. Most only run when you click a button. Inbox triage, listing translation and Magic List automatic drafts run on their own, so switch those off (in **AI routing**, or under **Features that run on their own** in a key's **Edit**) if you don't want them using your key. Turning a feature off makes its button report that it "is off in Settings › Integrations."

### Your own AI key, for personal tools

Personal tools such as the Creator Studio assistant can use a key of your own instead of your store's. Add it in **Settings → Integrations → AI → Your personal key** with **Connect AI provider**. Without one, they use your default store's AI keys.

## AI in the listing form

Open any listing in the [listing form](https://crossly.net/guides/creating-listings). These tools only fill the form. Nothing is published until you save and publish.

### Fill with AI

There is one **Fill with AI** button for the whole form, at the top of **Item Details**. It fills everything below it: category, subcategory, brand, condition, size, material, style, pattern, department, gender, item type, size system, colours, tags, the title, the description and the package weight and dimensions. With photos and a vision-capable provider it reads your photos too (up to four).

When you click it, it asks how to fill:

- **Fill missing only** (the default): only empty fields are filled. Nothing you typed changes, and a field you cleared on purpose stays empty.
- **Overwrite**: everything the AI is confident about is written, including fields you filled. The dialog lists the fields you typed that would be replaced. A typed title is improved with keywords buyers search for; your description is polished, or written from scratch if you tick **Write the description from scratch**.

Price is never overwritten (an empty price gets a suggestion). The toast afterwards names what was filled and anything it replaced, with "Undo with Ctrl/Cmd+Z." A weight is only required where a label is priced from the package (a calculated shipping policy, or a marketplace prepaid label such as Whatnot, Vinted, Mercari or Depop), so check the estimate there. See [Creating listings](https://crossly.net/guides/creating-listings).

### Guess category from photo

With at least one photo, **Guess category from photo** (next to **Photo Studio** at the top of the photos) picks the category from your first photo and fills any other details it's confident about that you left empty. It needs a vision-capable provider.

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

If no image-capable key is set up you'll see **Add an image-capable AI key**, with an **Open AI providers** button that takes you to **Settings → Integrations**.

### Removing a background

Background removal isn't an AI-key feature. Open a photo with **Edit photo** (Photo Studio) and use **Remove background** or **Replace background**. It runs in Photo Studio, provided by snapnedit, and doesn't use your AI provider. See [Photos](https://crossly.net/guides/inventory-photos).

## Listing translation

When **Listing translation** is on and you have a text-capable key, Crossly translates the title and description of your listings on Crossly's own shop for buyers who read another language. It only translates a listing after a buyer with that language has viewed it, and it translates again if you edit the listing. Supported languages are Spanish, French, German, Japanese, Portuguese, Italian, Korean and Chinese. It runs automatically about once an hour. Without a key, listings simply aren't translated.

## Troubleshooting

| You see | Fix |
| --- | --- |
| "No AI provider is configured" or "Connect an AI provider in Settings › Integrations" | Click **Connect AI provider** in **Settings → Integrations** and add a key. |
| **Vision not available**, "Provider doesn't support vision" or "doesn't support image analysis" | Add a vision-capable key, or put one first in that feature's **Provider order** in **AI routing**. |
| "No key serves this. Add it to a key's scopes." | No key covers that feature. Open a key's **Edit** and tick the feature (or **All AI features**) under **Scopes and priority**. |
| "No API key saved for [provider], your image provider" | AI images is set to a provider whose key you removed. Add that key again, or pick another in the **AI images** feature's **Provider order**. |
| "[Feature] is off in Settings › Integrations" | Switch that feature back on in **AI routing**. |
| "Your AI provider rejected the saved key" | The key row shows **Failing**. Open **Edit**, paste a new key in **Replace key** and save. |

## FAQ

:::expandablegroup
:::expandable{title="Does Crossly charge me for AI?"}
AI requests run on your own provider key, so the provider bills you for usage. Magic List and Bulk market listing photo reads also count toward your plan's monthly allowance. See [Magic List](https://crossly.net/guides/magic-list).
:::

:::expandable{title="Is my AI key safe?"}
Crossly stores your key encrypted and uses it only for the AI features you have switched on.
:::

:::expandable{title="Can I use different providers for different jobs?"}
Yes. Give each key the scopes it should serve with a priority (**Primary**, **Fallback 1**…), or click a feature in **AI routing** and set its **Provider order**. **AI images** is routed the same way, separately from text.
:::

:::expandable{title="Will AI overwrite what I typed?"}
**Fill with AI** only replaces what you typed when you pick **Overwrite**, never replaces a price, and always tells you which fields it changed; **Magic Fill** never overwrites a set field. Press Ctrl/Cmd+Z to undo.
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
