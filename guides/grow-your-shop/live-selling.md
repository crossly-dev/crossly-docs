<!-- Synced from https://crossly.net/guides/live-selling.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Selling live

> Read this page on crossly.net: **[crossly.net/guides/live-selling](https://crossly.net/guides/live-selling)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Live shows put you on camera in front of your followers, selling your Crossly listings as you go, with buy it now and auctions. Everything for live selling is in **Crossly Hub → Live**.

A show has three stages. You **schedule** it, which gives followers a date. You **set up** the video connection and test it. Then you **go live** and run the show from the control room.

## Schedule a show

:::stepper
::step{title="Start"}
**Crossly Hub → Live → Schedule a show**.
::
::step{title="Describe it"}
Add a **Cover**, a **Title** (for example "Friday night vintage — $5 starts"), when it **Starts**, a **Category**, and an optional **Description**: what's in the show, starting prices, giveaways.
::
::step{title="Queue your items"}
Search your Crossly listings and add the ones you'll sell. This is your queue in the control room, in this order. You can change it any time.
::
::step{title="Save"}
Choose **Schedule show**. Followers get the show on their Live calendar now, and a push notification when you go live.
::
:::

The Live page lists your shows under **Live now**, **Upcoming** and **Past shows**. Each upcoming show has **Set up & go live**. A show on air has **Open control room**, and a finished one has **View recap**.

## Connect your video

Open the show and pick **How will you send video?** The choices offered depend on your show. Each one says if it's unavailable and why.

### A phone camera app

Choose the camera-app option. Crossly shows a code. Scan it with your phone's camera and the server and stream key fill themselves in, then press record in the app. Crossly names the app to use, which is free on iOS and Android.

**The camera-app code contains your stream key.** Don't show it on a stream or share it.

### The phone's browser

**Broadcast from the phone's browser** opens this studio on your phone with its camera. There's nothing to install.

### An encoder such as OBS

For a proper camera, overlays or several scenes, use streaming software. In OBS: **Settings → Stream → Service "Custom…"**, then paste the **Server** (RTMPS or RTMP) and the **Stream key**. An **SRT URL** is offered for lower latency if your encoder supports it.

Recommended settings: 1280×720 or 1920×1080, 30 fps, 2,500–4,500 kbps, a keyframe every 2 seconds.

**Regenerate stream key** issues a new key and stops the old one working. Paste the new one into your encoder before going live. Do this if the key was ever on screen. You can't change the key while the show is live.

### Test before you go live

Under **Test stream**, the panel shows **No encoder connected yet**, then **Encoder connected**, then **Signal confirmed**. Start streaming, choose **Load preview**, and tick **I can see and hear myself**. Only you see the preview, and it runs a few seconds behind.

The **Pre-show checklist** tracks the steps. **Go live without a test** skips the signal check if you're sure.

## Going live

Go live from the studio. You'll see "You're live", and followers are notified.

### The control room

- **Item queue**: your listings in order. Search to add more, use the arrows to reorder, and remove items you won't get to. Buyers see the queue before they join.
- **Feature**: pick an item to put in front of buyers, as one of:

  - **Buy it now**: _Pin for buy it now_. It's pinned under the video, and the first to check out gets it.
  - **Auction**: set **Start $**, the auction length, and optionally **Sudden death (no extra time for late bids)**. Auctions start once you're live. When the clock ends, the winner's saved card is charged automatically, with postage and tax. The room shows "Sold for $X — checkout runs automatically", or "Ended with no bids". Choose **Mark done** to clear it.
- **Up next**: what's coming, so you can talk it up.

### More show tools

Under **More show tools** are giveaways, polls, claim drops, mystery boxes and breaks:

| Tool | How it works |
| --- | --- |
| **Drop** | Open a numbered set of slots on a listing. Fill them **First N** or by **Lottery**. |
| **Poll** | Ask a question with comma-separated options. |
| **Auction** | Start an auction on any listing from here, with **Start ($)**, **Seconds** and optional sudden death. |
| **Mystery box** | Name a tier (for example Bronze) and set **Max buyers**. Buyers check out the listing at its price, and each paid order takes a slot. |
| **Giveaway** | Name a **Prize** and choose how to enter: **Follow to enter**, **Comment a keyword** or **Tip to enter**. Set the number of **Winners**, then **Start giveaway** and draw. Winners without a saved address are asked to add one. |
| **Break** | For card breaks: record **What it pulled** for each spot. |

Buyers can also tip you during the show.

### Ending the show

Choose **End show**. Viewers see the replay from then on, and open auctions still settle.

## After the show

The **Show recap** shows **Duration**, **Peak viewers**, **Items sold**, **Sales**, **Tips**, **Auctions run** and **Chat messages**. **Watch replay** appears once the recording is processed. **Ship show boxes** jumps to **Show boxes**. Each buyer's orders from the show ship in one box. **Buy one label** for the whole box, or enter your own tracking number, then **Mark shipped**. Shipping a box refunds the buyer's postage on every order in it except the most expensive.

Orders from a show are ordinary Crossly orders. They arrive in **Orders**, and Crossly's normal fee applies. See [Selling on Crossly](https://crossly.net/guides/crossly-shop).

## Tips for a good show

- **Queue before you start.** A queue buyers can browse brings them in.
- **Test the stream every time.** Thirty seconds of testing beats a silent first five minutes.
- **Mix formats.** Open with a giveaway, sell steady items as buy it now, and save auctions for the pieces people will fight over.
- **Ship fast.** Live buyers come back to sellers who ship within a day.

## FAQ

**Can I change the order of items before the show?** Yes. Edit the **Lineup** on the show page and choose **Save lineup**. Buyers see it before they join.

**Can I run a show from the Crossly seller app?** The studio offers it, but the seller app isn't in the app stores yet. Use the phone browser or a camera app for now.

## Related

- [Stories, events and lookbooks](https://crossly.net/guides/stories-events-lookbooks)
- [Drops](https://crossly.net/guides/drops)
- [Selling on Crossly](https://crossly.net/guides/crossly-shop)

---

<sub>Source: [https://crossly.net/guides/live-selling](https://crossly.net/guides/live-selling). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
