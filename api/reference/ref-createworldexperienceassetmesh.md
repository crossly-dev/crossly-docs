<!-- Synced from https://crossly.net/docs/ref-createworldexperienceassetmesh.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Import a .glb (base64) as a MeshPart: safety parse + budgets, stored on the Crossly CDN, a phone LOD over 5k triangles, collision Box or convex Hull. Returns the asset and the MeshPart node; with placeId it is inserted into that place through its co-editing session.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldexperienceassetmesh](https://crossly.net/docs/ref-createworldexperienceassetmesh)**, the always-current version.

## Import a .glb (base64) as a MeshPart: safety parse + budgets, stored on the Crossly CDN, a phone LOD over 5k triangles, collision Box or convex Hull. Returns the asset and the MeshPart node; with placeId it is inserted into that place through its co-editing session.

**`POST https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets/meshes`** — Import a .glb (base64) as a MeshPart: safety parse + budgets, stored on the Crossly CDN, a phone LOD over 5k triangles, collision Box or convex Hull. Returns the asset and the MeshPart node; with placeId it is inserted into that place through its co-editing session.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `glbBase64` | string | yes |  |
| `name` | string | no |  |
| `fileName` | string | no |  |
| `collision` | string | no | One of: `Box` \| `Hull`. |
| `placeId` | string | no | Insert into this place server-side (through its co-editing session). |
| `parentId` | string | no | Parent node id in that place (default Workspace). |
| `position` | number[] | no |  |

```json
{
  "glbBase64": "string",
  "name": "string",
  "fileName": "string",
  "collision": "Box",
  "placeId": "string",
  "parentId": "string",
  "position": [
    0
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.asset` | object | yes |  |
| `data.asset.id` | string | yes |  |
| `data.asset.name` | string | yes |  |
| `data.asset.sha256` | string | yes |  |
| `data.asset.meshPath` | string | yes |  |
| `data.asset.lodPath` | string | no |  |
| `data.asset.previewUrl` | string | yes | A URL the caller can load now: the plain path once reviewed, else a short-lived signed one. |
| `data.asset.lodPreviewUrl` | string | no |  |
| `data.asset.bytes` | number | yes |  |
| `data.asset.triangles` | number | yes |  |
| `data.asset.lodTriangles` | number | no |  |
| `data.asset.meshSize` | number[] | yes |  |
| `data.asset.hullPoints` | number | yes |  |
| `data.asset.moderation` | string | yes | pending = only you and your team see it until a reviewed publish uses it. One of: `pending` \| `approved`. |
| `data.asset.report` | object | yes |  |
| `data.asset.createdAt` | string | yes |  |
| `data.node` | object | yes |  |
| `data.node.class` | string | yes |  |
| `data.node.name` | string | no |  |
| `data.node.props` | object | no |  |
| `data.node.attributes` | object | no |  |
| `data.node.tags` | string[] | no |  |
| `data.node.children` | object[] | no |  |
| `data.check` | object | yes |  |
| `data.check.report` | object | yes |  |
| `data.check.ok` | boolean | yes |  |
| `data.check.errors` | string[] | yes |  |
| `data.check.fixes` | string[] | yes |  |
| `data.check.makesLod` | boolean | yes |  |
| `data.check.meshSize` | number[] | no |  |
| `data.check.hullPoints` | number | yes |  |
| `data.inserted` | object | no |  |
| `data.inserted.seq` | number | yes |  |
| `data.inserted.rootIds` | string[] | yes |  |

```json
{
  "data": {
    "asset": {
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
          {}
        ],
        "joints": 0,
        "lines": [
          {}
        ],
        "problems": [
          "string"
        ],
        "suggestions": [
          {}
        ],
        "ok": true,
        "fitsPhone": true,
        "fitsDesktop": true
      },
      "createdAt": "string"
    },
    "node": {
      "class": "string",
      "name": "string",
      "props": {},
      "attributes": {},
      "tags": [
        "string"
      ],
      "children": [
        {}
      ]
    },
    "check": {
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
          {}
        ],
        "joints": 0,
        "lines": [
          {}
        ],
        "problems": [
          "string"
        ],
        "suggestions": [
          {}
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
    },
    "inserted": {
      "seq": 0,
      "rootIds": [
        "string"
      ]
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
curl -X POST "https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets/meshes" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"glbBase64":"string","name":"string","fileName":"string","collision":"Box","placeId":"string","parentId":"string","position":[0]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets/meshes', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"glbBase64":"string","name":"string","fileName":"string","collision":"Box","placeId":"string","parentId":"string","position":[0]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets/meshes",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"glbBase64": "string", "name": "string", "fileName": "string", "collision": "Box", "placeId": "string", "parentId": "string", "position": [0]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets/meshes", strings.NewReader(`{"glbBase64":"string","name":"string","fileName":"string","collision":"Box","placeId":"string","parentId":"string","position":[0]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets/meshes');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"glbBase64":"string","name":"string","fileName":"string","collision":"Box","placeId":"string","parentId":"string","position":[0]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets/meshes')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"glbBase64":"string","name":"string","fileName":"string","collision":"Box","placeId":"string","parentId":"string","position":[0]}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/assets/meshes"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"glbBase64\":\"string\",\"name\":\"string\",\"fileName\":\"string\",\"collision\":\"Box\",\"placeId\":\"string\",\"parentId\":\"string\",\"position\":[0]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldexperienceassetmesh](https://crossly.net/docs/ref-createworldexperienceassetmesh). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
