<!-- Synced from https://crossly.net/docs/ref-createworkflowtest.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Test a workflow (the saved graph, or a draft graph you pass). mode=test runs it for real, using pinned data where a node has it; mode=dry is a safe test: write, destructive and money nodes report what they would do and change nothing. Trigger items: the ones you pass, else pinned, else the last real ones, else the trigger sample.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworkflowtest](https://crossly.net/docs/ref-createworkflowtest)**, the always-current version.

## Test a workflow (the saved graph, or a draft graph you pass). mode=test runs it for real, using pinned data where a node has it; mode=dry is a safe test: write, destructive and money nodes report what they would do and change nothing. Trigger items: the ones you pass, else pinned, else the last real ones, else the trigger sample.

**`POST https://crossly.net/api/v1/workflows/{id}/test`** — Test a workflow (the saved graph, or a draft graph you pass). mode=test runs it for real, using pinned data where a node has it; mode=dry is a safe test: write, destructive and money nodes report what they would do and change nothing. Trigger items: the ones you pass, else pinned, else the last real ones, else the trigger sample.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes | Workflow id. |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `graph` | object | no | A WorkflowGraph: { version: 1, nodes: [{ id, type, name, params, position }], edges: [{ id, source, sourcePort, target, targetPort }], notes?, settings? }. Node types and their params come from GET /v1/workflows/catalog. |
| `mode` | string | no | test (real) or dry (no changes). One of: `test` \| `dry`. Default: `test`. |
| `triggerNodeId` | string | no | Trigger node to start from (default: on.manual, else the first trigger). |
| `startNodeId` | string | no | Start the test at this node. |
| `stopAfterNodeId` | string | no | Stop the test after this node ("test step"). |
| `triggerItems` | CreateWorkflowRunOnRequestItems[] | no | Trigger items { json } to test with. |
| `triggerItems.json` | object | yes |  |

```json
{
  "graph": {},
  "mode": "test",
  "triggerNodeId": "string",
  "startNodeId": "string",
  "stopAfterNodeId": "string",
  "triggerItems": [
    {
      "json": {}
    }
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.runId` | string | yes |  |
| `data.mode` | string | yes | One of: `test` \| `dry`. |
| `data.triggerNodeId` | string | yes |  |
| `data.triggerItemSource` | string | yes | One of: `pinned` \| `empty` \| `given` \| `last_run` \| `sample`. |
| `data.issues` | WorkflowResponseDataIssues[] | yes |  |
| `data.issues.level` | string | yes | One of: `error` \| `warning`. |
| `data.issues.code` | string | yes |  |
| `data.issues.message` | string | yes |  |
| `data.issues.nodeId` | string | no |  |
| `data.issues.edgeId` | string | no |  |
| `data.issues.paramKey` | string | no |  |

```json
{
  "data": {
    "runId": "string",
    "mode": "test",
    "triggerNodeId": "string",
    "triggerItemSource": "pinned",
    "issues": [
      {
        "level": "error",
        "code": "string",
        "message": "string",
        "nodeId": "string",
        "edgeId": "string",
        "paramKey": "string"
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
curl -X POST "https://crossly.net/api/v1/workflows/{id}/test" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"graph":{},"mode":"test","triggerNodeId":"string","startNodeId":"string","stopAfterNodeId":"string","triggerItems":[{"json":{}}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/workflows/{id}/test', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"graph":{},"mode":"test","triggerNodeId":"string","startNodeId":"string","stopAfterNodeId":"string","triggerItems":[{"json":{}}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/workflows/{id}/test",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"graph": {}, "mode": "test", "triggerNodeId": "string", "startNodeId": "string", "stopAfterNodeId": "string", "triggerItems": [{"json": {}}]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/workflows/{id}/test", strings.NewReader(`{"graph":{},"mode":"test","triggerNodeId":"string","startNodeId":"string","stopAfterNodeId":"string","triggerItems":[{"json":{}}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/workflows/{id}/test');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"graph":{},"mode":"test","triggerNodeId":"string","startNodeId":"string","stopAfterNodeId":"string","triggerItems":[{"json":{}}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/workflows/{id}/test')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"graph":{},"mode":"test","triggerNodeId":"string","startNodeId":"string","stopAfterNodeId":"string","triggerItems":[{"json":{}}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/workflows/{id}/test"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"graph\":{},\"mode\":\"test\",\"triggerNodeId\":\"string\",\"startNodeId\":\"string\",\"stopAfterNodeId\":\"string\",\"triggerItems\":[{\"json\":{}}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworkflowtest](https://crossly.net/docs/ref-createworkflowtest). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
