<!-- Synced from https://crossly.net/docs/ref-getinventorystockcount.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Get a stock count with its lines.

> Read this page on crossly.net: **[crossly.net/docs/ref-getinventorystockcount](https://crossly.net/docs/ref-getinventorystockcount)**, the always-current version.

## Get a stock count with its lines.

**`GET https://crossly.net/api/v1/inventory/stock-counts/{id}`** — Get a stock count with its lines.

One line per item (`unitId` null) with `expectedQty` (units the books expected in the scope when the count opened) and `countedQty`, plus one line per identified unit (`unitId` set, expected 1). `unexpected` lines were scanned here but are outside the scope: reported, never applied.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.count` | object | yes |  |
| `data.count.id` | string | yes |  |
| `data.count.storeId` | string | no |  |
| `data.count.scope` | string | yes | One of: `location` \| `all` \| `label`. |
| `data.count.scopeValue` | string | no | The location or label; null for `all`. |
| `data.count.name` | string | yes |  |
| `data.count.status` | string | yes | One of: `open` \| `cancelled` \| `applied` \| `reviewing`. |
| `data.count.note` | string | no |  |
| `data.count.itemLines` | number | yes | Item lines (unit lines are not counted here). |
| `data.count.countedLines` | number | yes | Item lines counted at least once (scanned or typed). |
| `data.count.createdAt` | string | yes |  |
| `data.count.updatedAt` | string | yes |  |
| `data.count.appliedAt` | string | no |  |
| `data.count.cancelledAt` | string | no |  |
| `data.count.applySummary` | object | no |  |
| `data.lines` | GetInventoryStockCountResponseDataLines[] | yes |  |
| `data.lines.id` | string | yes |  |
| `data.lines.inventoryItemId` | string | yes |  |
| `data.lines.unitId` | string | no | Set on a unit line: one identified copy. |
| `data.lines.unitLabel` | string | no | The unit's serial (first identifier), for a unit line. |
| `data.lines.title` | string | no |  |
| `data.lines.sku` | string | no |  |
| `data.lines.image` | string | no |  |
| `data.lines.storageBin` | string | no |  |
| `data.lines.expectedQty` | number | yes |  |
| `data.lines.countedQty` | number | yes |  |
| `data.lines.scanCount` | number | yes |  |
| `data.lines.countedAt` | string | no | Null until the line was scanned or typed: an untouched line. |
| `data.lines.unexpected` | boolean | yes | Scanned here, but the scope does not cover it: reported, never applied. |
| `data.lines.note` | string | no |  |

```json
{
  "data": {
    "count": {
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
    },
    "lines": [
      {
        "id": "string",
        "inventoryItemId": "string",
        "unitId": "string",
        "unitLabel": "string",
        "title": "string",
        "sku": "string",
        "image": "string",
        "storageBin": "string",
        "expectedQty": 0,
        "countedQty": 0,
        "scanCount": 0,
        "countedAt": "string",
        "unexpected": true,
        "note": "string"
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
curl -X GET "https://crossly.net/api/v1/inventory/stock-counts/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/inventory/stock-counts/{id}', {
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
    "https://crossly.net/api/v1/inventory/stock-counts/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/inventory/stock-counts/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/inventory/stock-counts/{id}');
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

uri = URI('https://crossly.net/api/v1/inventory/stock-counts/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/inventory/stock-counts/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getinventorystockcount](https://crossly.net/docs/ref-getinventorystockcount). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
