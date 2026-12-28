<!-- Synced from https://crossly.net/docs/ref-listweb3orders.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your orders in the Crossly book (listings and offers), any status. With X-Storefront-Id: that store's listings (offers always).

> Read this page on crossly.net: **[crossly.net/docs/ref-listweb3orders](https://crossly.net/docs/ref-listweb3orders)**, the always-current version.

## Your orders in the Crossly book (listings and offers), any status. With X-Storefront-Id: that store's listings (offers always).

**`GET https://crossly.net/api/v1/web3/orders`** — Your orders in the Crossly book (listings and offers), any status. With X-Storefront-Id: that store's listings (offers always).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListWeb3OrdersItem[] | yes | The rows. |
| `data.orderHash` | string | yes |  |
| `data.marketplace` | string | yes | crossly (Seaport on EVM, the Crossly Auction House on Solana), or tensor / magic_eden for a Solana listing. |
| `data.chain` | string | yes |  |
| `data.kind` | string | yes |  |
| `data.maker` | string | yes |  |
| `data.contract` | string | yes |  |
| `data.tokenId` | string | no |  |
| `data.quantity` | number | yes |  |
| `data.currency` | string | yes |  |
| `data.priceWei` | string | yes |  |
| `data.startPriceWei` | string | yes |  |
| `data.endPriceWei` | string | no |  |
| `data.startTime` | string | yes |  |
| `data.endTime` | string | yes |  |
| `data.itemName` | string | no |  |
| `data.itemImage` | string | no |  |
| `data.collectionName` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.trait` | object | no | Trait offers: which trait. |
| `data.trait.traitType` | string | yes |  |
| `data.trait.value` | string | yes |  |
| `data.status` | string | yes |  |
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
      "orderHash": "string",
      "marketplace": "string",
      "chain": "string",
      "kind": "string",
      "maker": "string",
      "contract": "string",
      "tokenId": "string",
      "quantity": 0,
      "currency": "string",
      "priceWei": "string",
      "startPriceWei": "string",
      "endPriceWei": "string",
      "startTime": "2024-01-01T00:00:00Z",
      "endTime": "2024-01-01T00:00:00Z",
      "itemName": "string",
      "itemImage": "string",
      "collectionName": "string",
      "createdAt": "2024-01-01T00:00:00Z",
      "trait": {
        "traitType": "string",
        "value": "string"
      },
      "status": "string"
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
curl -X GET "https://crossly.net/api/v1/web3/orders" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/orders', {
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
    "https://crossly.net/api/v1/web3/orders",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/web3/orders", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/orders');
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

uri = URI('https://crossly.net/api/v1/web3/orders')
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
    .uri(URI.create("https://crossly.net/api/v1/web3/orders"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listweb3orders](https://crossly.net/docs/ref-listweb3orders). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
