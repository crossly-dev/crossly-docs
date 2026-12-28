<!-- Synced from https://crossly.net/docs/ref-createworkflowdraftfromprompt.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Draft a workflow from a plain-language description ("every Monday drop 10% on Poshmark items listed 60+ days, never below cost + $5"), on the store's AI provider (Settings › Integrations, "Describe an automation"). Returns a validated graph, a plain summary of each step, the validation issues and what could not be expressed. Saves nothing and never activates: create it with POST /v1/workflows.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworkflowdraftfromprompt](https://crossly.net/docs/ref-createworkflowdraftfromprompt)**, the always-current version.

## Draft a workflow from a plain-language description ("every Monday drop 10% on Poshmark items listed 60+ days, never below cost + $5"), on the store's AI provider (Settings › Integrations, "Describe an automation"). Returns a validated graph, a plain summary of each step, the validation issues and what could not be expressed. Saves nothing and never activates: create it with POST /v1/workflows.

**`POST https://crossly.net/api/v1/workflows/draft-from-prompt`** — Draft a workflow from a plain-language description ("every Monday drop 10% on Poshmark items listed 60+ days, never below cost + $5"), on the store's AI provider (Settings › Integrations, "Describe an automation"). Returns a validated graph, a plain summary of each step, the validation issues and what could not be expressed. Saves nothing and never activates: create it with POST /v1/workflows.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `prompt` | string | yes | What the automation should do, in plain words. |
| `timezone` | string | no | IANA zone (America/New_York) the drafted schedules run in, unless the draft names one. Default UTC. |

```json
{
  "prompt": "string",
  "timezone": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.name` | string | yes |  |
| `data.summary` | string | yes |  |
| `data.graph` | object | yes |  |
| `data.graph.version` | number | yes |  |
| `data.graph.nodes` | object[] | yes |  |
| `data.graph.edges` | object[] | yes |  |
| `data.graph.notes` | object[] | no | Canvas-only sticky notes. |
| `data.graph.settings` | object | no |  |
| `data.steps` | CreateWorkflowDraftFromPromptResponseDataSteps[] | yes |  |
| `data.steps.nodeId` | string | yes |  |
| `data.steps.type` | string | yes |  |
| `data.steps.label` | string | yes |  |
| `data.steps.name` | string | yes |  |
| `data.steps.kind` | string | yes | One of: `data` \| `action` \| `trigger` \| `read` \| `flow`. |
| `data.steps.risk` | string | yes | One of: `read` \| `money` \| `write` \| `destructive`. |
| `data.steps.explain` | string | yes | One plain sentence: the model's, else the node's own description. |
| `data.steps.after` | string | no | The step this one follows (node id), null for the trigger. |
| `data.steps.port` | string | no | The output port of `after` it hangs off, null for the trigger. |
| `data.issues` | WorkflowResponseDataIssues[] | yes |  |
| `data.issues.level` | string | yes | One of: `error` \| `warning`. |
| `data.issues.code` | string | yes |  |
| `data.issues.message` | string | yes |  |
| `data.issues.nodeId` | string | no |  |
| `data.issues.edgeId` | string | no |  |
| `data.issues.paramKey` | string | no |  |
| `data.blocking` | boolean | yes | true = activation would be refused until the issues are fixed (it can still be saved, off). |
| `data.warnings` | string[] | yes | What the server dropped or changed from the AI's reply. |
| `data.unsupported` | string[] | yes | What was asked for that no step can do. |
| `data.ai` | object | yes |  |
| `data.ai.provider` | string | yes |  |
| `data.ai.model` | string | yes |  |
| `data.attempts` | number | yes |  |

```json
{
  "data": {
    "name": "string",
    "summary": "string",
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
      "settings": {
        "timezone": "string",
        "onError": "continue",
        "errorWorkflowId": "string",
        "maxConcurrentRuns": 0,
        "vars": {},
        "saveSuccessData": true,
        "notifyOnFailure": true,
        "legacy": {}
      }
    },
    "steps": [
      {
        "nodeId": "string",
        "type": "string",
        "label": "string",
        "name": "string",
        "kind": "data",
        "risk": "read",
        "explain": "string",
        "after": "string",
        "port": "string"
      }
    ],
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
    "blocking": true,
    "warnings": [
      "string"
    ],
    "unsupported": [
      "string"
    ],
    "ai": {
      "provider": "string",
      "model": "string"
    },
    "attempts": 0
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
curl -X POST "https://crossly.net/api/v1/workflows/draft-from-prompt" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"prompt":"string","timezone":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/workflows/draft-from-prompt', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"prompt":"string","timezone":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/workflows/draft-from-prompt",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"prompt": "string", "timezone": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/workflows/draft-from-prompt", strings.NewReader(`{"prompt":"string","timezone":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/workflows/draft-from-prompt');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"prompt":"string","timezone":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/workflows/draft-from-prompt')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"prompt":"string","timezone":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/workflows/draft-from-prompt"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"prompt\":\"string\",\"timezone\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworkflowdraftfromprompt](https://crossly.net/docs/ref-createworkflowdraftfromprompt). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
