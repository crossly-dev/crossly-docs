<!-- Synced from https://crossly.net/docs/ref-createworkflow.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a workflow: from blank ({ name, graph? }), from a template ({ from: "template", templateId, setup?, activate? }) or from an export document ({ from: "import", document }). New workflows start paused; activate one with POST /v1/workflows/{id}/activate. Returns the workflow and its validation issues.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworkflow](https://crossly.net/docs/ref-createworkflow)**, the always-current version.

## Create a workflow: from blank ({ name, graph? }), from a template ({ from: "template", templateId, setup?, activate? }) or from an export document ({ from: "import", document }). New workflows start paused; activate one with POST /v1/workflows/{id}/activate. Returns the workflow and its validation issues.

**`POST https://crossly.net/api/v1/workflows`** — Create a workflow: from blank ({ name, graph? }), from a template ({ from: "template", templateId, setup?, activate? }) or from an export document ({ from: "import", document }). New workflows start paused; activate one with POST /v1/workflows/{id}/activate. Returns the workflow and its validation issues.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `from` | string | no | Where the graph comes from. Default blank. One of: `blank` \| `template` \| `import`. |
| `name` | string | no | Workflow name. |
| `description` | string | no | Free-text description. |
| `tags` | string[] | no | Tags for filtering. |
| `graph` | object | no | A WorkflowGraph: { version: 1, nodes: [{ id, type, name, params, position }], edges: [{ id, source, sourcePort, target, targetPort }], notes?, settings? }. Node types and their params come from GET /v1/workflows/catalog. |
| `timezone` | string | no | from=blank: an IANA zone (America/New_York) for schedules, unless the graph names one. Default UTC. |
| `templateId` | string | no | from=template: the template id (GET /v1/workflows/templates). from=blank: optional, recorded as the template the graph was built from. |
| `setup` | object | no | from=template: values for the template setup fields, keyed "nodeId.paramKey". |
| `activate` | boolean | no | from=template: activate right away when the graph validates. |
| `document` | object | no | from=import: a crossly.workflow export document. |

```json
{
  "from": "blank",
  "name": "string",
  "description": "string",
  "tags": [
    "string"
  ],
  "graph": {},
  "timezone": "string",
  "templateId": "string",
  "setup": {},
  "activate": true,
  "document": {}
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
| `data.activated` | boolean | yes |  |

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
curl -X POST "https://crossly.net/api/v1/workflows" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"from":"blank","name":"string","description":"string","tags":["string"],"graph":{},"timezone":"string","templateId":"string","setup":{},"activate":true,"document":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/workflows', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"from":"blank","name":"string","description":"string","tags":["string"],"graph":{},"timezone":"string","templateId":"string","setup":{},"activate":true,"document":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/workflows",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"from": "blank", "name": "string", "description": "string", "tags": ["string"], "graph": {}, "timezone": "string", "templateId": "string", "setup": {}, "activate": True, "document": {}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/workflows", strings.NewReader(`{"from":"blank","name":"string","description":"string","tags":["string"],"graph":{},"timezone":"string","templateId":"string","setup":{},"activate":true,"document":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/workflows');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"from":"blank","name":"string","description":"string","tags":["string"],"graph":{},"timezone":"string","templateId":"string","setup":{},"activate":true,"document":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/workflows')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"from":"blank","name":"string","description":"string","tags":["string"],"graph":{},"timezone":"string","templateId":"string","setup":{},"activate":true,"document":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/workflows"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"from\":\"blank\",\"name\":\"string\",\"description\":\"string\",\"tags\":[\"string\"],\"graph\":{},\"timezone\":\"string\",\"templateId\":\"string\",\"setup\":{},\"activate\":true,\"document\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworkflow](https://crossly.net/docs/ref-createworkflow). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
