<!-- Synced from https://crossly.net/docs/ref-getcreatoritemtemplate.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Wearable templates: each garment the Crossly avatar wears, its recolourable panels, default colours and measured cost (triangles, draw calls, bones, bytes, phone LOD), plus the per-wearable budget.

> Read this page on crossly.net: **[crossly.net/docs/ref-getcreatoritemtemplate](https://crossly.net/docs/ref-getcreatoritemtemplate)**, the always-current version.

## Wearable templates: each garment the Crossly avatar wears, its recolourable panels, default colours and measured cost (triangles, draw calls, bones, bytes, phone LOD), plus the per-wearable budget.

**`GET https://crossly.net/api/v1/creator/items/templates`** — Wearable templates: each garment the Crossly avatar wears, its recolourable panels, default colours and measured cost (triangles, draw calls, bones, bytes, phone LOD), plus the per-wearable budget.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.templates` | GetCreatorItemTemplateResponseDataTemplates[] | yes |  |
| `data.templates.key` | string | yes |  |
| `data.templates.name` | string | yes |  |
| `data.templates.model` | string | yes |  |
| `data.templates.meshProfile` | string | yes |  |
| `data.templates.slot` | string | yes | One of: `avatar_head` \| `avatar_body` \| `avatar_outer` \| `avatar_legs` \| `avatar_feet` \| `avatar_back`. |
| `data.templates.panels` | string[] | yes | Recolourable panels: the model's material names, in the order the editor lists them. |
| `data.templates.defaults` | object | yes | Default colour per panel (the template's own look). |
| `data.templates.triangles` | number | yes | Measured cost of the full-detail model. |
| `data.templates.drawCalls` | number | yes |  |
| `data.templates.joints` | number | yes |  |
| `data.templates.bytes` | number | yes |  |
| `data.templates.lodTriangles` | number | no | Triangles of the `_lod` copy phones draw, when the model has one. |
| `data.templates.pair` | boolean | no | Footwear is drawn twice (one per foot). |
| `data.budget` | object | yes |  |
| `data.budget.phone` | object | yes |  |
| `data.budget.desktop` | object | yes |  |
| `data.budget.joints` | number | yes | HUMANOID_BONES (22) + a few Spring* bones for dangly parts. |
| `data.budget.bytes` | number | yes | world-kit ASSET_MAX_BYTES.glb. |
| `data.budget.colourways` | number | yes | Colourways one wearable may ship with. |

```json
{
  "data": {
    "templates": [
      {
        "key": "string",
        "name": "string",
        "model": "string",
        "meshProfile": "string",
        "slot": "avatar_head",
        "panels": [
          "string"
        ],
        "defaults": {},
        "triangles": 0,
        "drawCalls": 0,
        "joints": 0,
        "bytes": 0,
        "lodTriangles": 0,
        "pair": true
      }
    ],
    "budget": {
      "phone": {
        "triangles": 0,
        "drawCalls": 0
      },
      "desktop": {
        "triangles": 0,
        "drawCalls": 0
      },
      "joints": 0,
      "bytes": 0,
      "colourways": 0
    }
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
curl -X GET "https://crossly.net/api/v1/creator/items/templates" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator/items/templates', {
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
    "https://crossly.net/api/v1/creator/items/templates",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/creator/items/templates", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator/items/templates');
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

uri = URI('https://crossly.net/api/v1/creator/items/templates')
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
    .uri(URI.create("https://crossly.net/api/v1/creator/items/templates"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getcreatoritemtemplate](https://crossly.net/docs/ref-getcreatoritemtemplate). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
