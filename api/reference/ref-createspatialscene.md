<!-- Synced from https://crossly.net/docs/ref-createspatialscene.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Start a 3D room: a collection (your items on shelves) or a warehouse (racks you arrange). Private until you make it public.

> Read this page on crossly.net: **[crossly.net/docs/ref-createspatialscene](https://crossly.net/docs/ref-createspatialscene)**, the always-current version.

## Start a 3D room: a collection (your items on shelves) or a warehouse (racks you arrange). Private until you make it public.

**`POST https://crossly.net/api/v1/spatial/scenes`** — Start a 3D room: a collection (your items on shelves) or a warehouse (racks you arrange). Private until you make it public.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `kind` | string | yes | One of: `collection` \| `warehouse`. |
| `name` | string | yes |  |
| `categorySlug` | string | no |  |

```json
{
  "kind": "collection",
  "name": "string",
  "categorySlug": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.userId` | string | yes |  |
| `data.kind` | string | yes | 'collection' \| 'warehouse' Same renderer, opposite contracts. A collection may be arranged for beauty; a warehouse must match the physical room or it is worse than no warehouse, because someone will walk to the wrong shelf. |
| `data.categorySlug` | string | no | NULL for warehouses and for the generic catch-all room. |
| `data.name` | string | yes |  |
| `data.publicSlug` | string | no | Public share handle. NULL until someone chooses to share. |
| `data.visibility` | string | yes | 'private' \| 'unlisted' \| 'public' Defaults CLOSED. A collection is the one surface in this product that routinely contains things which are not for sale and were never meant to be seen by anybody — that is most of what makes it a collection. |
| `data.settings` | object | yes |  |
| `data.settings.groupBy` | string[] | no |  |
| `data.settings.sortBy` | string[] | no |  |
| `data.settings.theme` | string | no | Visual theme key — 'studio' \| 'noir' \| 'daylight' \| 'vitrine'. |
| `data.settings.camera` | object | no | Last camera pose, metres + radians. |
| `data.settings.overlay` | string | no | Overlay: 'none' \| 'aging' \| 'value' \| 'status'. See the read service — this is the switch that turns a display into a decision. |
| `data.storefrontId` | string | no | kind='shop': the store this showroom belongs to (0830). NULL = a legacy row of the default store. |
| `data.showroomPosition` | number | yes | 1147 kind='shop': a store's showrooms in order; 0 = its primary (one per store, the unique index below). |
| `data.autoIncludeInventory` | boolean | yes | 1147 kind='shop': opt-in, stand every live item automatically. Off = only what is pinned shows. |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "userId": "string",
    "kind": "string",
    "categorySlug": "string",
    "name": "string",
    "publicSlug": "string",
    "visibility": "string",
    "settings": {
      "groupBy": [
        "string"
      ],
      "sortBy": [
        "string"
      ],
      "theme": "string",
      "camera": {
        "position": [
          0
        ],
        "target": [
          0
        ]
      },
      "overlay": "string"
    },
    "storefrontId": "string",
    "showroomPosition": 0,
    "autoIncludeInventory": true,
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z"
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
curl -X POST "https://crossly.net/api/v1/spatial/scenes" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"kind":"collection","name":"string","categorySlug":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/spatial/scenes', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"kind":"collection","name":"string","categorySlug":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/spatial/scenes",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"kind": "collection", "name": "string", "categorySlug": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/spatial/scenes", strings.NewReader(`{"kind":"collection","name":"string","categorySlug":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/spatial/scenes');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"kind":"collection","name":"string","categorySlug":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/spatial/scenes')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"kind":"collection","name":"string","categorySlug":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/spatial/scenes"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"kind\":\"collection\",\"name\":\"string\",\"categorySlug\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createspatialscene](https://crossly.net/docs/ref-createspatialscene). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
