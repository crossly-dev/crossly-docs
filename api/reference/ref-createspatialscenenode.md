<!-- Synced from https://crossly.net/docs/ref-createspatialscenenode.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Add a unit (rack, shelf, bin) to one of your warehouse rooms.

> Read this page on crossly.net: **[crossly.net/docs/ref-createspatialscenenode](https://crossly.net/docs/ref-createspatialscenenode)**, the always-current version.

## Add a unit (rack, shelf, bin) to one of your warehouse rooms.

**`POST https://crossly.net/api/v1/spatial/scenes/{id}/nodes`** — Add a unit (rack, shelf, bin) to one of your warehouse rooms.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `unitKey` | string | yes |  |
| `parentId` | string | no |  |
| `segment` | string | no |  |
| `label` | string | no |  |
| `sort` | number | no |  |

```json
{
  "unitKey": "string",
  "parentId": "string",
  "segment": "string",
  "label": "string",
  "sort": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.transform` | object | yes |  |
| `data.transform.position` | number[] | no |  |
| `data.transform.rotation` | number[] | no |  |
| `data.transform.scale` | number | no | Uniform scale. Escape hatch for scenery only — stock is never rescaled, because a mis-scaled item is a lie about how much room it takes. |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.label` | string | no |  |
| `data.sort` | number | yes |  |
| `data.parentId` | string | no |  |
| `data.sceneId` | string | yes |  |
| `data.unitKey` | string | yes |  |
| `data.segment` | string | no |  |

```json
{
  "data": {
    "id": "string",
    "transform": {
      "position": [
        0
      ],
      "rotation": [
        0
      ],
      "scale": 0
    },
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z",
    "label": "string",
    "sort": 0,
    "parentId": "string",
    "sceneId": "string",
    "unitKey": "string",
    "segment": "string"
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
curl -X POST "https://crossly.net/api/v1/spatial/scenes/{id}/nodes" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"unitKey":"string","parentId":"string","segment":"string","label":"string","sort":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/spatial/scenes/{id}/nodes', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"unitKey":"string","parentId":"string","segment":"string","label":"string","sort":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/spatial/scenes/{id}/nodes",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"unitKey": "string", "parentId": "string", "segment": "string", "label": "string", "sort": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/spatial/scenes/{id}/nodes", strings.NewReader(`{"unitKey":"string","parentId":"string","segment":"string","label":"string","sort":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/spatial/scenes/{id}/nodes');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"unitKey":"string","parentId":"string","segment":"string","label":"string","sort":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/spatial/scenes/{id}/nodes')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"unitKey":"string","parentId":"string","segment":"string","label":"string","sort":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/spatial/scenes/{id}/nodes"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"unitKey\":\"string\",\"parentId\":\"string\",\"segment\":\"string\",\"label\":\"string\",\"sort\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createspatialscenenode](https://crossly.net/docs/ref-createspatialscenenode). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
