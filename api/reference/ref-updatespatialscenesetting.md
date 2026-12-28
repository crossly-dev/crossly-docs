<!-- Synced from https://crossly.net/docs/ref-updatespatialscenesetting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# How one of your rooms is laid out and lit: grouping and sort keys, theme, overlay and the arrival camera. Cosmetics and the shop layout have their own writers.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatespatialscenesetting](https://crossly.net/docs/ref-updatespatialscenesetting)**, the always-current version.

## How one of your rooms is laid out and lit: grouping and sort keys, theme, overlay and the arrival camera. Cosmetics and the shop layout have their own writers.

**`PATCH https://crossly.net/api/v1/spatial/scenes/{id}/settings`** — How one of your rooms is laid out and lit: grouping and sort keys, theme, overlay and the arrival camera. Cosmetics and the shop layout have their own writers.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `groupBy` | string[] | no |  |
| `sortBy` | string[] | no |  |
| `theme` | string | no |  |
| `overlay` | string | no |  |
| `camera` | object | no |  |
| `camera.position` | number[] | no |  |
| `camera.target` | number[] | no |  |

```json
{
  "groupBy": [
    "string"
  ],
  "sortBy": [
    "string"
  ],
  "theme": "string",
  "overlay": "string",
  "camera": {
    "position": [
      0
    ],
    "target": [
      0
    ]
  }
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/spatial/scenes`.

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
curl -X PATCH "https://crossly.net/api/v1/spatial/scenes/{id}/settings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"groupBy":["string"],"sortBy":["string"],"theme":"string","overlay":"string","camera":{"position":[0],"target":[0]}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/spatial/scenes/{id}/settings', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"groupBy":["string"],"sortBy":["string"],"theme":"string","overlay":"string","camera":{"position":[0],"target":[0]}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/spatial/scenes/{id}/settings",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"groupBy": ["string"], "sortBy": ["string"], "theme": "string", "overlay": "string", "camera": {"position": [0], "target": [0]}},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/spatial/scenes/{id}/settings", strings.NewReader(`{"groupBy":["string"],"sortBy":["string"],"theme":"string","overlay":"string","camera":{"position":[0],"target":[0]}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/spatial/scenes/{id}/settings');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"groupBy":["string"],"sortBy":["string"],"theme":"string","overlay":"string","camera":{"position":[0],"target":[0]}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/spatial/scenes/{id}/settings')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"groupBy":["string"],"sortBy":["string"],"theme":"string","overlay":"string","camera":{"position":[0],"target":[0]}}'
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
    .uri(URI.create("https://crossly.net/api/v1/spatial/scenes/{id}/settings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"groupBy\":[\"string\"],\"sortBy\":[\"string\"],\"theme\":\"string\",\"overlay\":\"string\",\"camera\":{\"position\":[0],\"target\":[0]}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatespatialscenesetting](https://crossly.net/docs/ref-updatespatialscenesetting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
