<!-- Synced from https://crossly.net/guides/inventory-photos.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Photos

> Read this page on crossly.net: **[crossly.net/guides/inventory-photos](https://crossly.net/guides/inventory-photos)**, the always-current version.

Good photos sell items, and every marketplace wants them a little differently. In Crossly you upload a photo once, and every marketplace you crosspost to uses that same photo. You don't need a separate copy for each site.

This guide covers where photos go, the built-in photo editor (crop, rotate, adjust, background removal, stickers), product video, AI-generated photos, and the guided photo flow in the mobile app.

## Where photos live

- **On a listing:** the **Item Photos & Video** section of the listing form. This is where you'll do most photo work. It holds up to 10 photos and has the photo editor.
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
Click **Edit photo** on any thumbnail to open the editor (see below).
::
::step{title="Remove extras"}
Remove a photo from its thumbnail. Your changes go out to your marketplaces when you save the listing.
::
:::

:::hint{style="success" kind="tip" title="Shoot for the strictest marketplace"}
Some marketplaces crop to a square and others show taller photos. A well-lit, centred shot with a little space around the item works everywhere. Use the editor's crop if a marketplace cuts something off.
:::

## The photo editor

Click **Edit photo** on a listing thumbnail to open **Edit Photo**. The tools are in a panel on the right on desktop, and in a toolbar on mobile web. Nothing is saved until you click **Apply**. **Reset** undoes all your edits and **Cancel** closes without saving. Press and hold the preview to compare with the original.

| Tool | What it does |
| --- | --- |
| **Crop** | **Start crop**, drag the frame, then **Apply crop**. |
| **Rotate** | **90° CCW**, **90° CW**, **Flip H** and **Flip V**. |
| **Adjust** | **Brightness**, **Contrast** and **Saturation** sliders. |
| **Background** | **Remove Background**, then optionally replace it (see below). |
| **Refine with brush** | Touch up the cutout after removing the background. |
| **Stickers** | Add a label such as **SOLD**, **FREE SHIPPING**, **✓ AUTHENTIC**, **ON SALE**, **VINTAGE** or **RARE**, or your own image. |

Keyboard shortcuts on desktop: **C** crop, **R** rotate, **B** background, **A** adjust, **S** sticker, **Esc** close.

When you click **Apply**, the edited photo is uploaded as a new photo and replaces the old one on the listing.

### Removing and replacing the background

:::stepper
::step{title="Remove it"}
Click **Remove Background**. This runs entirely in your browser, so your photo isn't sent anywhere to be processed. The first time in a session, the editor loads its model, which takes a few seconds. After that it's faster.
::
::step{title="Pick a new background"}
Under **Replace background**, choose **Transparent**, **White**, **Off-white**, **Light gray**, **Charcoal**, **Black**, **Crossly green**, **Blush** or **Sand**. You can also use **Upload custom background** and then **Apply custom**. A transparent background looks good on some marketplaces and odd on others, so a plain colour is usually safer.
::
::step{title="Fix the edges"}
If the cutout clipped part of the item or left some background behind, open **Refine with brush**. **Erase** paints pixels transparent and **Restore** paints the original back. Adjust **Brush size** as needed. You can undo and redo, or **Reset to AI cutout** to start over. Shortcuts: **E** erase, **R** restore, **[ ]** brush size.
::
::step{title="Save"}
Click **Apply**.
::
:::

Background removal and adjustments save the photo at up to 2048 pixels on its longest side, which is plenty for every marketplace.

### Stickers

Open **Stickers** and tap a preset to add it, then drag, resize or rotate it on the photo. To use your own artwork, upload a PNG, SVG or WebP up to 5 MB to **Your library**. Transparent backgrounds work best. The sticker becomes part of the saved photo.

:::hint{style="warning" title="Check the marketplace's rules"}
Some marketplaces don't allow text, logos or badges on photos, especially the cover photo. Keep stickers off your cover unless you know the marketplace allows them.
:::

## Product video

Under **Item Photos & Video**, click **Add product video (optional)** to attach one MP4, MOV or WebM clip of up to 200 MB. The form shows which of your marketplaces will get the video. Crossly sends it to the Crossly marketplace, eBay, Etsy, Shopify, Poshmark and Facebook. Marketplaces that don't take video still get your photos.

## Generating a photo with AI

If you have no good photo, or want a cleaner hero shot, Crossly can generate one. Click **Generate with AI** on the add tile, or **No photos yet? Generate one with AI** on an empty listing.

AI images use your own AI account. Before you start, add an image-capable key from OpenAI, Google Gemini, xAI or Together AI under **Settings → AI** and choose it for images. If you haven't set one up, the dialog offers **Open AI settings**.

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

## FAQ

:::expandablegroup
:::expandable{title="Do I need different photos for each marketplace?"}
No. Upload once, and Crossly sends the same photos to every marketplace you list on.
:::

:::expandable{title="Is my photo uploaded somewhere for background removal?"}
No. Background removal runs in your browser. Only the finished photo is saved, when you click **Apply**.
:::

:::expandable{title="Why is AI image generation asking for a key?"}
Image generation runs on your own AI account, so you need to add an image-capable key under **Settings → AI** first. That provider bills you for what you generate.
:::

:::expandable{title="Can I edit photos on an inventory item without making a listing?"}
The **Add Inventory** form only uploads photos. The editor lives on the listing form, so crosspost the item (you can keep it as a draft) to edit its photos.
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
