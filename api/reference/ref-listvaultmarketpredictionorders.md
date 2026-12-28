<!-- Synced from https://crossly.net/docs/ref-listvaultmarketpredictionorders.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your prediction orders, newest first: working, done or all; practice, live or all.

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketpredictionorders](https://crossly.net/docs/ref-listvaultmarketpredictionorders)**, the always-current version.

## Your prediction orders, newest first: working, done or all; practice, live or all.

**`GET https://crossly.net/api/v1/vault-markets/predictions/orders`** — Your prediction orders, newest first: working, done or all; practice, live or all.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultMarketPredictionOrdersItem[] | yes | The rows. |
| `data.title` | string | yes |  |
| `data.id` | string | yes |  |
| `data.marketId` | string | yes |  |
| `data.venue` | string | yes | One of: `self` \| `partner` \| `paper`. |
| `data.action` | string | yes |  |
| `data.side` | string | yes | One of: `no` \| `yes`. |
| `data.priceCents` | number | yes |  |
| `data.bookPriceCents` | number | yes |  |
| `data.reduceOnly` | boolean | yes |  |
| `data.type` | string | yes |  |
| `data.tif` | string | yes |  |
| `data.postOnly` | boolean | yes |  |
| `data.quantity` | number | yes |  |
| `data.filled` | number | yes |  |
| `data.status` | string | yes |  |
| `data.expiresAt` | string | no |  |
| `data.clientOrderId` | string | no |  |
| `data.lockedCents` | number | yes |  |
| `data.feeCents` | number | yes |  |
| `data.costCents` | number | yes |  |
| `data.cancelReason` | string | no |  |
| `data.source` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.doneAt` | string | no |  |
| `data.playMoney` | boolean | yes |  |
| `data.fills` | CreateVaultMarketPredictionOrderResponseFills[] | yes |  |
| `data.fills.id` | string | yes |  |
| `data.fills.contracts` | number | yes |  |
| `data.fills.yesPriceCents` | number | yes |  |
| `data.fills.role` | string | yes |  |
| `data.fills.feeCents` | number | yes |  |
| `data.fills.kind` | string | yes |  |
| `data.fills.at` | string | yes |  |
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
      "title": "string",
      "id": "string",
      "marketId": "string",
      "venue": "self",
      "action": "string",
      "side": "no",
      "priceCents": 0,
      "bookPriceCents": 0,
      "reduceOnly": true,
      "type": "string",
      "tif": "string",
      "postOnly": true,
      "quantity": 0,
      "filled": 0,
      "status": "string",
      "expiresAt": "string",
      "clientOrderId": "string",
      "lockedCents": 0,
      "feeCents": 0,
      "costCents": 0,
      "cancelReason": "string",
      "source": "string",
      "createdAt": "string",
      "doneAt": "string",
      "playMoney": true,
      "fills": [
        {
          "id": "string",
          "contracts": 0,
          "yesPriceCents": 0,
          "role": "string",
          "feeCents": 0,
          "kind": "string",
          "at": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/predictions/orders" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/predictions/orders', {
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
    "https://crossly.net/api/v1/vault-markets/predictions/orders",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/predictions/orders", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/predictions/orders');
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

uri = URI('https://crossly.net/api/v1/vault-markets/predictions/orders')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/predictions/orders"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketpredictionorders](https://crossly.net/docs/ref-listvaultmarketpredictionorders). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
