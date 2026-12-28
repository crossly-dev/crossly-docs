<!-- Synced from https://crossly.net/docs/ref-createtoolboxasset.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Publish an asset (place nodes). Scanned (lint, text, credits, uploads) then reviewed. Free by default; paid needs Pro and a verified identity.

> Read this page on crossly.net: **[crossly.net/docs/ref-createtoolboxasset](https://crossly.net/docs/ref-createtoolboxasset)**, the always-current version.

## Publish an asset (place nodes). Scanned (lint, text, credits, uploads) then reviewed. Free by default; paid needs Pro and a verified identity.

**`POST https://crossly.net/api/v1/toolbox/assets`** — Publish an asset (place nodes). Scanned (lint, text, credits, uploads) then reviewed. Free by default; paid needs Pro and a verified identity.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `kind` | string | yes | One of: `image` \| `model` \| `script` \| `package` \| `sound` \| `animation` \| `plugin`. |
| `name` | string | yes |  |
| `payload` | object | yes |  |
| `payload.nodes` | object[] | yes |  |
| `description` | string | no |  |
| `tags` | string[] | no |  |
| `priceCents` | number | no |  |
| `notes` | string | no |  |
| `thumbnailUrl` | string | no |  |

```json
{
  "kind": "image",
  "name": "string",
  "payload": {
    "nodes": [
      {}
    ]
  },
  "description": "string",
  "tags": [
    "string"
  ],
  "priceCents": 0,
  "notes": "string",
  "thumbnailUrl": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.status` | string | yes |  |
| `data.latestVersion` | object | no |  |
| `data.latestVersion.number` | number | yes |  |
| `data.latestVersion.reviewState` | string | yes |  |
| `data.latestVersion.reviewNote` | string | no |  |
| `data.earningsCents` | number | yes | Author's credited total from creator_ledger (80% of net, after refunds). |
| `data.id` | string | yes |  |
| `data.kind` | string | yes | One of: `image` \| `model` \| `script` \| `package` \| `sound` \| `animation`. |
| `data.name` | string | yes |  |
| `data.description` | string | yes |  |
| `data.tags` | string[] | yes |  |
| `data.priceCents` | number | yes |  |
| `data.author` | object | yes |  |
| `data.author.userId` | string | yes |  |
| `data.author.handle` | string | no |  |
| `data.author.displayName` | string | no |  |
| `data.installs` | number | yes |  |
| `data.rating` | object | yes | 1172 ratings: average stars (null before the first) and how many. |
| `data.rating.average` | number | no |  |
| `data.rating.count` | number | yes |  |
| `data.thumbnailUrl` | string | no |  |
| `data.version` | number | yes | Live version number (0 while the first is in review). |
| `data.updatedAt` | string | yes |  |
| `data.owned` | boolean | yes | May the viewer insert it: free, theirs, or licensed. |

```json
{
  "data": {
    "status": "string",
    "latestVersion": {
      "number": 0,
      "reviewState": "string",
      "reviewNote": "string"
    },
    "earningsCents": 0,
    "id": "string",
    "kind": "image",
    "name": "string",
    "description": "string",
    "tags": [
      "string"
    ],
    "priceCents": 0,
    "author": {
      "userId": "string",
      "handle": "string",
      "displayName": "string"
    },
    "installs": 0,
    "rating": {
      "average": 0,
      "count": 0
    },
    "thumbnailUrl": "string",
    "version": 0,
    "updatedAt": "string",
    "owned": true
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
curl -X POST "https://crossly.net/api/v1/toolbox/assets" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"kind":"image","name":"string","payload":{"nodes":[{}]},"description":"string","tags":["string"],"priceCents":0,"notes":"string","thumbnailUrl":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/toolbox/assets', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"kind":"image","name":"string","payload":{"nodes":[{}]},"description":"string","tags":["string"],"priceCents":0,"notes":"string","thumbnailUrl":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/toolbox/assets",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"kind": "image", "name": "string", "payload": {"nodes": [{}]}, "description": "string", "tags": ["string"], "priceCents": 0, "notes": "string", "thumbnailUrl": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/toolbox/assets", strings.NewReader(`{"kind":"image","name":"string","payload":{"nodes":[{}]},"description":"string","tags":["string"],"priceCents":0,"notes":"string","thumbnailUrl":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/toolbox/assets');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"kind":"image","name":"string","payload":{"nodes":[{}]},"description":"string","tags":["string"],"priceCents":0,"notes":"string","thumbnailUrl":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/toolbox/assets')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"kind":"image","name":"string","payload":{"nodes":[{}]},"description":"string","tags":["string"],"priceCents":0,"notes":"string","thumbnailUrl":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/toolbox/assets"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"kind\":\"image\",\"name\":\"string\",\"payload\":{\"nodes\":[{}]},\"description\":\"string\",\"tags\":[\"string\"],\"priceCents\":0,\"notes\":\"string\",\"thumbnailUrl\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createtoolboxasset](https://crossly.net/docs/ref-createtoolboxasset). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
