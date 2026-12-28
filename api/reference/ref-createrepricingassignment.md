<!-- Synced from https://crossly.net/docs/ref-createrepricingassignment.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Reprice a listing set, a saved listings view or a category with one strategy. The floor is never breached (breakEvenFloor raises it to cover cost); approvalMode "ask" records each change for approval instead of applying it.

> Read this page on crossly.net: **[crossly.net/docs/ref-createrepricingassignment](https://crossly.net/docs/ref-createrepricingassignment)**, the always-current version.

## Reprice a listing set, a saved listings view or a category with one strategy. The floor is never breached (breakEvenFloor raises it to cover cost); approvalMode "ask" records each change for approval instead of applying it.

**`POST https://crossly.net/api/v1/repricing/assignments`** — Reprice a listing set, a saved listings view or a category with one strategy. The floor is never breached (breakEvenFloor raises it to cover cost); approvalMode "ask" records each change for approval instead of applying it.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `scope` | object | yes |  |
| `scope.kind` | string | yes |  |
| `scope.listingIds` | string[] | no |  |
| `scope.category` | string | no |  |
| `scope.savedViewId` | string | no |  |
| `strategy` | string | yes | One of: `undercut_lowest` \| `match_market` \| `scheduled_decay` \| `raise_back` \| `sold_median`. |
| `name` | string | no |  |
| `params` | object | no |  |
| `floorCents` | number | no |  |
| `breakEvenFloor` | boolean | no |  |
| `approvalMode` | string | no | One of: `auto` \| `ask`. |
| `checkEveryHours` | number | no |  |
| `enabled` | boolean | no |  |

```json
{
  "scope": {
    "kind": "string",
    "listingIds": [
      "string"
    ],
    "category": "string",
    "savedViewId": "string"
  },
  "strategy": "undercut_lowest",
  "name": "string",
  "params": {},
  "floorCents": 0,
  "breakEvenFloor": true,
  "approvalMode": "auto",
  "checkEveryHours": 0,
  "enabled": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.scope` | object | yes |  |
| `data.scope.kind` | string | yes |  |
| `data.scope.listingIds` | string[] | no |  |
| `data.scope.category` | string | no |  |
| `data.scope.savedViewId` | string | no |  |
| `data.scope.name` | string | no | Stored, not sent: the view's name and its filters at save time. |
| `data.scope.filters` | object | no |  |
| `data.scopeLabel` | string | yes |  |
| `data.strategy` | string | yes |  |
| `data.strategyLabel` | string | yes |  |
| `data.params` | object | yes |  |
| `data.floorCents` | number | no |  |
| `data.breakEvenFloor` | boolean | yes |  |
| `data.approvalMode` | string | yes | One of: `auto` \| `ask`. |
| `data.checkEveryHours` | number | yes |  |
| `data.enabled` | boolean | yes | The workflow's `active` flag. |
| `data.workflowId` | string | yes |  |
| `data.lastRunAt` | string | no |  |
| `data.nextCheckAt` | string | no |  |
| `data.lastMove` | object | no | The newest price this assignment changed. |
| `data.lastMove.eventId` | string | yes |  |
| `data.lastMove.listingId` | string | no |  |
| `data.lastMove.platform` | string | no |  |
| `data.lastMove.oldPriceCents` | number | no |  |
| `data.lastMove.newPriceCents` | number | no |  |
| `data.lastMove.at` | string | yes |  |
| `data.waiting` | number | yes | Proposals waiting for the seller. |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "name": "string",
    "scope": {
      "kind": "string",
      "listingIds": [
        "string"
      ],
      "category": "string",
      "savedViewId": "string",
      "name": "string",
      "filters": {
        "search": "string",
        "platforms": [
          "string"
        ],
        "notOnPlatforms": [
          "string"
        ],
        "labelsAny": [
          "string"
        ],
        "tagsAny": [
          "string"
        ],
        "productSetId": "string"
      }
    },
    "scopeLabel": "string",
    "strategy": "string",
    "strategyLabel": "string",
    "params": {},
    "floorCents": 0,
    "breakEvenFloor": true,
    "approvalMode": "auto",
    "checkEveryHours": 0,
    "enabled": true,
    "workflowId": "string",
    "lastRunAt": "string",
    "nextCheckAt": "string",
    "lastMove": {
      "eventId": "string",
      "listingId": "string",
      "platform": "string",
      "oldPriceCents": 0,
      "newPriceCents": 0,
      "at": "string"
    },
    "waiting": 0,
    "createdAt": "string",
    "updatedAt": "string"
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
curl -X POST "https://crossly.net/api/v1/repricing/assignments" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"scope":{"kind":"string","listingIds":["string"],"category":"string","savedViewId":"string"},"strategy":"undercut_lowest","name":"string","params":{},"floorCents":0,"breakEvenFloor":true,"approvalMode":"auto","checkEveryHours":0,"enabled":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/repricing/assignments', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"scope":{"kind":"string","listingIds":["string"],"category":"string","savedViewId":"string"},"strategy":"undercut_lowest","name":"string","params":{},"floorCents":0,"breakEvenFloor":true,"approvalMode":"auto","checkEveryHours":0,"enabled":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/repricing/assignments",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"scope": {"kind": "string", "listingIds": ["string"], "category": "string", "savedViewId": "string"}, "strategy": "undercut_lowest", "name": "string", "params": {}, "floorCents": 0, "breakEvenFloor": True, "approvalMode": "auto", "checkEveryHours": 0, "enabled": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/repricing/assignments", strings.NewReader(`{"scope":{"kind":"string","listingIds":["string"],"category":"string","savedViewId":"string"},"strategy":"undercut_lowest","name":"string","params":{},"floorCents":0,"breakEvenFloor":true,"approvalMode":"auto","checkEveryHours":0,"enabled":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/repricing/assignments');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"scope":{"kind":"string","listingIds":["string"],"category":"string","savedViewId":"string"},"strategy":"undercut_lowest","name":"string","params":{},"floorCents":0,"breakEvenFloor":true,"approvalMode":"auto","checkEveryHours":0,"enabled":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/repricing/assignments')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"scope":{"kind":"string","listingIds":["string"],"category":"string","savedViewId":"string"},"strategy":"undercut_lowest","name":"string","params":{},"floorCents":0,"breakEvenFloor":true,"approvalMode":"auto","checkEveryHours":0,"enabled":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/repricing/assignments"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"scope\":{\"kind\":\"string\",\"listingIds\":[\"string\"],\"category\":\"string\",\"savedViewId\":\"string\"},\"strategy\":\"undercut_lowest\",\"name\":\"string\",\"params\":{},\"floorCents\":0,\"breakEvenFloor\":true,\"approvalMode\":\"auto\",\"checkEveryHours\":0,\"enabled\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createrepricingassignment](https://crossly.net/docs/ref-createrepricingassignment). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
