<!-- Synced from https://crossly.net/docs/ref-getworldplacecollection.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One collection room: every piece of the set, owned or missing. 404 for an unknown room or set.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldplacecollection](https://crossly.net/docs/ref-getworldplacecollection)**, the always-current version.

## One collection room: every piece of the set, owned or missing. 404 for an unknown room or set.

**`GET https://crossly.net/api/v1/world/places/{slug}/collections/{category}/{brand}/{model}`** — One collection room: every piece of the set, owned or missing. 404 for an unknown room or set.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes |  |
| `category` | path | string | yes |  |
| `brand` | path | string | yes |  |
| `model` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.version` | number | yes |  |
| `data.kind` | string | yes |  |
| `data.group` | object | yes |  |
| `data.group.category` | string | yes |  |
| `data.group.brand` | string | yes |  |
| `data.group.model` | string | yes |  |
| `data.group.brandSlug` | string | yes |  |
| `data.group.modelSlug` | string | yes |  |
| `data.group.total` | number | yes | Pieces in the set (the directory's count). |
| `data.group.owned` | number | yes | Of those, how many the owner has. |
| `data.room` | object | yes |  |
| `data.room.width` | number | yes |  |
| `data.room.depth` | number | yes |  |
| `data.room.ceiling` | number | yes |  |
| `data.room.floor` | object | yes |  |
| `data.shell` | object | yes | Walls and floor, from the room's cosmetics (resolveShell). |
| `data.shell.theme` | string | yes | One of: `studio` \| `noir` \| `daylight` \| `vitrine` \| `street` \| `storybook`. |
| `data.shell.wall` | object | yes |  |
| `data.shell.floor` | object | yes |  |
| `data.shell.cove` | object | yes |  |
| `data.camera` | object | yes | A standing view of the whole floor, for a first frame. |
| `data.camera.position` | number[] | yes |  |
| `data.camera.target` | number[] | yes |  |
| `data.pieces` | GetWorldPlaceCollectionResponseDataPieces[] | yes |  |
| `data.pieces.owned` | boolean | yes |  |
| `data.pieces.number` | number | yes | 1-based, in the set's order: "#7" on an empty plinth. |
| `data.pieces.position` | number[] | yes |  |
| `data.pieces.rotationY` | number | yes |  |
| `data.pieces.model` | string | no | The object it is drawn as on its plinth (the set's category room's shape rules, model-choice.ts: a coin is a coin, a figure a figure), or absent for a category with no model, which stays the framed photograph. |
| `data.pieces.skuId` | string | yes |  |
| `data.pieces.title` | string | yes |  |
| `data.pieces.imageUrl` | string | no |  |
| `data.pieces.itemId` | string | no | The owner's inventory item for this piece, when they have it. |

```json
{
  "data": {
    "version": 0,
    "kind": "string",
    "group": {
      "category": "string",
      "brand": "string",
      "model": "string",
      "brandSlug": "string",
      "modelSlug": "string",
      "total": 0,
      "owned": 0
    },
    "room": {
      "width": 0,
      "depth": 0,
      "ceiling": 0,
      "floor": {
        "minX": 0,
        "maxX": 0,
        "minZ": 0,
        "maxZ": 0,
        "y": 0
      }
    },
    "shell": {
      "theme": "studio",
      "wall": {
        "family": "string",
        "metresPerTile": 0,
        "tint": "string",
        "roughness": 0
      },
      "floor": {
        "family": "string",
        "metresPerTile": 0,
        "tint": "string",
        "roughness": 0
      },
      "cove": {
        "colour": "string",
        "intensity": 0
      }
    },
    "camera": {
      "position": [
        0
      ],
      "target": [
        0
      ]
    },
    "pieces": [
      {
        "owned": true,
        "number": 0,
        "position": [
          0
        ],
        "rotationY": 0,
        "model": "string",
        "skuId": "string",
        "title": "string",
        "imageUrl": "string",
        "itemId": "string"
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
curl -X GET "https://crossly.net/api/v1/world/places/{slug}/collections/{category}/{brand}/{model}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/places/{slug}/collections/{category}/{brand}/{model}', {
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
    "https://crossly.net/api/v1/world/places/{slug}/collections/{category}/{brand}/{model}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/places/{slug}/collections/{category}/{brand}/{model}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/places/{slug}/collections/{category}/{brand}/{model}');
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

uri = URI('https://crossly.net/api/v1/world/places/{slug}/collections/{category}/{brand}/{model}')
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
    .uri(URI.create("https://crossly.net/api/v1/world/places/{slug}/collections/{category}/{brand}/{model}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldplacecollection](https://crossly.net/docs/ref-getworldplacecollection). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
