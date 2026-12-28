<!-- Synced from https://crossly.net/shop/docs/ref-getbuyervaultmarketoptionanalytic.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Options analytics on an underlying: vol surface and smile, IV rank and percentile, open interest and volume by strike and expiry, put/call ratios, expected move and historical vol. Derived, display only. Read only.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyervaultmarketoptionanalytic](https://crossly.net/shop/docs/ref-getbuyervaultmarketoptionanalytic)**, the always-current version.

## Options analytics on an underlying: vol surface and smile, IV rank and percentile, open interest and volume by strike and expiry, put/call ratios, expected move and historical vol. Derived, display only. Read only.

**`GET https://crossly.net/api/v1/buyer/vault-markets/options/analytics/{underlying}`** — Options analytics on an underlying: vol surface and smile, IV rank and percentile, open interest and volume by strike and expiry, put/call ratios, expected move and historical vol. Derived, display only. Read only.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `underlying` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `underlying` | object | yes |  |
| `underlying.kind` | string | yes | One of: `key` \| `share` \| `index`. |
| `underlying.ref` | string | yes |  |
| `underlying.name` | string | yes |  |
| `underlying.spotCents` | number | no |  |
| `underlying.spotAsOf` | string | no |  |
| `underlying.spotSource` | string | yes | One of: `index_close` \| `mark` \| `share_vwap`. |
| `rate` | number | yes |  |
| `refVol` | number | no |  |
| `iv` | object | yes |  |
| `iv.current` | number | no |  |
| `iv.frontExpiry` | string | no |  |
| `iv.rank` | number | no |  |
| `iv.percentile` | number | no |  |
| `iv.historyDays` | number | yes |  |
| `iv.low` | number | no |  |
| `iv.high` | number | no |  |
| `iv.history` | GetBuyerVaultMarketOptionAnalyticResponseIvHistory[] | yes |  |
| `iv.history.day` | string | yes |  |
| `iv.history.iv` | number | yes |  |
| `historicalVol` | object | yes |  |
| `historicalVol.source` | string | yes |  |
| `historicalVol.windows` | GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolWindows[] | yes |  |
| `historicalVol.windows.days` | number | yes |  |
| `historicalVol.windows.vol` | number | no |  |
| `historicalVol.series` | GetBuyerVaultMarketOptionAnalyticResponseHistoricalVolSeries[] | yes |  |
| `historicalVol.series.day` | string | yes |  |
| `historicalVol.series.value` | number | yes |  |
| `putCall` | object | yes |  |
| `putCall.volume30d` | number | no |  |
| `putCall.openInterest` | number | no |  |
| `putCall.totals` | object | yes |  |
| `putCall.totals.callOi` | number | yes |  |
| `putCall.totals.putOi` | number | yes |  |
| `putCall.totals.callVol` | number | yes |  |
| `putCall.totals.putVol` | number | yes |  |
| `expiries` | GetBuyerVaultMarketOptionAnalyticResponseExpiries[] | yes |  |
| `expiries.day` | string | yes |  |
| `expiries.daysLeft` | number | yes |  |
| `expiries.atmIv` | number | no |  |
| `expiries.expectedMove` | object | no |  |
| `expiries.expectedMove.oneSigmaCents` | number | no |  |
| `expiries.expectedMove.straddleCents` | number | no |  |
| `expiries.expectedMove.lowCents` | number | no |  |
| `expiries.expectedMove.highCents` | number | no |  |
| `expiries.expectedMove.pct` | number | no |  |
| `expiries.openInterest` | object | yes |  |
| `expiries.openInterest.callMilli` | number | yes |  |
| `expiries.openInterest.putMilli` | number | yes |  |
| `expiries.volume30d` | object | yes |  |
| `expiries.volume30d.callMilli` | number | yes |  |
| `expiries.volume30d.putMilli` | number | yes |  |
| `expiries.points` | number | yes |  |
| `smile` | object | no |  |
| `smile.expiry` | string | yes |  |
| `smile.points` | GetBuyerVaultMarketOptionAnalyticResponseSmilePoints[] | yes |  |
| `smile.points.strikeCents` | number | yes |  |
| `smile.points.iv` | number | yes |  |
| `smile.points.source` | string | no | What the vol came from: the book's mid, the last trade, or the published daily price. |
| `smile.fitted` | GetBuyerVaultMarketOptionAnalyticResponseSmileFitted[] | yes |  |
| `smile.fitted.strikeCents` | number | yes |  |
| `smile.fitted.iv` | number | no |  |
| `smile.byStrike` | GetBuyerVaultMarketOptionAnalyticResponseSmileByStrike[] | yes |  |
| `smile.byStrike.strikeCents` | number | yes |  |
| `smile.byStrike.callOiMilli` | number | yes |  |
| `smile.byStrike.putOiMilli` | number | yes |  |
| `smile.byStrike.callVolume1dMilli` | number | yes |  |
| `smile.byStrike.putVolume1dMilli` | number | yes |  |
| `smile.byStrike.callVolume30dMilli` | number | yes |  |
| `smile.byStrike.putVolume30dMilli` | number | yes |  |
| `smile.byStrike.iv` | number | no |  |
| `surface` | object | no |  |
| `surface.moneyness` | number[] | yes |  |
| `surface.rows` | GetBuyerVaultMarketOptionAnalyticResponseSurfaceRows[] | yes |  |
| `surface.rows.day` | string | yes |  |
| `surface.rows.years` | number | yes |  |
| `surface.rows.atmIv` | number | no |  |
| `surface.rows.ivs` | number[] | yes |  |
| `label` | string | yes |  |
| `quality` | string | yes |  |
| `derived` | boolean | yes |  |

