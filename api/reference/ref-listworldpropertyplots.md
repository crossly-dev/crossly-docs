<!-- Synced from https://crossly.net/docs/ref-listworldpropertyplots.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Plots your store owns or rents.

> Read this page on crossly.net: **[crossly.net/docs/ref-listworldpropertyplots](https://crossly.net/docs/ref-listworldpropertyplots)**, the always-current version.

## Plots your store owns or rents.

**`GET https://crossly.net/api/v1/world/property/plots`** — Plots your store owns or rents.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListWorldPropertyPlotsItem[] | yes | The rows. |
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
| `data.render` | object | yes |  |
| `data.render.plotIndex` | number | no | Plot index on its street (side and slot); null draws the whole street. |
| `data.render.streetPlots` | number | yes |  |
| `data.render.theme` | string | no |  |
| `data.render.shop` | object | no | The showroom standing there (public ones only on public reads); null = vacant. Absent on older reads. |
| `data.photo` | object | yes | Its photo: a cached frontage render or an in-world capture (plot-photo.ts). |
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
curl -X GET "https://crossly.net/api/v1/world/property/plots" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/property/plots', {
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
    "https://crossly.net/api/v1/world/property/plots",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/property/plots", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/property/plots');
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

uri = URI('https://crossly.net/api/v1/world/property/plots')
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
    .uri(URI.create("https://crossly.net/api/v1/world/property/plots"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listworldpropertyplots](https://crossly.net/docs/ref-listworldpropertyplots). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
