<!-- Synced from https://crossly.net/docs/ref-getanalyticbenchmark.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# How your sell-through (90 days), days to sell, take rate and average offer discount compare with similar sellers (same marketplace, top-level category and size band): your value, the cohort p25 / p50 / p75 and the share of the cohort you beat, overall, per marketplace and per category. A cohort under 20 sellers is hidden. Empty with sharing false when you opted out.

> Read this page on crossly.net: **[crossly.net/docs/ref-getanalyticbenchmark](https://crossly.net/docs/ref-getanalyticbenchmark)**, the always-current version.

## How your sell-through (90 days), days to sell, take rate and average offer discount compare with similar sellers (same marketplace, top-level category and size band): your value, the cohort p25 / p50 / p75 and the share of the cohort you beat, overall, per marketplace and per category. A cohort under 20 sellers is hidden. Empty with sharing false when you opted out.

**`GET https://crossly.net/api/v1/analytics/benchmarks`** — How your sell-through (90 days), days to sell, take rate and average offer discount compare with similar sellers (same marketplace, top-level category and size band): your value, the cohort p25 / p50 / p75 and the share of the cohort you beat, overall, per marketplace and per category. A cohort under 20 sellers is hidden. Empty with sharing false when you opted out.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.sharing` | boolean | yes | False when the seller turned sharing off (Settings › Security › Your data): no benchmarks then. |
| `data.computedAt` | string | no | When the nightly job last ran for this seller; null before the first run. |
| `data.sizeBand` | string | no | One of: `starter` \| `growing` \| `established` \| `power`. |
| `data.minSellers` | number | yes |  |
| `data.windowDays` | number | yes |  |
| `data.overall` | object | no | Every platform, every category. |
| `data.overall.platform` | string | yes | A platform id, or `*` for every platform. |
| `data.overall.category` | string | yes | A top-level category, or `*` for every category. |
| `data.overall.metrics` | object | yes |  |
| `data.byPlatform` | GetAnalyticBenchmarkResponseDataByPlatform[] | yes | One group per marketplace (category `*`). |
| `data.byPlatform.platform` | string | yes | A platform id, or `*` for every platform. |
| `data.byPlatform.category` | string | yes | A top-level category, or `*` for every category. |
| `data.byPlatform.metrics` | object | yes |  |
| `data.byCategory` | GetAnalyticBenchmarkResponseDataByPlatform[] | yes | One group per top-level category (platform `*`). |
| `data.byCategory.platform` | string | yes | A platform id, or `*` for every platform. |
| `data.byCategory.category` | string | yes | A top-level category, or `*` for every category. |
| `data.byCategory.metrics` | object | yes |  |

```json
{
  "data": {
    "sharing": true,
    "computedAt": "string",
    "sizeBand": "starter",
    "minSellers": 0,
    "windowDays": 0,
    "overall": {
      "platform": "string",
      "category": "string",
      "metrics": {
        "medianDaysToSell": {
          "value": 0,
          "n": 0,
          "peers": {},
          "betterThanPct": 0,
          "standing": "top"
        },
        "takeRate": {
          "value": 0,
          "n": 0,
          "peers": {},
          "betterThanPct": 0,
          "standing": "top"
        },
        "sellThrough90d": {
          "value": 0,
          "n": 0,
          "peers": {},
          "betterThanPct": 0,
          "standing": "top"
        },
        "offerDiscount": {
          "value": 0,
          "n": 0,
          "peers": {},
          "betterThanPct": 0,
          "standing": "top"
        }
      }
    },
    "byPlatform": [
      {
        "platform": "string",
        "category": "string",
        "metrics": {
          "medianDaysToSell": {},
          "takeRate": {},
          "sellThrough90d": {},
          "offerDiscount": {}
        }
      }
    ],
    "byCategory": [
      {
        "platform": "string",
        "category": "string",
        "metrics": {
          "medianDaysToSell": {},
          "takeRate": {},
          "sellThrough90d": {},
          "offerDiscount": {}
        }
      }
    ]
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
curl -X GET "https://crossly.net/api/v1/analytics/benchmarks" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/benchmarks', {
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
    "https://crossly.net/api/v1/analytics/benchmarks",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/benchmarks", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/benchmarks');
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

uri = URI('https://crossly.net/api/v1/analytics/benchmarks')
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/benchmarks"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getanalyticbenchmark](https://crossly.net/docs/ref-getanalyticbenchmark). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
