<!-- Synced from https://crossly.net/shop/docs/ref-getbuyervaultmarketpredictionevent.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One expiry’s markets with your holdings in each and their real worst and best case across them.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyervaultmarketpredictionevent](https://crossly.net/shop/docs/ref-getbuyervaultmarketpredictionevent)**, the always-current version.

## One expiry’s markets with your holdings in each and their real worst and best case across them.

**`GET https://crossly.net/api/v1/buyer/vault-markets/predictions/events/{id}`** — One expiry’s markets with your holdings in each and their real worst and best case across them.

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
| `eventId` | string | yes |  |
| `expiryDay` | string | yes |  |
| `seriesCode` | string | yes |  |
| `unit` | string | yes | One of: `cents` \| `points`. |
| `venue` | string | yes | One of: `self` \| `partner` \| `paper`. |
| `playMoney` | boolean | yes |  |
| `bucketSet` | boolean | yes |  |
| `markets` | GetBuyerVaultMarketPredictionEventResponseMarkets[] | yes |  |
| `markets.id` | string | yes |  |
| `markets.ticker` | string | yes |  |
| `markets.title` | string | yes |  |
| `markets.shape` | string | yes | One of: `range` \| `bucket` \| `close_above` \| `close_below` \| `touch` \| `outperform`. |
| `markets.strike` | number | no |  |
| `markets.strikeLow` | number | no |  |
| `markets.strikeHigh` | number | no |  |
| `markets.status` | string | yes |  |
| `markets.yes` | number | yes |  |
| `markets.no` | number | yes |  |
| `markets.costCents` | number | yes |  |
| `risk` | object | yes |  |
| `risk.costCents` | number | yes | What was paid for what is held now, cents. |
| `risk.guaranteedCents` | number | yes | The least the holdings pay back whatever the value (cents). |
| `risk.bestCents` | number | yes | The most they can pay back. |
| `risk.worstLossCents` | number | yes | cost - guaranteed, never below 0: what can really be lost. |
| `risk.bestGainCents` | number | yes | best - cost: what can be won at most (may be negative). |
| `risk.grossAtRiskCents` | number | yes | The sum of every market's own cost: what is at risk without netting. |
| `risk.nettedCents` | number | yes | grossAtRisk - worstLoss: what netting gives back as room. |
| `mergeableSets` | number | yes |  |
| `conversions` | object | no |  |
| `conversions.split` | string | yes |  |
| `conversions.merge` | string | yes |  |
| `conversions.convert` | string | yes |  |
| `note` | string | yes |  |

```json
{
  "eventId": "string",
  "expiryDay": "string",
  "seriesCode": "string",
  "unit": "cents",
  "venue": "self",
  "playMoney": true,
  "bucketSet": true,
  "markets": [
    {
      "id": "string",
      "ticker": "string",
      "title": "string",
      "shape": "range",
      "strike": 0,
      "strikeLow": 0,
      "strikeHigh": 0,
      "status": "string",
      "yes": 0,
      "no": 0,
      "costCents": 0
    }
  ],
  "risk": {
    "costCents": 0,
    "guaranteedCents": 0,
    "bestCents": 0,
    "worstLossCents": 0,
    "bestGainCents": 0,
    "grossAtRiskCents": 0,
    "nettedCents": 0
  },
  "mergeableSets": 0,
  "conversions": {
    "split": "string",
    "merge": "string",
    "convert": "string"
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
curl -X GET "https://crossly.net/api/v1/buyer/vault-markets/predictions/events/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/vault-markets/predictions/events/{id}', {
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
    "https://crossly.net/api/v1/buyer/vault-markets/predictions/events/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/vault-markets/predictions/events/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/vault-markets/predictions/events/{id}');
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

uri = URI('https://crossly.net/api/v1/buyer/vault-markets/predictions/events/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/vault-markets/predictions/events/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyervaultmarketpredictionevent](https://crossly.net/shop/docs/ref-getbuyervaultmarketpredictionevent). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
