<!-- Synced from https://crossly.net/docs/ref-getvaultmarketprosnapshot.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A book key's depth (20 levels a side), last 50 trades, 24 h stats, mark and any halt, in one call.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketprosnapshot](https://crossly.net/docs/ref-getvaultmarketprosnapshot)**, the always-current version.

## A book key's depth (20 levels a side), last 50 trades, 24 h stats, mark and any halt, in one call.

**`GET https://crossly.net/api/v1/vault-markets/pro/snapshot`** — A book key's depth (20 levels a side), last 50 trades, 24 h stats, mark and any halt, in one call.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bookKey` | string | yes |  |
| `depth` | object | yes |  |
| `depth.bids` | GetVaultMarketProDepthResponseBids[] | yes |  |
| `depth.bids.priceCents` | number | yes |  |
| `depth.bids.units` | number | yes |  |
| `depth.asks` | GetVaultMarketProDepthResponseAsks[] | yes |  |
| `depth.asks.vaultUnits` | number | yes |  |
| `depth.asks.priceCents` | number | yes |  |
| `depth.asks.units` | number | yes |  |
| `depth.bestBidCents` | number | yes |  |
| `depth.bestAskCents` | number | yes |  |
| `depth.spreadCents` | number | no |  |
| `depth.bidUnits` | number | yes |  |
| `depth.askUnits` | number | yes |  |
| `trades` | ListVaultMarketProTapeItem[] | yes |  |
| `trades.id` | string | yes |  |
| `trades.priceCents` | number | yes |  |
| `trades.makerSide` | string | no |  |
| `trades.takerSide` | string | no |  |
| `trades.at` | string | yes |  |
| `stats` | object | yes |  |
| `stats.openCents` | number | yes |  |
| `stats.lastCents` | number | yes |  |
| `stats.highCents` | number | no |  |
| `stats.lowCents` | number | no |  |
| `stats.volumeUnits` | number | yes |  |
| `stats.notionalCents` | number | yes |  |
| `stats.changeBps` | number | no |  |
| `markCents` | number | no |  |
| `halt` | object | no |  |
| `halt.reason` | string | yes |  |
| `halt.until` | string | no |  |

```json
{
  "bookKey": "string",
  "depth": {
    "bids": [
      {
        "priceCents": 0,
        "units": 0
      }
    ],
    "asks": [
      {
        "vaultUnits": 0,
        "priceCents": 0,
        "units": 0
      }
    ],
    "bestBidCents": 0,
    "bestAskCents": 0,
    "spreadCents": 0,
    "bidUnits": 0,
    "askUnits": 0
  },
  "trades": [
    {
      "id": "string",
      "priceCents": 0,
      "makerSide": "string",
      "takerSide": "string",
      "at": "string"
    }
  ],
  "stats": {
    "openCents": 0,
    "lastCents": 0,
    "highCents": 0,
    "lowCents": 0,
    "volumeUnits": 0,
    "notionalCents": 0,
    "changeBps": 0
  },
  "markCents": 0,
  "halt": {
    "reason": "string",
    "until": "2024-01-01T00:00:00Z"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/pro/snapshot" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/pro/snapshot', {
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
    "https://crossly.net/api/v1/vault-markets/pro/snapshot",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/pro/snapshot", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/pro/snapshot');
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

uri = URI('https://crossly.net/api/v1/vault-markets/pro/snapshot')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/pro/snapshot"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketprosnapshot](https://crossly.net/docs/ref-getvaultmarketprosnapshot). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
