<!-- Synced from https://crossly.net/docs/ref-updateworldhome.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your home: privacy (open, friends, private), theme, and wall, floor and mood decor you hold.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateworldhome](https://crossly.net/docs/ref-updateworldhome)**, the always-current version.

## Your home: privacy (open, friends, private), theme, and wall, floor and mood decor you hold.

**`PATCH https://crossly.net/api/v1/world/home`** — Your home: privacy (open, friends, private), theme, and wall, floor and mood decor you hold.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `privacy` | string | no | One of: `open` \| `friends` \| `locked`. |
| `theme` | string | no | One of: `studio` \| `noir` \| `daylight` \| `vitrine` \| `storybook`. |
| `decor` | object | no |  |
| `decor.wall` | string | no |  |
| `decor.floor` | string | no |  |
| `decor.mood` | string | no |  |

```json
{
  "privacy": "open",
  "theme": "studio",
  "decor": {
    "wall": "string",
    "floor": "string",
    "mood": "string"
  }
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.slug` | string | yes |  |
| `data.presenceSlug` | string | yes |  |
| `data.owner` | object | yes |  |
| `data.owner.userId` | string | yes |  |
| `data.owner.name` | string | yes |  |
| `data.privacy` | string | yes | One of: `open` \| `friends` \| `locked`. |
| `data.theme` | string | yes | One of: `studio` \| `noir` \| `daylight` \| `vitrine` \| `storybook`. |
| `data.decor` | object | yes | Wallpaper, flooring and theme decor (shared home-decor.ts); empty = the free look. |
| `data.decor.wall` | string | no |  |
| `data.decor.floor` | string | no |  |
| `data.decor.mood` | string | no | A home_theme value; `default` = the home's own free lighting choice. |
| `data.decor.view` | string | no | A home_view value (home-views.ts): what is across the way from the window. |
| `data.isOwner` | boolean | yes |  |
| `data.canBuild` | boolean | yes | The viewer may open build mode here: the owner, or a co-builder who is still a friend (builders.ts). |
| `data.room` | object | yes |  |
| `data.room.floor` | object | yes |  |
| `data.room.ceiling` | number | yes |  |
| `data.room.spawn` | number[] | yes | Where you arrive (by the door, front wall), and what you look at. |
| `data.room.target` | number[] | yes |  |
| `data.room.doorClear` | number | yes | Kept clear of furniture so nobody arrives inside a sofa. |
| `data.layout` | GetHomeResponseLayout[] | yes |  |
| `data.layout.kind` | string | yes | One of: `display` \| `prop`. |
| `data.layout.model` | string | yes |  |
| `data.layout.ref` | object | no |  |
| `data.layout.position` | number[] | yes |  |
| `data.layout.rotationY` | number | yes | Radians, a multiple of PI/2. |
| `data.layout.slot` | number | no | Shelf displays: which slot on the shelf. |
| `data.layout.set` | string | no | A set wall: which set it shows, "category/brand/model" (HOME_SET_KEY). Absent: the owner's most complete. |
| `data.layout.tint` | string | no | A furniture piece's colour (HOME_TINTS key): its fabric and finish take it. Absent: as made. One of: `oat` \| `sage` \| `forest` \| `navy` \| `clay` \| `mustard` \| `blush` \| `charcoal`. |
| `data.layout.item` | object | no |  |
| `data.guestbook` | GetHomeResponseGuestbook[] | yes |  |
| `data.guestbook.id` | string | yes |  |
| `data.guestbook.author` | object | yes |  |
| `data.guestbook.body` | string | yes |  |
| `data.guestbook.createdAt` | string | yes |  |
| `data.guestbook.mine` | boolean | yes | You wrote it (so you are not offered "report" on your own words). |
| `data.guestbook.hidden` | boolean | no | Owner only: hidden from visitors. |
| `data.giftShelf` | object | no | The owner's registry pieces on their gift shelf, when one stands here (gift-shelf.ts). |
| `data.giftShelf.token` | string | yes |  |
| `data.giftShelf.kind` | string | yes |  |
| `data.giftShelf.items` | GetHomeResponseGiftShelfItems[] | yes |  |
| `data.pullsShelf` | object | no | The owner's newest pulls (won lots, break hits) on their pulls shelf, when one stands here (pulls-shelf.ts). |
| `data.pullsShelf.items` | GetHomeResponsePullsShelfItems[] | yes |  |
| `data.pinCase` | GetHomeResponsePinCase[] | no | The owner's earned pins, rarest first, when a pin case stands here (pin-case.ts). |
| `data.pinCase.pin` | string | yes |  |
| `data.pinCase.colour` | string | yes |  |
| `data.pinCase.rarityPct` | number | yes |  |
| `data.vaultWall` | object | no | The owner's vault units on their trophy wall, when one stands here (vault-wall.ts); marks only as allowed. |
| `data.vaultWall.showValues` | boolean | yes | Visitors see marks (the owner's switch). The owner reads it to show the switch's state. |
| `data.vaultWall.valuesShown` | boolean | yes | This viewer sees marks: the owner, or anyone when showValues is on. |
| `data.vaultWall.units` | GetHomeResponseVaultWallUnits[] | yes |  |
| `data.vaultWall.more` | number | yes | Pieces beyond the ones listed. |
| `data.setWall` | object | no | Your most complete set, filling in (set-wall.ts), when a set wall stands here. |
| `data.setWall.title` | string | yes |  |
| `data.setWall.owned` | number | yes |  |
| `data.setWall.total` | number | yes |  |
| `data.setWall.pieces` | GetHomeResponseSetWallPieces[] | yes | In the set's order. |
| `data.setWall.key` | string | yes | The set it shows, "category/brand/model": what a choice writes back to the piece. |
| `data.setWall.choices` | GetHomeResponseSetWallChoices[] | no | The owner only: every set they collect, to choose from. |
| `data.here` | number | yes | People in the home right now, every copy together. |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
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
curl -X PATCH "https://crossly.net/api/v1/world/home" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"privacy":"open","theme":"studio","decor":{"wall":"string","floor":"string","mood":"string"}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/home', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"privacy":"open","theme":"studio","decor":{"wall":"string","floor":"string","mood":"string"}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/world/home",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"privacy": "open", "theme": "studio", "decor": {"wall": "string", "floor": "string", "mood": "string"}},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/world/home", strings.NewReader(`{"privacy":"open","theme":"studio","decor":{"wall":"string","floor":"string","mood":"string"}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/home');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"privacy":"open","theme":"studio","decor":{"wall":"string","floor":"string","mood":"string"}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/world/home')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"privacy":"open","theme":"studio","decor":{"wall":"string","floor":"string","mood":"string"}}'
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
    .uri(URI.create("https://crossly.net/api/v1/world/home"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"privacy\":\"open\",\"theme\":\"studio\",\"decor\":{\"wall\":\"string\",\"floor\":\"string\",\"mood\":\"string\"}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateworldhome](https://crossly.net/docs/ref-updateworldhome). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
