<!-- Synced from https://crossly.net/docs/ref-getvaultmarketshareseryhistory.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A series’ full price history: OHLC candles of every share-book fill (`interval` 1h, 1d or 1w), the offering price, the change since the offering, and the appraisal history beside it. Share prices are display only, never a mark.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketshareseryhistory](https://crossly.net/docs/ref-getvaultmarketshareseryhistory)**, the always-current version.

## A series’ full price history: OHLC candles of every share-book fill (`interval` 1h, 1d or 1w), the offering price, the change since the offering, and the appraisal history beside it. Share prices are display only, never a mark.

**`GET https://crossly.net/api/v1/vault-markets/shares/series/{id}/history`** — A series’ full price history: OHLC candles of every share-book fill (`interval` 1h, 1d or 1w), the offering price, the change since the offering, and the appraisal history beside it. Share prices are display only, never a mark.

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
| `seriesId` | string | yes |  |
| `code` | string | yes |  |
| `interval` | string | yes | One of: `1d` \| `1w` \| `1h`. |
| `offeringPriceCents` | number | yes |  |
| `offeringAt` | string | no |  |
| `tradingSince` | string | no |  |
| `lastPriceCents` | number | yes |  |
| `changeSinceOfferingBps` | number | no |  |
| `trades` | number | yes |  |
| `sharesTraded` | number | yes |  |
| `high` | number | no |  |
| `low` | number | no |  |
| `candles` | GetVaultMarketShareSeryHistoryResponseCandles[] | yes |  |
| `candles.t` | string | yes |  |
| `candles.open` | number | yes |  |
| `candles.high` | number | yes |  |
| `candles.low` | number | yes |  |
| `candles.close` | number | yes |  |
| `candles.shares` | number | yes |  |
| `candles.trades` | number | yes |  |
| `candles.notionalCents` | number | yes |  |
| `appraisals` | ListVaultMarketShareSeryAppraisalsItem[] | yes |  |
| `appraisals.id` | string | yes |  |
| `appraisals.cents` | number | yes |  |
| `appraisals.source` | string | yes |  |
| `appraisals.appraiser` | string | no |  |
| `appraisals.statementId` | string | no |  |
| `appraisals.hash` | string | no |  |
| `appraisals.note` | string | no |  |
| `appraisals.appraisedAt` | string | yes |  |
| `note` | string | yes |  |

```json
{
  "seriesId": "string",
  "code": "string",
  "interval": "1d",
  "offeringPriceCents": 0,
  "offeringAt": "string",
  "tradingSince": "string",
  "lastPriceCents": 0,
  "changeSinceOfferingBps": 0,
  "trades": 0,
  "sharesTraded": 0,
  "high": 0,
  "low": 0,
  "candles": [
    {
      "t": "string",
      "open": 0,
      "high": 0,
      "low": 0,
      "close": 0,
      "shares": 0,
      "trades": 0,
      "notionalCents": 0
    }
  ],
  "appraisals": [
    {
      "id": "string",
      "cents": 0,
      "source": "string",
      "appraiser": "string",
      "statementId": "string",
      "hash": "string",
      "note": "string",
      "appraisedAt": "string"
    }
  ],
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
curl -X GET "https://crossly.net/api/v1/vault-markets/shares/series/{id}/history" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/shares/series/{id}/history', {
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
    "https://crossly.net/api/v1/vault-markets/shares/series/{id}/history",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/shares/series/{id}/history", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/shares/series/{id}/history');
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

uri = URI('https://crossly.net/api/v1/vault-markets/shares/series/{id}/history')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/shares/series/{id}/history"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketshareseryhistory](https://crossly.net/docs/ref-getvaultmarketshareseryhistory). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
