<!-- Synced from https://crossly.net/docs/ref-getworkflow.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Get one workflow with its full graph and current version.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworkflow](https://crossly.net/docs/ref-getworkflow)**, the always-current version.

## Get one workflow with its full graph and current version.

**`GET https://crossly.net/api/v1/workflows/{id}`** — Get one workflow with its full graph and current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes | Workflow id. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.description` | string | no |  |
| `data.active` | boolean | yes |  |
| `data.graph` | object | yes |  |
| `data.graph.version` | number | yes |  |
| `data.graph.nodes` | GetWorkflowExportResponseGraphNodes[] | yes |  |
| `data.graph.edges` | GetWorkflowExportResponseGraphEdges[] | yes |  |
| `data.graph.notes` | GetWorkflowExportResponseGraphNotes[] | no | Canvas-only sticky notes. |
| `data.graph.settings` | object | no |  |
| `data.version` | number | yes | Bumps on every save; a save names the version it edited (optimistic concurrency). |
| `data.templateId` | string | no | Template the workflow was created from, for "update available" and analytics. |
| `data.tags` | string[] | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.lastRunAt` | string | no |  |
| `data.lastRunStatus` | string | no | One of: `running` \| `cancelled` \| `failed` \| `queued` \| `waiting` \| `succeeded`. |
| `data.triggerTypes` | string[] | yes | Derived for list views: the trigger types and the node types in order. |
| `data.nodeTypes` | string[] | yes |  |
| `data.managedBy` | string | no | The surface that owns the graph ('offer-rules': an Inbox › Offers › Rules rule set compiles it). The canvas shows a managed workflow read-only and the api refuses graph saves to it; absent or null = drawn by the seller. |

```json
{
  "data": {
    "id": "string",
    "name": "string",
    "description": "string",
    "active": true,
    "graph": {
      "version": 0,
      "nodes": [
        {
          "id": "string",
          "type": "string",
          "name": "string",
          "params": {},
          "position": {},
          "disabled": true,
          "notes": "string",
          "retry": {},
          "timeoutMs": 0,
          "onError": "continue",
          "executeOnce": true,
          "pinnedData": [
            {}
          ]
        }
      ],
      "edges": [
        {
          "id": "string",
          "source": "string",
          "sourcePort": "string",
          "target": "string",
          "targetPort": "string"
        }
      ],
      "notes": [
        {
          "id": "string",
          "text": "string",
          "position": {},
          "size": {},
          "color": "yellow"
        }
      ],
      "settings": {
        "timezone": "string",
        "onError": "continue",
        "errorWorkflowId": "string",
        "maxConcurrentRuns": 0,
        "vars": {},
        "saveSuccessData": true,
        "notifyOnFailure": true,
        "legacy": {
          "ref": "string",
          "fingerprint": "string",
          "runCount": 0,
          "convertedAt": "string"
        }
      }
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
curl -X GET "https://crossly.net/api/v1/workflows/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/workflows/{id}', {
  method: 'GET',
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
    "GET",
    "https://crossly.net/api/v1/workflows/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/workflows/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/workflows/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'GET');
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

uri = URI('https://crossly.net/api/v1/workflows/{id}')
req = Net::HTTP::Get.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/workflows/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworkflow](https://crossly.net/docs/ref-getworkflow). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
