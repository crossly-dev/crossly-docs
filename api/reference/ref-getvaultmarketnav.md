<!-- Synced from https://crossly.net/docs/ref-getvaultmarketnav.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Mark NAV, bid NAV (the resting bids) and liquidation NAV (the bids at 20% of ADV for 10 days), holding by holding, each with its ASC 820 level, mark quality and source, and your administrator's price when uploaded.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketnav](https://crossly.net/docs/ref-getvaultmarketnav)**, the always-current version.

## Mark NAV, bid NAV (the resting bids) and liquidation NAV (the bids at 20% of ADV for 10 days), holding by holding, each with its ASC 820 level, mark quality and source, and your administrator's price when uploaded.

**`GET https://crossly.net/api/v1/vault-markets/nav`** — Mark NAV, bid NAV (the resting bids) and liquidation NAV (the bids at 20% of ADV for 10 days), holding by holding, each with its ASC 820 level, mark quality and source, and your administrator's price when uploaded.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `account` | object | yes |  |
| `account.accountId` | string | yes |  |
| `account.kind` | string | yes | One of: `individual` \| `subaccount`. |
| `account.label` | string | yes |  |
| `account.subaccountId` | string | no |  |
| `account.entityId` | string | no |  |
| `asOf` | string | yes |  |
| `currency` | string | yes |  |
| `totals` | object | yes |  |
| `totals.administratorNav` | object | no |  |
| `totals.administratorNav.cents` | number | yes |  |
| `totals.administratorNav.keysPriced` | number | yes |  |
| `totals.administratorNav.keys` | number | yes |  |
| `totals.administratorNav.label` | string | yes |  |
| `totals.level2Cents` | number | yes |  |
| `totals.level3Cents` | number | yes |  |
| `totals.markNavCents` | number | yes |  |
| `totals.bidNavCents` | number | yes |  |
| `totals.liquidationNavCents` | number | yes |  |
| `totals.onLoanAtMarkCents` | number | yes |  |
| `totals.unmarkedUnits` | number | yes |  |
| `totals.units` | number | yes |  |
| `holdings` | GetVaultMarketNavResponseHoldings[] | yes |  |
| `holdings.bookKey` | string | yes |  |
| `holdings.title` | string | yes |  |
| `holdings.category` | string | no |  |
| `holdings.grader` | string | no |  |
| `holdings.units` | number | yes |  |
| `holdings.sellableUnits` | number | yes |  |
| `holdings.pledgedUnits` | number | yes |  |
| `holdings.lentUnits` | number | yes |  |
| `holdings.insuredValueCents` | number | no |  |
| `holdings.mark` | object | yes |  |
| `holdings.mark.cents` | number | no |  |
| `holdings.mark.quality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `holdings.mark.source` | string | yes |  |
| `holdings.mark.trades` | number | yes |  |
| `holdings.mark.day` | string | no |  |
| `holdings.mark.confidenceBps` | number | no |  |
| `holdings.asc820` | object | yes |  |
| `holdings.asc820.reason` | string | yes |  |
| `holdings.markValueCents` | number | yes |  |
| `holdings.bid` | object | yes |  |
| `holdings.bid.bestCents` | number | yes |  |
| `holdings.bid.depthUnits` | number | yes |  |
| `holdings.bid.proceedsCents` | number | yes |  |
| `holdings.bid.unitsFilled` | number | yes |  |
| `holdings.liquidation` | object | yes |  |
| `holdings.liquidation.advUnits` | number | yes |  |
| `holdings.liquidation.proceedsCents` | number | yes |  |
| `holdings.liquidation.unitsSold` | number | yes |  |
| `holdings.liquidation.unitsUnsold` | number | yes |  |
| `holdings.liquidation.paceCapUnits` | number | yes |  |
| `holdings.administratorMark` | object | no |  |
| `holdings.administratorMark.label` | string | yes |  |
| `holdings.administratorMark.cents` | number | yes |  |
| `holdings.administratorMark.day` | string | yes |  |
| `holdings.administratorMark.administrator` | string | yes |  |
| `options` | object | no |  |
| `options.positions` | GetVaultMarketNavResponseOptionsPositions[] | yes |  |
| `options.positions.symbol` | string | yes |  |
| `options.positions.underlying` | string | yes |  |
| `options.positions.venue` | string | yes | One of: `self` \| `partner`. |
| `options.positions.qtyMilli` | number | yes |  |
| `options.positions.markCents` | number | no |  |
| `options.positions.valueCents` | number | no |  |
| `options.positions.unrealizedCents` | number | no |  |
| `options.valueCents` | number | yes |  |
| `options.asc820Level` | number | yes |  |
| `options.label` | string | yes |  |
| `policy` | string[] | yes |  |

```json
{
  "account": {
    "accountId": "string",
    "kind": "individual",
    "label": "string",
    "subaccountId": "string",
    "entityId": "string"
  },
  "asOf": "string",
  "currency": "string",
  "totals": {
    "administratorNav": {
      "cents": 0,
      "keysPriced": 0,
      "keys": 0,
      "label": "string"
    },
    "level2Cents": 0,
    "level3Cents": 0,
    "markNavCents": 0,
    "bidNavCents": 0,
    "liquidationNavCents": 0,
    "onLoanAtMarkCents": 0,
    "unmarkedUnits": 0,
    "units": 0
  },
  "holdings": [
    {
      "bookKey": "string",
      "title": "string",
      "category": "string",
      "grader": "string",
      "units": 0,
      "sellableUnits": 0,
      "pledgedUnits": 0,
      "lentUnits": 0,
      "insuredValueCents": 0,
      "mark": {
        "cents": 0,
        "quality": "none",
        "source": "string",
        "trades": 0,
        "day": "string",
        "confidenceBps": 0
      },
      "asc820": {
        "reason": "string"
      },
      "markValueCents": 0,
      "bid": {
        "bestCents": 0,
        "depthUnits": 0,
        "proceedsCents": 0,
        "unitsFilled": 0
      },
      "liquidation": {
        "advUnits": 0,
        "proceedsCents": 0,
        "unitsSold": 0,
        "unitsUnsold": 0,
        "paceCapUnits": 0
      },
      "administratorMark": {
        "label": "string",
        "cents": 0,
        "day": "string",
        "administrator": "string"
      }
    }
  ],
  "options": {
    "positions": [
      {
        "symbol": "string",
        "underlying": "string",
        "venue": "self",
        "qtyMilli": 0,
        "markCents": 0,
        "valueCents": 0,
        "unrealizedCents": 0
      }
    ],
    "valueCents": 0,
    "asc820Level": 0,
    "label": "string"
  },
  "policy": [
    "string"
  ]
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
curl -X GET "https://crossly.net/api/v1/vault-markets/nav" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/nav', {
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
    "https://crossly.net/api/v1/vault-markets/nav",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/nav", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/nav');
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

uri = URI('https://crossly.net/api/v1/vault-markets/nav')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/nav"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketnav](https://crossly.net/docs/ref-getvaultmarketnav). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
