<!-- Synced from https://crossly.net/docs/ref-getinventorystockcountvariance.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Get what a stock count found against the books.

> Read this page on crossly.net: **[crossly.net/docs/ref-getinventorystockcountvariance](https://crossly.net/docs/ref-getinventorystockcountvariance)**, the always-current version.

## Get what a stock count found against the books.

**`GET https://crossly.net/api/v1/inventory/stock-counts/{id}/variance`** — Get what a stock count found against the books.

Item lines worst first with `variance` (counted minus expected) and `kind`: missing, short, over, unexpected, uncounted or match; `missingUnits` lists identified units expected and not scanned; `totals` sums them. Applying the count moves each item by its variance.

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
| `data.rows` | GetInventoryStockCountVarianceResponseDataRows[] | yes | Item lines that differ from the books (or were never counted), worst first; matches last. |
| `data.rows.variance` | number | yes |  |
| `data.rows.kind` | string | yes | One of: `match` \| `over` \| `missing` \| `short` \| `uncounted` \| `unexpected`. |
| `data.rows.id` | string | yes |  |
| `data.rows.inventoryItemId` | string | yes |  |
| `data.rows.unitId` | string | no | Set on a unit line: one identified copy. |
| `data.rows.unitLabel` | string | no | The unit's serial (first identifier), for a unit line. |
| `data.rows.title` | string | no |  |
| `data.rows.sku` | string | no |  |
| `data.rows.image` | string | no |  |
| `data.rows.storageBin` | string | no |  |
| `data.rows.expectedQty` | number | yes |  |
| `data.rows.countedQty` | number | yes |  |
| `data.rows.scanCount` | number | yes |  |
| `data.rows.countedAt` | string | no | Null until the line was scanned or typed: an untouched line. |
| `data.rows.unexpected` | boolean | yes | Scanned here, but the scope does not cover it: reported, never applied. |
| `data.rows.note` | string | no |  |
| `data.missingUnits` | GetInventoryStockCountVarianceResponseDataRows[] | yes | Identified units expected in the scope and not scanned. |
| `data.missingUnits.variance` | number | yes |  |
| `data.missingUnits.kind` | string | yes | One of: `match` \| `over` \| `missing` \| `short` \| `uncounted` \| `unexpected`. |
| `data.missingUnits.id` | string | yes |  |
| `data.missingUnits.inventoryItemId` | string | yes |  |
| `data.missingUnits.unitId` | string | no | Set on a unit line: one identified copy. |
| `data.missingUnits.unitLabel` | string | no | The unit's serial (first identifier), for a unit line. |
| `data.missingUnits.title` | string | no |  |
| `data.missingUnits.sku` | string | no |  |
| `data.missingUnits.image` | string | no |  |
| `data.missingUnits.storageBin` | string | no |  |
| `data.missingUnits.expectedQty` | number | yes |  |
| `data.missingUnits.countedQty` | number | yes |  |
| `data.missingUnits.scanCount` | number | yes |  |
| `data.missingUnits.countedAt` | string | no | Null until the line was scanned or typed: an untouched line. |
| `data.missingUnits.unexpected` | boolean | yes | Scanned here, but the scope does not cover it: reported, never applied. |
| `data.missingUnits.note` | string | no |  |
| `data.totals` | object | yes |  |
| `data.totals.lines` | number | yes |  |
| `data.totals.match` | number | yes |  |
| `data.totals.over` | number | yes |  |
| `data.totals.short` | number | yes |  |
| `data.totals.missing` | number | yes |  |
| `data.totals.uncounted` | number | yes |  |
| `data.totals.unexpected` | number | yes |  |
| `data.totals.unitsOver` | number | yes | Sum of the positive item-line variances. |
| `data.totals.unitsShort` | number | yes | Sum of the negative item-line variances, as a positive number. |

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
    "rows": [
      {
        "variance": 0,
        "kind": "match",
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
    ],
    "missingUnits": [
      {
        "variance": 0,
        "kind": "match",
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
    ],
    "totals": {
      "lines": 0,
      "match": 0,
      "over": 0,
      "short": 0,
      "missing": 0,
      "uncounted": 0,
      "unexpected": 0,
      "unitsOver": 0,
      "unitsShort": 0
    }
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
curl -X GET "https://crossly.net/api/v1/inventory/stock-counts/{id}/variance" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/inventory/stock-counts/{id}/variance', {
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
    "https://crossly.net/api/v1/inventory/stock-counts/{id}/variance",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/inventory/stock-counts/{id}/variance", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/inventory/stock-counts/{id}/variance');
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

uri = URI('https://crossly.net/api/v1/inventory/stock-counts/{id}/variance')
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
    .uri(URI.create("https://crossly.net/api/v1/inventory/stock-counts/{id}/variance"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getinventorystockcountvariance](https://crossly.net/docs/ref-getinventorystockcountvariance). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
