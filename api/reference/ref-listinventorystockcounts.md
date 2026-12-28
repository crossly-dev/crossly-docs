<!-- Synced from https://crossly.net/docs/ref-listinventorystockcounts.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# List stock counts.

> Read this page on crossly.net: **[crossly.net/docs/ref-listinventorystockcounts](https://crossly.net/docs/ref-listinventorystockcounts)**, the always-current version.

## List stock counts.

**`GET https://crossly.net/api/v1/inventory/stock-counts`** — List stock counts.

Cycle counts of one location, one label or the whole store, newest first. `status` is `open` (scanning), `reviewing`, `applied` or `cancelled`. `itemLines` is how many items the count covers and `countedLines` how many of them were scanned or typed so far.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `status` | query | string | no |  |
| `limit` | query | number | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListInventoryStockCountsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.storeId` | string | no |  |
| `data.scope` | string | yes | One of: `location` \| `all` \| `label`. |
| `data.scopeValue` | string | no | The location or label; null for `all`. |
| `data.name` | string | yes |  |
| `data.status` | string | yes | One of: `open` \| `cancelled` \| `applied` \| `reviewing`. |
| `data.note` | string | no |  |
| `data.itemLines` | number | yes | Item lines (unit lines are not counted here). |
| `data.countedLines` | number | yes | Item lines counted at least once (scanned or typed). |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.appliedAt` | string | no |  |
| `data.cancelledAt` | string | no |  |
| `data.applySummary` | object | no |  |
| `data.applySummary.itemsAdjusted` | number | yes |  |
| `data.applySummary.unitsAdded` | number | yes |  |
| `data.applySummary.unitsRemoved` | number | yes |  |
| `data.applySummary.unitsMarkedLost` | number | yes |  |
| `data.applySummary.onlyCounted` | boolean | yes |  |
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
      "storeId": "string",
      "scope": "location",
      "scopeValue": "string",
      "name": "string",
      "status": "open",
      "note": "string",
      "itemLines": 0,
      "countedLines": 0,
      "createdAt": "string",
      "updatedAt": "string",
      "appliedAt": "string",
      "cancelledAt": "string",
      "applySummary": {
        "itemsAdjusted": 0,
        "unitsAdded": 0,
        "unitsRemoved": 0,
        "unitsMarkedLost": 0,
        "onlyCounted": true
      }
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
curl -X GET "https://crossly.net/api/v1/inventory/stock-counts" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/inventory/stock-counts', {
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
    "https://crossly.net/api/v1/inventory/stock-counts",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/inventory/stock-counts", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/inventory/stock-counts');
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

uri = URI('https://crossly.net/api/v1/inventory/stock-counts')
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
    .uri(URI.create("https://crossly.net/api/v1/inventory/stock-counts"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listinventorystockcounts](https://crossly.net/docs/ref-listinventorystockcounts). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
