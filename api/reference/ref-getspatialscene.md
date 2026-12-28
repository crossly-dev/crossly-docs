<!-- Synced from https://crossly.net/docs/ref-getspatialscene.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A solved room: every item, where it sits, and why.

> Read this page on crossly.net: **[crossly.net/docs/ref-getspatialscene](https://crossly.net/docs/ref-getspatialscene)**, the always-current version.

## A solved room: every item, where it sits, and why.

**`GET https://crossly.net/api/v1/spatial/scenes/{id}`** — A solved room: every item, where it sits, and why.

Returns the space profile (container geometry in METRES, matching the real physical object), the solved placements, and the items. Placements carry a `pinned` flag: true means a human put it there and the layout solver will not move it; false means the solver chose, and it may choose differently once the stock changes. `overflow` lists anything that did not fit — it is reported, never silently dropped.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.breakdowns` | GetSpatialSceneResponseDataBreakdowns[] | yes | Facets that would actually split this collection, most-dividing first. Drives the breakdown picker — see availableBreakdowns. |
| `data.breakdowns.facet` | string | yes | One of: `condition` \| `age` \| `status` \| `value` \| `brand` \| `label` \| `title` \| `size` \| `set` \| `year` \| `grade` \| `game` \| `team` \| `franchise` \| `era` \| `genre` \| `colour` \| `exhibitor`. |
| `data.breakdowns.distinct` | number | yes |  |
| `data.scene` | object | yes |  |
| `data.scene.id` | string | yes |  |
| `data.scene.kind` | string | yes |  |
| `data.scene.name` | string | yes |  |
| `data.scene.categorySlug` | string | no |  |
| `data.scene.visibility` | string | yes |  |
| `data.scene.publicSlug` | string | no |  |
| `data.scene.settings` | object | yes |  |
| `data.profile` | object | yes |  |
| `data.profile.categorySlug` | string | yes | Matches `crossly_market_categories.slug`, or '*' for the fallback. |
| `data.profile.dressing` | string | no | A furniture set other than the category's: a key into SYNTHETIC_ROOM_DRESSING (_dressing.ts). The synthetic rooms -- the Bullion Vault, the One Lounge, the Trader and Collector lounges -- borrow another room's LAYOUT, and this is what stops them borrowing its furniture too. |
| `data.profile.label` | string | yes | Room title, shown in the switcher. |
| `data.profile.tagline` | string | yes | One line of why this space is shaped the way it is. Surfaced in the UI. |
| `data.profile.presentation` | string | yes | One of: `flat` \| `slabbed` \| `boxed` \| `cased` \| `spined` \| `hanging` \| `standing`. |
| `data.profile.arrangement` | string | no | Force the room's arrangement/structure instead of deriving it from the outermost container's model — for scenes laid out by KIND, not category (e.g. the Trade Floor concourse). Unions kept in step with arrange.ts's Arrangement/Structure (inlined here to avoid a module cycle). See arrange.ts::arrangementFor. One of: `table` \| `rail` \| `wall` \| `shelf-run` \| `floor-stack` \| `spread` \| `hall`. |
| `data.profile.structure` | string | no | One of: `none` \| `boards` \| `rail-bar` \| `plinth` \| `partition`. |
| `data.profile.itemModel` | string | no | The mesh one item is drawn as. See ItemModel — omit until a model exists, and the renderer falls back to the photo quad. One of: `item-card` \| `item-card-slab` \| `item-comic` \| `item-comic-slab` \| `item-vinyl` \| `item-vinyl-disc` \| `item-funko-box` \| `item-lego-box` \| `item-minifig` \| `item-game-case` \| `item-book` \| `item-framed-print` \| `item-sneaker` \| `item-sneaker-court` \| `item-sneaker-high` \| `item-sneaker-canvas` \| `item-slide` \| `item-clog` \| `item-boot` \| `item-boot-chelsea` \| `item-boot-cowboy` \| `item-boot-shearling` \| `item-heel` \| `item-loafer` \| `item-oxford` \| `item-flat` \| `item-sandal` \| `item-cleat` \| `item-handbag` \| `item-bag-tote` \| `item-bag-crossbody` \| `item-bag-backpack` \| `item-bag-clutch` \| `item-watch` \| `item-watch-bracelet` \| `item-watch-tank` \| `item-watch-smart` \| `item-phone` \| `item-laptop` \| `item-console` \| `item-controller` \| `item-headphones` \| `item-camera` \| `item-tablet` \| `item-handheld` \| `item-mouse` \| `item-keyboard` \| `item-speaker` \| `item-earbuds` \| `item-tech-box`. |
| `data.profile.itemModelVariants` | GetSpatialPublicResponseDataProfileItemModelVariantsItem[] | no | Other meshes items in this category may be drawn as, chosen PER ITEM. One model per category is right for a card room, where every object is the same object. It is wrong for a wardrobe: a rail holds tees and jeans and jackets, and drawing all of them as a tee would be a worse lie than the flat quad it replaced, because a wrong SHAPE reads as information. The renderer picks from `[itemModel, ...itemModelVariants]` using the item's title — the same heuristic `silhouetteFor` already uses to choose a garment outline, and for the same reason: the title is the only signal present on every item, and a wrong guess costs a slightly odd shape rather than the wrong item. `itemModel` is the fallback when nothing matches. Deliberately NOT fuzzy-matched against a catalog — this picks a SHAPE, not an identity. See docs/IDENTIFIER-FIRST.md for where that line sits. |
| `data.profile.itemModelPool` | GetSpatialPublicResponseDataProfileItemModelPoolItem[] | no | The shapes an item may be drawn as when its title names NONE — spread across by a stable hash of the item id, so a wall of untitled pairs is not forty clones and the same pair is always the same shape. Only shapes that are a fair guess for ANY item in the category belong here: a runner, a court shoe and a canvas low, never a clog. |
| `data.profile.itemSize` | object | yes | Fallback physical size of one item. Used when the catalog does not publish real dimensions for this product. See the module docblock: where the catalog knows, the catalog wins. |
| `data.profile.containers` | GetSpatialPublicResponseDataProfileContainers[] | yes | The container ladder, OUTERMOST FIRST. A binder holds pages, a page holds cards. The solver walks this to decide what to create next when the current container fills up. |
| `data.profile.defaultGroupBy` | GetSpatialPublicResponseDataProfileDefaultGroupByItem[] | yes | Default grouping, in order. Each level becomes a divider or a container. |
| `data.profile.defaultSortBy` | GetSpatialPublicResponseDataProfileDefaultSortByItem[] | yes | Default ordering inside a group. |
| `data.profile.gradedVariant` | string | no | A SEPARATE profile for graded/sealed copies of the same category. This is not a flourish. Nobody puts a slabbed card in a binder — it does not fit and it would be vandalism. Graded cards go on a wall, raw cards go in pockets, and a space that ignores that is immediately wrong to the only people who would use it. Same for CGC comics. |
| `data.solved` | object | yes |  |
| `data.solved.containers` | GetSpatialPublicResponseDataSolvedContainers[] | yes |  |
| `data.solved.placements` | GetSpatialPublicResponseDataSolvedPlacements[] | yes |  |
| `data.solved.dividers` | GetSpatialPublicResponseDataSolvedDividers[] | yes |  |
| `data.solved.overflow` | string[] | yes | Items that did not fit anywhere. Surfaced, never silently dropped. |
| `data.items` | GetSpatialSceneResponseDataItems[] | yes |  |
| `data.items.id` | string | yes |  |
| `data.items.unitId` | string | no |  |
| `data.items.model` | string | no |  |
| `data.items.title` | string | yes |  |
| `data.items.imageUrl` | string | no |  |
| `data.items.thumbUrl` | string | no | A small copy of `imageUrl`, when the catalog has one. The room binds this for everything except the few items you are standing in front of. A 600x600 original costs 1.83 MiB of VRAM; a 150x150 thumb costs 0.11 MiB, and at more than a couple of metres they are the same handful of pixels on screen. Null when the catalog never made one, which the renderer treats as "use the original" rather than as "draw nothing". |
| `data.items.size` | object | no | Real dimensions when the catalog knows them. Else the profile default. |
| `data.items.costCents` | number | no | Cents the seller paid. Drives the `value` overlay and capital density. |
| `data.items.ageDays` | number | no | Days since first listed anywhere. Drives the `aging` overlay. |
| `data.items.status` | string | yes |  |
| `data.items.location` | string | no | Free-text or structured location, when the unit has one. |
| `data.items.marketTagged` | boolean | yes | True when this row resolved to a catalog product. |
| `data.items.variantId` | string | no | Catalogue variant, when resolved. The key captured models hang off. |
| `data.items.capturedModelUrl` | string | no | A real mesh captured for this catalogue product, when one exists. The renderer prefers it over the category's parametric mesh. Kept OFF `ItemModel` on purpose: that is a closed set validated by `isItemModel()` because the key becomes a `/models/<key>.glb` path, and a per-item URL can never be a member of a finite vocabulary. |
| `data.items.capturedTextureUrl` | string | no | The item's real surface, for the category mesh. Cheaper than geometry. |
| `data.items.capturedLongestMm` | number | no | Longest real edge in millimetres, when a capture MEASURED the item. Undefined or null is the ordinary case: the renderer fits the mesh to the slot the room allocated. A number means it can be drawn at its true size instead, which for furniture is the difference between a sofa that fits through the door and one that only looks like it does. |
| `data.stats` | object | yes | Totals the UI shows without recomputing over the payload. |
| `data.stats.itemCount` | number | yes |  |
| `data.stats.capitalCents` | number | yes |  |
| `data.stats.staleCount` | number | yes |  |
| `data.stats.unplaced` | number | yes |  |
| `data.stands` | GetSpatialPublicResponseDataStands[] | no | Convention halls only: who is behind which table (conventions/hall.ts). |
| `data.stands.tableIndex` | number | yes |  |
| `data.stands.handle` | string | yes |  |
| `data.stands.profile` | string | no |  |

```json
{
  "data": {
    "breakdowns": [
      {
        "facet": "condition",
        "distinct": 0
      }
    ],
    "scene": {
      "id": "string",
      "kind": "string",
      "name": "string",
      "categorySlug": "string",
      "visibility": "string",
      "publicSlug": "string",
      "settings": {}
    },
    "profile": {
      "categorySlug": "string",
      "dressing": "string",
      "label": "string",
      "tagline": "string",
      "presentation": "flat",
      "arrangement": "table",
      "structure": "none",
      "itemModel": "item-card",
      "itemModelVariants": [
        "item-card"
      ],
      "itemModelPool": [
        "item-card"
      ],
      "itemSize": {
        "x": 0,
        "y": 0,
        "z": 0
      },
      "containers": [
        {
          "key": "string",
          "label": "string",
          "model": "string",
          "size": {},
          "access": "top",
          "slots": {},
          "faceOut": true
        }
      ],
      "defaultGroupBy": [
        "condition"
      ],
      "defaultSortBy": [
        "condition"
      ],
      "gradedVariant": "string"
    },
    "solved": {
      "containers": [
        {
          "key": "string",
          "index": 0,
          "label": "string",
          "groupPath": [
            "string"
          ],
          "capacity": 0,
          "used": 0
        }
      ],
      "placements": [
        {
          "itemId": "string",
          "unitId": "string",
          "containerKey": "string",
          "containerIndex": 0,
          "slotIndex": 0,
          "position": [
            0
          ],
          "groupPath": [
            "string"
          ],
          "pinned": true
        }
      ],
      "dividers": [
        {
          "containerKey": "string",
          "containerIndex": 0,
          "slotIndex": 0,
          "label": "string"
        }
      ],
      "overflow": [
        "string"
      ]
    },
    "items": [
      {
        "id": "string",
        "unitId": "string",
        "model": "string",
        "title": "string",
        "imageUrl": "string",
        "thumbUrl": "string",
        "size": {
          "x": 0,
          "y": 0,
          "z": 0
        },
        "costCents": 0,
        "ageDays": 0,
        "status": "string",
        "location": "string",
        "marketTagged": true,
        "variantId": "string",
        "capturedModelUrl": "string",
        "capturedTextureUrl": "string",
        "capturedLongestMm": 0
      }
    ],
    "stats": {
      "itemCount": 0,
      "capitalCents": 0,
      "staleCount": 0,
      "unplaced": 0
    },
    "stands": [
      {
        "tableIndex": 0,
        "handle": "string",
        "profile": "string"
      }
    ]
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
curl -X GET "https://crossly.net/api/v1/spatial/scenes/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/spatial/scenes/{id}', {
  method: 'GET',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
  },
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "GET",
    "https://crossly.net/api/v1/spatial/scenes/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    },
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
)

func main() {
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/spatial/scenes/{id}", nil)
	req.Header.Set("Authorization", "Bearer $CROSSLY_API_KEY")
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/spatial/scenes/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'GET');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY']);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/spatial/scenes/{id}')
req = Net::HTTP::Get.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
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
    .uri(URI.create("https://crossly.net/api/v1/spatial/scenes/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getspatialscene](https://crossly.net/docs/ref-getspatialscene). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
