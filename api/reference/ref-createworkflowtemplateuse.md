<!-- Synced from https://crossly.net/docs/ref-createworkflowtemplateuse.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a workflow from a template, filling its setup fields; activate=true activates it when it validates.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworkflowtemplateuse](https://crossly.net/docs/ref-createworkflowtemplateuse)**, the always-current version.

## Create a workflow from a template, filling its setup fields; activate=true activates it when it validates.

**`POST https://crossly.net/api/v1/workflows/templates/{id}/use`** — Create a workflow from a template, filling its setup fields; activate=true activates it when it validates.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes | Template id from GET /v1/workflows/templates. |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `setup` | object | no | Values for the template setup fields, keyed "nodeId.paramKey". |
| `name` | string | no | Name for the new workflow (default: the template name). |
| `activate` | boolean | no | Activate right away when the graph validates. |

```json
{
  "setup": {},
  "name": "string",
  "activate": true
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/workflows`.

```json
{
  "data": {
    "workflow": {
      "id": "string",
      "name": "string",
      "description": "string",
      "active": true,
      "graph": {
        "version": 0,
        "nodes": [
          {}
        ],
        "edges": [
          {}
        ],
        "notes": [
          {}
        ],
        "settings": {}
      },
      "version": 0,
      "templateId": "string",
      "tags": [
        "string"
      ],
      "createdAt": "string",
      "updatedAt": "string",
      "lastRunAt": "string",
      "lastRunStatus": "running",
      "triggerTypes": [
        "string"
      ],
      "nodeTypes": [
        "string"
      ],
      "managedBy": "string"
    },
    "issues": [
      {
        "level": "error",
        "code": "string",
        "message": "string",
        "nodeId": "string",
        "edgeId": "string",
        "paramKey": "string"
      }
    ],
    "activated": true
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
curl -X POST "https://crossly.net/api/v1/workflows/templates/{id}/use" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"setup":{},"name":"string","activate":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/workflows/templates/{id}/use', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"setup":{},"name":"string","activate":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/workflows/templates/{id}/use",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"setup": {}, "name": "string", "activate": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/workflows/templates/{id}/use", strings.NewReader(`{"setup":{},"name":"string","activate":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/workflows/templates/{id}/use');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"setup":{},"name":"string","activate":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/workflows/templates/{id}/use')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"setup":{},"name":"string","activate":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/workflows/templates/{id}/use"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"setup\":{},\"name\":\"string\",\"activate\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworkflowtemplateuse](https://crossly.net/docs/ref-createworkflowtemplateuse). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
