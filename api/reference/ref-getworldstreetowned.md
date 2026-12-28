<!-- Synced from https://crossly.net/docs/ref-getworldstreetowned.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A street your store owns: tenants, applications, upkeep, look, fund, and the owning `store`.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldstreetowned](https://crossly.net/docs/ref-getworldstreetowned)**, the always-current version.

## A street your store owns: tenants, applications, upkeep, look, fund, and the owning `store`.

**`GET https://crossly.net/api/v1/world/streets/owned/{id}`** — A street your store owns: tenants, applications, upkeep, look, fund, and the owning `store`.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.street` | object | yes |  |
| `data.street.id` | string | yes |  |
| `data.street.slug` | string | yes |  |
| `data.street.name` | string | yes |  |
| `data.street.admission` | string | yes |  |
| `data.street.status` | string | yes |  |
| `data.street.upkeep` | string | no | Upkeep clock (shared deedStatus) once founded, else null. |
| `data.street.paidThrough` | string | no |  |
| `data.street.priceCents` | number | yes |  |
| `data.street.maintenanceWeeklyCents` | number | yes |  |
| `data.street.plotCount` | number | yes |  |
| `data.street.occupied` | number | yes |  |
| `data.street.reviewNote` | string | no |  |
| `data.street.foundedAt` | string | no |  |
| `data.street.pendingApplications` | number | yes | Applications waiting on the owner (street-admissions.ts). |
| `data.id` | string | yes |  |
| `data.slug` | string | yes |  |
| `data.name` | string | yes |  |
| `data.store` | object | no | The store that owns the app and is paid what it earns (spec DV1). Null = held until a store is chosen. |
| `data.store.id` | string | yes |  |
| `data.store.name` | string | yes |  |
| `data.admission` | string | yes |  |
| `data.theme` | string | no | One of: `sneaker-row` \| `card-district` \| `vintage-alley` \| `vinyl-lane`. |
| `data.themes` | GetWorldStreetOwnedResponseDataThemes[] | yes |  |
| `data.themes.id` | string | yes | One of: `sneaker-row` \| `card-district` \| `vintage-alley` \| `vinyl-lane`. |
| `data.themes.label` | string | yes |  |
| `data.themes.meaning` | string | yes | One line: what a visitor expects on a street with this theme. |
| `data.tenants` | GetWorldStreetOwnedResponseDataTenantsItem[] | yes |  |
| `data.tenants.kind` | string | yes |  |
| `data.tenants.leaseId` |  | yes |  |
| `data.tenants.number` | number | yes |  |
| `data.tenants.label` | string | yes |  |
| `data.tenants.tenant` | string | no |  |
| `data.tenants.status` | string | yes |  |
| `data.tenants.rentWeeklyCents` | number | yes |  |
| `data.tenants.paidThrough` |  | no |  |
| `data.applications` | GetSpatialStreetAdmissionResponseDataToDecide[] | yes |  |
| `data.applications.id` | string | yes |  |
| `data.applications.kind` | string | yes |  |
| `data.applications.street` | string | yes |  |
| `data.applications.streetName` | string | yes |  |
| `data.applications.shopName` | string | yes |  |
| `data.applications.shopSlug` | string | no |  |
| `data.applications.createdAt` | string | yes |  |
| `data.upkeep` | object | yes |  |
| `data.upkeep.weeklyCents` | number | yes |  |
| `data.upkeep.paidThrough` | string | no |  |
| `data.upkeep.status` | string | no | One of: `active` \| `grace` \| `delinquent` \| `foreclosed`. |
| `data.look` | object | yes |  |
| `data.look.street` | string | yes |  |
| `data.look.name` | string | yes |  |
| `data.look.platform` | boolean | yes | Crossly's street (Main Street, a neighbourhood): only ops may change it. |
| `data.look.canEdit` | boolean | yes | Whether the caller may change it. |
| `data.look.decor` | object | yes |  |
| `data.look.storeId` | string | no | The store the street belongs to (s5-65; null: a platform street, or not stamped yet = the default store). |
| `data.look.store` | object | no | The store that owns the app and is paid what it earns (spec DV1). Null = held until a store is chosen. |
| `data.fund` | object | yes |  |
| `data.fund.tiers` | GetWorldStreetOwnedResponseDataFundTiers[] | yes |  |
| `data.fund.windowDays` | number | yes |  |
| `data.fund.cents` | number | yes |  |
| `data.fund.unlocked` | GetWorldStreetOwnedResponseDataFundUnlockedItem[] | yes |  |
| `data.fund.next` | object | no | The next tier and how far off it is; null once every tier is unlocked. |
| `data.listing` | object | no |  |
| `data.listing.listingId` | string | yes |  |
| `data.listing.priceCents` | number | yes |  |

```json
{
  "data": {
    "street": {
      "id": "string",
      "slug": "string",
      "name": "string",
      "admission": "string",
      "status": "string",
      "upkeep": "string",
      "paidThrough": "string",
      "priceCents": 0,
      "maintenanceWeeklyCents": 0,
      "plotCount": 0,
      "occupied": 0,
      "reviewNote": "string",
      "foundedAt": "string",
      "pendingApplications": 0
    },
    "id": "string",
    "slug": "string",
    "name": "string",
    "store": {
      "id": "string",
      "name": "string"
    },
    "admission": "string",
    "theme": "sneaker-row",
    "themes": [
      {
        "id": "sneaker-row",
        "label": "string",
        "meaning": "string"
      }
    ],
    "tenants": [
      {
        "kind": "string",
        "leaseId": {},
        "number": 0,
        "label": "string",
        "tenant": "string",
        "status": "string",
        "rentWeeklyCents": 0,
        "paidThrough": {}
      }
    ],
    "applications": [
      {
        "id": "string",
        "kind": "string",
        "street": "string",
        "streetName": "string",
        "shopName": "string",
        "shopSlug": "string",
        "createdAt": "string"
      }
    ],
    "upkeep": {
      "weeklyCents": 0,
      "paidThrough": "string",
      "status": "active"
    },
    "look": {
      "street": "string",
      "name": "string",
      "platform": true,
      "canEdit": true,
      "decor": {
        "lamp": "string",
        "banner": "string",
        "bannerColour": "red",
        "paving": "string",
        "arch": "string"
      },
      "storeId": "string",
      "store": {
        "id": "string",
        "name": "string"
      }
    },
    "fund": {
      "tiers": [
        {
          "key": "bunting",
          "cents": 0,
          "label": "string",
          "what": "string"
        }
      ],
      "windowDays": 0,
      "cents": 0,
      "unlocked": [
        "bunting"
      ],
      "next": {
        "key": "bunting",
        "label": "string",
        "needCents": 0
      }
    },
    "listing": {
      "listingId": "string",
      "priceCents": 0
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
curl -X GET "https://crossly.net/api/v1/world/streets/owned/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/streets/owned/{id}', {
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
    "https://crossly.net/api/v1/world/streets/owned/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/streets/owned/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/streets/owned/{id}');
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

uri = URI('https://crossly.net/api/v1/world/streets/owned/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/world/streets/owned/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldstreetowned](https://crossly.net/docs/ref-getworldstreetowned). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
