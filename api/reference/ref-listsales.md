<!-- Synced from https://crossly.net/docs/ref-listsales.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# List sales (each unique sale event).

> Read this page on crossly.net: **[crossly.net/docs/ref-listsales](https://crossly.net/docs/ref-listsales)**, the always-current version.

## List sales (each unique sale event).

**`GET https://crossly.net/api/v1/sales`** — List sales (each unique sale event).

Each sale carries `clientReferenceId`: YOUR id for the listing that sold, as you set it on POST or PATCH /v1/listings (null when you gave none; another app’s id is never shown). Filter with ?clientReferenceId=.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `page` | query | integer | no |  |
| `limit` | query | integer | no |  |
| `clientReferenceId` | query | string | no | Only rows whose listing carries this clientReferenceId of yours (your own item id, set on POST or PATCH /v1/listings). |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListSalesItem[] | yes | The rows. |
| `data.clientReferenceId` | string | no |  |
| `data.listingDashboardUrl` | string | no |  |
| `data.appShare` | object | no |  |
| `data.appShare.appName` | string | yes |  |
| `data.appShare.amount` | number | yes |  |
| `data.appShare.estimated` | boolean | yes | True when no ledger row exists yet: the expected cut, not the taken one. |
| `data.id` | string | yes |  |
| `data.platform` | string | yes |  |
| `data.userId` | string | yes |  |
| `data.currency` | string | no |  |
| `data.storefrontId` | string | no |  |
| `data.netProfit` | string | no |  |
| `data.shippingCost` | string | no |  |
| `data.shippingCharged` | string | no |  |
| `data.inventoryItemId` | string | no |  |
| `data.listingId` | string | no |  |
| `data.platformListingId` | string | no |  |
| `data.platformOrderId` | string | no |  |
| `data.costOfGoods` | string | no |  |
| `data.cancelledAt` | string | no |  |
| `data.deletedAt` | string | no |  |
| `data.orderId` | string | no |  |
| `data.salePrice` | string | no |  |
| `data.platformFee` | string | no |  |
| `data.taxCollected` | string | no |  |
| `data.feeSource` | string | no |  |
| `data.detectedBy` | string | yes |  |
| `data.detectedAt` | string | yes |  |
| `data.documents` | ListSalesItemDocuments[] | no |  |
| `data.documents.url` | string | yes |  |
| `data.documents.name` | string | yes |  |
| `data.refundedAmount` | string | no |  |
| `data.detailsPending` | boolean | yes |  |
| `data.variantSku` | string | no |  |
| `data.variantId` | string | no |  |
| `data.saleKind` | string | no | One of: `giveaway`. |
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
      "clientReferenceId": "string",
      "listingDashboardUrl": "string",
      "appShare": {
        "appName": "string",
        "amount": 0,
        "estimated": true
      },
      "id": "string",
      "platform": "string",
      "userId": "string",
      "currency": "string",
      "storefrontId": "string",
      "netProfit": "string",
      "shippingCost": "string",
      "shippingCharged": "string",
      "inventoryItemId": "string",
      "listingId": "string",
      "platformListingId": "string",
      "platformOrderId": "string",
      "costOfGoods": "string",
      "cancelledAt": "2024-01-01T00:00:00Z",
      "deletedAt": "2024-01-01T00:00:00Z",
      "orderId": "string",
      "salePrice": "string",
      "platformFee": "string",
      "taxCollected": "string",
      "feeSource": "string",
      "detectedBy": "string",
      "detectedAt": "2024-01-01T00:00:00Z",
      "documents": [
        {
          "url": "string",
          "name": "string"
        }
      ],
      "refundedAmount": "string",
      "detailsPending": true,
      "variantSku": "string",
      "variantId": "string",
      "saleKind": "giveaway"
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
curl -X GET "https://crossly.net/api/v1/sales" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/sales', {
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
    "https://crossly.net/api/v1/sales",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/sales", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/sales');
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

uri = URI('https://crossly.net/api/v1/sales')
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
    .uri(URI.create("https://crossly.net/api/v1/sales"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listsales](https://crossly.net/docs/ref-listsales). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
