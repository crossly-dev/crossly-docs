<!-- Synced from https://crossly.net/docs/ref-getvaultmarketprediction.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The prediction markets home: the busiest and soonest-expiring "Will it hit?" markets with their probability (each market's own price, display only), the underlyings with markets, which venue is live, and how many positions you hold.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketprediction](https://crossly.net/docs/ref-getvaultmarketprediction)**, the always-current version.

## The prediction markets home: the busiest and soonest-expiring "Will it hit?" markets with their probability (each market's own price, display only), the underlyings with markets, which venue is live, and how many positions you hold.

**`GET https://crossly.net/api/v1/vault-markets/predictions`** — The prediction markets home: the busiest and soonest-expiring "Will it hit?" markets with their probability (each market's own price, display only), the underlyings with markets, which venue is live, and how many positions you hold.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `venue` | object | yes |  |
| `venue.mode` | string | yes | One of: `self` \| `partner` \| `paper`. |
| `venue.live` | boolean | yes |  |
| `venue.venueName` | string | yes |  |
| `venue.bookRunBy` | string | yes |  |
| `venue.moneyAt` | string | yes |  |
| `venue.missing` | object | yes |  |
| `venue.missing.self` | string[] | yes |  |
| `venue.missing.partner` | string[] | yes |  |
| `venue.missing.live` | string[] | yes |  |
| `venue.termsVersion` | string | no |  |
| `venue.practice` | boolean | yes |  |
| `busiest` | ListVaultMarketPredictionMarketsItem[] | yes |  |
| `busiest.id` | string | yes |  |
| `busiest.ticker` | string | yes |  |
| `busiest.title` | string | yes |  |
| `busiest.shape` | string | yes |  |
| `busiest.underlyingKind` | string | yes | One of: `index` \| `book_key` \| `category_pair`. |
| `busiest.bookKey` | string | no |  |
| `busiest.indexId` | string | no |  |
| `busiest.indexBId` | string | no |  |
| `busiest.underlyingName` | string | yes |  |
| `busiest.underlyingNameB` | string | no |  |
| `busiest.strike` | number | no |  |
| `busiest.strikeLow` | number | no |  |
| `busiest.strikeHigh` | number | no |  |
| `busiest.unit` | string | yes | One of: `points` \| `cents`. |
| `busiest.strikeLabel` | string | no |  |
| `busiest.eventId` | string | yes |  |
| `busiest.seriesId` | string | yes |  |
| `busiest.proposed` | boolean | yes |  |
| `busiest.expiryDay` | string | yes |  |
| `busiest.closesAt` | string | yes |  |
| `busiest.status` | string | yes |  |
| `busiest.haltedReason` | string | no |  |
| `busiest.yesBidCents` | number | no |  |
| `busiest.yesAskCents` | number | no |  |
| `busiest.lastYesCents` | number | no |  |
| `busiest.volumeContracts` | number | yes |  |
| `busiest.openInterest` | number | yes |  |
| `busiest.seriesCode` | string | yes |  |
| `busiest.probability` | object | yes |  |
| `busiest.probability.label` | string | yes |  |
| `busiest.probability.practice` | boolean | yes |  |
| `busiest.probability.bps` | number | no |  |
| `busiest.probability.basis` | string | yes | One of: `none` \| `mid` \| `last`. |
| `busiest.probability.quality` | string | yes |  |
| `expiringSoon` | ListVaultMarketPredictionMarketsItem[] | yes |  |
| `expiringSoon.id` | string | yes |  |
| `expiringSoon.ticker` | string | yes |  |
| `expiringSoon.title` | string | yes |  |
| `expiringSoon.shape` | string | yes |  |
| `expiringSoon.underlyingKind` | string | yes | One of: `index` \| `book_key` \| `category_pair`. |
| `expiringSoon.bookKey` | string | no |  |
| `expiringSoon.indexId` | string | no |  |
| `expiringSoon.indexBId` | string | no |  |
| `expiringSoon.underlyingName` | string | yes |  |
| `expiringSoon.underlyingNameB` | string | no |  |
| `expiringSoon.strike` | number | no |  |
| `expiringSoon.strikeLow` | number | no |  |
| `expiringSoon.strikeHigh` | number | no |  |
| `expiringSoon.unit` | string | yes | One of: `points` \| `cents`. |
| `expiringSoon.strikeLabel` | string | no |  |
| `expiringSoon.eventId` | string | yes |  |
| `expiringSoon.seriesId` | string | yes |  |
| `expiringSoon.proposed` | boolean | yes |  |
| `expiringSoon.expiryDay` | string | yes |  |
| `expiringSoon.closesAt` | string | yes |  |
| `expiringSoon.status` | string | yes |  |
| `expiringSoon.haltedReason` | string | no |  |
| `expiringSoon.yesBidCents` | number | no |  |
| `expiringSoon.yesAskCents` | number | no |  |
| `expiringSoon.lastYesCents` | number | no |  |
| `expiringSoon.volumeContracts` | number | yes |  |
| `expiringSoon.openInterest` | number | yes |  |
| `expiringSoon.seriesCode` | string | yes |  |
| `expiringSoon.probability` | object | yes |  |
| `expiringSoon.probability.label` | string | yes |  |
| `expiringSoon.probability.practice` | boolean | yes |  |
| `expiringSoon.probability.bps` | number | no |  |
| `expiringSoon.probability.basis` | string | yes | One of: `none` \| `mid` \| `last`. |
| `expiringSoon.probability.quality` | string | yes |  |
| `underlyings` | GetVaultMarketPredictionResponseUnderlyings[] | yes |  |
| `underlyings.kind` | string | yes |  |
| `underlyings.ref` | string | yes |  |
| `underlyings.name` | string | yes |  |
| `underlyings.markets` | number | yes |  |
| `myOpenPositions` | number | yes |  |
| `riskLine` | string | yes |  |
| `practiceLabel` | string | yes |  |

```json
{
  "venue": {
    "mode": "self",
    "live": true,
    "venueName": "string",
    "bookRunBy": "string",
    "moneyAt": "string",
    "missing": {
      "self": [
        "string"
      ],
      "partner": [
        "string"
      ],
      "live": [
        "string"
      ]
    },
    "termsVersion": "string",
    "practice": true
  },
  "busiest": [
    {
      "id": "string",
      "ticker": "string",
      "title": "string",
      "shape": "string",
      "underlyingKind": "index",
      "bookKey": "string",
      "indexId": "string",
      "indexBId": "string",
      "underlyingName": "string",
      "underlyingNameB": "string",
      "strike": 0,
      "strikeLow": 0,
      "strikeHigh": 0,
      "unit": "points",
      "strikeLabel": "string",
      "eventId": "string",
      "seriesId": "string",
      "proposed": true,
      "expiryDay": "string",
      "closesAt": "string",
      "status": "string",
      "haltedReason": "string",
      "yesBidCents": 0,
      "yesAskCents": 0,
      "lastYesCents": 0,
      "volumeContracts": 0,
      "openInterest": 0,
      "seriesCode": "string",
      "probability": {
        "label": "string",
        "practice": true,
        "bps": 0,
        "basis": "none",
        "quality": "string"
      }
    }
  ],
  "expiringSoon": [
    {
      "id": "string",
      "ticker": "string",
      "title": "string",
      "shape": "string",
      "underlyingKind": "index",
      "bookKey": "string",
      "indexId": "string",
      "indexBId": "string",
      "underlyingName": "string",
      "underlyingNameB": "string",
      "strike": 0,
      "strikeLow": 0,
      "strikeHigh": 0,
      "unit": "points",
      "strikeLabel": "string",
      "eventId": "string",
      "seriesId": "string",
      "proposed": true,
      "expiryDay": "string",
      "closesAt": "string",
      "status": "string",
      "haltedReason": "string",
      "yesBidCents": 0,
      "yesAskCents": 0,
      "lastYesCents": 0,
      "volumeContracts": 0,
      "openInterest": 0,
      "seriesCode": "string",
      "probability": {
        "label": "string",
        "practice": true,
        "bps": 0,
        "basis": "none",
        "quality": "string"
      }
    }
  ],
  "underlyings": [
    {
      "kind": "string",
      "ref": "string",
      "name": "string",
      "markets": 0
    }
  ],
  "myOpenPositions": 0,
  "riskLine": "string",
  "practiceLabel": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/predictions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/predictions', {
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
    "https://crossly.net/api/v1/vault-markets/predictions",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/predictions", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/predictions');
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

uri = URI('https://crossly.net/api/v1/vault-markets/predictions')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/predictions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketprediction](https://crossly.net/docs/ref-getvaultmarketprediction). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
