<!-- Synced from https://crossly.net/docs/ref-getvaultmarketoptioncontract.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One option contract: its terms, the self-venue book and tape, its published daily settlement prices and, once settled, its settlement (value, source, flagged, and the hash chained to the previous settlement).

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketoptioncontract](https://crossly.net/docs/ref-getvaultmarketoptioncontract)**, the always-current version.

## One option contract: its terms, the self-venue book and tape, its published daily settlement prices and, once settled, its settlement (value, source, flagged, and the hash chained to the previous settlement).

**`GET https://crossly.net/api/v1/vault-markets/options/contracts/{id}`** — One option contract: its terms, the self-venue book and tape, its published daily settlement prices and, once settled, its settlement (value, source, flagged, and the hash chained to the previous settlement).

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
| `contract` | object | yes |  |
| `contract.id` | string | yes |  |
| `contract.symbol` | string | yes |  |
| `contract.type` | string | yes | One of: `put` \| `call`. |
| `contract.strikeCents` | number | yes |  |
| `contract.expiryDay` | string | yes |  |
| `contract.expiresAt` | string | yes |  |
| `contract.cycle` | string | yes | One of: `weekly` \| `monthly`. |
| `contract.status` | string | yes | One of: `expired` \| `open` \| `delisted` \| `settled` \| `frozen`. |
| `contract.lastPriceCents` | number | no |  |
| `contract.openInterestMilli` | number | yes |  |
| `contract.partnerSymbol` | string | no |  |
| `contract.seriesId` | string | yes |  |
| `contract.underlyingKind` | string | yes | One of: `key` \| `share` \| `index`. |
| `contract.underlying` | string | yes |  |
| `contract.underlyingName` | string | yes |  |
| `contract.code` | string | yes |  |
| `book` | object | yes |  |
| `book.contractId` | string | yes |  |
| `book.symbol` | string | yes |  |
| `book.status` | string | yes | One of: `expired` \| `open` \| `delisted` \| `settled` \| `frozen`. |
| `book.underlying` | string | yes |  |
| `book.bids` | GetVaultMarketOptionContractBookResponseBids[] | yes |  |
| `book.bids.priceCents` | number | yes |  |
| `book.bids.qtyMilli` | number | yes |  |
| `book.bids.orders` | number | yes |  |
| `book.asks` | GetVaultMarketOptionContractBookResponseBids[] | yes |  |
| `book.asks.priceCents` | number | yes |  |
| `book.asks.qtyMilli` | number | yes |  |
| `book.asks.orders` | number | yes |  |
| `book.bestBidCents` | number | yes |  |
| `book.bestAskCents` | number | yes |  |
| `book.trades` | GetVaultMarketOptionContractBookResponseTrades[] | yes |  |
| `book.trades.id` | string | yes |  |
| `book.trades.priceCents` | number | yes |  |
| `book.trades.qtyMilli` | number | yes |  |
| `book.trades.takerSide` | string | no |  |
| `book.trades.venue` | string | yes | One of: `self` \| `partner`. |
| `book.trades.at` | string | yes |  |
| `daily` | ListVaultMarketOptionContractDailyItem[] | yes |  |
| `daily.day` | string | yes |  |
| `daily.priceCents` | number | yes |  |
| `daily.method` | string | yes |  |
| `daily.iv` | number | no |  |
| `daily.underlyingCents` | number | no |  |
| `daily.openInterestMilli` | number | yes |  |
| `daily.volumeMilli` | number | yes |  |
| `daily.hash` | string | yes |  |
| `settlement` | object | no |  |
| `settlement.contractId` | string | yes |  |
| `settlement.valueCents` | number | yes |  |
| `settlement.source` | string | yes |  |
| `settlement.sourceDay` | string | yes |  |
| `settlement.flagged` | boolean | yes |  |
| `settlement.note` | string | yes |  |
| `settlement.payload` | object | yes |  |
| `settlement.prevHash` | string | yes |  |
| `settlement.hash` | string | yes |  |
| `settlement.seq` | number | yes |  |
| `settlement.at` | string | yes |  |

```json
{
  "contract": {
    "id": "string",
    "symbol": "string",
    "type": "put",
    "strikeCents": 0,
    "expiryDay": "string",
    "expiresAt": "string",
    "cycle": "weekly",
    "status": "expired",
    "lastPriceCents": 0,
    "openInterestMilli": 0,
    "partnerSymbol": "string",
    "seriesId": "string",
    "underlyingKind": "key",
    "underlying": "string",
    "underlyingName": "string",
    "code": "string"
  },
  "book": {
    "contractId": "string",
    "symbol": "string",
    "status": "expired",
    "underlying": "string",
    "bids": [
      {
        "priceCents": 0,
        "qtyMilli": 0,
        "orders": 0
      }
    ],
    "asks": [
      {
        "priceCents": 0,
        "qtyMilli": 0,
        "orders": 0
      }
    ],
    "bestBidCents": 0,
    "bestAskCents": 0,
    "trades": [
      {
        "id": "string",
        "priceCents": 0,
        "qtyMilli": 0,
        "takerSide": "string",
        "venue": "self",
        "at": "string"
      }
    ]
  },
  "daily": [
    {
      "day": "string",
      "priceCents": 0,
      "method": "string",
      "iv": 0,
      "underlyingCents": 0,
      "openInterestMilli": 0,
      "volumeMilli": 0,
      "hash": "string"
    }
  ],
  "settlement": {
    "contractId": "string",
    "valueCents": 0,
    "source": "string",
    "sourceDay": "string",
    "flagged": true,
    "note": "string",
    "payload": {},
    "prevHash": "string",
    "hash": "string",
    "seq": 0,
    "at": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/options/contracts/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/options/contracts/{id}', {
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
    "https://crossly.net/api/v1/vault-markets/options/contracts/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/options/contracts/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/options/contracts/{id}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/options/contracts/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/options/contracts/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketoptioncontract](https://crossly.net/docs/ref-getvaultmarketoptioncontract). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
