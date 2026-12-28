<!-- Synced from https://crossly.net/docs/ref-createworldpackageversion.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Publish a new version; every auto-updating, unmodified copy in your places is updated through its co-editing session. Returns what happened per place.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldpackageversion](https://crossly.net/docs/ref-createworldpackageversion)**, the always-current version.

## Publish a new version; every auto-updating, unmodified copy in your places is updated through its co-editing session. Returns what happened per place.

**`POST https://crossly.net/api/v1/worlds/packages/{packageId}/versions`** — Publish a new version; every auto-updating, unmodified copy in your places is updated through its co-editing session. Returns what happened per place.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `packageId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `notes` | string | no |  |
| `node` |  | no |  |
| `from` | object | no |  |
| `from.experienceId` | string | yes |  |
| `from.placeId` | string | yes |  |
| `from.nodeId` | string | yes |  |

```json
{
  "notes": "string",
  "node": {},
  "from": {
    "experienceId": "string",
    "placeId": "string",
    "nodeId": "string"
  }
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.package` | object | yes |  |
| `data.package.id` | string | yes |  |
| `data.package.name` | string | yes |  |
| `data.package.description` | string | yes |  |
| `data.package.latestVersion` | number | yes |  |
| `data.package.toolboxAssetId` | string | no |  |
| `data.package.archived` | boolean | yes |  |
| `data.package.createdAt` | string | yes |  |
| `data.package.updatedAt` | string | yes |  |
| `data.package.places` | number | yes | Places (across your experiences) holding at least one copy, as last indexed. |
| `data.version` | object | yes |  |
| `data.version.number` | number | yes |  |
| `data.version.notes` | string | yes |  |
| `data.version.contentHash` | string | yes |  |
| `data.version.sha256` | string | yes |  |
| `data.version.bytes` | number | yes |  |
| `data.version.nodeCount` | number | yes |  |
| `data.version.hasScripts` | boolean | yes |  |
| `data.version.createdAt` | string | yes |  |
| `data.propagation` | CreateWorldPackageVersionResponseDataPropagation[] | yes | One entry per place that holds copies: what the auto-update did there. |
| `data.propagation.placeId` | string | yes |  |
| `data.propagation.experienceId` | string | yes |  |
| `data.propagation.updated` | number | yes |  |
| `data.propagation.skippedModified` | number | yes | Auto-updating copies left alone because they were edited in the place. |
| `data.propagation.pinned` | number | yes | Copies with auto-update off: they show "update available". |
| `data.propagation.error` | string | no |  |
| `data.unchanged` | boolean | yes | The new version had the same content as the latest: nothing was published. |

```json
{
  "data": {
    "package": {
      "id": "string",
      "name": "string",
      "description": "string",
      "latestVersion": 0,
      "toolboxAssetId": "string",
      "archived": true,
      "createdAt": "string",
      "updatedAt": "string",
      "places": 0
    },
    "version": {
      "number": 0,
      "notes": "string",
      "contentHash": "string",
      "sha256": "string",
      "bytes": 0,
      "nodeCount": 0,
      "hasScripts": true,
      "createdAt": "string"
    },
    "propagation": [
      {
        "placeId": "string",
        "experienceId": "string",
        "updated": 0,
        "skippedModified": 0,
        "pinned": 0,
        "error": "string"
      }
    ],
    "unchanged": true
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
curl -X POST "https://crossly.net/api/v1/worlds/packages/{packageId}/versions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"notes":"string","node":{},"from":{"experienceId":"string","placeId":"string","nodeId":"string"}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/packages/{packageId}/versions', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"notes":"string","node":{},"from":{"experienceId":"string","placeId":"string","nodeId":"string"}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/worlds/packages/{packageId}/versions",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"notes": "string", "node": {}, "from": {"experienceId": "string", "placeId": "string", "nodeId": "string"}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/worlds/packages/{packageId}/versions", strings.NewReader(`{"notes":"string","node":{},"from":{"experienceId":"string","placeId":"string","nodeId":"string"}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/packages/{packageId}/versions');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"notes":"string","node":{},"from":{"experienceId":"string","placeId":"string","nodeId":"string"}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/packages/{packageId}/versions')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"notes":"string","node":{},"from":{"experienceId":"string","placeId":"string","nodeId":"string"}}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/packages/{packageId}/versions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"notes\":\"string\",\"node\":{},\"from\":{\"experienceId\":\"string\",\"placeId\":\"string\",\"nodeId\":\"string\"}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldpackageversion](https://crossly.net/docs/ref-createworldpackageversion). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
