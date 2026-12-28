<!-- Synced from https://crossly.net/docs/ref-listworkflowtemplates.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Ready-made workflows (weekend sale, stale-listing markdowns, offer responder, ship-by alerts…), each a complete graph plus the setup fields its "use" call asks for.

> Read this page on crossly.net: **[crossly.net/docs/ref-listworkflowtemplates](https://crossly.net/docs/ref-listworkflowtemplates)**, the always-current version.

## Ready-made workflows (weekend sale, stale-listing markdowns, offer responder, ship-by alerts…), each a complete graph plus the setup fields its "use" call asks for.

**`GET https://crossly.net/api/v1/workflows/templates`** — Ready-made workflows (weekend sale, stale-listing markdowns, offer responder, ship-by alerts…), each a complete graph plus the setup fields its "use" call asks for.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `category` | query | string | no | Exact template category, e.g. "Sales & markdowns". |
| `q` | query | string | no | Matches name, description, category or tags. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListWorkflowTemplatesItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.description` | string | yes |  |
| `data.category` | string | yes | Picker category, e.g. "Sales & markdowns", "Offers", "Shipping", "Poshmark growth". |
| `data.tags` | string[] | yes |  |
| `data.graph` | object | yes |  |
| `data.graph.version` | number | yes |  |
| `data.graph.nodes` | GetWorkflowExportResponseGraphNodes[] | yes |  |
| `data.graph.edges` | GetWorkflowExportResponseGraphEdges[] | yes |  |
| `data.graph.notes` | GetWorkflowExportResponseGraphNotes[] | no | Canvas-only sticky notes. |
| `data.graph.settings` | object | no |  |
| `data.setup` | ListWorkflowTemplatesItemSetup[] | no | Params the "use template" dialog asks for: `nodeId.paramKey`. |
| `data.setup.nodeId` | string | yes |  |
| `data.setup.paramKey` | string | yes |  |
| `data.setup.label` | string | yes |  |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "id": "string",
      "name": "string",
      "description": "string",
      "category": "string",
      "tags": [
        "string"
      ],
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
      "setup": [
        {
          "nodeId": "string",
          "paramKey": "string",
          "label": "string"
        }
      ]
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/workflows/templates" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/workflows/templates', {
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
    "https://crossly.net/api/v1/workflows/templates",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/workflows/templates", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/workflows/templates');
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

uri = URI('https://crossly.net/api/v1/workflows/templates')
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
    .uri(URI.create("https://crossly.net/api/v1/workflows/templates"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listworkflowtemplates](https://crossly.net/docs/ref-listworkflowtemplates). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
