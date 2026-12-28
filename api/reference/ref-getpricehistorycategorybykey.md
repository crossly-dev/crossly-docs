<!-- Synced from https://crossly.net/docs/ref-getpricehistorycategorybykey.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Latest best-sellers / new-releases / movers snapshot of a category, with position changes.

> Read this page on crossly.net: **[crossly.net/docs/ref-getpricehistorycategorybykey](https://crossly.net/docs/ref-getpricehistorycategorybykey)**, the always-current version.

## Latest best-sellers / new-releases / movers snapshot of a category, with position changes.

**`GET https://crossly.net/api/v1/price-history/categories/{source}/{key}`** — Latest best-sellers / new-releases / movers snapshot of a category, with position changes.

Each row carries previousPosition and change (positive = climbed) against the previous snapshot, a streak of snapshots held, plus `dropped` rows and a summary (new entries, climbed, fell, biggest moves) and price stats (cents).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `kind` | query | string | no | Which ranked list. Default bestsellers. |
| `source` | path | string | yes | Marketplace id, e.g. amazon or walmart. |
| `key` | path | string | yes | Category key (categoryKey). |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `source` | string | yes |  |
| `categoryKey` | string | yes |  |
| `name` | string | yes |  |
| `path` | string[] | yes |  |
| `kind` | string | yes | One of: `search` \| `brand` \| `storefront` \| `category` \| `deals` \| `collection` \| `bestsellers` \| `new_releases` \| `movers` \| `most_wished`. |
| `capturedAt` | string | no | Snapshot times: the one shown and the one it is compared with (null = first snapshot, so nothing is "new"). |
| `previousCapturedAt` | string | no |  |
| `rows` | GetPriceHistoryCategoryByKeyResponseRows[] | yes |  |
| `rows.position` | number | yes |  |
| `rows.previousPosition` | number | no | Position in the previous snapshot; null = not there (new entry). |
| `rows.change` | number | no | previousPosition - position: positive = climbed. null for a new entry. |
| `rows.move` | string | yes | One of: `new` \| `up` \| `down` \| `same`. |
| `rows.productId` | string | no |  |
| `rows.storeProductId` | string | no |  |
| `rows.url` | string | yes |  |
| `rows.title` | string | yes |  |
| `rows.imageUrl` | string | no |  |
| `rows.priceCents` | number | no |  |
| `rows.ratingX10` | number | no |  |
| `rows.ratingCount` | number | no |  |
| `rows.badges` | string[] | yes |  |
| `rows.streak` | number | yes | Consecutive snapshots (counting this one) the row has held a place. 1 = new. |
| `dropped` | GetPriceHistoryCategoryByKeyResponseDropped[] | yes | Rows in the previous snapshot that are gone from this one. |
| `dropped.previousPosition` | number | yes |  |
| `dropped.productId` | string | no |  |
| `dropped.storeProductId` | string | no |  |
| `dropped.url` | string | yes |  |
| `dropped.title` | string | yes |  |
| `dropped.imageUrl` | string | no |  |
| `summary` | object | yes |  |
| `summary.rows` | number | yes |  |
| `summary.newEntries` | number | yes |  |
| `summary.dropped` | number | yes |  |
| `summary.climbed` | number | yes |  |
| `summary.fell` | number | yes |  |
| `summary.unchanged` | number | yes |  |
| `summary.biggestClimb` | number | yes | Largest climb and fall (positions), 0 when nothing moved that way. |
| `summary.biggestFall` | number | yes |  |
| `prices` | object | no |  |
| `prices.count` | number | yes |  |
| `prices.minCents` | number | yes |  |
| `prices.maxCents` | number | yes |  |
| `prices.averageCents` | number | yes |  |
| `prices.medianCents` | number | yes |  |
| `prices.p25Cents` | number | yes |  |
| `prices.p75Cents` | number | yes |  |
| `prices.distribution` | GetPriceHistoryBrandResponsePricesDistribution[] | yes | Equal-width buckets between min and max (up to 8); empty when every price is the same. |
| `prices.distribution.fromCents` | number | yes | Inclusive lower and exclusive upper bound, integer cents (the last bucket's upper bound is inclusive). |
| `prices.distribution.toCents` | number | yes |  |
| `prices.distribution.count` | number | yes |  |
| `availableKinds` | GetPriceHistoryCategoryByKeyResponseAvailableKindsItem[] | yes | Kinds that have a snapshot for this category (to build tabs). |

```json
{
  "source": "string",
  "categoryKey": "string",
  "name": "string",
  "path": [
    "string"
  ],
  "kind": "search",
  "capturedAt": "string",
  "previousCapturedAt": "string",
  "rows": [
    {
      "position": 0,
      "previousPosition": 0,
      "change": 0,
      "move": "new",
      "productId": "string",
      "storeProductId": "string",
      "url": "string",
      "title": "string",
      "imageUrl": "string",
      "priceCents": 0,
      "ratingX10": 0,
      "ratingCount": 0,
      "badges": [
        "string"
      ],
      "streak": 0
    }
  ],
  "dropped": [
    {
      "previousPosition": 0,
      "productId": "string",
      "storeProductId": "string",
      "url": "string",
      "title": "string",
      "imageUrl": "string"
    }
  ],
  "summary": {
    "rows": 0,
    "newEntries": 0,
    "dropped": 0,
    "climbed": 0,
    "fell": 0,
    "unchanged": 0,
    "biggestClimb": 0,
    "biggestFall": 0
  },
  "prices": {
    "count": 0,
    "minCents": 0,
    "maxCents": 0,
    "averageCents": 0,
    "medianCents": 0,
    "p25Cents": 0,
    "p75Cents": 0,
    "distribution": [
      {
        "fromCents": 0,
        "toCents": 0,
        "count": 0
      }
    ]
  },
  "availableKinds": [
    "search"
  ]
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
curl -X GET "https://crossly.net/api/v1/price-history/categories/{source}/{key}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/price-history/categories/{source}/{key}', {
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
    "https://crossly.net/api/v1/price-history/categories/{source}/{key}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/price-history/categories/{source}/{key}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/price-history/categories/{source}/{key}');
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

uri = URI('https://crossly.net/api/v1/price-history/categories/{source}/{key}')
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
    .uri(URI.create("https://crossly.net/api/v1/price-history/categories/{source}/{key}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getpricehistorycategorybykey](https://crossly.net/docs/ref-getpricehistorycategorybykey). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
