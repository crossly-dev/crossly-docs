<!-- Synced from https://crossly.net/docs/ref-worlds-gallery.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Worlds gallery

> Read this page on crossly.net: **[crossly.net/docs/ref-worlds-gallery](https://crossly.net/docs/ref-worlds-gallery)**, the always-current version.

Endpoints in Worlds gallery.

- [A presigned upload for a gallery screenshot (JPEG/PNG/WebP/GIF, ≤ 10 MB) or video (MP4/QuickTime/WebM): PUT the file to uploadUrl with the same Content-Type and exact Content-Length, then add publicUrl to the gallery.](https://crossly.net/docs/ref-createworldexperiencegalleryuploadurl) — POST /v1/worlds/experiences/{experienceId}/gallery/upload-url
- [The game's gallery: every screenshot and video with its review state (pending / approved / rejected with the reviewer's note), position and caption, plus the limits.](https://crossly.net/docs/ref-getworldexperiencegallery) — GET /v1/worlds/experiences/{experienceId}/gallery
- [Add an uploaded screenshot or video (your own upload's publicUrl; a video may carry a poster image). Images are scanned at once; every item waits for a person and shows on the game's page once approved.](https://crossly.net/docs/ref-createworldexperiencegallery) — POST /v1/worlds/experiences/{experienceId}/gallery
- [Take an item off the game's page now.](https://crossly.net/docs/ref-deleteworldexperiencegallery) — DELETE /v1/worlds/experiences/{experienceId}/gallery/{mediaId}
- [Change an item's caption (filtered; an approved item with a new caption goes back to review).](https://crossly.net/docs/ref-updateworldexperiencegallery) — PATCH /v1/worlds/experiences/{experienceId}/gallery/{mediaId}
- [Set the order on the game's page: the ids you list first, the rest after in their current order.](https://crossly.net/docs/ref-updateworldexperiencegalleryorder) — PUT /v1/worlds/experiences/{experienceId}/gallery/order
- [Set the game's trailer to a YouTube or Vimeo video link (https; youtube.com, youtu.be, vimeo.com, player.vimeo.com only; any other host is 400 trailer_host_not_allowed). It waits for a person like any gallery item; the current trailer goes back to the gallery (an uploaded clip) or off the page (a link).](https://crossly.net/docs/ref-updateworldexperiencegallerytrailerurl) — PUT /v1/worlds/experiences/{experienceId}/gallery/trailer-url
- [Make an item the game's icon or thumbnail (an image), its trailer (a video), or put it back in the gallery. The previous holder of that role goes back to the gallery.](https://crossly.net/docs/ref-updateworldexperiencegalleryrole) — PUT /v1/worlds/experiences/{experienceId}/gallery/{mediaId}/role

---

<sub>Source: [https://crossly.net/docs/ref-worlds-gallery](https://crossly.net/docs/ref-worlds-gallery). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
