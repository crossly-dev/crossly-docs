<!-- Synced from https://crossly.net/docs/ref-listvaultmarketdealerpools.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your curve pools: open (default) or all, each with its curve, spot, units, buy budget, running totals, the ladder it shows and its live legs.

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketdealerpools](https://crossly.net/docs/ref-listvaultmarketdealerpools)**, the always-current version.

## Your curve pools: open (default) or all, each with its curve, spot, units, buy budget, running totals, the ladder it shows and its live legs.

**`GET https://crossly.net/api/v1/vault-markets/dealer/pools`** — Your curve pools: open (default) or all, each with its curve, spot, units, buy budget, running totals, the ladder it shows and its live legs.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultMarketDealerPoolsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.bookKey` | string | yes |  |
| `data.kind` | string | yes |  |
| `data.delta` | number | yes |  |
| `data.feeBps` | number | yes |  |
| `data.spotCents` | number | yes |  |
| `data.startSpotCents` | number | yes |  |
| `data.depth` | number | yes |  |
| `data.units` | number | yes |  |
| `data.cashCents` | number | yes |  |
| `data.minPriceCents` | number | no |  |
| `data.maxPriceCents` | number | no |  |
| `data.unitsBought` | number | yes |  |
| `data.unitsSold` | number | yes |  |
| `data.boughtCents` | number | yes |  |
| `data.soldCents` | number | yes |  |
| `data.valueCents` | number | yes |  |
| `data.status` | string | yes |  |
| `data.state` | string | yes |  |
| `data.stateReason` | string | no |  |
| `data.recycleProceeds` | boolean | yes |  |
| `data.recycle` | object | yes |  |
| `data.recycle.recycledCents` | number | yes |  |
| `data.recycle.pendingCents` | number | yes |  |
| `data.recycle.problems` | number | yes |  |
| `data.opsPause` | object | no |  |
| `data.opsPause.at` | string | yes |  |
| `data.opsPause.reason` | string | no |  |
| `data.ladder` | object | yes |  |
| `data.ladder.bids` | ListVaultMarketDealerPoolsItemLadderBids[] | yes |  |
| `data.ladder.asks` | ListVaultMarketDealerPoolsItemLadderBids[] | yes |  |
| `data.ladder.bidLimit` | string | no | One of: `floor` \| `ceiling` \| `no_units` \| `no_cash` \| `curve_end`. |
| `data.ladder.askLimit` | string | no | One of: `floor` \| `ceiling` \| `no_units` \| `no_cash` \| `curve_end`. |
| `data.legs` | ListVaultMarketDealerPoolsItemLegs[] | yes |  |
| `data.legs.orderId` | string | yes |  |
| `data.legs.side` | string | yes |  |
| `data.legs.level` | number | yes |  |
| `data.legs.priceCents` | number | yes |  |
| `data.legs.createdAt` | string | yes |  |
| `data.checkedAt` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.closedAt` | string | no |  |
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
      "bookKey": "string",
      "kind": "string",
      "delta": 0,
      "feeBps": 0,
      "spotCents": 0,
      "startSpotCents": 0,
      "depth": 0,
      "units": 0,
      "cashCents": 0,
      "minPriceCents": 0,
      "maxPriceCents": 0,
      "unitsBought": 0,
      "unitsSold": 0,
      "boughtCents": 0,
      "soldCents": 0,
      "valueCents": 0,
      "status": "string",
      "state": "string",
      "stateReason": "string",
      "recycleProceeds": true,
      "recycle": {
        "recycledCents": 0,
        "pendingCents": 0,
        "problems": 0
      },
      "opsPause": {
        "at": "string",
        "reason": "string"
      },
      "ladder": {
        "bids": [
          {
            "side": "ask",
            "level": 0,
            "priceCents": 0,
            "spotAfterCents": 0
          }
        ],
        "asks": [
          {
            "side": "ask",
            "level": 0,
            "priceCents": 0,
            "spotAfterCents": 0
          }
        ],
        "bidLimit": "floor",
        "askLimit": "floor"
      },
      "legs": [
        {
          "orderId": "string",
          "side": "string",
          "level": 0,
          "priceCents": 0,
          "createdAt": "string"
        }
      ],
      "checkedAt": "string",
      "createdAt": "string",
      "closedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/dealer/pools" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/dealer/pools', {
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
    "https://crossly.net/api/v1/vault-markets/dealer/pools",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/dealer/pools", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/dealer/pools');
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

uri = URI('https://crossly.net/api/v1/vault-markets/dealer/pools')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/dealer/pools"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketdealerpools](https://crossly.net/docs/ref-listvaultmarketdealerpools). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
