<!-- Synced from https://crossly.net/docs/ref-getanalyticcompare.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Compare 2-4 of your listings: columns of price, quality, channels, views, favorites, offers and outcome, engagement curves, the fields that differ, and observational tests of favorite rate, view-to-offer rate and views per day.

> Read this page on crossly.net: **[crossly.net/docs/ref-getanalyticcompare](https://crossly.net/docs/ref-getanalyticcompare)**, the always-current version.

## Compare 2-4 of your listings: columns of price, quality, channels, views, favorites, offers and outcome, engagement curves, the fields that differ, and observational tests of favorite rate, view-to-offer rate and views per day.

**`GET https://crossly.net/api/v1/analytics/compare`** — Compare 2-4 of your listings: columns of price, quality, channels, views, favorites, offers and outcome, engagement curves, the fields that differ, and observational tests of favorite rate, view-to-offer rate and views per day.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `ids` | query | string | yes | Comma-separated listing ids, 2 to 4. The first is arm A. |
| `align` | query | string | no | age = x is days since first listed (default); calendar = x is the date. |
| `platform` | query | string | no | Restrict engagement to one channel (platform id). |
| `tz` | query | string | no | IANA time zone. Default UTC. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.columns` | GetAnalyticCompareResponseDataColumns[] | yes |  |
| `data.columns.listingId` | string | yes |  |
| `data.columns.title` | string | yes |  |
| `data.columns.imageUrl` | string | no |  |
| `data.columns.priceCents` | number | no |  |
| `data.columns.status` | string | yes |  |
| `data.columns.photoCount` | number | yes |  |
| `data.columns.titleLength` | number | yes |  |
| `data.columns.descriptionLength` | number | yes |  |
| `data.columns.qualityScore` | number | yes |  |
| `data.columns.channels` | string[] | yes |  |
| `data.columns.daysListed` | number | no |  |
| `data.columns.views` | number | no |  |
| `data.columns.favorites` | number | no |  |
| `data.columns.offers` | number | yes |  |
| `data.columns.favoriteRate` | number | no |  |
| `data.columns.viewToOfferRate` | number | no |  |
| `data.columns.sold` | boolean | yes |  |
| `data.columns.daysToSell` | number | no |  |
| `data.columns.netProfitCents` | number | no |  |
| `data.columns.viewsPerDay` | number | no |  |
| `data.curves` | GetAnalyticCompareResponseDataCurves[] | yes |  |
| `data.curves.listingId` | string | yes |  |
| `data.curves.points` | object[] | yes |  |
| `data.differences` | GetAnalyticCompareResponseDataDifferences[] | yes |  |
| `data.differences.field` | string | yes | One of: `condition` \| `description` \| `category` \| `shipping` \| `title` \| `price` \| `photos` \| `channels`. |
| `data.differences.values` | object[] | yes |  |
| `data.tests` | GetAnalyticCompareResponseDataTests[] | yes |  |
| `data.tests.metric` | string | yes | One of: `favoriteRate` \| `viewToOfferRate` \| `viewsPerDay`. |
| `data.tests.result` | object | yes |  |
| `data.experimentIds` | string[] | yes |  |

```json
{
  "data": {
    "columns": [
      {
        "listingId": "string",
        "title": "string",
        "imageUrl": "string",
        "priceCents": 0,
        "status": "string",
        "photoCount": 0,
        "titleLength": 0,
        "descriptionLength": 0,
        "qualityScore": 0,
        "channels": [
          "string"
        ],
        "daysListed": 0,
        "views": 0,
        "favorites": 0,
        "offers": 0,
        "favoriteRate": 0,
        "viewToOfferRate": 0,
        "sold": true,
        "daysToSell": 0,
        "netProfitCents": 0,
        "viewsPerDay": 0
      }
    ],
    "curves": [
      {
        "listingId": "string",
        "points": [
          {}
        ]
      }
    ],
    "differences": [
      {
        "field": "condition",
        "values": [
          {}
        ]
      }
    ],
    "tests": [
      {
        "metric": "favoriteRate",
        "result": {
          "metric": "string",
          "a": {},
          "b": {},
          "lift": 0,
          "ci95": [
            0
          ],
          "pValue": 0,
          "verdict": "insufficient",
          "reason": "string",
          "observational": true
        }
      }
    ],
    "experimentIds": [
      "string"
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
curl -X GET "https://crossly.net/api/v1/analytics/compare?ids=<ids>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/compare?ids=<ids>', {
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
    "https://crossly.net/api/v1/analytics/compare?ids=<ids>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/compare?ids=<ids>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/compare?ids=<ids>');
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

uri = URI('https://crossly.net/api/v1/analytics/compare?ids=<ids>')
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/compare?ids=<ids>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getanalyticcompare](https://crossly.net/docs/ref-getanalyticcompare). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
