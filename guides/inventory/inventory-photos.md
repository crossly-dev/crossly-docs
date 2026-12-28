<!-- Synced from https://crossly.net/guides/inventory-photos.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Photos

> Read this page on crossly.net: **[crossly.net/guides/inventory-photos](https://crossly.net/guides/inventory-photos)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Good photos sell items, and every marketplace wants them a little differently. In Crossly you upload a photo once, and every marketplace you crosspost to uses that same photo. You don't need a separate copy for each site.

This guide covers where photos go, Photo Studio (crop, adjust, remove or replace backgrounds, relight, retouch, stickers), product video and Video Studio, AI-generated photos, and the guided photo flow in the mobile app.

## Where photos live

- **On a listing:** the **Item Photos & Video** section of the listing form. This is where you'll do most photo work. It holds up to 10 photos and has Photo Studio.
- **On an inventory item:** the **Photo** section of **Add Inventory**, which holds up to 5 photos. It's useful for recording stock before you list it.

You can upload JPEG, PNG, WebP, HEIC (iPhone) and AVIF photos. Photos you bring in by spreadsheet import or marketplace import are copied into your own Crossly storage, so they don't disappear if the original links stop working.

## Adding and ordering photos

:::stepper
::step{title="Upload"}
In **Item Photos & Video**, drop images onto the box or click to choose files. Once you have one photo, an **Add photo** tile appears at the end of the row for more.
::
::step{title="Pick the cover"}
The first photo is marked **Cover**. It's the main photo on every marketplace. Drag photos to reorder them, and drag your best shot to the front.
::
::step{title="Edit if needed"}
Click **Edit photo** on any thumbnail to open Photo Studio (see below).
::
::step{title="Remove extras"}
Remove a photo from its thumbnail. Your changes go out to your marketplaces when you save the listing.
::
:::

:::hint{style="success" kind="tip" title="Shoot for the strictest marketplace"}
Some marketplaces crop to a square and others show taller photos. A well-lit, centred shot with a little space around the item works everywhere. Use Photo Studio's crop if a marketplace cuts something off.
:::

## Photo Studio

Click **Edit photo** on a listing thumbnail, or **Photo Studio** at the top of the photos and pick a photo, to open **Photo Studio**. It is a full photo editor that Crossly embeds from our editing partner, snapnedit: it opens full screen on mobile web and as a large window on desktop, in Crossly's light or dark theme. Nothing is saved until you click **Save to listing**; **Cancel** closes without changing your photo.

| Tool | What it does |
| --- | --- |
| **Crop, rotate, flip** | Frame the item, straighten it, mirror it. |
| **Adjustments, filters, effects** | Brightness, contrast, saturation and the rest of the usual sliders. |
| **Remove background** | Cut the item out of its background in one click. |
| **Replace background** | Put the item on a clean colour or a new scene. |
| **Relight** and **Retouch** | Even out the lighting and clean up dust, lint and small marks on the photo. |
| **Magic eraser** | Paint over something in the shot (a hanger, a stray cable) to remove it. |
| **Upscale**, **Unblur**, **Denoise** | Sharpen a small, soft or grainy photo. |
| **Text, shapes, elements, draw** | Add your own labels and marks. |
| **Stickers** | Crossly's badges (**SOLD**, **FREE SHIPPING**, **✓ AUTHENTIC**, **ON SALE**, **VINTAGE**, **RARE**) and **Your library**, as layers you can move, resize and rotate. |

When you click **Save to listing**, the edited photo is uploaded as a new photo and replaces the old one on the listing.

The AI tools (background, relight, retouch, magic eraser, upscale…) run on snapnedit's servers, so they work without your own AI key. Each Photo Studio session has a generous credit allowance; if you run through it, close Photo Studio and open it again.

If Photo Studio says **Photo Studio unavailable**, photo editing isn't switched on for this Crossly server yet. Your photo is unchanged.

### Stickers

Click **Stickers** at the top of Photo Studio and tap a preset to add it, then move, resize or rotate it on the photo. To use your own artwork, choose **Upload sticker** (PNG, SVG or WebP up to 5 MB); it is saved to **Your library** for next time. Transparent backgrounds work best. The sticker becomes part of the saved photo.

:::hint{style="warning" title="Check the marketplace's rules"}
Some marketplaces don't allow text, logos or badges on photos, especially the cover photo. Keep stickers off your cover unless you know the marketplace allows them.
:::

## Product video

Under **Item Photos & Video**, click the **Add media** tile and pick **Upload video** (or drop the clip on the tile) to attach one MP4, MOV or WebM clip of up to 200 MB. It shows in the photo row with a play badge. The form shows which of your marketplaces will get the video. Crossly sends it to the Crossly marketplace, eBay, Etsy, Shopify, Poshmark and Facebook. Marketplaces that don't take video still get your photos.

### Video Studio

Once the clip has uploaded, click the pencil on the video tile, or **Video Studio** at the top of the photos, to open **Video Studio**: a full video editor that Crossly embeds from our video partner, Snapped Cut, in the same window as Photo Studio. Trim, cut and adjust the clip there. Videos up to 512 MB can be opened.

Video Studio does not save drafts. Nothing changes on your listing until you click **Save to listing**: Snapped Cut renders the finished MP4 (you'll see **Rendering…**) and it replaces the video. If you close with edits you haven't saved, Crossly asks before discarding them. Each editing session can render a limited number of times; if you see _You've hit the render limit for this editing session_, save what you have and reopen Video Studio to keep going.

You edit in your browser. When you save, Snapped Cut renders the final video on its servers; your upload is deleted when the render finishes and the MP4 after 7 days. Nothing is used for training.

If Video Studio says **Video Studio unavailable**, video editing isn't switched on for this Crossly server yet. Your video is unchanged.

## Generating a photo with AI

If you have no good photo, or want a cleaner hero shot, Crossly can generate one. Click **Generate with AI** on the add tile, or **No photos yet? Generate one with AI** on an empty listing.

AI images use your own AI account. Before you start, add an image-capable key from OpenAI, Google Gemini, xAI or Together AI with **Connect AI provider** in **Settings → Integrations**. **AI images** (in the **Images** group of **AI routing**) uses it automatically, or click **AI images** there to choose which key makes your images. If you haven't set one up, the dialog offers **Open AI providers**.

:::stepper
::step{title="Choose a style"}
- **Studio**: a seamless light backdrop, softbox lighting, 3/4 hero angle.
- **Lifestyle**: a tasteful real-world setting that fits the item.
- **Flat lay**: top-down on a neutral surface.
- **Detail**: a macro close-up of materials, labels and finish.
::
::step{title="Use your own photo as a guide (optional)"}
Tick **Use my first photo as the reference** so the result looks like your actual item.
::
::step{title="Add a note (optional)"}
Under **Anything to add?**, describe what you want, for example "on a walnut table, morning light". Keep it to 300 characters.
::
::step{title="Keep it or try again"}
Click **Use image** to add it to the listing, or **Try again** for another version.
::
:::

### AI labels buyers see

Being honest about AI images protects you from "not as described" claims:

- Photos you generate in Crossly are marked **AI-generated** in your photo row, and the listing's **This listing includes AI-generated images or video** switch turns on automatically.
- If you used AI elsewhere, turn that switch on yourself.
- On the Crossly marketplace, buyers see an **AI images** label on the listing. If Crossly finds AI-generation data in a photo you didn't declare, buyers see **AI images · detected by Crossly**.

:::hint{style="danger" title="Don't misrepresent the item"}
An AI photo should show the item as it really is. If the generated image hides flaws or changes details, use a real photo instead. Marketplaces and buyers can treat a misleading image as a misdescribed item.
:::

## Mobile: guided photo studio

In the mobile seller app, go to **Listings** and tap **📸 Studio** for a guided four-shot capture:

1. **Front**: straight-on, fill the frame, neutral background.
2. **Back**: the back of the item.
3. **Tag / label**: brand tag and size tag.
4. **Flaws** (optional): stains, holes, fading.

Each shot uploads as you take it. If you have an AI key set up, Crossly reads the tag photo and fills in brand, size, condition, category, title and description on the new listing for you to check. Without a key you still get the guided shots.

To edit a photo in the app, tap it in the listing's photos and choose **Edit in Photo Studio**: the same editor as on the web, with **Save** putting the edited photo back in place. For the listing's video, tap **Edit in Video Studio** under **Video attached**.

## FAQ

:::expandablegroup
:::expandable{title="Do I need different photos for each marketplace?"}
No. Upload once, and Crossly sends the same photos to every marketplace you list on.
:::

:::expandable{title="Where is my photo processed when I edit it?"}
Photo Studio is provided by snapnedit, so the photo you open is sent to snapnedit to edit and to run the AI tools. Crossly only saves the finished photo, when you click **Save to listing**.
:::

:::expandable{title="Where is my video processed when I edit it?"}
You edit in your browser. When you save, Snapped Cut renders the final video on its servers; your upload is deleted when the render finishes and the MP4 after 7 days. Nothing is used for training. Crossly keeps the finished MP4 on your listing.
:::

:::expandable{title="Why is AI image generation asking for a key?"}
Image generation runs on your own AI account, so you need to add an image-capable key under **AI providers** in **Settings → Integrations** first. That provider bills you for what you generate.
:::

:::expandable{title="Can I edit photos on an inventory item without making a listing?"}
The **Add Inventory** form only uploads photos. Photo Studio lives on the listing form, so crosspost the item (you can keep it as a draft) to edit its photos.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Creating listings" href="/guides/creating-listings" icon="file-plus"} The listing form, where photos are added.
::card{title="Magic List" href="/guides/magic-list" icon="sparkles"} Turn photos into finished listings.
::card{title="Inventory basics" href="/guides/inventory-model" icon="package"} Items, stock and SKUs.
::card{title="Crossposting" href="/guides/crossposting" icon="share-2"} Send one listing to many marketplaces.
:::

---

<sub>Source: [https://crossly.net/guides/inventory-photos](https://crossly.net/guides/inventory-photos). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
