<!-- Synced from https://crossly.net/docs/ref-createworkflowimport.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Import a crossly.workflow export document (or { document, name }) as a new, paused workflow. Integration and workflow references are cleared (they belong to the exporting account) and listed in stripped.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworkflowimport](https://crossly.net/docs/ref-createworkflowimport)**, the always-current version.

## Import a crossly.workflow export document (or { document, name }) as a new, paused workflow. Integration and workflow references are cleared (they belong to the exporting account) and listed in stripped.

**`POST https://crossly.net/api/v1/workflows/import`** — Import a crossly.workflow export document (or { document, name }) as a new, paused workflow. Integration and workflow references are cleared (they belong to the exporting account) and listed in stripped.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `graph` |  | no |  |
| `$schema` | string | no |  |
| `format` | string | no | One of: `crossly.workflow`. |
| `exportVersion` | number | no |  |
| `exportedAt` | string | no |  |
| `name` | string | no |  |
| `description` | string | no |  |
| `tags` | string[] | no |  |
| `templateId` | string | no |  |
| `stripped` | string[] | no |  |
| `document` | object | no |  |
| `document.graph` |  | yes |  |
| `document.$schema` | string | no |  |
| `document.format` | string | no | One of: `crossly.workflow`. |
| `document.exportVersion` | number | no |  |
| `document.exportedAt` | string | no |  |
| `document.name` | string | no |  |
| `document.description` | string | no |  |
| `document.tags` | string[] | no |  |
| `document.templateId` | string | no |  |
| `document.stripped` | string[] | no |  |

```json
{
  "graph": {},
  "$schema": "string",
  "format": "crossly.workflow",
  "exportVersion": 0,
  "exportedAt": "string",
  "name": "string",
  "description": "string",
  "tags": [
    "string"
  ],
  "templateId": "string",
  "stripped": [
    "string"
  ],
  "document": {
    "graph": {},
    "$schema": "string",
    "format": "crossly.workflow",
    "exportVersion": 0,
    "exportedAt": "string",
    "name": "string",
    "description": "string",
    "tags": [
      "string"
    ],
    "templateId": "string",
    "stripped": [
      "string"
    ]
  }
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
| `data.stripped` | string[] | yes | `nodeId.paramKey` paths that were cleared and need refilling. |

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
    "stripped": [
      "string"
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
curl -X POST "https://crossly.net/api/v1/workflows/import" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"graph":{},"$schema":"string","format":"crossly.workflow","exportVersion":0,"exportedAt":"string","name":"string","description":"string","tags":["string"],"templateId":"string","stripped":["string"],"document":{"graph":{},"$schema":"string","format":"crossly.workflow","exportVersion":0,"exportedAt":"string","name":"string","description":"string","tags":["string"],"templateId":"string","stripped":["string"]}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/workflows/import', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"graph":{},"$schema":"string","format":"crossly.workflow","exportVersion":0,"exportedAt":"string","name":"string","description":"string","tags":["string"],"templateId":"string","stripped":["string"],"document":{"graph":{},"$schema":"string","format":"crossly.workflow","exportVersion":0,"exportedAt":"string","name":"string","description":"string","tags":["string"],"templateId":"string","stripped":["string"]}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/workflows/import",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"graph": {}, "$schema": "string", "format": "crossly.workflow", "exportVersion": 0, "exportedAt": "string", "name": "string", "description": "string", "tags": ["string"], "templateId": "string", "stripped": ["string"], "document": {"graph": {}, "$schema": "string", "format": "crossly.workflow", "exportVersion": 0, "exportedAt": "string", "name": "string", "description": "string", "tags": ["string"], "templateId": "string", "stripped": ["string"]}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/workflows/import", strings.NewReader(`{"graph":{},"$schema":"string","format":"crossly.workflow","exportVersion":0,"exportedAt":"string","name":"string","description":"string","tags":["string"],"templateId":"string","stripped":["string"],"document":{"graph":{},"$schema":"string","format":"crossly.workflow","exportVersion":0,"exportedAt":"string","name":"string","description":"string","tags":["string"],"templateId":"string","stripped":["string"]}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/workflows/import');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"graph":{},"$schema":"string","format":"crossly.workflow","exportVersion":0,"exportedAt":"string","name":"string","description":"string","tags":["string"],"templateId":"string","stripped":["string"],"document":{"graph":{},"$schema":"string","format":"crossly.workflow","exportVersion":0,"exportedAt":"string","name":"string","description":"string","tags":["string"],"templateId":"string","stripped":["string"]}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/workflows/import')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"graph":{},"$schema":"string","format":"crossly.workflow","exportVersion":0,"exportedAt":"string","name":"string","description":"string","tags":["string"],"templateId":"string","stripped":["string"],"document":{"graph":{},"$schema":"string","format":"crossly.workflow","exportVersion":0,"exportedAt":"string","name":"string","description":"string","tags":["string"],"templateId":"string","stripped":["string"]}}'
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
    .uri(URI.create("https://crossly.net/api/v1/workflows/import"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"graph\":{},\"$schema\":\"string\",\"format\":\"crossly.workflow\",\"exportVersion\":0,\"exportedAt\":\"string\",\"name\":\"string\",\"description\":\"string\",\"tags\":[\"string\"],\"templateId\":\"string\",\"stripped\":[\"string\"],\"document\":{\"graph\":{},\"$schema\":\"string\",\"format\":\"crossly.workflow\",\"exportVersion\":0,\"exportedAt\":\"string\",\"name\":\"string\",\"description\":\"string\",\"tags\":[\"string\"],\"templateId\":\"string\",\"stripped\":[\"string\"]}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworkflowimport](https://crossly.net/docs/ref-createworkflowimport). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
