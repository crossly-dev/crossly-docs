<!-- Synced from https://crossly.net/docs/ref-getworkflowexport.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Export a workflow as a portable document (format crossly.workflow) that POST /v1/workflows/import accepts. Credentials and account handles are stripped; pinned test data only with pinnedData=true. The document carries "$schema": "https://crossly.net/schemas/workflow-v1.json" and downloads as <name>.crossly-workflow.json, so editors validate the saved file.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworkflowexport](https://crossly.net/docs/ref-getworkflowexport)**, the always-current version.

## Export a workflow as a portable document (format crossly.workflow) that POST /v1/workflows/import accepts. Credentials and account handles are stripped; pinned test data only with pinnedData=true. The document carries "$schema": "https://crossly.net/schemas/workflow-v1.json" and downloads as <name>.crossly-workflow.json, so editors validate the saved file.

**`GET https://crossly.net/api/v1/workflows/{id}/export`** — Export a workflow as a portable document (format crossly.workflow) that POST /v1/workflows/import accepts. Credentials and account handles are stripped; pinned test data only with pinnedData=true. The document carries "$schema": "https://crossly.net/schemas/workflow-v1.json" and downloads as <name>.crossly-workflow.json, so editors validate the saved file.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `pinnedData` | query | string | no | Keep the nodes' pinned test data. |
| `id` | path | string | yes | Workflow id. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `$schema` | string | yes | The published JSON Schema (workflow-v1.json), so an editor validates a downloaded file. Ignored on import. |
| `format` | string | yes |  |
| `exportVersion` | number | yes |  |
| `exportedAt` | string | yes |  |
| `name` | string | yes |  |
| `description` | string | no |  |
| `tags` | string[] | yes |  |
| `templateId` | string | no |  |
| `graph` | object | yes |  |
| `graph.version` | number | yes |  |
| `graph.nodes` | GetWorkflowExportResponseGraphNodes[] | yes |  |
| `graph.nodes.id` | string | yes | Stable id, `[a-z0-9_-]{1,40}`, unique in the graph. Edges reference it. |
| `graph.nodes.type` | string | yes | A node type key from the catalog, e.g. `on.listing.sold`, `listing.price_drop`, `flow.if`. |
| `graph.nodes.name` | string | yes | Display name, unique in the graph (case-insensitive). Expressions reference it: $node("Price drop"). |
| `graph.nodes.params` | object | yes | Param values keyed by ParamSpec.key. A value may be an expression string. |
| `graph.nodes.position` | object | yes |  |
| `graph.nodes.disabled` | boolean | no |  |
| `graph.nodes.notes` | string | no |  |
| `graph.nodes.retry` | object | no | Per-node retry on a thrown/transient error. |
| `graph.nodes.timeoutMs` | number | no |  |
| `graph.nodes.onError` | string | no | inherit  → the workflow setting (default stop) stop     → the run fails continue → the failed items pass through on the main output with `$json.error` error_output → the failed items go out of the node's `error` port (the port appears on the canvas) One of: `continue` \| `inherit` \| `stop` \| `error_output`. |
| `graph.nodes.executeOnce` | boolean | no | Run the node once even if it receives several items (the first item is $json). Overrides itemMode perItem. |
| `graph.nodes.pinnedData` | object[] | no | Test data the editor pins on a node: test runs use it instead of executing the node. Never used by live runs. |
| `graph.edges` | GetWorkflowExportResponseGraphEdges[] | yes |  |
| `graph.edges.id` | string | yes |  |
| `graph.edges.source` | string | yes |  |
| `graph.edges.sourcePort` | string | yes | An output port id of the source node (`main`, `true`, `false`, `case_<n>`, `fallback`, `loop`, `done`, `error`…). |
| `graph.edges.target` | string | yes |  |
| `graph.edges.targetPort` | string | yes | An input port id of the target (`main`; merge nodes have `in_0`, `in_1`, …). |
| `graph.notes` | GetWorkflowExportResponseGraphNotes[] | no | Canvas-only sticky notes. |
| `graph.notes.id` | string | yes |  |
| `graph.notes.text` | string | yes |  |
| `graph.notes.position` | object | yes |  |
| `graph.notes.size` | object | yes |  |
| `graph.notes.color` | string | no | One of: `yellow` \| `green` \| `blue` \| `purple` \| `pink` \| `gray`. |
| `graph.settings` | object | no |  |
| `graph.settings.timezone` | string | no | IANA zone for schedule triggers, $now/$today and "business hours" waits. Default: the seller's zone, else UTC. |
| `graph.settings.onError` | string | no | What a node error does when the node itself says `onError: 'inherit'` (the default). One of: `continue` \| `stop`. |
| `graph.settings.errorWorkflowId` | string | no | A workflow (with an `on.workflow_error` trigger) that runs when this one fails. |
| `graph.settings.maxConcurrentRuns` | number | no | Concurrent runs of this workflow; extra runs queue. Default 5. |
| `graph.settings.vars` | object | no | Static named values available as $vars in expressions. |
| `graph.settings.saveSuccessData` | boolean | no | Keep full per-node item data for successful runs (failed runs always keep it). Default true. |
| `graph.settings.notifyOnFailure` | boolean | no | Push the seller when a live run fails. Default true. |
| `graph.settings.legacy` | object | no | Set on a workflow converted from a legacy automation rule / chain (docs/WORKFLOWS.md §10): which legacy row it came from and that row's definition at conversion time. Clients keep it untouched. |
| `stripped` | string[] | yes | `nodeId.paramKey` / `settings.vars.<key>` paths that were blanked. |

```json
{
  "$schema": "string",
  "format": "string",
  "exportVersion": 0,
  "exportedAt": "string",
  "name": "string",
  "description": "string",
  "tags": [
    "string"
  ],
  "templateId": "string",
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
  "stripped": [
    "string"
  ]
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
curl -X GET "https://crossly.net/api/v1/workflows/{id}/export" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/workflows/{id}/export', {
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
    "https://crossly.net/api/v1/workflows/{id}/export",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/workflows/{id}/export", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/workflows/{id}/export');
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

uri = URI('https://crossly.net/api/v1/workflows/{id}/export')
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
    .uri(URI.create("https://crossly.net/api/v1/workflows/{id}/export"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworkflowexport](https://crossly.net/docs/ref-getworkflowexport). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
