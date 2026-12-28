<!-- Synced from https://crossly.net/docs/ref-createcreatoritemmodel.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Upload a .glb (base64, 4 MB): validated, measured and stored (quarantined until approved). An over-budget model is refused with every failing number.

> Read this page on crossly.net: **[crossly.net/docs/ref-createcreatoritemmodel](https://crossly.net/docs/ref-createcreatoritemmodel)**, the always-current version.

## Upload a .glb (base64, 4 MB): validated, measured and stored (quarantined until approved). An over-budget model is refused with every failing number.

**`POST https://crossly.net/api/v1/creator/items/models`** — Upload a .glb (base64, 4 MB): validated, measured and stored (quarantined until approved). An over-budget model is refused with every failing number.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `glbBase64` | string | yes |  |
| `name` | string | yes |  |
| `use` | string | no | One of: `wearable` \| `prop`. |

```json
{
  "glbBase64": "string",
  "name": "string",
  "use": "wearable"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.use` | string | yes | One of: `wearable` \| `prop`. |
| `data.sha256` | string | yes |  |
| `data.assetPath` | string | yes |  |
| `data.bytes` | number | yes |  |
| `data.triangles` | number | yes |  |
| `data.status` | string | yes | One of: `draft` \| `approved` \| `rejected` \| `in_review`. |
| `data.reviewNote` | string | no |  |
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
| `data.submittedAt` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "name": "string",
    "use": "wearable",
    "sha256": "string",
    "assetPath": "string",
    "bytes": 0,
    "triangles": 0,
    "status": "draft",
    "reviewNote": "string",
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
    "submittedAt": "string",
    "createdAt": "string",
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
curl -X POST "https://crossly.net/api/v1/creator/items/models" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"glbBase64":"string","name":"string","use":"wearable"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator/items/models', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"glbBase64":"string","name":"string","use":"wearable"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/creator/items/models",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"glbBase64": "string", "name": "string", "use": "wearable"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/creator/items/models", strings.NewReader(`{"glbBase64":"string","name":"string","use":"wearable"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator/items/models');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"glbBase64":"string","name":"string","use":"wearable"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/creator/items/models')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"glbBase64":"string","name":"string","use":"wearable"}'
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
    .uri(URI.create("https://crossly.net/api/v1/creator/items/models"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"glbBase64\":\"string\",\"name\":\"string\",\"use\":\"wearable\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createcreatoritemmodel](https://crossly.net/docs/ref-createcreatoritemmodel). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
