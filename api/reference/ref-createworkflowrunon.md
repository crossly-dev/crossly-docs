<!-- Synced from https://crossly.net/docs/ref-createworkflowrunon.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# "Run workflow on…": the same as POST /v1/workflows/{id}/run with the workflow named in the body.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworkflowrunon](https://crossly.net/docs/ref-createworkflowrunon)**, the always-current version.

## "Run workflow on…": the same as POST /v1/workflows/{id}/run with the workflow named in the body.

**`POST https://crossly.net/api/v1/workflows/run-on`** — "Run workflow on…": the same as POST /v1/workflows/{id}/run with the workflow named in the body.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `workflowId` | string | yes | The workflow to run. |
| `items` | CreateWorkflowRunOnRequestItems[] | no | Trigger items `{ json }` to run with (one run, these items). |
| `items.json` | object | yes |  |
| `listingIds` | string[] | no | Run once with one item per listing. |
| `orderIds` | string[] | no | Run once with one item per order. |
| `inventoryItemIds` | string[] | no | Run once with one item per inventory item. |
| `triggerNodeId` | string | no | The trigger node to start from when the workflow has several. |

```json
{
  "workflowId": "string",
  "items": [
    {
      "json": {}
    }
  ],
  "listingIds": [
    "string"
  ],
  "orderIds": [
    "string"
  ],
  "inventoryItemIds": [
    "string"
  ],
  "triggerNodeId": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.runId` | string | yes |  |
| `data.triggerNodeId` | string | yes |  |
| `data.itemCount` | number | yes |  |
| `data.workflowId` | string | yes |  |

```json
{
  "data": {
    "runId": "string",
    "triggerNodeId": "string",
    "itemCount": 0,
    "workflowId": "string"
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
curl -X POST "https://crossly.net/api/v1/workflows/run-on" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"workflowId":"string","items":[{"json":{}}],"listingIds":["string"],"orderIds":["string"],"inventoryItemIds":["string"],"triggerNodeId":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/workflows/run-on', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"workflowId":"string","items":[{"json":{}}],"listingIds":["string"],"orderIds":["string"],"inventoryItemIds":["string"],"triggerNodeId":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/workflows/run-on",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"workflowId": "string", "items": [{"json": {}}], "listingIds": ["string"], "orderIds": ["string"], "inventoryItemIds": ["string"], "triggerNodeId": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/workflows/run-on", strings.NewReader(`{"workflowId":"string","items":[{"json":{}}],"listingIds":["string"],"orderIds":["string"],"inventoryItemIds":["string"],"triggerNodeId":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/workflows/run-on');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"workflowId":"string","items":[{"json":{}}],"listingIds":["string"],"orderIds":["string"],"inventoryItemIds":["string"],"triggerNodeId":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/workflows/run-on')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"workflowId":"string","items":[{"json":{}}],"listingIds":["string"],"orderIds":["string"],"inventoryItemIds":["string"],"triggerNodeId":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/workflows/run-on"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"workflowId\":\"string\",\"items\":[{\"json\":{}}],\"listingIds\":[\"string\"],\"orderIds\":[\"string\"],\"inventoryItemIds\":[\"string\"],\"triggerNodeId\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworkflowrunon](https://crossly.net/docs/ref-createworkflowrunon). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
