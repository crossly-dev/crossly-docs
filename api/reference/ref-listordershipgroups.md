<!-- Synced from https://crossly.net/docs/ref-listordershipgroups.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Unshipped orders that go to the same buyer at the same address (any marketplace), grouped so they can ship as one parcel with one label. Biggest group first.

> Read this page on crossly.net: **[crossly.net/docs/ref-listordershipgroups](https://crossly.net/docs/ref-listordershipgroups)**, the always-current version.

## Unshipped orders that go to the same buyer at the same address (any marketplace), grouped so they can ship as one parcel with one label. Biggest group first.

**`GET https://crossly.net/api/v1/orders/ship-groups`** — Unshipped orders that go to the same buyer at the same address (any marketplace), grouped so they can ship as one parcel with one label. Biggest group first.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListOrderShipGroupsItem[] | yes | The rows. |
| `data.key` | string | yes | `a-<hash>` (same address) or `b-<hash>` (same buyer on one marketplace, no address yet). |
| `data.matchedBy` | string | yes | One of: `address` \| `buyer`. |
| `data.leadOrderId` | string | no | The order the combined label is bought on: get its rates, then buy the group label. Null when none can. |
| `data.parcelsSaved` | number | yes | Distinct parcels the group saves (members' marketplace orders, minus the one that ships). |
| `data.namesDiffer` | boolean | yes | The members' recipient names do not all match: check before packing them together. |
| `data.destination` | string | no | Where it ships ("Portland, OR 97201"): never the street. |
| `data.orders` | ListOrderShipGroupsItemOrders[] | yes |  |
| `data.orders.id` | string | yes |  |
| `data.orders.platform` | string | yes |  |
| `data.orders.platformOrderId` | string | no |  |
| `data.orders.orderNumber` | string | no |  |
| `data.orders.buyerUsername` | string | no |  |
| `data.orders.itemTitle` | string | no |  |
| `data.orders.quantity` | number | yes |  |
| `data.orders.shippingCharged` | number | no | What the buyer paid for shipping on this order (dollars), when the sale row knows. |
| `data.orders.createdAt` | string | yes |  |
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
      "key": "string",
      "matchedBy": "address",
      "leadOrderId": "string",
      "parcelsSaved": 0,
      "namesDiffer": true,
      "destination": "string",
      "orders": [
        {
          "id": "string",
          "platform": "string",
          "platformOrderId": "string",
          "orderNumber": "string",
          "buyerUsername": "string",
          "itemTitle": "string",
          "quantity": 0,
          "shippingCharged": 0,
          "createdAt": "string"
        }
      ]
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
curl -X GET "https://crossly.net/api/v1/orders/ship-groups" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/orders/ship-groups', {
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
    "https://crossly.net/api/v1/orders/ship-groups",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/orders/ship-groups", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/orders/ship-groups');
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

uri = URI('https://crossly.net/api/v1/orders/ship-groups')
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
    .uri(URI.create("https://crossly.net/api/v1/orders/ship-groups"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listordershipgroups](https://crossly.net/docs/ref-listordershipgroups). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
