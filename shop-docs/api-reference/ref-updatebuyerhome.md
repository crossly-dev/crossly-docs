<!-- Synced from https://crossly.net/shop/docs/ref-updatebuyerhome.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Who may walk in (privacy), the lighting (theme), wallpaper/floor/mood decor and whether visitors see your vault wall values.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-updatebuyerhome](https://crossly.net/shop/docs/ref-updatebuyerhome)**, the always-current version.

## Who may walk in (privacy), the lighting (theme), wallpaper/floor/mood decor and whether visitors see your vault wall values.

**`PATCH https://crossly.net/api/v1/buyer/home`** — Who may walk in (privacy), the lighting (theme), wallpaper/floor/mood decor and whether visitors see your vault wall values.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `privacy` | string | no | One of: `open` \| `friends` \| `locked`. |
| `theme` | string | no | One of: `studio` \| `noir` \| `daylight` \| `vitrine` \| `storybook`. |
| `decor` | object | no |  |
| `decor.wall` | string | no |  |
| `decor.floor` | string | no |  |
| `decor.mood` | string | no |  |
| `vaultWallValues` | boolean | no |  |

```json
{
  "privacy": "open",
  "theme": "studio",
  "decor": {
    "wall": "string",
    "floor": "string",
    "mood": "string"
  },
  "vaultWallValues": true
}
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/buyer/home`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X PATCH "https://crossly.net/api/v1/buyer/home" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"privacy":"open","theme":"studio","decor":{"wall":"string","floor":"string","mood":"string"},"vaultWallValues":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/home', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"privacy":"open","theme":"studio","decor":{"wall":"string","floor":"string","mood":"string"},"vaultWallValues":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/buyer/home",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"privacy": "open", "theme": "studio", "decor": {"wall": "string", "floor": "string", "mood": "string"}, "vaultWallValues": True},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/buyer/home", strings.NewReader(`{"privacy":"open","theme":"studio","decor":{"wall":"string","floor":"string","mood":"string"},"vaultWallValues":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/home');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"privacy":"open","theme":"studio","decor":{"wall":"string","floor":"string","mood":"string"},"vaultWallValues":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/buyer/home')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"privacy":"open","theme":"studio","decor":{"wall":"string","floor":"string","mood":"string"},"vaultWallValues":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/home"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"privacy\":\"open\",\"theme\":\"studio\",\"decor\":{\"wall\":\"string\",\"floor\":\"string\",\"mood\":\"string\"},\"vaultWallValues\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-updatebuyerhome](https://crossly.net/shop/docs/ref-updatebuyerhome). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
