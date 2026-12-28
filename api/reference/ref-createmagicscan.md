<!-- Synced from https://crossly.net/docs/ref-createmagicscan.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Run a Magic List scan from photos (imageUrls) or a retail product link (retailUrl: its photos and title stand in for yours; the reply carries retailProduct). Optional matchMode (off | auto | review_all) sets this scan's automated matching; omitted = your remembered default. Optional photos ([{ url, role }], role = front | back | tag | label | sole | side | top | box | detail | flaw) says what each photo shows so tags and labels are read for text first; optional condition (new | like_new | good | fair | poor) marks comps of the same condition and puts them first. The reply adds kind, photoSlots, condition and readText, and every topHits entry carries conditionClass, conditionLabel and conditionMatch.

> Read this page on crossly.net: **[crossly.net/docs/ref-createmagicscan](https://crossly.net/docs/ref-createmagicscan)**, the always-current version.

## Run a Magic List scan from photos (imageUrls) or a retail product link (retailUrl: its photos and title stand in for yours; the reply carries retailProduct). Optional matchMode (off | auto | review_all) sets this scan's automated matching; omitted = your remembered default. Optional photos ([{ url, role }], role = front | back | tag | label | sole | side | top | box | detail | flaw) says what each photo shows so tags and labels are read for text first; optional condition (new | like_new | good | fair | poor) marks comps of the same condition and puts them first. The reply adds kind, photoSlots, condition and readText, and every topHits entry carries conditionClass, conditionLabel and conditionMatch.

**`POST https://crossly.net/api/v1/magic/scan`** — Run a Magic List scan from photos (imageUrls) or a retail product link (retailUrl: its photos and title stand in for yours; the reply carries retailProduct). Optional matchMode (off | auto | review_all) sets this scan's automated matching; omitted = your remembered default. Optional photos ([{ url, role }], role = front | back | tag | label | sole | side | top | box | detail | flaw) says what each photo shows so tags and labels are read for text first; optional condition (new | like_new | good | fair | poor) marks comps of the same condition and puts them first. The reply adds kind, photoSlots, condition and readText, and every topHits entry carries conditionClass, conditionLabel and conditionMatch.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `imageUrls` | string[] | no |  |
| `hint` | string | no |  |
| `matchMode` | string | no | One of: `off` \| `auto` \| `review_all`. |
| `photos` | CreateMagicScanRequestOneOfPhotos[] | no |  |
| `photos.url` | string | yes |  |
| `photos.role` | string | yes | One of: `label` \| `top` \| `tag` \| `detail` \| `box` \| `front` \| `side` \| `back` \| `sole` \| `flaw`. |
| `condition` | string | no | One of: `new` \| `fair` \| `good` \| `like_new` \| `poor`. |
| `imageUrl` | string | no |  |
| `retailUrl` | string | no |  |

```json
{
  "imageUrls": [
    "string"
  ],
  "hint": "string",
  "matchMode": "off",
  "photos": [
    {
      "url": "string",
      "role": "label"
    }
  ],
  "condition": "new",
  "imageUrl": "string",
  "retailUrl": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `runId` | string | yes |  |
| `photoIdentifier` | object | no | A checksummed identifier established from the photo itself, or null. ── WHY THIS OUTRANKS EVERYTHING ELSE IN THIS RESULT ───────────── The rest of a scan is RESEMBLANCE: eBay image search and CLIP ranking find listings that look like the seller's photo, which is the right tool when nothing better exists and is strictly worse than knowing what the thing IS. A GTIN read off a barcode, or matched against a retailer's own product shot, resolves to catalogue data, real comps and a price history for THAT product rather than for products that photograph like it. Null far more often than not, and deliberately so — see `identify-from-photo.ts` for why the floors are set where they are. A wrong identifier silently attaches a seller's listing to another product's identity, which is worse than no identifier at all. |
| `photoIdentifier.identifier` | object | yes |  |
| `photoIdentifier.identifier.namespace` | string | yes | One of: `gtin` \| `style_code` \| `lego_set` \| `tcgplayer` \| `discogs` \| `asin`. |
| `photoIdentifier.identifier.value` | string | yes |  |
| `photoIdentifier.source` | string | yes | One of: `ocr` \| `visual_offsite`. |
| `photoIdentifier.confidence` | number | yes | 0–1. What it is depends on `source`; see the rungs below. |
| `photoIdentifier.reason` | string | yes | Human-readable, for a UI that has to explain why it prefilled a field. |
| `confidence` | string | yes | How sure the scan is of what the item is (scan/consensus.ts scanConfidenceOf): 'identified' (an identifier resolved to one catalogue product), 'matched' (several confirmed look-alikes agree), 'similar' (look-alikes only: the UI says so and asks for a hint or a tag photo), 'none' (nothing found). One of: `none` \| `matched` \| `similar` \| `identified`. |
| `matchReference` | object | no | What every comp was gated and ranked against: the catalogue product the identifier resolved to, else the eBay image match (scan/anchor.ts). |
| `matchReference.title` | string | yes |  |
| `matchReference.brand` | string | no |  |
| `matchReference.hint` | string | no |  |
| `matchReference.source` | string | yes | 'catalog' = an identifier resolved to exactly one catalogue product. One of: `ebay` \| `none` \| `catalog` \| `hint`. |
| `matchReference.identifier` | object | no |  |
| `matchReference.identifier.namespace` | string | yes |  |
| `matchReference.identifier.value` | string | yes |  |
| `matchReference.catalog` | object | no |  |
| `matchReference.catalog.skuId` | string | yes |  |
| `matchReference.catalog.variantId` | string | no |  |
| `matchReference.catalog.name` | string | yes |  |
| `matchReference.basis` | string | no | An 'ebay' reference only (scan/consensus.ts): the words the verified look-alikes share, or one listing's title. One of: `consensus` \| `top_hit`. |
| `matchReference.confidence` | string | no | An 'ebay' reference only: 'strong' = several confirmed look-alikes agree; 'weak' = a resemblance, not an identity. One of: `strong` \| `weak`. |
| `matchReference.supporters` | number | no | How many verified look-alikes the title was drawn from. |
| `matchReference.anchorSim` | number | no | The verified look-alikes' median similarity to the photo: the visual bar every comp is held to. |
| `ebayMatch` | object | no | Top eBay match (or null when eBay returned zero). Drives the synthesize step's title/brand/price seed. |
| `ebayMatch.platform` | string | no | The marketplace the look-alike is listed on. Absent = the leading image-search platform (eBay). |
| `ebayMatch.itemId` | string | yes |  |
| `ebayMatch.legacyItemId` | string | no |  |
| `ebayMatch.title` | string | yes |  |
| `ebayMatch.brand` | string | no |  |
| `ebayMatch.priceCents` | number | no | Integer cents. |
| `ebayMatch.currency` | string | no |  |
| `ebayMatch.condition` | string | no |  |
| `ebayMatch.categoryId` | string | no | The category the marketplace filed the match under (id + path), when the provider returns it. |
| `ebayMatch.categoryPath` | string | no |  |
| `ebayMatch.itemUrl` | string | yes |  |
| `ebayMatch.thumbnailUrl` | string | no |  |
| `ebayMatch.aspects` | object | no | Item specifics, when the provider returns them. Always read defensively. |
| `topHits` | CreateMagicScanResponseTopHits[] | yes | Unified top-10-globally list, ranked by CLIP visual similarity to the seller's source photo. Each hit carries its origin platform. |
| `topHits.platform` | string | yes |  |
| `topHits.title` | string | yes |  |
| `topHits.priceCents` | number | yes |  |
| `topHits.imageUrl` | string | no |  |
| `topHits.listingUrl` | string | no |  |
| `topHits.origin` | string | yes | Where the hit came from. An image-search look-alike is '<platform>-image' ('ebay-image', 'mercari-image'); a text-search comp carries its platform. 'ebay-text' is kept only for rows cached before eBay's were fixed. |
| `topHits.visualSim` | number | no | CLIP cosine [0,1]; populated after the visual-rank pass. ABSENT = unscored (no image, CLIP down) — never filled in with a made-up value. |
| `topHits.agreement` | number | no | Title agreement with the match reference after the hard gates (rank.ts). |
| `topHits.carriesIdentifier` | boolean | no | True when the comp states the photo's own identifier (GTIN / style code). |
| `topHits.priceOutlier` | boolean | no | Price outlier within its condition / grade bucket: shown, but not used for pricing. |
| `topHits.condition` | string | no | Condition text the platform reported, for the pricing buckets. |
| `topHits.conditionClass` | string | no | That text classed (scan/condition.ts); 'unknown' when the platform stated none. Absent on older runs. One of: `new` \| `used` \| `unknown`. |
| `topHits.conditionLabel` | string | no | That text as the seller should read it ("Pre-owned", "New with tags", "Used, good"); absent when none was stated. |
| `topHits.conditionMatch` | boolean | no | True when the comp's class equals the item's. Absent when the item's condition is not known, and on a comp that stated none ('unknown' neither matches nor mismatches). |
| `topHits.brand` | string | no | Brand the platform reported, for the brand gate at verdict time. |
| `topHits.match` | string | no | 'confirmed' = it states the photo's identifier, or it looks as much like the photo as the verified look-alikes AND its title agrees with the reference; 'similar' = shown as a look-alike only. Absent on older runs and when nothing could be measured. One of: `confirmed` \| `similar`. |
| `topHits.state` | string | yes | 'active' = currently for sale; 'sold' = historical comp. UI renders distinct badges so the seller can see both at a glance. One of: `active` \| `sold`. |
| `topHits.shippingCents` | number | no | Shipping in cents (0 = free), where the platform reports it (ExternalSoldComp.shippingCents). |
| `topHits.format` | string | no | Auction vs fixed price, where the platform says; an active auction's price is a bid (compPriceIsBid). One of: `auction` \| `fixed_price`. |
| `ebayHits` | CreateMagicScanResponseEbayHits[] | yes | Legacy compat — UI's existing render. ebayHits now == visually- validated eBay subset; otherMatches is re-grouped from topHits. |
| `ebayHits.platform` | string | no | The marketplace the look-alike is listed on. Absent = the leading image-search platform (eBay). |
| `ebayHits.itemId` | string | yes |  |
| `ebayHits.legacyItemId` | string | no |  |
| `ebayHits.title` | string | yes |  |
| `ebayHits.brand` | string | no |  |
| `ebayHits.priceCents` | number | no | Integer cents. |
| `ebayHits.currency` | string | no |  |
| `ebayHits.condition` | string | no |  |
| `ebayHits.categoryId` | string | no | The category the marketplace filed the match under (id + path), when the provider returns it. |
| `ebayHits.categoryPath` | string | no |  |
| `ebayHits.itemUrl` | string | yes |  |
| `ebayHits.thumbnailUrl` | string | no |  |
| `ebayHits.aspects` | object | no | Item specifics, when the provider returns them. Always read defensively. |
| `otherMatches` | object | yes |  |
| `imageUrls` | string[] | yes | Every photo the seller uploaded for this scan, primary first. |
| `visionAspects` | object | yes | Vision-LLM aspects extracted across all photos. Populated only when the seller has magic-list-vision-aspects enabled + a vision provider configured. Empty otherwise. |
| `possibleDuplicates` | CreateMagicScanResponsePossibleDuplicates[] | yes | The seller's OWN listings/inventory that this scan probably duplicates (image + fuzzy-title self-dedup). Empty when nothing matched. Drives the "you may already have this" prompt. |
| `possibleDuplicates.listingId` | string | no | The seller's existing listing this scan probably duplicates (null if the match landed only on an inventory item with no listing row). |
| `possibleDuplicates.inventoryItemId` | string | no | The inventory item behind that listing, when linked. Drives the "View inventory" button. |
| `possibleDuplicates.title` | string | yes |  |
| `possibleDuplicates.imageUrl` | string | no |  |
| `possibleDuplicates.matchType` | string | yes | One of: `image` \| `title`. |
| `possibleDuplicates.score` | number | yes | 0–1 confidence. Image matches report 1; title matches the similarity. |
| `possibleDuplicates.variationGroupId` | string | no | The variation group the matched listing already belongs to, if any. This is what turns "you already have this" into something useful for a seller scanning a size run. Scan the Medium, scan the Large, and the second scan lands here — the honest answer is usually neither "it's the same one" nor "it's different", it's "it's another size of that". Which of the two offers to make depends entirely on this field: null      → offer to CREATE a group from the match and the new listing set       → offer to ADD the new listing to the group that exists Without it the UI would have to guess, and guessing wrong means either a second group beside the first or a silent no-op. |
| `kind` | string | yes | What kind of thing it is (scan/item-kind.ts), from the reference title and the standing look-alike's category. One of: `other` \| `media` \| `home` \| `collectible` \| `bag` \| `electronics` \| `trading_card` \| `clothing` \| `shoes` \| `book`. |
| `photoSlots` | CreateMagicScanResponsePhotoSlots[] | yes | The photos worth taking for this kind, in shooting order, each marked when the seller already sent one. |
| `photoSlots.role` | string | yes | One of: `label` \| `top` \| `tag` \| `detail` \| `box` \| `front` \| `side` \| `back` \| `sole` \| `flaw`. |
| `photoSlots.why` | string | yes | A stable key the client maps to a translated sentence: `<kind>.<role>` (`default.<role>` for the generic set). |
| `photoSlots.have` | boolean | yes | The seller already uploaded a photo in this role. |
| `photoSlots.important` | boolean | yes | The shot that most improves the match or the price for this kind. |
| `condition` | object | yes | The item's condition: the seller's answer, else explicit printed text, else `ask`. |
| `condition.value` | string | no | One of: `new` \| `fair` \| `good` \| `like_new` \| `poor`. |
| `condition.source` | string | yes | 'seller' = the request said; 'photo_text' = printed text in a photo said so outright; 'none' = nobody said. One of: `seller` \| `none` \| `photo_text`. |
| `condition.ask` | boolean | yes | True when the client should ask the seller. |
| `readText` | object | yes | What was read off the photos (api-kit lib/photo-text.ts) and which of it went into the match. |
| `readText.lines` | CreateMagicScanResponseReadTextLines[] | yes |  |
| `readText.lines.text` | string | yes |  |
| `readText.lines.confidence` | number | yes |  |
| `readText.lines.role` | string | no | The role of the photo the line was read from, when the seller gave one. One of: `label` \| `top` \| `tag` \| `detail` \| `box` \| `front` \| `side` \| `back` \| `sole` \| `flaw`. |
| `readText.brand` | string | no |  |
| `readText.size` | string | no |  |
| `readText.identifiers` | CreateMagicScanResponseReadTextIdentifiers[] | yes |  |
| `readText.identifiers.namespace` | string | yes |  |
| `readText.identifiers.value` | string | yes |  |
| `readText.used` | string[] | yes | The words from the photos that went into the match (the brand first), in the look-alikes' spelling. |
| `priceSuggestions` | CreateMagicScanResponsePriceSuggestions[] | no | What the item should be priced at, one entry per pricing path, each marked with its source (price-buckets.ts): `live_comps`     — the median of this scan's live comp fanout (always present when the fanout priced anything) `pooled_history` — the pooled price-history (bank) resale median for the catalogue product the scan's identifier resolved to, surfaced BESIDE the live median, never instead of it (scan/run.ts resolveBankPrice) Additive: absent on runs cached before this field existed and empty when nothing could be priced. The live path is never dropped, so a consumer that wants one number can keep reading the `live_comps` entry exactly as before. |
| `priceSuggestions.source` | string | yes | One of: `live_comps` \| `pooled_history`. |
| `priceSuggestions.medianCents` | number | yes |  |
| `priceSuggestions.lowCents` | number | no | The spread behind the median, when the source reports one (the bank's active-only fallback has none). |
| `priceSuggestions.highCents` | number | no |  |
| `priceSuggestions.sampleSize` | number | yes | How many comps / sales the median is drawn from. |
| `cached` | boolean | yes |  |
| `visionCallsUsed` | number | no | Monthly vision calls (vision-quota.ts) this scan spent: the seller's Activity Log shows them as credits used. 0 for a single-photo scan and for a re-scan of the same photos. |
| `retailProduct` | object | no | A scan started from a retail product link (POST /magic/scan { retailUrl }): the store's product, whose photos (rehosted) are `imageUrls`. Absent for a photo scan. |
| `retailProduct.source` | string | yes | RetailSource.id, or `'page'`. |
| `retailProduct.sourceName` | string | yes | The store's display name ("Target"; for a page read, the site's own name or its hostname). |
| `retailProduct.productId` | string | no |  |
| `retailProduct.url` | string | yes |  |
| `retailProduct.title` | string | yes |  |
| `retailProduct.brand` | string | no |  |
| `retailProduct.images` | string[] | yes | Product photos, primary first, as the store serves them (the api rehosts before any listing uses them). |
| `retailProduct.priceCents` | number | no | The store's current selling price. |
| `retailProduct.listPriceCents` | number | no | List / regular price when the store shows one above the selling price. |
| `retailProduct.currency` | string | no |  |
| `retailProduct.gtin` | string | no | UPC / EAN / GTIN when the store states one. |
| `retailProduct.sku` | string | no |  |
| `retailProduct.mpn` | string | no |  |
| `retailProduct.model` | string | no |  |
| `retailProduct.color` | string | no |  |
| `retailProduct.size` | string | no |  |
| `retailProduct.category` | string[] | no | The store's category path, root first. |
| `retailProduct.description` | string | no | Plain text, no markup. |
| `retailProduct.inStock` | boolean | no | In stock at the store right now, when the store says. |
| `retailProduct.via` | string | yes | How it was read: Scrapely's product endpoint, or the page's own schema.org / OpenGraph tags. One of: `page` \| `scrapely`. |

```json
{
  "runId": "string",
  "photoIdentifier": {
    "identifier": {
      "namespace": "gtin",
      "value": "string"
    },
    "source": "ocr",
    "confidence": 0,
    "reason": "string"
  },
  "confidence": "none",
  "matchReference": {
    "title": "string",
    "brand": "string",
    "hint": "string",
    "source": "ebay",
    "identifier": {
      "namespace": "string",
      "value": "string"
    },
    "catalog": {
      "skuId": "string",
      "variantId": "string",
      "name": "string"
    },
    "basis": "consensus",
    "confidence": "strong",
    "supporters": 0,
    "anchorSim": 0
  },
  "ebayMatch": {
    "platform": "string",
    "itemId": "string",
    "legacyItemId": "string",
    "title": "string",
    "brand": "string",
    "priceCents": 0,
    "currency": "string",
    "condition": "string",
    "categoryId": "string",
    "categoryPath": "string",
    "itemUrl": "string",
    "thumbnailUrl": "string",
    "aspects": {}
  },
  "topHits": [
    {
      "platform": "string",
      "title": "string",
      "priceCents": 0,
      "imageUrl": "string",
      "listingUrl": "string",
      "origin": "string",
      "visualSim": 0,
      "agreement": 0,
      "carriesIdentifier": true,
      "priceOutlier": true,
      "condition": "string",
      "conditionClass": "new",
      "conditionLabel": "string",
      "conditionMatch": true,
      "brand": "string",
      "match": "confirmed",
      "state": "active",
      "shippingCents": 0,
      "format": "auction"
    }
  ],
  "ebayHits": [
    {
      "platform": "string",
      "itemId": "string",
      "legacyItemId": "string",
      "title": "string",
      "brand": "string",
      "priceCents": 0,
      "currency": "string",
      "condition": "string",
      "categoryId": "string",
      "categoryPath": "string",
      "itemUrl": "string",
      "thumbnailUrl": "string",
      "aspects": {}
    }
  ],
  "otherMatches": {},
  "imageUrls": [
    "string"
  ],
  "visionAspects": {},
  "possibleDuplicates": [
    {
      "listingId": "string",
      "inventoryItemId": "string",
      "title": "string",
      "imageUrl": "string",
      "matchType": "image",
      "score": 0,
      "variationGroupId": "string"
    }
  ],
  "kind": "other",
  "photoSlots": [
    {
      "role": "label",
      "why": "string",
      "have": true,
      "important": true
    }
  ],
  "condition": {
    "value": "new",
    "source": "seller",
    "ask": true
  },
  "readText": {
    "lines": [
      {
        "text": "string",
        "confidence": 0,
        "role": "label"
      }
    ],
    "brand": "string",
    "size": "string",
    "identifiers": [
      {
        "namespace": "string",
        "value": "string"
      }
    ],
    "used": [
      "string"
    ]
  },
  "priceSuggestions": [
    {
      "source": "live_comps",
      "medianCents": 0,
      "lowCents": 0,
      "highCents": 0,
      "sampleSize": 0
    }
  ],
  "cached": true,
  "visionCallsUsed": 0,
  "retailProduct": {
    "source": "string",
    "sourceName": "string",
    "productId": "string",
    "url": "string",
    "title": "string",
    "brand": "string",
    "images": [
      "string"
    ],
    "priceCents": 0,
    "listPriceCents": 0,
    "currency": "string",
    "gtin": "string",
    "sku": "string",
    "mpn": "string",
    "model": "string",
    "color": "string",
    "size": "string",
    "category": [
      "string"
    ],
    "description": "string",
    "inStock": true,
    "via": "page"
  }
}
```

**400** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

**401** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

**403** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

**404** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

**429** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

**500** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X POST "https://crossly.net/api/v1/magic/scan" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"imageUrls":["string"],"hint":"string","matchMode":"off","photos":[{"url":"string","role":"label"}],"condition":"new","imageUrl":"string","retailUrl":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/magic/scan', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"imageUrls":["string"],"hint":"string","matchMode":"off","photos":[{"url":"string","role":"label"}],"condition":"new","imageUrl":"string","retailUrl":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/magic/scan",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"imageUrls": ["string"], "hint": "string", "matchMode": "off", "photos": [{"url": "string", "role": "label"}], "condition": "new", "imageUrl": "string", "retailUrl": "string"},
)
data = res.json()
```

**Go**

```go
package main

import (
	"fmt"
	"io"
	"net/http"
	"strings"
)

func main() {
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/magic/scan", strings.NewReader(`{"imageUrls":["string"],"hint":"string","matchMode":"off","photos":[{"url":"string","role":"label"}],"condition":"new","imageUrl":"string","retailUrl":"string"}`))
	req.Header.Set("Authorization", "Bearer $CROSSLY_API_KEY")
	req.Header.Set("Content-Type", "application/json")
	res, _ := http.DefaultClient.Do(req)
	defer res.Body.Close()
	body, _ := io.ReadAll(res.Body)
	fmt.Println(string(body))
}
```

**PHP**

```php
<?php
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/magic/scan');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"imageUrls":["string"],"hint":"string","matchMode":"off","photos":[{"url":"string","role":"label"}],"condition":"new","imageUrl":"string","retailUrl":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/magic/scan')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"imageUrls":["string"],"hint":"string","matchMode":"off","photos":[{"url":"string","role":"label"}],"condition":"new","imageUrl":"string","retailUrl":"string"}'
res = Net::HTTP.start(uri.hostname, uri.port, use_ssl: uri.scheme == 'https') do |http|
  http.request(req)
end
puts res.body
```

**Java**

```java
import java.net.URI;
import java.net.http.*;
import java.net.http.HttpRequest.BodyPublishers;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("https://crossly.net/api/v1/magic/scan"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"imageUrls\":[\"string\"],\"hint\":\"string\",\"matchMode\":\"off\",\"photos\":[{\"url\":\"string\",\"role\":\"label\"}],\"condition\":\"new\",\"imageUrl\":\"string\",\"retailUrl\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createmagicscan](https://crossly.net/docs/ref-createmagicscan). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
