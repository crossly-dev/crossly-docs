<!-- Synced from https://crossly.net/docs/ref-getvaultmarketpredictionpaper.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your practice prediction account (play money only, $1,000 to start, never real or convertible): cash, money locked by working orders, positions and working orders.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketpredictionpaper](https://crossly.net/docs/ref-getvaultmarketpredictionpaper)**, the always-current version.

## Your practice prediction account (play money only, $1,000 to start, never real or convertible): cash, money locked by working orders, positions and working orders.

**`GET https://crossly.net/api/v1/vault-markets/predictions/paper`** — Your practice prediction account (play money only, $1,000 to start, never real or convertible): cash, money locked by working orders, positions and working orders.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `playMoney` | boolean | yes |  |
| `label` | string | yes |  |
| `startingCents` | number | yes |  |
| `cashCents` | number | yes |  |
| `lockedCents` | number | yes |  |
| `buyingPowerCents` | number | yes |  |
| `openCostCents` | number | yes |  |
| `positions` | ListVaultMarketPredictionPositionsItem[] | yes |  |
| `positions.id` | string | yes |  |
| `positions.marketId` | string | yes |  |
| `positions.ticker` | string | yes |  |
| `positions.title` | string | yes |  |
| `positions.expiryDay` | string | yes |  |
| `positions.marketStatus` | string | yes |  |
| `positions.venue` | string | yes | One of: `self` \| `partner` \| `paper`. |
| `positions.playMoney` | boolean | yes |  |
| `positions.side` | string | no |  |
| `positions.contracts` | number | yes |  |
| `positions.costCents` | number | yes |  |
| `positions.realizedCents` | number | yes |  |
| `positions.feesCents` | number | yes |  |
| `positions.valueCents` | number | no |  |
| `positions.maxPayoutCents` | number | yes |  |
| `positions.status` | string | yes |  |
| `positions.payoutCents` | number | no |  |
| `positions.refundCents` | number | no |  |
| `positions.settledAt` | string | no |  |
| `positions.shareCardId` | string | no |  |
| `workingOrders` | GetVaultMarketPredictionPaperResponseWorkingOrders[] | yes |  |
| `workingOrders.title` | string | yes |  |
| `workingOrders.id` | string | yes |  |
| `workingOrders.marketId` | string | yes |  |
| `workingOrders.venue` | string | yes | One of: `self` \| `partner` \| `paper`. |
| `workingOrders.action` | string | yes |  |
| `workingOrders.side` | string | yes | One of: `no` \| `yes`. |
| `workingOrders.priceCents` | number | yes |  |
| `workingOrders.bookPriceCents` | number | yes |  |
| `workingOrders.reduceOnly` | boolean | yes |  |
| `workingOrders.type` | string | yes |  |
| `workingOrders.tif` | string | yes |  |
| `workingOrders.postOnly` | boolean | yes |  |
| `workingOrders.quantity` | number | yes |  |
| `workingOrders.filled` | number | yes |  |
| `workingOrders.status` | string | yes |  |
| `workingOrders.expiresAt` | string | no |  |
| `workingOrders.clientOrderId` | string | no |  |
| `workingOrders.lockedCents` | number | yes |  |
| `workingOrders.feeCents` | number | yes |  |
| `workingOrders.costCents` | number | yes |  |
| `workingOrders.cancelReason` | string | no |  |
| `workingOrders.source` | string | yes |  |
| `workingOrders.createdAt` | string | yes |  |
| `workingOrders.doneAt` | string | no |  |
| `workingOrders.playMoney` | boolean | yes |  |
| `workingOrders.fills` | object[] | yes |  |

```json
{
  "playMoney": true,
  "label": "string",
  "startingCents": 0,
  "cashCents": 0,
  "lockedCents": 0,
  "buyingPowerCents": 0,
  "openCostCents": 0,
  "positions": [
    {
      "id": "string",
      "marketId": "string",
      "ticker": "string",
      "title": "string",
      "expiryDay": "string",
      "marketStatus": "string",
      "venue": "self",
      "playMoney": true,
      "side": "string",
      "contracts": 0,
      "costCents": 0,
      "realizedCents": 0,
      "feesCents": 0,
      "valueCents": 0,
      "maxPayoutCents": 0,
      "status": "string",
      "payoutCents": 0,
      "refundCents": 0,
      "settledAt": "string",
      "shareCardId": "string"
    }
  ],
  "workingOrders": [
    {
      "title": "string",
      "id": "string",
      "marketId": "string",
      "venue": "self",
      "action": "string",
      "side": "no",
      "priceCents": 0,
      "bookPriceCents": 0,
      "reduceOnly": true,
      "type": "string",
      "tif": "string",
      "postOnly": true,
      "quantity": 0,
      "filled": 0,
      "status": "string",
      "expiresAt": "string",
      "clientOrderId": "string",
      "lockedCents": 0,
      "feeCents": 0,
      "costCents": 0,
      "cancelReason": "string",
      "source": "string",
      "createdAt": "string",
      "doneAt": "string",
      "playMoney": true,
      "fills": [
        {}
      ]
    }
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
curl -X GET "https://crossly.net/api/v1/vault-markets/predictions/paper" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/predictions/paper', {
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
    "https://crossly.net/api/v1/vault-markets/predictions/paper",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/predictions/paper", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/predictions/paper');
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

uri = URI('https://crossly.net/api/v1/vault-markets/predictions/paper')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/predictions/paper"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketpredictionpaper](https://crossly.net/docs/ref-getvaultmarketpredictionpaper). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
