<!-- Synced from https://crossly.net/docs/ref-listrepricingassignments.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Repricing assignments: which listings are repriced with which strategy, floor and approval mode, with the last price moved, the next check and how many changes wait for approval.

> Read this page on crossly.net: **[crossly.net/docs/ref-listrepricingassignments](https://crossly.net/docs/ref-listrepricingassignments)**, the always-current version.

## Repricing assignments: which listings are repriced with which strategy, floor and approval mode, with the last price moved, the next check and how many changes wait for approval.

**`GET https://crossly.net/api/v1/repricing/assignments`** — Repricing assignments: which listings are repriced with which strategy, floor and approval mode, with the last price moved, the next check and how many changes wait for approval.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListRepricingAssignmentsItem[] | yes | The rows. |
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
curl -X GET "https://crossly.net/api/v1/repricing/assignments" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/repricing/assignments', {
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
    "https://crossly.net/api/v1/repricing/assignments",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/repricing/assignments", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/repricing/assignments');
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

uri = URI('https://crossly.net/api/v1/repricing/assignments')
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
    .uri(URI.create("https://crossly.net/api/v1/repricing/assignments"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listrepricingassignments](https://crossly.net/docs/ref-listrepricingassignments). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