```json
{
  "underlying": {
    "kind": "key",
    "ref": "string",
    "name": "string",
    "spotCents": 0,
    "spotAsOf": "string",
    "spotSource": "index_close"
  },
  "rate": 0,
  "refVol": 0,
  "iv": {
    "current": 0,
    "frontExpiry": "string",
    "rank": 0,
    "percentile": 0,
    "historyDays": 0,
    "low": 0,
    "high": 0,
    "history": [
      {
        "day": "string",
        "iv": 0
      }
    ]
  },
  "historicalVol": {
    "source": "string",
    "windows": [
      {
        "days": 0,
        "vol": 0
      }
    ],
    "series": [
      {
        "day": "string",
        "value": 0
      }
    ]
  },
  "putCall": {
    "volume30d": 0,
    "openInterest": 0,
    "totals": {
      "callOi": 0,
      "putOi": 0,
      "callVol": 0,
      "putVol": 0
    }
  },
  "expiries": [
    {
      "day": "string",
      "daysLeft": 0,
      "atmIv": 0,
      "expectedMove": {
        "oneSigmaCents": 0,
        "straddleCents": 0,
        "lowCents": 0,
        "highCents": 0,
        "pct": 0
      },
      "openInterest": {
        "callMilli": 0,
        "putMilli": 0
      },
      "volume30d": {
        "callMilli": 0,
        "putMilli": 0
      },
      "points": 0
    }
  ],
  "smile": {
    "expiry": "string",
    "points": [
      {
        "strikeCents": 0,
        "iv": 0,
        "source": "string"
      }
    ],
    "fitted": [
      {
        "strikeCents": 0,
        "iv": 0
      }
    ],
    "byStrike": [
      {
        "strikeCents": 0,
        "callOiMilli": 0,
        "putOiMilli": 0,
        "callVolume1dMilli": 0,
        "putVolume1dMilli": 0,
        "callVolume30dMilli": 0,
        "putVolume30dMilli": 0,
        "iv": 0
      }
    ]
  },
  "surface": {
    "moneyness": [
      0
    ],
    "rows": [
      {
        "day": "string",
        "years": 0,
        "atmIv": 0,
        "ivs": [
          0
        ]
      }
    ]
  },
  "label": "string",
  "quality": "string",
  "derived": true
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
curl -X GET "https://crossly.net/api/v1/buyer/vault-markets/options/analytics/{underlying}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/vault-markets/options/analytics/{underlying}', {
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
    "https://crossly.net/api/v1/buyer/vault-markets/options/analytics/{underlying}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/vault-markets/options/analytics/{underlying}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/vault-markets/options/analytics/{underlying}');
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

uri = URI('https://crossly.net/api/v1/buyer/vault-markets/options/analytics/{underlying}')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/vault-markets/options/analytics/{underlying}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyervaultmarketoptionanalytic](https://crossly.net/shop/docs/ref-getbuyervaultmarketoptionanalytic). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
