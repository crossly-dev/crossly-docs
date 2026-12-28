<!-- Synced from https://crossly.net/docs/ref-createworldexperienceassetmeshcheck.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Check a .glb (base64) for import without storing it: the budget report per device, plain-English errors with a fix list, whether a phone LOD will be made, mesh bounds and hull points.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldexperienceassetmeshcheck](https://crossly.net/docs/ref-createworldexperienceassetmeshcheck)**, the always-current version.

## Check a .glb (base64) for import without storing it: the budget report per device, plain-English errors with a fix list, whether a phone LOD will be made, mesh bounds and hull points.

**`POST https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets/meshes/check`** — Check a .glb (base64) for import without storing it: the budget report per device, plain-English errors with a fix list, whether a phone LOD will be made, mesh bounds and hull points.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `glbBase64` | string | yes |  |

```json
{
  "glbBase64": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.report` | object | yes |  |
| `data.report.use` | string | yes | One of: `wearable` \| `prop`. |
| `data.report.summary` | object | yes |  |
| `data.report.meshes` | ListCreatorItemModelsItemReportMeshes[] | yes | Per-mesh triangles, heaviest first (top 10). |
| `data.report.joints` | number | yes |  |
| `data.report.lines` | ListCreatorItemModelsItemReportLines[] | yes |  |
| `data.report.problems` | string[] | yes | Hard problems that are not a number against a limit (external URIs, rig). |
| `data.report.suggestions` | ListCreatorItemModelsItemReportSuggestions[] | yes |  |
| `data.report.ok` | boolean | yes | Fits phone AND desktop and has no problems: can be submitted. |
| `data.report.fitsPhone` | boolean | yes |  |
| `data.report.fitsDesktop` | boolean | yes |  |
| `data.ok` | boolean | yes |  |
| `data.errors` | string[] | yes |  |
| `data.fixes` | string[] | yes |  |
| `data.makesLod` | boolean | yes |  |
| `data.meshSize` | number[] | no |  |
| `data.hullPoints` | number | yes |  |

```json
{
  "data": {
    "report": {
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
    },
    "ok": true,
    "errors": [
      "string"
    ],
    "fixes": [
      "string"
    ],
    "makesLod": true,
    "meshSize": [
      0
    ],
    "hullPoints": 0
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
curl -X POST "https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets/meshes/check" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"glbBase64":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets/meshes/check', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"glbBase64":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets/meshes/check",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"glbBase64": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets/meshes/check", strings.NewReader(`{"glbBase64":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets/meshes/check');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"glbBase64":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets/meshes/check')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"glbBase64":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets/meshes/check"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"glbBase64\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldexperienceassetmeshcheck](https://crossly.net/docs/ref-createworldexperienceassetmeshcheck). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
