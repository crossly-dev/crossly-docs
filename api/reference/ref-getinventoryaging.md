<!-- Synced from https://crossly.net/docs/ref-getinventoryaging.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Unsold stock by days since first listed (unlisted, 0-7, 7-30, 30-90, 90+), each bucket with items, units, known cost (items without a cost counted separately) and listed value.

> Read this page on crossly.net: **[crossly.net/docs/ref-getinventoryaging](https://crossly.net/docs/ref-getinventoryaging)**, the always-current version.

## Unsold stock by days since first listed (unlisted, 0-7, 7-30, 30-90, 90+), each bucket with items, units, known cost (items without a cost counted separately) and listed value.

**`GET https://crossly.net/api/v1/inventory/aging`** — Unsold stock by days since first listed (unlisted, 0-7, 7-30, 30-90, 90+), each bucket with items, units, known cost (items without a cost counted separately) and listed value.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.buckets` | GetInventoryAgingResponseDataBuckets[] | yes |  |
| `data.buckets.bucket` | string | yes | One of: `unlisted` \| `90+` \| `0-7` \| `7-30` \| `30-90`. |
| `data.buckets.itemCount` | number | yes |  |
| `data.buckets.unitCount` | number | yes |  |
| `data.buckets.retailCents` | number | yes | Old name for listedValueCents. |
| `data.buckets.recommendation` | string | yes |  |
| `data.buckets.key` | string | yes | One of: `unlisted` \| `lt7` \| `d7_30` \| `d30_90` \| `gt90`. |
| `data.buckets.items` | number | yes |  |
| `data.buckets.units` | number | yes |  |
| `data.buckets.costCents` | number | yes | Σ unit cost × units over the items whose cost is known. |
| `data.buckets.costKnownItems` | number | yes |  |
| `data.buckets.costUnknownItems` | number | yes |  |
| `data.buckets.listedValueCents` | number | yes | Σ ask × units; items with no ask add nothing. |
| `data.buckets.marketValueCents` | number | no | Σ market × units over the marked items; null when none in the bucket are marked. |
| `data.worst` | GetAnalyticInventoryResponseDataWorst[] | yes |  |
| `data.worst.inventoryItemId` | string | yes |  |
| `data.worst.listingId` | string | no |  |
| `data.worst.title` | string | yes |  |
| `data.worst.imageUrl` | string | no |  |
| `data.worst.daysListed` | number | no |  |
| `data.worst.costCents` | number | no |  |
| `data.worst.listedPriceCents` | number | no |  |
| `data.worst.views` | number | no |  |
| `data.worst.favorites` | number | no |  |
| `data.worst.bucket` | string | yes | One of: `unlisted` \| `lt7` \| `d7_30` \| `d30_90` \| `gt90`. |
| `data.stuckCapitalCents` | number | yes | Cost of stock 30+ days listed or unlisted (30-90 + 90+ + unlisted): the same number as attentionCostCents. Not "older than three months"; that is over90CostCents. |
| `data.attentionCostCents` | number | yes |  |
| `data.over90CostCents` | number | yes |  |
| `data.over90ListedValueCents` | number | yes |  |
| `data.totalItems` | number | yes |  |
| `data.totalUnits` | number | yes |  |
| `data.costKnownItems` | number | yes |  |
| `data.costUnknownItems` | number | yes |  |
| `data.listedValueCents` | number | yes |  |
| `data.marketValueCents` | number | no |  |
| `data.sizeBy` | string | yes | One of: `value` \| `cost` \| `units`. |

```json
{
  "data": {
    "buckets": [
      {
        "bucket": "unlisted",
        "itemCount": 0,
        "unitCount": 0,
        "retailCents": 0,
        "recommendation": "string",
        "key": "unlisted",
        "items": 0,
        "units": 0,
        "costCents": 0,
        "costKnownItems": 0,
        "costUnknownItems": 0,
        "listedValueCents": 0,
        "marketValueCents": 0
      }
    ],
    "worst": [
      {
        "inventoryItemId": "string",
        "listingId": "string",
        "title": "string",
        "imageUrl": "string",
        "daysListed": 0,
        "costCents": 0,
        "listedPriceCents": 0,
        "views": 0,
        "favorites": 0,
        "bucket": "unlisted"
      }
    ],
    "stuckCapitalCents": 0,
    "attentionCostCents": 0,
    "over90CostCents": 0,
    "over90ListedValueCents": 0,
    "totalItems": 0,
    "totalUnits": 0,
    "costKnownItems": 0,
    "costUnknownItems": 0,
    "listedValueCents": 0,
    "marketValueCents": 0,
    "sizeBy": "value"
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
curl -X GET "https://crossly.net/api/v1/inventory/aging" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/inventory/aging', {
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
    "https://crossly.net/api/v1/inventory/aging",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/inventory/aging", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/inventory/aging');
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

uri = URI('https://crossly.net/api/v1/inventory/aging')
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
    .uri(URI.create("https://crossly.net/api/v1/inventory/aging"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getinventoryaging](https://crossly.net/docs/ref-getinventoryaging). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
