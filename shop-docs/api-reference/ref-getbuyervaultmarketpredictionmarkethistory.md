<!-- Synced from https://crossly.net/shop/docs/ref-getbuyervaultmarketpredictionmarkethistory.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A prediction market’s probability over time (display only, never a mark), candles on the Yes price, volume and open interest (`range` 1d, 1w, 1m, all; `venue` live or paper).

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyervaultmarketpredictionmarkethistory](https://crossly.net/shop/docs/ref-getbuyervaultmarketpredictionmarkethistory)**, the always-current version.

## A prediction market’s probability over time (display only, never a mark), candles on the Yes price, volume and open interest (`range` 1d, 1w, 1m, all; `venue` live or paper).

**`GET https://crossly.net/api/v1/buyer/vault-markets/predictions/markets/{id}/history`** — A prediction market’s probability over time (display only, never a mark), candles on the Yes price, volume and open interest (`range` 1d, 1w, 1m, all; `venue` live or paper).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `marketId` | string | yes |  |
| `venue` | string | yes | One of: `self` \| `partner` \| `paper`. |
| `playMoney` | boolean | yes |  |
| `range` | string | yes | One of: `all` \| `1d` \| `1w` \| `1m`. |
| `bucketMinutes` | number | yes |  |
| `points` | GetBuyerVaultMarketPredictionMarketHistoryResponsePoints[] | yes |  |
| `points.t` | string | yes |  |
| `points.probabilityBps` | number | no |  |
| `points.yesBidCents` | number | no |  |
| `points.yesAskCents` | number | no |  |
| `points.volumeContracts` | number | yes |  |
| `points.openInterest` | number | yes |  |
| `candles` | GetBuyerVaultMarketPredictionMarketHistoryResponseCandles[] | yes |  |
| `candles.t` | string | yes |  |
| `candles.open` | number | yes |  |
| `candles.high` | number | yes |  |
| `candles.low` | number | yes |  |
| `candles.close` | number | yes |  |
| `candles.volume` | number | yes |  |
| `now` | object | yes |  |
| `now.volume24hContracts` | number | yes |  |
| `now.probabilityBps` | number | no |  |
| `now.basis` | string | yes | One of: `none` \| `mid` \| `last`. |
| `now.quality` | string | yes |  |
| `now.yesBidCents` | number | no |  |
| `now.yesAskCents` | number | no |  |
| `now.lastYesCents` | number | no |  |
| `now.volumeContracts` | number | yes |  |
| `now.openInterest` | number | yes |  |
| `note` | string | yes |  |

```json
{
  "marketId": "string",
  "venue": "self",
  "playMoney": true,
  "range": "all",
  "bucketMinutes": 0,
  "points": [
    {
      "t": "string",
      "probabilityBps": 0,
      "yesBidCents": 0,
      "yesAskCents": 0,
      "volumeContracts": 0,
      "openInterest": 0
    }
  ],
  "candles": [
    {
      "t": "string",
      "open": 0,
      "high": 0,
      "low": 0,
      "close": 0,
      "volume": 0
    }
  ],
  "now": {
    "volume24hContracts": 0,
    "probabilityBps": 0,
    "basis": "none",
    "quality": "string",
    "yesBidCents": 0,
    "yesAskCents": 0,
    "lastYesCents": 0,
    "volumeContracts": 0,
    "openInterest": 0
  },
  "note": "string"
}
```

**400** — Error

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X GET "https://crossly.net/api/v1/buyer/vault-markets/predictions/markets/{id}/history" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/vault-markets/predictions/markets/{id}/history', {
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
    "https://crossly.net/api/v1/buyer/vault-markets/predictions/markets/{id}/history",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/vault-markets/predictions/markets/{id}/history", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/vault-markets/predictions/markets/{id}/history');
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

uri = URI('https://crossly.net/api/v1/buyer/vault-markets/predictions/markets/{id}/history')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/vault-markets/predictions/markets/{id}/history"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyervaultmarketpredictionmarkethistory](https://crossly.net/shop/docs/ref-getbuyervaultmarketpredictionmarkethistory). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
