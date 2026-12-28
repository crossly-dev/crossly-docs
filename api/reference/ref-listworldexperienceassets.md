<!-- Synced from https://crossly.net/docs/ref-listworldexperienceassets.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Meshes imported into this experience, newest first: paths, phone LOD, bounds, hull size, budget report, moderation (pending until a reviewed publish uses them) and a URL you can load now.

> Read this page on crossly.net: **[crossly.net/docs/ref-listworldexperienceassets](https://crossly.net/docs/ref-listworldexperienceassets)**, the always-current version.

## Meshes imported into this experience, newest first: paths, phone LOD, bounds, hull size, budget report, moderation (pending until a reviewed publish uses them) and a URL you can load now.

**`GET https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets`** — Meshes imported into this experience, newest first: paths, phone LOD, bounds, hull size, budget report, moderation (pending until a reviewed publish uses them) and a URL you can load now.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |
| `limit` | query | number | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListWorldExperienceAssetsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.sha256` | string | yes |  |
| `data.meshPath` | string | yes |  |
| `data.lodPath` | string | no |  |
| `data.previewUrl` | string | yes | A URL the caller can load now: the plain path once reviewed, else a short-lived signed one. |
| `data.lodPreviewUrl` | string | no |  |
| `data.bytes` | number | yes |  |
| `data.triangles` | number | yes |  |
| `data.lodTriangles` | number | no |  |
| `data.meshSize` | number[] | yes |  |
| `data.hullPoints` | number | yes |  |
| `data.moderation` | string | yes | pending = only you and your team see it until a reviewed publish uses it. One of: `pending` \| `approved`. |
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
| `data.createdAt` | string | yes |  |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "id": "string",
      "name": "string",
      "sha256": "string",
      "meshPath": "string",
      "lodPath": "string",
      "previewUrl": "string",
      "lodPreviewUrl": "string",
      "bytes": 0,
      "triangles": 0,
      "lodTriangles": 0,
      "meshSize": [
        0
      ],
      "hullPoints": 0,
      "moderation": "pending",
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
      "createdAt": "string"
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets', {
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
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listworldexperienceassets](https://crossly.net/docs/ref-listworldexperienceassets). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
