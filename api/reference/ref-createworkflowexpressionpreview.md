<!-- Synced from https://crossly.net/docs/ref-createworkflowexpressionpreview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Resolve one param value ("{{ $json.priceCents * 0.9 }}") with the engine's evaluator against an item, the trigger item, earlier nodes' items or a stored run. A bad expression is an answer (ok=false with the message), not an HTTP error. Changes nothing.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworkflowexpressionpreview](https://crossly.net/docs/ref-createworkflowexpressionpreview)**, the always-current version.

## Resolve one param value ("{{ $json.priceCents * 0.9 }}") with the engine's evaluator against an item, the trigger item, earlier nodes' items or a stored run. A bad expression is an answer (ok=false with the message), not an HTTP error. Changes nothing.

**`POST https://crossly.net/api/v1/workflows/expressions/preview`** — Resolve one param value ("{{ $json.priceCents * 0.9 }}") with the engine's evaluator against an item, the trigger item, earlier nodes' items or a stored run. A bad expression is an answer (ok=false with the message), not an HTTP error. Changes nothing.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `value` |  | no | The param value: any JSON; strings may hold {{ }} expressions. |
| `item` | object | no | The item ($json). |
| `trigger` | object | no | The trigger item ($trigger). |
| `nodes` | object | no | Node display name → that node's output items, for $node("Name"). |
| `runId` | string | no | Read $node() items and $trigger from this stored run. |
| `workflowId` | string | no | Use this workflow's vars and timezone. |
| `itemIndex` | integer | no | Index of the item ($itemIndex). |
| `vars` | object | no | Extra $vars. |
| `timezone` | string | no | IANA zone for $now / $today. |

```json
{
  "value": {},
  "item": {},
  "trigger": {},
  "nodes": {},
  "runId": "string",
  "workflowId": "string",
  "itemIndex": 0,
  "vars": {},
  "timezone": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.ok` | boolean | yes |  |
| `data.type` | string | no |  |
| `data.error` | object | no |  |
| `data.error.message` | string | yes |  |
| `data.error.source` | string | no |  |
| `data.error.position` | number | no |  |

```json
{
  "data": {
    "ok": true,
    "type": "string",
    "error": {
      "message": "string",
      "source": "string",
      "position": 0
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
curl -X POST "https://crossly.net/api/v1/workflows/expressions/preview" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"value":{},"item":{},"trigger":{},"nodes":{},"runId":"string","workflowId":"string","itemIndex":0,"vars":{},"timezone":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/workflows/expressions/preview', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"value":{},"item":{},"trigger":{},"nodes":{},"runId":"string","workflowId":"string","itemIndex":0,"vars":{},"timezone":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/workflows/expressions/preview",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"value": {}, "item": {}, "trigger": {}, "nodes": {}, "runId": "string", "workflowId": "string", "itemIndex": 0, "vars": {}, "timezone": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/workflows/expressions/preview", strings.NewReader(`{"value":{},"item":{},"trigger":{},"nodes":{},"runId":"string","workflowId":"string","itemIndex":0,"vars":{},"timezone":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/workflows/expressions/preview');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"value":{},"item":{},"trigger":{},"nodes":{},"runId":"string","workflowId":"string","itemIndex":0,"vars":{},"timezone":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/workflows/expressions/preview')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"value":{},"item":{},"trigger":{},"nodes":{},"runId":"string","workflowId":"string","itemIndex":0,"vars":{},"timezone":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/workflows/expressions/preview"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"value\":{},\"item\":{},\"trigger\":{},\"nodes\":{},\"runId\":\"string\",\"workflowId\":\"string\",\"itemIndex\":0,\"vars\":{},\"timezone\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworkflowexpressionpreview](https://crossly.net/docs/ref-createworkflowexpressionpreview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
