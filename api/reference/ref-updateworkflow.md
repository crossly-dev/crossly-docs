<!-- Synced from https://crossly.net/docs/ref-updateworkflow.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Save a workflow. Pass the version you edited: a save over a newer version is 409 version_conflict (re-read and merge). Saving an active workflow validates it like activation does (422 with issues).

> Read this page on crossly.net: **[crossly.net/docs/ref-updateworkflow](https://crossly.net/docs/ref-updateworkflow)**, the always-current version.

## Save a workflow. Pass the version you edited: a save over a newer version is 409 version_conflict (re-read and merge). Saving an active workflow validates it like activation does (422 with issues).

**`PUT https://crossly.net/api/v1/workflows/{id}`** — Save a workflow. Pass the version you edited: a save over a newer version is 409 version_conflict (re-read and merge). Saving an active workflow validates it like activation does (422 with issues).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes | Workflow id. |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `version` | integer | yes | The version you read (WorkflowRecord.version). |
| `name` | string | no | New name. |
| `description` | string | no | New description. |
| `tags` | string[] | no | Replaces the tags. |
| `graph` | object | no | A WorkflowGraph: { version: 1, nodes: [{ id, type, name, params, position }], edges: [{ id, source, sourcePort, target, targetPort }], notes?, settings? }. Node types and their params come from GET /v1/workflows/catalog. |

```json
{
  "version": 0,
  "name": "string",
  "description": "string",
  "tags": [
    "string"
  ],
  "graph": {}
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.workflow` | object | yes |  |
| `data.workflow.id` | string | yes |  |
| `data.workflow.name` | string | yes |  |
| `data.workflow.description` | string | no |  |
| `data.workflow.active` | boolean | yes |  |
| `data.workflow.graph` | object | yes |  |
| `data.workflow.version` | number | yes | Bumps on every save; a save names the version it edited (optimistic concurrency). |
| `data.workflow.templateId` | string | no | Template the workflow was created from, for "update available" and analytics. |
| `data.workflow.tags` | string[] | yes |  |
| `data.workflow.createdAt` | string | yes |  |
| `data.workflow.updatedAt` | string | yes |  |
| `data.workflow.lastRunAt` | string | no |  |
| `data.workflow.lastRunStatus` | string | no | One of: `running` \| `cancelled` \| `failed` \| `queued` \| `waiting` \| `succeeded`. |
| `data.workflow.triggerTypes` | string[] | yes | Derived for list views: the trigger types and the node types in order. |
| `data.workflow.nodeTypes` | string[] | yes |  |
| `data.workflow.managedBy` | string | no | The surface that owns the graph ('offer-rules': an Inbox › Offers › Rules rule set compiles it). The canvas shows a managed workflow read-only and the api refuses graph saves to it; absent or null = drawn by the seller. |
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
curl -X PUT "https://crossly.net/api/v1/workflows/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"version":0,"name":"string","description":"string","tags":["string"],"graph":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/workflows/{id}', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"version":0,"name":"string","description":"string","tags":["string"],"graph":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/workflows/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"version": 0, "name": "string", "description": "string", "tags": ["string"], "graph": {}},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/workflows/{id}", strings.NewReader(`{"version":0,"name":"string","description":"string","tags":["string"],"graph":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/workflows/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"version":0,"name":"string","description":"string","tags":["string"],"graph":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/workflows/{id}')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"version":0,"name":"string","description":"string","tags":["string"],"graph":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/workflows/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"version\":0,\"name\":\"string\",\"description\":\"string\",\"tags\":[\"string\"],\"graph\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateworkflow](https://crossly.net/docs/ref-updateworkflow). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
