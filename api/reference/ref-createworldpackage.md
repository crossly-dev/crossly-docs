<!-- Synced from https://crossly.net/docs/ref-createworldpackage.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a package (v1) from one node (place JSON) or from a node in a place — which then becomes copy v1, auto-updating.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldpackage](https://crossly.net/docs/ref-createworldpackage)**, the always-current version.

## Create a package (v1) from one node (place JSON) or from a node in a place — which then becomes copy v1, auto-updating.

**`POST https://crossly.net/api/v1/worlds/packages`** — Create a package (v1) from one node (place JSON) or from a node in a place — which then becomes copy v1, auto-updating.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `description` | string | no |  |
| `notes` | string | no |  |
| `node` |  | no |  |
| `from` | object | no |  |
| `from.experienceId` | string | yes |  |
| `from.placeId` | string | yes |  |
| `from.nodeId` | string | yes |  |

```json
{
  "name": "string",
  "description": "string",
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
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.description` | string | yes |  |
| `data.latestVersion` | number | yes |  |
| `data.toolboxAssetId` | string | no |  |
| `data.archived` | boolean | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.places` | number | yes | Places (across your experiences) holding at least one copy, as last indexed. |
| `data.versions` | GetWorldPackageResponseDataVersions[] | yes |  |
| `data.versions.number` | number | yes |  |
| `data.versions.notes` | string | yes |  |
| `data.versions.contentHash` | string | yes |  |
| `data.versions.sha256` | string | yes |  |
| `data.versions.bytes` | number | yes |  |
| `data.versions.nodeCount` | number | yes |  |
| `data.versions.hasScripts` | boolean | yes |  |
| `data.versions.createdAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "name": "string",
    "description": "string",
    "latestVersion": 0,
    "toolboxAssetId": "string",
    "archived": true,
    "createdAt": "string",
    "updatedAt": "string",
    "places": 0,
    "versions": [
      {
        "number": 0,
        "notes": "string",
        "contentHash": "string",
        "sha256": "string",
        "bytes": 0,
        "nodeCount": 0,
        "hasScripts": true,
        "createdAt": "string"
      }
    ]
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
curl -X POST "https://crossly.net/api/v1/worlds/packages" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","description":"string","notes":"string","node":{},"from":{"experienceId":"string","placeId":"string","nodeId":"string"}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/packages', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","description":"string","notes":"string","node":{},"from":{"experienceId":"string","placeId":"string","nodeId":"string"}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/worlds/packages",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "description": "string", "notes": "string", "node": {}, "from": {"experienceId": "string", "placeId": "string", "nodeId": "string"}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/worlds/packages", strings.NewReader(`{"name":"string","description":"string","notes":"string","node":{},"from":{"experienceId":"string","placeId":"string","nodeId":"string"}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/packages');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","description":"string","notes":"string","node":{},"from":{"experienceId":"string","placeId":"string","nodeId":"string"}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/packages')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","description":"string","notes":"string","node":{},"from":{"experienceId":"string","placeId":"string","nodeId":"string"}}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/packages"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"description\":\"string\",\"notes\":\"string\",\"node\":{},\"from\":{\"experienceId\":\"string\",\"placeId\":\"string\",\"nodeId\":\"string\"}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldpackage](https://crossly.net/docs/ref-createworldpackage). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
