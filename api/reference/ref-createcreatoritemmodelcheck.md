<!-- Synced from https://crossly.net/docs/ref-createcreatoritemmodelcheck.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The budget report for a .glb (base64), storing nothing: every limit (triangles, draw calls, texture edge per phone/desktop; size, nodes, meshes, images, animations; bones for wearables) with pass/fail, problems and LOD suggestions.

> Read this page on crossly.net: **[crossly.net/docs/ref-createcreatoritemmodelcheck](https://crossly.net/docs/ref-createcreatoritemmodelcheck)**, the always-current version.

## The budget report for a .glb (base64), storing nothing: every limit (triangles, draw calls, texture edge per phone/desktop; size, nodes, meshes, images, animations; bones for wearables) with pass/fail, problems and LOD suggestions.

**`POST https://crossly.net/api/v1/creator/items/models/check`** — The budget report for a .glb (base64), storing nothing: every limit (triangles, draw calls, texture edge per phone/desktop; size, nodes, meshes, images, animations; bones for wearables) with pass/fail, problems and LOD suggestions.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `glbBase64` | string | yes |  |
| `use` | string | no | One of: `wearable` \| `prop`. |

```json
{
  "glbBase64": "string",
  "use": "wearable"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.use` | string | yes | One of: `wearable` \| `prop`. |
| `data.summary` | object | yes |  |
| `data.summary.bytes` | number | yes |  |
| `data.summary.nodes` | number | yes |  |
| `data.summary.meshes` | number | yes |  |
| `data.summary.primitives` | number | yes | Primitives = draw calls. |
| `data.summary.triangles` | number | yes |  |
| `data.summary.images` | number | yes |  |
| `data.summary.maxTextureEdge` | number | yes | Largest embedded image edge (PNG/JPEG headers), 0 when none could be read. |
| `data.summary.animations` | number | yes |  |
| `data.summary.heavyMeshes` | number | yes | Meshes above LOD_TRIANGLE_THRESHOLD. |
| `data.summary.externalUris` | number | yes | Anything outside the file (a URI) — refused by intake; reported here too. |
| `data.meshes` | ListCreatorItemModelsItemReportMeshes[] | yes | Per-mesh triangles, heaviest first (top 10). |
| `data.meshes.name` | string | yes |  |
| `data.meshes.triangles` | number | yes |  |
| `data.joints` | number | yes |  |
| `data.lines` | ListCreatorItemModelsItemReportLines[] | yes |  |
| `data.lines.key` | string | yes |  |
| `data.lines.label` | string | yes |  |
| `data.lines.tier` | string | yes | 'any' = a per-file limit that applies everywhere. One of: `desktop` \| `any` \| `phone`. |
| `data.lines.value` | number | yes |  |
| `data.lines.limit` | number | yes |  |
| `data.lines.pass` | boolean | yes |  |
| `data.lines.unit` | string | yes | One of: `count` \| `bytes` \| `triangles` \| `draw calls` \| `px` \| `bones`. |
| `data.problems` | string[] | yes | Hard problems that are not a number against a limit (external URIs, rig). |
| `data.suggestions` | ListCreatorItemModelsItemReportSuggestions[] | yes |  |
| `data.suggestions.kind` | string | yes | 'auto' = publish does it for you; 'action' = you must change the file. One of: `action` \| `auto`. |
| `data.suggestions.message` | string | yes |  |
| `data.ok` | boolean | yes | Fits phone AND desktop and has no problems: can be submitted. |
| `data.fitsPhone` | boolean | yes |  |
| `data.fitsDesktop` | boolean | yes |  |

```json
{
  "data": {
    "use": "wearable",
    "summary": {
      "bytes": 0,
      "nodes": 0,
      "meshes": 0,
      "primitives": 0,
      "triangles": 0,
      "images": 0,
      "maxTextureEdge": 0,
      "animations": 0,
      "heavyMeshes": 0,
      "externalUris": 0
    },
    "meshes": [
      {
        "name": "string",
        "triangles": 0
      }
    ],
    "joints": 0,
    "lines": [
      {
        "key": "string",
        "label": "string",
        "tier": "desktop",
        "value": 0,
        "limit": 0,
        "pass": true,
        "unit": "count"
      }
    ],
    "problems": [
      "string"
    ],
    "suggestions": [
      {
        "kind": "action",
        "message": "string"
      }
    ],
    "ok": true,
    "fitsPhone": true,
    "fitsDesktop": true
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
curl -X POST "https://crossly.net/api/v1/creator/items/models/check" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"glbBase64":"string","use":"wearable"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator/items/models/check', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"glbBase64":"string","use":"wearable"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/creator/items/models/check",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"glbBase64": "string", "use": "wearable"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/creator/items/models/check", strings.NewReader(`{"glbBase64":"string","use":"wearable"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator/items/models/check');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"glbBase64":"string","use":"wearable"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/creator/items/models/check')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"glbBase64":"string","use":"wearable"}'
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
    .uri(URI.create("https://crossly.net/api/v1/creator/items/models/check"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"glbBase64\":\"string\",\"use\":\"wearable\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createcreatoritemmodelcheck](https://crossly.net/docs/ref-createcreatoritemmodelcheck). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
