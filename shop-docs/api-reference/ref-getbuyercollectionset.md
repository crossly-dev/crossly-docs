<!-- Synced from https://crossly.net/shop/docs/ref-getbuyercollectionset.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One set: every piece (owned or missing, with its lowest ask on the market), what completing it would cost now, and the leaderboard of collectors who opted in, with your rank.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyercollectionset](https://crossly.net/shop/docs/ref-getbuyercollectionset)**, the always-current version.

## One set: every piece (owned or missing, with its lowest ask on the market), what completing it would cost now, and the leaderboard of collectors who opted in, with your rank.

**`GET https://crossly.net/api/v1/buyer/collection/sets/{category}/{brand}/{model}`** — One set: every piece (owned or missing, with its lowest ask on the market), what completing it would cost now, and the leaderboard of collectors who opted in, with your rank.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `category` | path | string | yes |  |
| `brand` | path | string | yes |  |
| `model` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.group` | object | yes |  |
| `data.group.category` | string | yes |  |
| `data.group.brand` | string | yes |  |
| `data.group.model` | string | yes |  |
| `data.group.brandSlug` | string | yes |  |
| `data.group.modelSlug` | string | yes |  |
| `data.group.total` | number | yes |  |
| `data.group.owned` | number | yes |  |
| `data.pct` | number | yes |  |
| `data.pieces` | GetBuyerCollectionSetResponseDataPieces[] | yes |  |
| `data.pieces.skuId` | string | yes |  |
| `data.pieces.title` | string | yes |  |
| `data.pieces.imageUrl` | string | no |  |
| `data.pieces.number` | number | yes |  |
| `data.pieces.owned` | boolean | yes |  |
| `data.pieces.bestAskCents` | number | no |  |
| `data.missing` | number | yes |  |
| `data.missingCostCents` | number | yes |  |
| `data.missingUnpriced` | number | yes |  |
| `data.leaderboard` | GetBuyerCollectionSetResponseDataLeaderboard[] | yes |  |
| `data.leaderboard.rank` | number | yes |  |
| `data.leaderboard.name` | string | yes |  |
| `data.leaderboard.owned` | number | yes |  |
| `data.myRank` | number | no |  |
| `data.leaderboardOptIn` | boolean | yes |  |

```json
{
  "data": {
    "group": {
      "category": "string",
      "brand": "string",
      "model": "string",
      "brandSlug": "string",
      "modelSlug": "string",
      "total": 0,
      "owned": 0
    },
    "pct": 0,
    "pieces": [
      {
        "skuId": "string",
        "title": "string",
        "imageUrl": "string",
        "number": 0,
        "owned": true,
        "bestAskCents": 0
      }
    ],
    "missing": 0,
    "missingCostCents": 0,
    "missingUnpriced": 0,
    "leaderboard": [
      {
        "rank": 0,
        "name": "string",
        "owned": 0
      }
    ],
    "myRank": 0,
    "leaderboardOptIn": true
  }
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
curl -X GET "https://crossly.net/api/v1/buyer/collection/sets/{category}/{brand}/{model}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/collection/sets/{category}/{brand}/{model}', {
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
    "https://crossly.net/api/v1/buyer/collection/sets/{category}/{brand}/{model}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/collection/sets/{category}/{brand}/{model}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/collection/sets/{category}/{brand}/{model}');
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

uri = URI('https://crossly.net/api/v1/buyer/collection/sets/{category}/{brand}/{model}')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/collection/sets/{category}/{brand}/{model}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyercollectionset](https://crossly.net/shop/docs/ref-getbuyercollectionset). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
