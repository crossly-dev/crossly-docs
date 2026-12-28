<!-- Synced from https://crossly.net/docs/ref-getworldmarket.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One plot or street in the Market: price, renders, neighbours, foot traffic, history.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldmarket](https://crossly.net/docs/ref-getworldmarket)**, the always-current version.

## One plot or street in the Market: price, renders, neighbours, foot traffic, history.

**`GET https://crossly.net/api/v1/world/market/{kind}/{id}`** — One plot or street in the Market: price, renders, neighbours, foot traffic, history.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `kind` | path | string | yes |  |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.kind` | string | yes | One of: `plot` \| `street`. |
| `data.id` | string | yes |  |
| `data.title` | string | yes |  |
| `data.street` | object | yes |  |
| `data.street.slug` | string | yes |  |
| `data.street.name` | string | yes |  |
| `data.street.theme` | string | no |  |
| `data.street.plotCount` | number | yes |  |
| `data.street.admission` | string | yes |  |
| `data.number` | number | no |  |
| `data.frontageM` | number | no |  |
| `data.size` | string | no | One of: `small` \| `large` \| `medium`. |
| `data.sale` | object | no |  |
| `data.sale.listingId` | string | no | deed listing id, lease id, street listing id, or null for Crossly's vacant plot. |
| `data.sale.priceCents` | number | yes |  |
| `data.sale.per` | string | yes | One of: `week` \| `once`. |
| `data.sale.seller` | string | yes | One of: `crossly` \| `owner`. |
| `data.sale.upkeepWeeklyCents` | number | no | Plot maintenance after a purchase / a street's weekly upkeep, cents a week. |
| `data.rent` | object | no |  |
| `data.rent.listingId` | string | no | deed listing id, lease id, street listing id, or null for Crossly's vacant plot. |
| `data.rent.priceCents` | number | yes |  |
| `data.rent.per` | string | yes | One of: `week` \| `once`. |
| `data.rent.seller` | string | yes | One of: `crossly` \| `owner`. |
| `data.rent.upkeepWeeklyCents` | number | no | Plot maintenance after a purchase / a street's weekly upkeep, cents a week. |
| `data.traffic` | object | yes |  |
| `data.traffic.visitors` | number | yes |  |
| `data.traffic.band` | string | yes | One of: `busy` \| `steady` \| `quiet`. |
| `data.traffic.days` | number | yes |  |
| `data.neighbours` | GetWorldMarketResponseDataNeighbours[] | yes |  |
| `data.neighbours.number` | number | yes |  |
| `data.neighbours.label` | string | yes |  |
| `data.neighbours.shop` | string | no | The shop standing there, by name; null = vacant. |
| `data.history` | GetWorldMarketResponseDataHistory[] | yes |  |
| `data.history.soldAt` | string | yes |  |
| `data.history.priceCents` | number | yes |  |
| `data.history.rail` | string | yes | One of: `cash` \| `cbx`. |
| `data.mine` | boolean | yes | The caller owns it (they see "Manage" instead of Buy). |
| `data.visitPath` | string | yes | Where to walk to it: `/c/<street>/<n>` or `/c/<street>`. |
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

```json
{
  "data": {
    "kind": "plot",
    "id": "string",
    "title": "string",
    "street": {
      "slug": "string",
      "name": "string",
      "theme": "string",
      "plotCount": 0,
      "admission": "string"
    },
    "number": 0,
    "frontageM": 0,
    "size": "small",
    "sale": {
      "listingId": "string",
      "priceCents": 0,
      "per": "week",
      "seller": "crossly",
      "upkeepWeeklyCents": 0
    },
    "rent": {
      "listingId": "string",
      "priceCents": 0,
      "per": "week",
      "seller": "crossly",
      "upkeepWeeklyCents": 0
    },
    "traffic": {
      "visitors": 0,
      "band": "busy",
      "days": 0
    },
    "neighbours": [
      {
        "number": 0,
        "label": "string",
        "shop": "string"
      }
    ],
    "history": [
      {
        "soldAt": "string",
        "priceCents": 0,
        "rail": "cash"
      }
    ],
    "mine": true,
    "visitPath": "string",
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
curl -X GET "https://crossly.net/api/v1/world/market/{kind}/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/market/{kind}/{id}', {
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
    "https://crossly.net/api/v1/world/market/{kind}/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/market/{kind}/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/market/{kind}/{id}');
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

uri = URI('https://crossly.net/api/v1/world/market/{kind}/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/world/market/{kind}/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldmarket](https://crossly.net/docs/ref-getworldmarket). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
