<!-- Synced from https://crossly.net/docs/ref-getworldpropertyplot.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One plot of yours: showroom, rental, value, upkeep.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldpropertyplot](https://crossly.net/docs/ref-getworldpropertyplot)**, the always-current version.

## One plot of yours: showroom, rental, value, upkeep.

**`GET https://crossly.net/api/v1/world/property/plots/{plotId}`** — One plot of yours: showroom, rental, value, upkeep.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `plotId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.traffic` | object | yes |  |
| `data.traffic.visitors` | number | yes |  |
| `data.traffic.band` | string | yes | One of: `busy` \| `steady` \| `quiet`. |
| `data.traffic.days` | number | yes |  |
| `data.neighbours` | GetWorldMarketResponseDataNeighbours[] | yes |  |
| `data.neighbours.number` | number | yes |  |
| `data.neighbours.label` | string | yes |  |
| `data.neighbours.shop` | string | no | The shop standing there, by name; null = vacant. |
| `data.render` | object | yes |  |
| `data.render.plotIndex` | number | no | Plot index on its street (side and slot); null draws the whole street. |
| `data.render.streetPlots` | number | yes |  |
| `data.render.theme` | string | no |  |
| `data.render.shop` | object | no | The showroom standing there (public ones only on public reads); null = vacant. Absent on older reads. |
| `data.history` | GetWorldMarketResponseDataHistory[] | yes |  |
| `data.history.soldAt` | string | yes |  |
| `data.history.priceCents` | number | yes |  |
| `data.history.rail` | string | yes | One of: `cash` \| `cbx`. |
| `data.value` | object | yes |  |
| `data.value.lastSaleCents` | number | no |  |
| `data.value.lastSoldAt` | string | no |  |
| `data.value.estimateCents` | number | yes |  |
| `data.showrooms` | GetSpatialShopNeighbourhoodResponseDataOneOf1Shop[] | yes | The store's showrooms that may stand here (assign.ts has the last word). |
| `data.showrooms.id` | string | yes |  |
| `data.showrooms.name` | string | yes |  |
| `data.showrooms.visibility` | string | yes |  |
| `data.plotId` | string | yes |  |
| `data.label` | string | yes |  |
| `data.street` | object | yes |  |
| `data.street.name` | string | yes |  |
| `data.street.slug` | string | yes |  |
| `data.number` | number | yes |  |
| `data.tenure` | string | yes | One of: `owned` \| `rented`. |
| `data.standing` | string | yes | owned: the deed's standing; rented: 'active'. One of: `active` \| `grace` \| `rented` \| `delinquent` \| `foreclosed`. |
| `data.paidThrough` | string | no |  |
| `data.maintenanceWeeklyCents` | number | no |  |
| `data.rentWeeklyCents` | number | no |  |
| `data.showroom` | object | no |  |
| `data.showroom.id` | string | yes |  |
| `data.showroom.name` | string | yes |  |
| `data.showroom.visibility` | string | yes |  |
| `data.letting` | object | no | Renting it out: the lease (offered or active). Selling it: the listing. |
| `data.letting.leaseId` | string | yes |  |
| `data.letting.status` | string | yes |  |
| `data.letting.rentWeeklyCents` | number | yes |  |
| `data.listing` | object | no |  |
| `data.listing.listingId` | string | yes |  |
| `data.listing.priceCents` | number | yes |  |
| `data.deedId` | string | no |  |
| `data.leaseId` | string | no |  |
| `data.visitPath` | string | yes |  |
| `data.photo` | object | yes | Its photo: a cached frontage render or an in-world capture (plot-photo.ts). |
| `data.photo.url` | string | no | The stored image, or null when none was made yet. |
| `data.photo.buildKey` | string | yes | The key of what the plot looks like now. |
| `data.photo.current` | boolean | yes | The stored image shows what is there now (its key is `buildKey`). |
| `data.photo.source` | string | no | One of: `capture` \| `render`. |
| `data.photo.at` | string | no |  |

```json
{
  "data": {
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
    "render": {
      "plotIndex": 0,
      "streetPlots": 0,
      "theme": "string",
      "shop": {
        "name": "string",
        "colour": "string"
      }
    },
    "history": [
      {
        "soldAt": "string",
        "priceCents": 0,
        "rail": "cash"
      }
    ],
    "value": {
      "lastSaleCents": 0,
      "lastSoldAt": "string",
      "estimateCents": 0
    },
    "showrooms": [
      {
        "id": "string",
        "name": "string",
        "visibility": "string"
      }
    ],
    "plotId": "string",
    "label": "string",
    "street": {
      "name": "string",
      "slug": "string"
    },
    "number": 0,
    "tenure": "owned",
    "standing": "active",
    "paidThrough": "string",
    "maintenanceWeeklyCents": 0,
    "rentWeeklyCents": 0,
    "showroom": {
      "id": "string",
      "name": "string",
      "visibility": "string"
    },
    "letting": {
      "leaseId": "string",
      "status": "string",
      "rentWeeklyCents": 0
    },
    "listing": {
      "listingId": "string",
      "priceCents": 0
    },
    "deedId": "string",
    "leaseId": "string",
    "visitPath": "string",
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
curl -X GET "https://crossly.net/api/v1/world/property/plots/{plotId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/property/plots/{plotId}', {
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
    "https://crossly.net/api/v1/world/property/plots/{plotId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/property/plots/{plotId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/property/plots/{plotId}');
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

uri = URI('https://crossly.net/api/v1/world/property/plots/{plotId}')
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
    .uri(URI.create("https://crossly.net/api/v1/world/property/plots/{plotId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldpropertyplot](https://crossly.net/docs/ref-getworldpropertyplot). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
