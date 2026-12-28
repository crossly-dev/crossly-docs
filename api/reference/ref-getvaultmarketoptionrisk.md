<!-- Synced from https://crossly.net/docs/ref-getvaultmarketoptionrisk.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your options portfolio's Greeks (per underlying and total, with dollar delta and 1% gamma), a scenario's P&L (`priceShift`, `volShift`, `daysForward`), a price x vol P&L grid, and the beta-weighted delta against an index (`betaIndex`, default the deepest). `book` live (default) or practice.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketoptionrisk](https://crossly.net/docs/ref-getvaultmarketoptionrisk)**, the always-current version.

## Your options portfolio's Greeks (per underlying and total, with dollar delta and 1% gamma), a scenario's P&L (`priceShift`, `volShift`, `daysForward`), a price x vol P&L grid, and the beta-weighted delta against an index (`betaIndex`, default the deepest). `book` live (default) or practice.

**`GET https://crossly.net/api/v1/vault-markets/options/risk`** — Your options portfolio's Greeks (per underlying and total, with dollar delta and 1% gamma), a scenario's P&L (`priceShift`, `volShift`, `daysForward`), a price x vol P&L grid, and the beta-weighted delta against an index (`betaIndex`, default the deepest). `book` live (default) or practice.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `book` | string | yes |  |
| `positions` | number | yes |  |
| `total` | object | yes |  |
| `total.delta` | number | yes | Contracts-equivalent of the underlying (units). |
| `total.gamma` | number | yes |  |
| `total.vegaPerPoint` | number | yes |  |
| `total.thetaPerDay` | number | yes |  |
| `total.deltaCents` | number | yes | Delta x spot: the dollar exposure to a 1x move, cents. |
| `total.gammaPerPctCents` | number | yes | P&L for a 1% move from gamma alone: 0.5 x gamma x (1% spot)^2, cents. |
| `byUnderlying` | GetVaultMarketOptionRiskResponseByUnderlying[] | yes |  |
| `byUnderlying.name` | string | yes |  |
| `byUnderlying.beta` | number | no |  |
| `byUnderlying.betaWeightedDelta` | number | no |  |
| `byUnderlying.scenarioPnlCents` | number | yes |  |
| `byUnderlying.underlying` | string | yes |  |
| `byUnderlying.spotCents` | number | yes |  |
| `byUnderlying.delta` | number | yes | Contracts-equivalent of the underlying (units). |
| `byUnderlying.gamma` | number | yes |  |
| `byUnderlying.vegaPerPoint` | number | yes |  |
| `byUnderlying.thetaPerDay` | number | yes |  |
| `byUnderlying.deltaCents` | number | yes | Delta x spot: the dollar exposure to a 1x move, cents. |
| `byUnderlying.gammaPerPctCents` | number | yes | P&L for a 1% move from gamma alone: 0.5 x gamma x (1% spot)^2, cents. |
| `scenario` | object | yes |  |
| `scenario.pnlCents` | number | yes |  |
| `scenario.betaWeightedPnlCents` | number | no |  |
| `scenario.grid` | GetVaultMarketOptionRiskResponseScenarioGrid[] | yes |  |
| `scenario.grid.priceShift` | number | yes |  |
| `scenario.grid.volShift` | number | yes |  |
| `scenario.grid.pnlCents` | number | yes |  |
| `scenario.ranges` | object | yes |  |
| `scenario.ranges.priceShift` | number[] | yes |  |
| `scenario.ranges.volShift` | number[] | yes |  |
| `scenario.ranges.maxDaysForward` | number | yes |  |
| `scenario.priceShift` | number | yes |  |
| `scenario.volShift` | number | yes |  |
| `scenario.daysForward` | number | yes |  |
| `betaWeighted` | object | no |  |
| `betaWeighted.index` | object | yes |  |
| `betaWeighted.index.name` | string | yes |  |
| `betaWeighted.index.slug` | string | yes |  |
| `betaWeighted.indexCents` | number | no |  |
| `betaWeighted.deltaIndexUnits` | number | no |  |
| `betaWeighted.note` | string | yes |  |
| `label` | string | yes |  |

```json
{
  "book": "string",
  "positions": 0,
  "total": {
    "delta": 0,
    "gamma": 0,
    "vegaPerPoint": 0,
    "thetaPerDay": 0,
    "deltaCents": 0,
    "gammaPerPctCents": 0
  },
  "byUnderlying": [
    {
      "name": "string",
      "beta": 0,
      "betaWeightedDelta": 0,
      "scenarioPnlCents": 0,
      "underlying": "string",
      "spotCents": 0,
      "delta": 0,
      "gamma": 0,
      "vegaPerPoint": 0,
      "thetaPerDay": 0,
      "deltaCents": 0,
      "gammaPerPctCents": 0
    }
  ],
  "scenario": {
    "pnlCents": 0,
    "betaWeightedPnlCents": 0,
    "grid": [
      {
        "priceShift": 0,
        "volShift": 0,
        "pnlCents": 0
      }
    ],
    "ranges": {
      "priceShift": [
        0
      ],
      "volShift": [
        0
      ],
      "maxDaysForward": 0
    },
    "priceShift": 0,
    "volShift": 0,
    "daysForward": 0
  },
  "betaWeighted": {
    "index": {
      "name": "string",
      "slug": "string"
    },
    "indexCents": 0,
    "deltaIndexUnits": 0,
    "note": "string"
  },
  "label": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/options/risk" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/options/risk', {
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
    "https://crossly.net/api/v1/vault-markets/options/risk",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/options/risk", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/options/risk');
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

uri = URI('https://crossly.net/api/v1/vault-markets/options/risk')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/options/risk"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketoptionrisk](https://crossly.net/docs/ref-getvaultmarketoptionrisk). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
