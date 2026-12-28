<!-- Synced from https://crossly.net/docs/ref-getvaultmarkettca.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your pro orders in a window (`from`, `to`; default 90 days) with arrival mark and mid, average fill, implementation shortfall, slippage, fill rate and time to fill.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarkettca](https://crossly.net/docs/ref-getvaultmarkettca)**, the always-current version.

## Your pro orders in a window (`from`, `to`; default 90 days) with arrival mark and mid, average fill, implementation shortfall, slippage, fill rate and time to fill.

**`GET https://crossly.net/api/v1/vault-markets/tca`** — Your pro orders in a window (`from`, `to`; default 90 days) with arrival mark and mid, average fill, implementation shortfall, slippage, fill rate and time to fill.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `account` | object | yes |  |
| `account.accountId` | string | yes |  |
| `account.label` | string | yes |  |
| `from` | string | yes |  |
| `to` | string | yes |  |
| `summary` | object | yes |  |
| `summary.orders` | number | yes |  |
| `summary.unitsOrdered` | number | yes |  |
| `summary.unitsFilled` | number | yes |  |
| `summary.avgShortfallBps` | number | no |  |
| `summary.avgSlippageVsMidBps` | number | no |  |
| `summary.avgEffectiveSpreadBps` | number | no |  |
| `items` | GetVaultMarketTcaResponseItems[] | yes |  |
| `items.title` | string | yes |  |
| `items.orderId` | string | yes |  |
| `items.bookKey` | string | yes |  |
| `items.side` | string | yes | One of: `buy` \| `sell`. |
| `items.type` | string | yes |  |
| `items.tif` | string | yes |  |
| `items.source` | string | yes |  |
| `items.status` | string | yes |  |
| `items.quantity` | number | yes |  |
| `items.filledQuantity` | number | yes |  |
| `items.fillRate` | number | yes |  |
| `items.createdAt` | string | yes |  |
| `items.arrival` | object | yes |  |
| `items.arrival.markCents` | number | no |  |
| `items.arrival.markQuality` | string | no |  |
| `items.arrival.source` | string | yes |  |
| `items.arrival.bidCents` | number | no |  |
| `items.arrival.askCents` | number | no |  |
| `items.arrival.midCents` | number | no |  |
| `items.avgFillCents` | number | no |  |
| `items.implementationShortfall` | object | yes |  |
| `items.implementationShortfall.executedBps` | number | no |  |
| `items.implementationShortfall.opportunityBps` | number | no |  |
| `items.implementationShortfall.totalBps` | number | no |  |
| `items.implementationShortfall.endMarkCents` | number | no |  |
| `items.implementationShortfall.note` | string | no |  |
| `items.slippage` | object | yes |  |
| `items.slippage.vsArrivalMidBps` | number | no |  |
| `items.slippage.vsIntervalVwapBps` | number | no |  |
| `items.slippage.intervalVwapCents` | number | no |  |
| `items.effectiveSpreadBps` | number | no |  |
| `items.quotedSpreadBps` | number | no |  |
| `items.timeToFirstFillMs` | number | no |  |
| `items.timeToLastFillMs` | number | no |  |
| `items.notionalAtArrivalCents` | number | yes |  |
| `items.note` | string | yes |  |
| `options` | object | yes |  |
| `options.fills` | GetVaultMarketTcaResponseOptionsFills[] | yes |  |
| `options.fills.fillId` | string | yes |  |
| `options.fills.symbol` | string | yes |  |
| `options.fills.side` | string | yes | One of: `buy` \| `sell`. |
| `options.fills.priceCents` | number | yes |  |
| `options.fills.qtyMilli` | number | yes |  |
| `options.fills.at` | string | yes |  |
| `options.fills.dailyPriceCents` | number | no |  |
| `options.fills.slippageVsDailyBps` | number | no |  |
| `options.avgSlippageVsDailyBps` | number | no |  |
| `options.note` | string | yes |  |
| `note` | string | yes |  |

```json
{
  "account": {
    "accountId": "string",
    "label": "string"
  },
  "from": "string",
  "to": "string",
  "summary": {
    "orders": 0,
    "unitsOrdered": 0,
    "unitsFilled": 0,
    "avgShortfallBps": 0,
    "avgSlippageVsMidBps": 0,
    "avgEffectiveSpreadBps": 0
  },
  "items": [
    {
      "title": "string",
      "orderId": "string",
      "bookKey": "string",
      "side": "buy",
      "type": "string",
      "tif": "string",
      "source": "string",
      "status": "string",
      "quantity": 0,
      "filledQuantity": 0,
      "fillRate": 0,
      "createdAt": "string",
      "arrival": {
        "markCents": 0,
        "markQuality": "string",
        "source": "string",
        "bidCents": 0,
        "askCents": 0,
        "midCents": 0
      },
      "avgFillCents": 0,
      "implementationShortfall": {
        "executedBps": 0,
        "opportunityBps": 0,
        "totalBps": 0,
        "endMarkCents": 0,
        "note": "string"
      },
      "slippage": {
        "vsArrivalMidBps": 0,
        "vsIntervalVwapBps": 0,
        "intervalVwapCents": 0
      },
      "effectiveSpreadBps": 0,
      "quotedSpreadBps": 0,
      "timeToFirstFillMs": 0,
      "timeToLastFillMs": 0,
      "notionalAtArrivalCents": 0,
      "note": "string"
    }
  ],
  "options": {
    "fills": [
      {
        "fillId": "string",
        "symbol": "string",
        "side": "buy",
        "priceCents": 0,
        "qtyMilli": 0,
        "at": "string",
        "dailyPriceCents": 0,
        "slippageVsDailyBps": 0
      }
    ],
    "avgSlippageVsDailyBps": 0,
    "note": "string"
  },
  "note": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/tca" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/tca', {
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
    "https://crossly.net/api/v1/vault-markets/tca",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/tca", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/tca');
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

uri = URI('https://crossly.net/api/v1/vault-markets/tca')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/tca"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarkettca](https://crossly.net/docs/ref-getvaultmarkettca). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
