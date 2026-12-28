<!-- Synced from https://crossly.net/docs/ref-listgroupbuys.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your group buys, open ones first: tiers, buyers joined, the price reached and when it ends.

> Read this page on crossly.net: **[crossly.net/docs/ref-listgroupbuys](https://crossly.net/docs/ref-listgroupbuys)**, the always-current version.

## Your group buys, open ones first: tiers, buyers joined, the price reached and when it ends.

**`GET https://crossly.net/api/v1/group-buys`** — Your group buys, open ones first: tiers, buyers joined, the price reached and when it ends.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListGroupBuysItem[] | yes | The rows. |
| `data.qtyTiers` | MinQtyPriceCents[] | yes |  |
| `data.qtyTiers.minQty` | number | yes |  |
| `data.qtyTiers.priceCents` | number | yes |  |
| `data.tiers` | ListGroupBuysItemTiers[] | yes |  |
| `data.tiers.minBuyers` | number | yes |  |
| `data.tiers.priceCents` | number | yes |  |
| `data.minBuyers` | number | yes |  |
| `data.maxBuyers` | number | yes |  |
| `data.joined` | number | yes |  |
| `data.id` | string | yes |  |
| `data.slug` | string | no |  |
| `data.title` | string | no |  |
| `data.listingTitle` | string | no |  |
| `data.description` | string | no |  |
| `data.imageUrl` | string | no |  |
| `data.status` | string | yes |  |
| `data.closedReason` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.endsAt` | string | yes |  |
| `data.msLeft` | number | yes |  |
| `data.opensToAllAt` | string | no |  |
| `data.basePriceCents` | number | yes |  |
| `data.progress` | GetGroupBuyResponseDataProgress[] | yes |  |
| `data.progress.minQty` | number | yes |  |
| `data.progress.priceCents` | number | yes |  |
| `data.progress.reached` | boolean | yes |  |
| `data.progress.remaining` | number | yes |  |
| `data.progress.pct` | number | yes |  |
| `data.goalQty` | number | yes |  |
| `data.minQtyToProceed` | number | yes |  |
| `data.perBuyerMax` | number | yes |  |
| `data.maxQty` | number | yes |  |
| `data.paymentMode` | string | yes |  |
| `data.goalMiss` | string | yes |  |
| `data.extendDays` | number | yes |  |
| `data.extended` | boolean | yes |  |
| `data.visibility` | string | yes |  |
| `data.visibilityTierId` | string | no |  |
| `data.placement` | object | yes |  |
| `data.placement.storefront` | boolean | yes |  |
| `data.placement.site` | boolean | yes |  |
| `data.placement.marketplace` | boolean | yes |  |
| `data.placement.pinned` | boolean | yes |  |
| `data.shareCopy` | string | no |  |
| `data.shareImageUrl` | string | no |  |
| `data.committedQty` | number | yes |  |
| `data.buyers` | number | yes |  |
| `data.currentPriceCents` | number | yes |  |
| `data.finalPriceCents` | number | no |  |
| `data.next` | object | no |  |
| `data.next.qtyNeeded` | number | yes |  |
| `data.next.priceCents` | number | yes |  |
| `data.minimumMet` | boolean | yes |  |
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
      "qtyTiers": [
        {
          "minQty": 0,
          "priceCents": 0
        }
      ],
      "tiers": [
        {
          "minBuyers": 0,
          "priceCents": 0
        }
      ],
      "minBuyers": 0,
      "maxBuyers": 0,
      "joined": 0,
      "id": "string",
      "slug": "string",
      "title": "string",
      "listingTitle": "string",
      "description": "string",
      "imageUrl": "string",
      "status": "string",
      "closedReason": "string",
      "createdAt": "string",
      "endsAt": "string",
      "msLeft": 0,
      "opensToAllAt": "string",
      "basePriceCents": 0,
      "progress": [
        {
          "minQty": 0,
          "priceCents": 0,
          "reached": true,
          "remaining": 0,
          "pct": 0
        }
      ],
      "goalQty": 0,
      "minQtyToProceed": 0,
      "perBuyerMax": 0,
      "maxQty": 0,
      "paymentMode": "string",
      "goalMiss": "string",
      "extendDays": 0,
      "extended": true,
      "visibility": "string",
      "visibilityTierId": "string",
      "placement": {
        "storefront": true,
        "site": true,
        "marketplace": true,
        "pinned": true
      },
      "shareCopy": "string",
      "shareImageUrl": "string",
      "committedQty": 0,
      "buyers": 0,
      "currentPriceCents": 0,
      "finalPriceCents": 0,
      "next": {
        "qtyNeeded": 0,
        "priceCents": 0
      },
      "minimumMet": true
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
curl -X GET "https://crossly.net/api/v1/group-buys" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/group-buys', {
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
    "https://crossly.net/api/v1/group-buys",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/group-buys", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/group-buys');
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

uri = URI('https://crossly.net/api/v1/group-buys')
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
    .uri(URI.create("https://crossly.net/api/v1/group-buys"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listgroupbuys](https://crossly.net/docs/ref-listgroupbuys). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
