<!-- Synced from https://crossly.net/docs/ref-listworldmarket.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Plots and streets for sale or rent in the Worlds Market.

> Read this page on crossly.net: **[crossly.net/docs/ref-listworldmarket](https://crossly.net/docs/ref-listworldmarket)**, the always-current version.

## Plots and streets for sale or rent in the Worlds Market.

**`GET https://crossly.net/api/v1/world/market`** — Plots and streets for sale or rent in the Worlds Market.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `kind` | query | string | no |  |
| `mode` | query | string | no |  |
| `street` | query | string | no |  |
| `theme` | query | string | no |  |
| `minPrice` | query | number | no |  |
| `maxPrice` | query | number | no |  |
| `size` | query | string | no |  |
| `traffic` | query | string | no |  |
| `sort` | query | string | no |  |
| `offset` | query | number | no |  |
| `limit` | query | number | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListWorldMarketItem[] | yes | The rows. |
| `data.kind` | string | yes | One of: `plot` \| `street`. |
| `data.id` | string | yes | The asset id: plot id or street id. |
| `data.mode` | string | yes | One of: `sale` \| `rent`. |
| `data.title` | string | yes |  |
| `data.street` | object | yes |  |
| `data.street.slug` | string | yes |  |
| `data.street.name` | string | yes |  |
| `data.street.theme` | string | no |  |
| `data.number` | number | no | 1-based plot number; null for a street. |
| `data.priceCents` | number | yes |  |
| `data.per` | string | yes | 'once' for a sale, 'week' for rent. One of: `week` \| `once`. |
| `data.seller` | string | yes | One of: `crossly` \| `owner`. |
| `data.size` | string | no | One of: `small` \| `large` \| `medium`. |
| `data.plotCount` | number | no |  |
| `data.frontageM` | number | no |  |
| `data.traffic` | object | yes |  |
| `data.traffic.visitors` | number | yes |  |
| `data.traffic.band` | string | yes | One of: `busy` \| `steady` \| `quiet`. |
| `data.listedAt` | string | no |  |
| `data.render` | object | yes |  |
| `data.render.plotIndex` | number | no | Plot index on its street (side and slot); null draws the whole street. |
| `data.render.streetPlots` | number | yes |  |
| `data.render.theme` | string | no |  |
| `data.render.shop` | object | no | The showroom standing there (public ones only on public reads); null = vacant. Absent on older reads. |
| `data.photo` | object | no | The plot's photo (plot-photo.ts); null for a street. |
| `data.photo.url` | string | no | The stored image, or null when none was made yet. |
| `data.photo.buildKey` | string | yes | The key of what the plot looks like now. |
| `data.photo.current` | boolean | yes | The stored image shows what is there now (its key is `buildKey`). |
| `data.photo.source` | string | no | One of: `capture` \| `render`. |
| `data.photo.at` | string | no |  |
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
      "kind": "plot",
      "id": "string",
      "mode": "sale",
      "title": "string",
      "street": {
        "slug": "string",
        "name": "string",
        "theme": "string"
      },
      "number": 0,
      "priceCents": 0,
      "per": "week",
      "seller": "crossly",
      "size": "small",
      "plotCount": 0,
      "frontageM": 0,
      "traffic": {
        "visitors": 0,
        "band": "busy"
      },
      "listedAt": "string",
      "render": {
        "plotIndex": 0,
        "streetPlots": 0,
        "theme": "string",
        "shop": {
          "name": "string",
          "colour": "string"
        }
      },
      "photo": {
        "url": "string",
        "buildKey": "string",
        "current": true,
        "source": "capture",
        "at": "string"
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
curl -X GET "https://crossly.net/api/v1/world/market" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/market', {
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
    "https://crossly.net/api/v1/world/market",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/market", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/market');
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

uri = URI('https://crossly.net/api/v1/world/market')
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
    .uri(URI.create("https://crossly.net/api/v1/world/market"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listworldmarket](https://crossly.net/docs/ref-listworldmarket). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
