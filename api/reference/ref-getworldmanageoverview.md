<!-- Synced from https://crossly.net/docs/ref-getworldmanageoverview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your Crossly World at a glance: shop and addresses, property, staff and shifts, conventions, stalls, 30-day visitors and money.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldmanageoverview](https://crossly.net/docs/ref-getworldmanageoverview)**, the always-current version.

## Your Crossly World at a glance: shop and addresses, property, staff and shifts, conventions, stalls, 30-day visitors and money.

**`GET https://crossly.net/api/v1/world/manage/overview`** — Your Crossly World at a glance: shop and addresses, property, staff and shifts, conventions, stalls, 30-day visitors and money.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.shop` | object | no |  |
| `data.shop.sceneId` | string | yes |  |
| `data.shop.name` | string | yes |  |
| `data.shop.visibility` | string | yes |  |
| `data.shop.publicSlug` | string | no |  |
| `data.shop.addresses` | GetWorldManageOverviewResponseDataShopAddresses[] | yes |  |
| `data.property` | object | yes |  |
| `data.property.enabled` | boolean | yes |  |
| `data.property.deeds` | number | yes |  |
| `data.property.needsAttention` | number | yes |  |
| `data.property.leasedOut` | number | yes |  |
| `data.property.offeredForLease` | number | yes |  |
| `data.property.listedForSale` | number | yes |  |
| `data.property.tenancies` | number | yes |  |
| `data.property.maintenanceWeeklyCents` | number | yes |  |
| `data.property.rentInWeeklyCents` | number | yes |  |
| `data.property.rentOutWeeklyCents` | number | yes |  |
| `data.staff` | object | yes |  |
| `data.staff.wagesEnabled` | boolean | yes |  |
| `data.staff.members` | number | yes |  |
| `data.staff.pendingInvites` | number | yes |  |
| `data.staff.wagesWeeklyCents` | number | yes |  |
| `data.staff.shiftsUpcoming` | number | yes |  |
| `data.staff.shiftsOpen` | number | yes |  |
| `data.staff.onShiftNow` | number | yes |  |
| `data.staff.nextShift` | object | no |  |
| `data.conventions` | object | yes |  |
| `data.conventions.hosting` | number | yes |  |
| `data.conventions.exhibiting` | number | yes |  |
| `data.conventions.invitations` | number | yes |  |
| `data.conventions.next` | object | no |  |
| `data.stalls` | object | yes |  |
| `data.stalls.upcoming` | number | yes |  |
| `data.stalls.liveNow` | number | yes |  |
| `data.stalls.next` | object | no |  |
| `data.visitors` | object | no |  |
| `data.visitors.days` | number | yes |  |
| `data.visitors.viewers` | number | yes |  |
| `data.visitors.looks` | number | yes |  |
| `data.visitors.inspects` | number | yes |  |
| `data.visitors.checkouts` | number | yes |  |
| `data.visitors.sales` | number | yes |  |
| `data.visitors.revenueCents` | number | yes |  |
| `data.money` | object | yes |  |
| `data.money.days` | number | yes |  |
| `data.money.inCents` | number | yes |  |
| `data.money.outCents` | number | yes |  |
| `data.money.netCents` | number | yes |  |

```json
{
  "data": {
    "shop": {
      "sceneId": "string",
      "name": "string",
      "visibility": "string",
      "publicSlug": "string",
      "addresses": [
        {
          "street": "string",
          "name": "string",
          "address": "string",
          "label": "string"
        }
      ]
    },
    "property": {
      "enabled": true,
      "deeds": 0,
      "needsAttention": 0,
      "leasedOut": 0,
      "offeredForLease": 0,
      "listedForSale": 0,
      "tenancies": 0,
      "maintenanceWeeklyCents": 0,
      "rentInWeeklyCents": 0,
      "rentOutWeeklyCents": 0
    },
    "staff": {
      "wagesEnabled": true,
      "members": 0,
      "pendingInvites": 0,
      "wagesWeeklyCents": 0,
      "shiftsUpcoming": 0,
      "shiftsOpen": 0,
      "onShiftNow": 0,
      "nextShift": {
        "id": "string",
        "title": "string",
        "startsAt": "string",
        "endsAt": "string",
        "status": "string",
        "worker": "string"
      }
    },
    "conventions": {
      "hosting": 0,
      "exhibiting": 0,
      "invitations": 0,
      "next": {
        "id": "string",
        "title": "string",
        "startsAt": "string",
        "endsAt": "string",
        "status": "string",
        "role": "host",
        "publicSlug": "string"
      }
    },
    "stalls": {
      "upcoming": 0,
      "liveNow": 0,
      "next": {
        "id": "string",
        "street": "string",
        "startsAt": "string",
        "endsAt": "string"
      }
    },
    "visitors": {
      "days": 0,
      "viewers": 0,
      "looks": 0,
      "inspects": 0,
      "checkouts": 0,
      "sales": 0,
      "revenueCents": 0
    },
    "money": {
      "days": 0,
      "inCents": 0,
      "outCents": 0,
      "netCents": 0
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
curl -X GET "https://crossly.net/api/v1/world/manage/overview" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/manage/overview', {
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
    "https://crossly.net/api/v1/world/manage/overview",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/manage/overview", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/manage/overview');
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

uri = URI('https://crossly.net/api/v1/world/manage/overview')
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
    .uri(URI.create("https://crossly.net/api/v1/world/manage/overview"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldmanageoverview](https://crossly.net/docs/ref-getworldmanageoverview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
