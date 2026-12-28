<!-- Synced from https://crossly.net/docs/ref-updateworldhomelayoutbyslug.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Rearrange a home you co-build (never adding the owner bought pieces).

> Read this page on crossly.net: **[crossly.net/docs/ref-updateworldhomelayoutbyslug](https://crossly.net/docs/ref-updateworldhomelayoutbyslug)**, the always-current version.

## Rearrange a home you co-build (never adding the owner bought pieces).

**`PUT https://crossly.net/api/v1/world/homes/{slug}/layout`** — Rearrange a home you co-build (never adding the owner bought pieces).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `layout` | object[] | yes |  |

```json
{
  "layout": [
    {}
  ]
}
```

### Responses

**200** — OK

Fields: as for `200` of `PATCH /v1/world/home`.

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
curl -X PUT "https://crossly.net/api/v1/world/homes/{slug}/layout" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"layout":[{}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/homes/{slug}/layout', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"layout":[{}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/world/homes/{slug}/layout",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"layout": [{}]},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/world/homes/{slug}/layout", strings.NewReader(`{"layout":[{}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/homes/{slug}/layout');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"layout":[{}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/world/homes/{slug}/layout')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"layout":[{}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/world/homes/{slug}/layout"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"layout\":[{}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateworldhomelayoutbyslug](https://crossly.net/docs/ref-updateworldhomelayoutbyslug). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
