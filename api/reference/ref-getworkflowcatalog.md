<!-- Synced from https://crossly.net/docs/ref-getworkflowcatalog.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Everything needed to build a workflow: every node type (params, ports, output fields, risk, platforms capability), which platforms each capability covers and which of those you have connected, the expression helpers and bindings ({{ $json.listingId }}…) and the condition operators. Read this before composing a graph rather than guessing node types or param keys.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworkflowcatalog](https://crossly.net/docs/ref-getworkflowcatalog)**, the always-current version.

## Everything needed to build a workflow: every node type (params, ports, output fields, risk, platforms capability), which platforms each capability covers and which of those you have connected, the expression helpers and bindings ({{ $json.listingId }}…) and the condition operators. Read this before composing a graph rather than guessing node types or param keys.

**`GET https://crossly.net/api/v1/workflows/catalog`** — Everything needed to build a workflow: every node type (params, ports, output fields, risk, platforms capability), which platforms each capability covers and which of those you have connected, the expression helpers and bindings ({{ $json.listingId }}…) and the condition operators. Read this before composing a graph rather than guessing node types or param keys.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.nodes` | GetWorkflowCatalogResponseDataNodes[] | yes |  |
| `data.nodes.type` | string | yes | Key, `<namespace>.<verb>` — triggers start with `on.`, flow nodes `flow.`, data nodes `data.`, lookups `get.`/`find.`. |
| `data.nodes.kind` | string | yes | One of: `data` \| `action` \| `trigger` \| `read` \| `flow`. |
| `data.nodes.group` | string | yes | One of: `data` \| `sales` \| `listings` \| `storefront` \| `inventory` \| `orders` \| `shipping` \| `account` \| `offers` \| `inbox` \| `notify` \| `integrations` \| `ai` \| `pricing` \| `flow` \| `triggers` \| `social` \| `money` \| `lookup`. |
| `data.nodes.label` | string | yes |  |
| `data.nodes.description` | string | yes | One line, plain language, for the picker. |
| `data.nodes.icon` | string | yes | lucide-react icon name (kebab-case), e.g. `tag`, `truck`, `git-branch`. |
| `data.nodes.keywords` | string[] | no | Search aliases for the picker ("markdown", "discount" for a sale). |
| `data.nodes.risk` | string | yes | One of: `read` \| `money` \| `write` \| `destructive`. |
| `data.nodes.itemMode` | string | yes | One of: `perItem` \| `batch`. |
| `data.nodes.inputs` | object[] | yes | Input ports. Triggers: []. Most nodes: [{id:'main'}]. Merge: in_0..in_n (see dynamicPorts). |
| `data.nodes.outputs` | object[] | yes | Static output ports. A node with dynamic ports (switch cases) declares them through dynamicPorts. |
| `data.nodes.dynamicPorts` | string | no | Ports computed from params (flow.switch cases, flow.merge input count). Pure, shared by engine and editor. One of: `switch_cases` \| `merge_inputs` \| `ab_split`. |
| `data.nodes.params` | object[] | yes |  |
| `data.nodes.outputSchema` | object | yes | The fields of each output item (for the editor's variable picker and schema view). Per port; `*` = all ports. |
| `data.nodes.plan` | string | no | A feature/plan gate key (lib/plan-limits) checked at save and at run. |
| `data.nodes.trigger` | object | no | Trigger-only: how the trigger fires. |
| `data.nodes.legacyId` | string | no | Legacy automation catalog id this node replaces (rules/chains migration + v1 compatibility). |
| `data.nodes.status` | string | no | Shown in the picker but not yet runnable (a capture or an approval is missing). One of: `beta` \| `ready`. |
| `data.capabilities` | object | yes |  |
| `data.connectedPlatforms` | string[] | yes |  |
| `data.expressionHelpers` | GetWorkflowCatalogResponseDataExpressionHelpers[] | yes |  |
| `data.expressionHelpers.name` | string | yes |  |
| `data.expressionHelpers.signature` | string | yes |  |
| `data.expressionHelpers.description` | string | yes |  |
| `data.expressionHelpers.example` | string | yes |  |
| `data.expressionBindings` | GetWorkflowCatalogResponseDataExpressionHelpers[] | yes |  |
| `data.expressionBindings.name` | string | yes |  |
| `data.expressionBindings.signature` | string | yes |  |
| `data.expressionBindings.description` | string | yes |  |
| `data.expressionBindings.example` | string | yes |  |
| `data.conditionOperators` | GetWorkflowCatalogResponseDataConditionOperators[] | yes |  |
| `data.conditionOperators.op` | string | yes | One of: `in` \| `matches` \| `before` \| `eq` \| `neq` \| `gt` \| `gte` \| `lt` \| `lte` \| `exists` \| `between` \| `contains` \| `not_contains` \| `starts_with` \| `ends_with` \| `not_in` \| `not_exists` \| `is_empty` \| `not_empty` \| `is_true` \| `is_false` \| `after` \| `within_last` \| `older_than`. |
| `data.conditionOperators.label` | string | yes |  |
| `data.conditionOperators.appliesTo` | GetWorkflowCatalogResponseDataConditionOperatorsAppliesToItem[] | yes | Value kinds the operator applies to, for the builder's operator menu. |

```json
{
  "data": {
    "nodes": [
      {
        "type": "string",
        "kind": "data",
        "group": "data",
        "label": "string",
        "description": "string",
        "icon": "string",
        "keywords": [
          "string"
        ],
        "risk": "read",
        "itemMode": "perItem",
        "inputs": [
          {}
        ],
        "outputs": [
          {}
        ],
        "dynamicPorts": "switch_cases",
        "params": [
          {}
        ],
        "outputSchema": {},
        "plan": "string",
        "trigger": {
          "source": "schedule",
          "event": "string",
          "sample": {}
        },
        "legacyId": "string",
        "status": "beta"
      }
    ],
    "capabilities": {},
    "connectedPlatforms": [
      "string"
    ],
    "expressionHelpers": [
      {
        "name": "string",
        "signature": "string",
        "description": "string",
        "example": "string"
      }
    ],
    "expressionBindings": [
      {
        "name": "string",
        "signature": "string",
        "description": "string",
        "example": "string"
      }
    ],
    "conditionOperators": [
      {
        "op": "in",
        "label": "string",
        "appliesTo": [
          "string"
        ]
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
curl -X GET "https://crossly.net/api/v1/workflows/catalog" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/workflows/catalog', {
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
    "https://crossly.net/api/v1/workflows/catalog",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/workflows/catalog", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/workflows/catalog');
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

uri = URI('https://crossly.net/api/v1/workflows/catalog')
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
    .uri(URI.create("https://crossly.net/api/v1/workflows/catalog"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworkflowcatalog](https://crossly.net/docs/ref-getworkflowcatalog). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
