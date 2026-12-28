<!-- Synced from https://crossly.net/docs/ref-getvaultmarketpredictionforecasterbyid.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A public forecaster: scores (all time and this month), open sides (never sizes), recent settled calls, followers. 404 when private.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketpredictionforecasterbyid](https://crossly.net/docs/ref-getvaultmarketpredictionforecasterbyid)**, the always-current version.

## A public forecaster: scores (all time and this month), open sides (never sizes), recent settled calls, followers. 404 when private.

**`GET https://crossly.net/api/v1/vault-markets/predictions/forecasters/{id}`** — A public forecaster: scores (all time and this month), open sides (never sizes), recent settled calls, followers. 404 when private.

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
| `forecasterId` | string | yes |  |
| `displayName` | string | yes |  |
| `publicSince` | string | yes |  |
| `followers` | number | yes |  |
| `following` | boolean | yes |  |
| `you` | boolean | yes |  |
| `allTime` | object | yes |  |
| `allTime.pnlCents` | number | yes |  |
| `allTime.settled` | number | yes |  |
| `allTime.accuracyBps` | number | no |  |
| `allTime.forecasts` | number | yes |  |
| `allTime.brier` | number | no |  |
| `thisMonth` | object | yes |  |
| `thisMonth.pnlCents` | number | yes |  |
| `thisMonth.settled` | number | yes |  |
| `thisMonth.accuracyBps` | number | no |  |
| `thisMonth.forecasts` | number | yes |  |
| `thisMonth.brier` | number | no |  |
| `open` | GetVaultMarketPredictionForecasterByIdResponseOpen[] | yes |  |
| `open.marketId` | string | yes |  |
| `open.title` | string | yes |  |
| `open.side` | string | yes |  |
| `open.expiryDay` | string | yes |  |
| `recent` | GetVaultMarketPredictionForecasterByIdResponseRecent[] | yes |  |
| `recent.marketId` | string | yes |  |
| `recent.title` | string | yes |  |
| `recent.side` | string | no |  |
| `recent.outcome` | string | yes |  |
| `recent.settledAt` | string | yes |  |
| `copyWatch` | string | yes |  |

```json
{
  "forecasterId": "string",
  "displayName": "string",
  "publicSince": "string",
  "followers": 0,
  "following": true,
  "you": true,
  "allTime": {
    "pnlCents": 0,
    "settled": 0,
    "accuracyBps": 0,
    "forecasts": 0,
    "brier": 0
  },
  "thisMonth": {
    "pnlCents": 0,
    "settled": 0,
    "accuracyBps": 0,
    "forecasts": 0,
    "brier": 0
  },
  "open": [
    {
      "marketId": "string",
      "title": "string",
      "side": "string",
      "expiryDay": "string"
    }
  ],
  "recent": [
    {
      "marketId": "string",
      "title": "string",
      "side": "string",
      "outcome": "string",
      "settledAt": "string"
    }
  ],
  "copyWatch": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/predictions/forecasters/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/predictions/forecasters/{id}', {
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
    "https://crossly.net/api/v1/vault-markets/predictions/forecasters/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/predictions/forecasters/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/predictions/forecasters/{id}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/predictions/forecasters/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/predictions/forecasters/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketpredictionforecasterbyid](https://crossly.net/docs/ref-getvaultmarketpredictionforecasterbyid). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
