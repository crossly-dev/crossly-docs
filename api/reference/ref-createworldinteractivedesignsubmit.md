<!-- Synced from https://crossly.net/docs/ref-createworldinteractivedesignsubmit.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Freeze the draft as a new version and send it to ops review. Up to 10 a day.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldinteractivedesignsubmit](https://crossly.net/docs/ref-createworldinteractivedesignsubmit)**, the always-current version.

## Freeze the draft as a new version and send it to ops review. Up to 10 a day.

**`POST https://crossly.net/api/v1/world/interactive/designs/{id}/submit`** — Freeze the draft as a new version and send it to ops review. Up to 10 a day.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.version` | object | yes |  |
| `data.version.source` | string | no |  |
| `data.version.id` | string | yes |  |
| `data.version.version` | number | yes |  |
| `data.version.state` | string | yes |  |
| `data.version.sha256` | string | yes |  |
| `data.version.bytes` | number | yes |  |
| `data.version.report` | object | yes |  |
| `data.version.submittedAt` | string | yes |  |
| `data.version.decisionNote` | string | no |  |
| `data.version.decidedAt` | string | no |  |
| `data.version.withdrawnAt` | string | no |  |
| `data.version.withdrawnReason` | string | no |  |
| `data.cosmeticId` | string | yes |  |

```json
{
  "data": {
    "version": {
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
        "stats": {
          "bytes": 0,
          "elements": 0,
          "scripts": 0,
          "assets": [
            "string"
          ]
        },
        "dryRun": "string"
      },
      "submittedAt": "2024-01-01T00:00:00Z",
      "decisionNote": "string",
      "decidedAt": "2024-01-01T00:00:00Z",
      "withdrawnAt": "2024-01-01T00:00:00Z",
      "withdrawnReason": "string"
    },
    "cosmeticId": "string"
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
curl -X POST "https://crossly.net/api/v1/world/interactive/designs/{id}/submit" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/interactive/designs/{id}/submit', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/world/interactive/designs/{id}/submit",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/world/interactive/designs/{id}/submit", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/interactive/designs/{id}/submit');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/world/interactive/designs/{id}/submit')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/world/interactive/designs/{id}/submit"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldinteractivedesignsubmit](https://crossly.net/docs/ref-createworldinteractivedesignsubmit). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
