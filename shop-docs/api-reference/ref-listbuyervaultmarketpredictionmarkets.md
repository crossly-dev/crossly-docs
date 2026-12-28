<!-- Synced from https://crossly.net/shop/docs/ref-listbuyervaultmarketpredictionmarkets.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# "Will it hit?" prediction markets on Crossly prices (filter by book key, index slug, kind, status, expiry or text): strike, expiry, best Yes bid and ask, last price and the probability (the market's own price, display only).

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-listbuyervaultmarketpredictionmarkets](https://crossly.net/shop/docs/ref-listbuyervaultmarketpredictionmarkets)**, the always-current version.

## "Will it hit?" prediction markets on Crossly prices (filter by book key, index slug, kind, status, expiry or text): strike, expiry, best Yes bid and ask, last price and the probability (the market's own price, display only).

**`GET https://crossly.net/api/v1/buyer/vault-markets/predictions/markets`** — "Will it hit?" prediction markets on Crossly prices (filter by book key, index slug, kind, status, expiry or text): strike, expiry, best Yes bid and ask, last price and the probability (the market's own price, display only).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListBuyerVaultMarketPredictionMarketsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.ticker` | string | yes |  |
| `data.title` | string | yes |  |
| `data.shape` | string | yes |  |
| `data.underlyingKind` | string | yes | One of: `index` \| `book_key` \| `category_pair`. |
| `data.bookKey` | string | no |  |
| `data.indexId` | string | no |  |
| `data.indexBId` | string | no |  |
| `data.underlyingName` | string | yes |  |
| `data.underlyingNameB` | string | no |  |
| `data.strike` | number | no |  |
| `data.strikeLow` | number | no |  |
| `data.strikeHigh` | number | no |  |
| `data.unit` | string | yes | One of: `cents` \| `points`. |
| `data.strikeLabel` | string | no |  |
| `data.eventId` | string | yes |  |
| `data.seriesId` | string | yes |  |
| `data.proposed` | boolean | yes |  |
| `data.expiryDay` | string | yes |  |
| `data.closesAt` | string | yes |  |
| `data.status` | string | yes |  |
| `data.haltedReason` | string | no |  |
| `data.yesBidCents` | number | no |  |
| `data.yesAskCents` | number | no |  |
| `data.lastYesCents` | number | no |  |
| `data.volumeContracts` | number | yes |  |
| `data.openInterest` | number | yes |  |
| `data.seriesCode` | string | yes |  |
| `data.probability` | object | yes |  |
| `data.probability.label` | string | yes |  |
| `data.probability.practice` | boolean | yes |  |
| `data.probability.bps` | number | no |  |
| `data.probability.basis` | string | yes | One of: `none` \| `mid` \| `last`. |
| `data.probability.quality` | string | yes |  |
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
      "unit": "cents",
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
curl -X GET "https://crossly.net/api/v1/buyer/vault-markets/predictions/markets" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/vault-markets/predictions/markets', {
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
    "https://crossly.net/api/v1/buyer/vault-markets/predictions/markets",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/vault-markets/predictions/markets", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/vault-markets/predictions/markets');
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

uri = URI('https://crossly.net/api/v1/buyer/vault-markets/predictions/markets')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/vault-markets/predictions/markets"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-listbuyervaultmarketpredictionmarkets](https://crossly.net/shop/docs/ref-listbuyervaultmarketpredictionmarkets). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
