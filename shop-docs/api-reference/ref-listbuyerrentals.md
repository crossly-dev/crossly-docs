<!-- Synced from https://crossly.net/shop/docs/ref-listbuyerrentals.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your rentals: dates, status (reserved, out, returned, claimed, closed, cancelled), the return label, and what happened to the deposit.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-listbuyerrentals](https://crossly.net/shop/docs/ref-listbuyerrentals)**, the always-current version.

## Your rentals: dates, status (reserved, out, returned, claimed, closed, cancelled), the return label, and what happened to the deposit.

**`GET https://crossly.net/api/v1/buyer/rentals`** — Your rentals: dates, status (reserved, out, returned, claimed, closed, cancelled), the return label, and what happened to the deposit.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListBuyerRentalsItem[] | yes | The rows. |
| `data.shippedAt` | string | no |  |
| `data.returnedAt` | string | no |  |
| `data.closedAt` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.shipTo` | object | no |  |
| `data.platformListingId` | string | no |  |
| `data.payoutTiming` | string | no |  |
| `data.payoutReleasedAt` | string | no |  |
| `data.orderId` | string | no |  |
| `data.crosslyFeeCents` | number | no |  |
| `data.id` | string | yes |  |
| `data.status` | string | yes |  |
| `data.slug` | string | no |  |
| `data.title` | string | yes |  |
| `data.imageUrl` | string | yes |  |
| `data.startDate` | string | yes |  |
| `data.endDate` | string | yes |  |
| `data.days` | number | yes |  |
| `data.rentCents` | number | yes |  |
| `data.shippingCents` | number | yes |  |
| `data.depositCents` | number | yes |  |
| `data.outboundTracking` | string | no |  |
| `data.returnTracking` | string | no |  |
| `data.labelUrl` | string | no |  |
| `data.claimCents` | number | yes |  |
| `data.claimNote` | string | no |  |
| `data.claimPhotos` | string[] | yes |  |
| `data.claimDisputed` | boolean | yes |  |
| `data.conditionPhotosOut` | string[] | yes |  |
| `data.conditionPhotosIn` | string[] | yes |  |
| `data.approvalDueAt` | string | no |  |
| `data.depositRefundedCents` | number | yes |  |
| `data.unit` | number | yes |  |
| `data.fulfilment` | string | yes |  |
| `data.cleaningFeeCents` | number | yes |  |
| `data.damageWaiver` | boolean | yes |  |
| `data.damageWaiverCents` | number | yes |  |
| `data.lateFeeCents` | number | yes |  |
| `data.rentRefundedCents` | number | yes |  |
| `data.buyoutCents` | number | no |  |
| `data.charges` | object | yes |  |
| `data.conditionPhotosReturn` | string[] | yes |  |
| `data.approvedAt` | string | no |  |
| `data.deliveredAt` | string | no |  |
| `data.returnShippedAt` | string | no |  |
| `data.inspectedAt` | string | no |  |
| `data.boughtOutAt` | string | no |  |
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
      "shippedAt": "string",
      "returnedAt": "string",
      "closedAt": "string",
      "createdAt": "string",
      "shipTo": {},
      "platformListingId": "string",
      "payoutTiming": "string",
      "payoutReleasedAt": "string",
      "orderId": "string",
      "crosslyFeeCents": 0,
      "id": "string",
      "status": "string",
      "slug": "string",
      "title": "string",
      "imageUrl": "string",
      "startDate": "string",
      "endDate": "string",
      "days": 0,
      "rentCents": 0,
      "shippingCents": 0,
      "depositCents": 0,
      "outboundTracking": "string",
      "returnTracking": "string",
      "labelUrl": "string",
      "claimCents": 0,
      "claimNote": "string",
      "claimPhotos": [
        "string"
      ],
      "claimDisputed": true,
      "conditionPhotosOut": [
        "string"
      ],
      "conditionPhotosIn": [
        "string"
      ],
      "approvalDueAt": "string",
      "depositRefundedCents": 0,
      "unit": 0,
      "fulfilment": "string",
      "cleaningFeeCents": 0,
      "damageWaiver": true,
      "damageWaiverCents": 0,
      "lateFeeCents": 0,
      "rentRefundedCents": 0,
      "buyoutCents": 0,
      "charges": {},
      "conditionPhotosReturn": [
        "string"
      ],
      "approvedAt": "string",
      "deliveredAt": "string",
      "returnShippedAt": "string",
      "inspectedAt": "string",
      "boughtOutAt": "string"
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
curl -X GET "https://crossly.net/api/v1/buyer/rentals" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/rentals', {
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
    "https://crossly.net/api/v1/buyer/rentals",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/rentals", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/rentals');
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

uri = URI('https://crossly.net/api/v1/buyer/rentals')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/rentals"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-listbuyerrentals](https://crossly.net/shop/docs/ref-listbuyerrentals). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
