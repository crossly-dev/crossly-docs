<!-- Synced from https://crossly.net/docs/ref-createworldinteractivedesign.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create an interactive design: name, footprint (s, m, l or f), optional tint and description, an asking price in COSM base units (a string, six decimals) and optional max supply. Inactive until ops approve a submitted version.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldinteractivedesign](https://crossly.net/docs/ref-createworldinteractivedesign)**, the always-current version.

## Create an interactive design: name, footprint (s, m, l or f), optional tint and description, an asking price in COSM base units (a string, six decimals) and optional max supply. Inactive until ops approve a submitted version.

**`POST https://crossly.net/api/v1/world/interactive/designs`** — Create an interactive design: name, footprint (s, m, l or f), optional tint and description, an asking price in COSM base units (a string, six decimals) and optional max supply. Inactive until ops approve a submitted version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `footprint` | string | yes | One of: `f` \| `l` \| `m` \| `s`. |
| `priceBaseUnits` | string | yes | COSM base units as a STRING (bigint, six decimals). |
| `tint` | string | no |  |
| `description` | string | no |  |
| `maxSupply` | number | no |  |
| `source` | string | no |  |

```json
{
  "name": "string",
  "footprint": "f",
  "priceBaseUnits": "string",
  "tint": "string",
  "description": "string",
  "maxSupply": 0,
  "source": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.draftSource` | string | yes |  |
| `data.validation` | object | yes |  |
| `data.validation.ok` | boolean | yes |  |
| `data.validation.errors` | LineMessage[] | yes |  |
| `data.validation.warnings` | LineMessage[] | yes |  |
| `data.validation.stats` | object | yes |  |
| `data.versions` | GetWorldInteractiveDesignResponseDataVersions[] | yes |  |
| `data.versions.source` | string | no |  |
| `data.versions.id` | string | yes |  |
| `data.versions.version` | number | yes |  |
| `data.versions.state` | string | yes |  |
| `data.versions.sha256` | string | yes |  |
| `data.versions.bytes` | number | yes |  |
| `data.versions.report` | object | yes |  |
| `data.versions.submittedAt` | string | yes |  |
| `data.versions.decisionNote` | string | no |  |
| `data.versions.decidedAt` | string | no |  |
| `data.versions.withdrawnAt` | string | no |  |
| `data.versions.withdrawnReason` | string | no |  |
| `data.id` | string | yes |  |
| `data.handle` | string | yes |  |
| `data.name` | string | yes |  |
| `data.description` | string | no |  |
| `data.footprint` | string | yes |  |
| `data.tint` | string | yes |  |
| `data.priceBaseUnits` | string | yes |  |
| `data.maxSupply` | number | no |  |
| `data.model` | string | yes |  |
| `data.decorValue` | string | yes |  |
| `data.cosmeticId` | string | no |  |
| `data.liveVersion` | number | no |  |
| `data.withdrawnReason` | string | no |  |
| `data.archivedAt` | string | no |  |
| `data.draftUpdatedAt` | string | yes |  |
| `data.createdAt` | string | yes |  |

```json
{
  "data": {
    "draftSource": "string",
    "validation": {
      "ok": true,
      "errors": [
        {
          "line": 0,
          "message": "string"
        }
      ],
      "warnings": [
        {
          "line": 0,
          "message": "string"
        }
      ],
      "stats": {
        "bytes": 0,
        "elements": 0,
        "scripts": 0,
        "assets": [
          "string"
        ]
      }
    },
    "versions": [
      {
        "source": "string",
        "id": "string",
        "version": 0,
        "state": "string",
        "sha256": "string",
        "bytes": 0,
        "report": {
          "errors": [
            {}
          ],
          "warnings": [
            {}
          ],
          "stats": {},
          "dryRun": "string"
        },
        "submittedAt": "2024-01-01T00:00:00Z",
        "decisionNote": "string",
        "decidedAt": "2024-01-01T00:00:00Z",
        "withdrawnAt": "2024-01-01T00:00:00Z",
        "withdrawnReason": "string"
      }
    ],
    "id": "string",
    "handle": "string",
    "name": "string",
    "description": "string",
    "footprint": "string",
    "tint": "string",
    "priceBaseUnits": "string",
    "maxSupply": 0,
    "model": "string",
    "decorValue": "string",
    "cosmeticId": "string",
    "liveVersion": 0,
    "withdrawnReason": "string",
    "archivedAt": "2024-01-01T00:00:00Z",
    "draftUpdatedAt": "2024-01-01T00:00:00Z",
    "createdAt": "2024-01-01T00:00:00Z"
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
curl -X POST "https://crossly.net/api/v1/world/interactive/designs" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","footprint":"f","priceBaseUnits":"string","tint":"string","description":"string","maxSupply":0,"source":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/interactive/designs', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","footprint":"f","priceBaseUnits":"string","tint":"string","description":"string","maxSupply":0,"source":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/world/interactive/designs",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "footprint": "f", "priceBaseUnits": "string", "tint": "string", "description": "string", "maxSupply": 0, "source": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/world/interactive/designs", strings.NewReader(`{"name":"string","footprint":"f","priceBaseUnits":"string","tint":"string","description":"string","maxSupply":0,"source":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/interactive/designs');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","footprint":"f","priceBaseUnits":"string","tint":"string","description":"string","maxSupply":0,"source":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/world/interactive/designs')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","footprint":"f","priceBaseUnits":"string","tint":"string","description":"string","maxSupply":0,"source":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/world/interactive/designs"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"footprint\":\"f\",\"priceBaseUnits\":\"string\",\"tint\":\"string\",\"description\":\"string\",\"maxSupply\":0,\"source\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldinteractivedesign](https://crossly.net/docs/ref-createworldinteractivedesign). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
