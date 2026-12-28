<!-- Synced from https://crossly.net/docs/ref-gethomemine.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your Crossly World home: its address, privacy (open / friends / locked), theme, the room, the layout (each piece with what it shows -- things you no longer own are left out at read time) and the guestbook. Made on first read.

> Read this page on crossly.net: **[crossly.net/docs/ref-gethomemine](https://crossly.net/docs/ref-gethomemine)**, the always-current version.

## Your Crossly World home: its address, privacy (open / friends / locked), theme, the room, the layout (each piece with what it shows -- things you no longer own are left out at read time) and the guestbook. Made on first read.

**`GET https://crossly.net/api/v1/homes/mine`** — Your Crossly World home: its address, privacy (open / friends / locked), theme, the room, the layout (each piece with what it shows -- things you no longer own are left out at read time) and the guestbook. Made on first read.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `slug` | string | yes |  |
| `presenceSlug` | string | yes |  |
| `owner` | object | yes |  |
| `owner.userId` | string | yes |  |
| `owner.name` | string | yes |  |
| `privacy` | string | yes | One of: `open` \| `friends` \| `locked`. |
| `theme` | string | yes | One of: `studio` \| `noir` \| `daylight` \| `vitrine` \| `storybook`. |
| `decor` | object | yes | Wallpaper, flooring and theme decor (shared home-decor.ts); empty = the free look. |
| `decor.wall` | string | no |  |
| `decor.floor` | string | no |  |
| `decor.mood` | string | no | A home_theme value; `default` = the home's own free lighting choice. |
| `decor.view` | string | no | A home_view value (home-views.ts): what is across the way from the window. |
| `isOwner` | boolean | yes |  |
| `canBuild` | boolean | yes | The viewer may open build mode here: the owner, or a co-builder who is still a friend (builders.ts). |
| `room` | object | yes |  |
| `room.floor` | object | yes |  |
| `room.floor.minX` | number | yes |  |
| `room.floor.maxX` | number | yes |  |
| `room.floor.minZ` | number | yes |  |
| `room.floor.maxZ` | number | yes |  |
| `room.ceiling` | number | yes |  |
| `room.spawn` | number[] | yes | Where you arrive (by the door, front wall), and what you look at. |
| `room.target` | number[] | yes |  |
| `room.doorClear` | number | yes | Kept clear of furniture so nobody arrives inside a sofa. |
| `layout` | GetHomeResponseLayout[] | yes |  |
| `layout.kind` | string | yes | One of: `display` \| `prop`. |
| `layout.model` | string | yes |  |
| `layout.ref` | object | no |  |
| `layout.ref.kind` | string | yes | One of: `vault` \| `token` \| `inventory` \| `portal` \| `purchase` \| `nft` \| `portfolio`. |
| `layout.ref.id` | string | yes |  |
| `layout.position` | number[] | yes |  |
| `layout.rotationY` | number | yes | Radians, a multiple of PI/2. |
| `layout.slot` | number | no | Shelf displays: which slot on the shelf. |
| `layout.set` | string | no | A set wall: which set it shows, "category/brand/model" (HOME_SET_KEY). Absent: the owner's most complete. |
| `layout.tint` | string | no | A furniture piece's colour (HOME_TINTS key): its fabric and finish take it. Absent: as made. One of: `oat` \| `sage` \| `forest` \| `navy` \| `clay` \| `mustard` \| `blush` \| `charcoal`. |
| `layout.item` | object | no |  |
| `layout.item.title` | string | yes |  |
| `layout.item.imageUrl` | string | no |  |
| `layout.item.grade` | string | no | "PSA 10" and the like, when graded. |
| `layout.item.listingSlug` | string | no | Its live Crossly listing, when the owner has it up: /shop/<slug>?offer=1 makes an offer. |
| `layout.item.model` | string | no | A purchase: the furniture mesh it stands as (re-derived, never trusted from the layout). |
| `layout.item.crossly` | boolean | no | Bought through Crossly (an `nft` ref): the clients draw its frame in gold. |
| `layout.item.space` | string | no | A `portal` ref: the Space slug a click takes the visitor to. |
| `layout.item.found` | string | no | A purchase found in the world (Wave 8.6, provenance.ts): "Found at Amber's stall, Night Market, Oct 2026". |
| `layout.item.object` | string | no | The thing ITSELF as a 3D object in a case or on a shelf (shared listing-space.ts): never a flat photo. Not for NFTs. |
| `layout.item.market` | string | no | A `vault` ref: the unit's market (a book key), so a click opens /trading/<market>. |
| `layout.item.visitors` | boolean | no | A `vault` ref, to its OWNER only: visitors may see it (vm_home_display.visitors). |
| `layout.item.tradePostId` | string | no | The owner's open Trade Block post for this same product (trade-posts.ts): "Offer a trade" opens it. |
| `guestbook` | GetHomeResponseGuestbook[] | yes |  |
| `guestbook.id` | string | yes |  |
| `guestbook.author` | object | yes |  |
| `guestbook.author.name` | string | yes |  |
| `guestbook.body` | string | yes |  |
| `guestbook.createdAt` | string | yes |  |
| `guestbook.mine` | boolean | yes | You wrote it (so you are not offered "report" on your own words). |
| `guestbook.hidden` | boolean | no | Owner only: hidden from visitors. |
| `giftShelf` | object | no | The owner's registry pieces on their gift shelf, when one stands here (gift-shelf.ts). |
| `giftShelf.token` | string | yes |  |
| `giftShelf.kind` | string | yes |  |
| `giftShelf.items` | GetHomeResponseGiftShelfItems[] | yes |  |
| `giftShelf.items.slug` | string | no |  |
| `giftShelf.items.title` | string | yes |  |
| `giftShelf.items.imageUrl` | string | no |  |
| `giftShelf.items.priceCents` | number | yes |  |
| `giftShelf.items.remaining` | number | yes |  |
| `pullsShelf` | object | no | The owner's newest pulls (won lots, break hits) on their pulls shelf, when one stands here (pulls-shelf.ts). |
| `pullsShelf.items` | GetHomeResponsePullsShelfItems[] | yes |  |
| `pullsShelf.items.kind` | string | yes | One of: `lot` \| `hit`. |
| `pullsShelf.items.title` | string | yes |  |
| `pullsShelf.items.imageUrl` | string | no |  |
| `pullsShelf.items.at` | string | yes |  |
| `pullsShelf.items.from` | string | no |  |
| `pinCase` | GetHomeResponsePinCase[] | no | The owner's earned pins, rarest first, when a pin case stands here (pin-case.ts). |
| `pinCase.pin` | string | yes |  |
| `pinCase.colour` | string | yes |  |
| `pinCase.rarityPct` | number | yes |  |
| `vaultWall` | object | no | The owner's vault units on their trophy wall, when one stands here (vault-wall.ts); marks only as allowed. |
| `vaultWall.showValues` | boolean | yes | Visitors see marks (the owner's switch). The owner reads it to show the switch's state. |
| `vaultWall.valuesShown` | boolean | yes | This viewer sees marks: the owner, or anyone when showValues is on. |
| `vaultWall.units` | GetHomeResponseVaultWallUnits[] | yes |  |
| `vaultWall.units.title` | string | yes |  |
| `vaultWall.units.label` | string | no | The variant / grade line ("Size 10 - PSA 10"), or null. |
| `vaultWall.units.imageUrl` | string | no |  |
| `vaultWall.units.units` | number | yes |  |
| `vaultWall.units.bookKey` | string | no | The book key, for a click through to its market (/trading/<bookKey>). |
| `vaultWall.units.markCents` | number | no | One unit's mark, cents -- only when the viewer may see values (else absent). |
| `vaultWall.more` | number | yes | Pieces beyond the ones listed. |
| `setWall` | object | no | Your most complete set, filling in (set-wall.ts), when a set wall stands here. |
| `setWall.title` | string | yes |  |
| `setWall.owned` | number | yes |  |
| `setWall.total` | number | yes |  |
| `setWall.pieces` | GetHomeResponseSetWallPieces[] | yes | In the set's order. |
| `setWall.pieces.number` | number | yes |  |
| `setWall.pieces.title` | string | yes |  |
| `setWall.pieces.imageUrl` | string | no |  |
| `setWall.pieces.owned` | boolean | yes |  |
| `setWall.key` | string | yes | The set it shows, "category/brand/model": what a choice writes back to the piece. |
| `setWall.choices` | GetHomeResponseSetWallChoices[] | no | The owner only: every set they collect, to choose from. |
| `setWall.choices.key` | string | yes |  |
| `setWall.choices.title` | string | yes |  |
| `setWall.choices.owned` | number | yes |  |
| `setWall.choices.total` | number | yes |  |
| `here` | number | yes | People in the home right now, every copy together. |
| `updatedAt` | string | yes |  |

```json
{
  "slug": "string",
  "presenceSlug": "string",
  "owner": {
    "userId": "string",
    "name": "string"
  },
  "privacy": "open",
  "theme": "studio",
  "decor": {
    "wall": "string",
    "floor": "string",
    "mood": "string",
    "view": "string"
  },
  "isOwner": true,
  "canBuild": true,
  "room": {
    "floor": {
      "minX": 0,
      "maxX": 0,
      "minZ": 0,
      "maxZ": 0
    },
    "ceiling": 0,
    "spawn": [
      0
    ],
    "target": [
      0
    ],
    "doorClear": 0
  },
  "layout": [
    {
      "kind": "display",
      "model": "string",
      "ref": {
        "kind": "vault",
        "id": "string"
      },
      "position": [
        0
      ],
      "rotationY": 0,
      "slot": 0,
      "set": "string",
      "tint": "oat",
      "item": {
        "title": "string",
        "imageUrl": "string",
        "grade": "string",
        "listingSlug": "string",
        "model": "string",
        "crossly": true,
        "space": "string",
        "found": "string",
        "object": "string",
        "market": "string",
        "visitors": true,
        "tradePostId": "string"
      }
    }
  ],
  "guestbook": [
    {
      "id": "string",
      "author": {
        "name": "string"
      },
      "body": "string",
      "createdAt": "string",
      "mine": true,
      "hidden": true
    }
  ],
  "giftShelf": {
    "token": "string",
    "kind": "string",
    "items": [
      {
        "slug": "string",
        "title": "string",
        "imageUrl": "string",
        "priceCents": 0,
        "remaining": 0
      }
    ]
  },
  "pullsShelf": {
    "items": [
      {
        "kind": "lot",
        "title": "string",
        "imageUrl": "string",
        "at": "string",
        "from": "string"
      }
    ]
  },
  "pinCase": [
    {
      "pin": "string",
      "colour": "string",
      "rarityPct": 0
    }
  ],
  "vaultWall": {
    "showValues": true,
    "valuesShown": true,
    "units": [
      {
        "title": "string",
        "label": "string",
        "imageUrl": "string",
        "units": 0,
        "bookKey": "string",
        "markCents": 0
      }
    ],
    "more": 0
  },
  "setWall": {
    "title": "string",
    "owned": 0,
    "total": 0,
    "pieces": [
      {
        "number": 0,
        "title": "string",
        "imageUrl": "string",
        "owned": true
      }
    ],
    "key": "string",
    "choices": [
      {
        "key": "string",
        "title": "string",
        "owned": 0,
        "total": 0
      }
    ]
  },
  "here": 0,
  "updatedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/homes/mine" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/homes/mine', {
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
    "https://crossly.net/api/v1/homes/mine",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/homes/mine", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/homes/mine');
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

uri = URI('https://crossly.net/api/v1/homes/mine')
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
    .uri(URI.create("https://crossly.net/api/v1/homes/mine"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-gethomemine](https://crossly.net/docs/ref-gethomemine). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
