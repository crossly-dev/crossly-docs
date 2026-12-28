<!-- Synced from https://crossly.net/docs/ref-getworkflowrun.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One run: its summary, the graph version it ran, and every node execution (status, item counts per port, timing, errors). Item data per node: GET …/nodes/{nodeId}.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworkflowrun](https://crossly.net/docs/ref-getworkflowrun)**, the always-current version.

## One run: its summary, the graph version it ran, and every node execution (status, item counts per port, timing, errors). Item data per node: GET …/nodes/{nodeId}.

**`GET https://crossly.net/api/v1/workflow-runs/{runId}`** — One run: its summary, the graph version it ran, and every node execution (status, item counts per port, timing, errors). Item data per node: GET …/nodes/{nodeId}.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `runId` | path | string | yes | Workflow run id. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.run` | object | yes |  |
| `data.run.id` | string | yes |  |
| `data.run.workflowId` | string | yes |  |
| `data.run.status` | string | yes | One of: `running` \| `cancelled` \| `failed` \| `queued` \| `waiting` \| `succeeded`. |
| `data.run.mode` | string | yes | One of: `live` \| `test` \| `dry`. |
| `data.run.triggerNodeId` | string | yes |  |
| `data.run.triggerType` | string | yes |  |
| `data.run.startedAt` | string | yes |  |
| `data.run.finishedAt` | string | no |  |
| `data.run.error` | string | no |  |
| `data.run.nodes` | object | yes | nodeId → status + item counts per output port, for the canvas overlay. |
| `data.run.workflowName` | string | no |  |
| `data.run.workflowVersion` | number | yes |  |
| `data.run.queuedAt` | string | yes |  |
| `data.run.resumeAt` | string | no |  |
| `data.run.errorNodeId` | string | no |  |
| `data.run.stopAfterNodeId` | string | no |  |
| `data.run.parentRunId` | string | no |  |
| `data.run.retryOfRunId` | string | no |  |
| `data.run.triggerItems` | ListWorkflowApprovalsItemItems[] | yes |  |
| `data.graph` | object | no | The graph this run executed (its workflow_versions row), for the read-only execution canvas. |
| `data.graph.version` | number | yes |  |
| `data.graph.nodes` | GetWorkflowExportResponseGraphNodes[] | yes |  |
| `data.graph.edges` | GetWorkflowExportResponseGraphEdges[] | yes |  |
| `data.graph.notes` | GetWorkflowExportResponseGraphNotes[] | no | Canvas-only sticky notes. |
| `data.graph.settings` | object | no |  |
| `data.nodeRuns` | GetWorkflowRunResponseDataNodeRuns[] | yes |  |
| `data.nodeRuns.error` | object | no |  |
| `data.nodeRuns.status` | string | yes | One of: `skipped` \| `running` \| `failed` \| `pinned` \| `waiting` \| `succeeded` \| `dry`. |
| `data.nodeRuns.startedAt` | string | yes |  |
| `data.nodeRuns.finishedAt` | string | no |  |
| `data.nodeRuns.nodeId` | string | yes |  |
| `data.nodeRuns.attempt` | number | yes |  |
| `data.nodeRuns.truncated` | boolean | no |  |
| `data.nodeRuns.id` | string | yes |  |
| `data.nodeRuns.seq` | number | yes |  |
| `data.nodeRuns.nodeType` | string | yes |  |
| `data.nodeRuns.inputCount` | number | yes |  |
| `data.nodeRuns.outputCounts` | object | yes |  |
| `data.nodeRuns.durationMs` | number | no |  |

```json
{
  "data": {
    "run": {
      "id": "string",
      "workflowId": "string",
      "status": "running",
      "mode": "live",
      "triggerNodeId": "string",
      "triggerType": "string",
      "startedAt": "string",
      "finishedAt": "string",
      "error": "string",
      "nodes": {},
      "workflowName": "string",
      "workflowVersion": 0,
      "queuedAt": "string",
      "resumeAt": "string",
      "errorNodeId": "string",
      "stopAfterNodeId": "string",
      "parentRunId": "string",
      "retryOfRunId": "string",
      "triggerItems": [
        {
          "json": {},
          "pairedItem": 0
        }
      ]
    },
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
    "nodeRuns": [
      {
        "error": {
          "message": "string",
          "code": "string",
          "itemIndex": 0
        },
        "status": "skipped",
        "startedAt": "string",
        "finishedAt": "string",
        "nodeId": "string",
        "attempt": 0,
        "truncated": true,
        "id": "string",
        "seq": 0,
        "nodeType": "string",
        "inputCount": 0,
        "outputCounts": {},
        "durationMs": 0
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
curl -X GET "https://crossly.net/api/v1/workflow-runs/{runId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/workflow-runs/{runId}', {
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
    "https://crossly.net/api/v1/workflow-runs/{runId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/workflow-runs/{runId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/workflow-runs/{runId}');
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

uri = URI('https://crossly.net/api/v1/workflow-runs/{runId}')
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
    .uri(URI.create("https://crossly.net/api/v1/workflow-runs/{runId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworkflowrun](https://crossly.net/docs/ref-getworkflowrun). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
