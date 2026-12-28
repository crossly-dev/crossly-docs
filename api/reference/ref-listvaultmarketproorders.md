<!-- Synced from https://crossly.net/docs/ref-listvaultmarketproorders.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your orders: open (default) or done, optionally on one book key, or only those booked to one sub-account (`subaccountId`).

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketproorders](https://crossly.net/docs/ref-listvaultmarketproorders)**, the always-current version.

## Your orders: open (default) or done, optionally on one book key, or only those booked to one sub-account (`subaccountId`).

**`GET https://crossly.net/api/v1/vault-markets/pro/orders`** — Your orders: open (default) or done, optionally on one book key, or only those booked to one sub-account (`subaccountId`).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultMarketProOrdersItem[] | yes | The rows. |
| `data.waitsForCall` | object | no | On a call-mode key (tier B / C, or an A key mid-call) the opening order rests for the next call and can only fill at its uncross: which call, and a plain-words note for the position view. Null on a continuous key. |
| `data.waitsForCall.kind` | string | yes | One of: `daily` \| `open` \| `buy_in` \| `sell_off` \| `reopen` \| `periodic`. |
| `data.waitsForCall.closesAt` | string | yes | The call's published close (the real one is up to a few seconds either side). |
| `data.waitsForCall.note` | string | yes |  |
| `data.id` | string | yes |  |
| `data.clientOrderId` | string | no |  |
| `data.source` | string | yes |  |
| `data.bookKey` | string | yes |  |
| `data.side` | string | yes | One of: `buy` \| `sell`. |
| `data.type` | string | yes | One of: `limit` \| `market` \| `stop` \| `stop_limit`. |
| `data.tif` | string | yes | One of: `gtc` \| `gtd` \| `ioc` \| `fok`. |
| `data.postOnly` | boolean | yes |  |
| `data.quantity` | number | yes |  |
| `data.filledQuantity` | number | yes |  |
| `data.avgFillCents` | number | no |  |
| `data.limitCents` | number | no |  |
| `data.stopCents` | number | no |  |
| `data.displayQuantity` | number | no |  |
| `data.algo` | string | no | One of: `twap` \| `vwap`. |
| `data.algoEndsAt` | string | no |  |
| `data.funding` | string | yes |  |
| `data.status` | string | yes |  |
| `data.rejectReason` | string | no |  |
| `data.expiresAt` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.holderAccountId` | string | no | The firm sub-account's holder account it is booked to (null = your own account). |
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
      "waitsForCall": {
        "kind": "daily",
        "closesAt": "string",
        "note": "string"
      },
      "id": "string",
      "clientOrderId": "string",
      "source": "string",
      "bookKey": "string",
      "side": "buy",
      "type": "limit",
      "tif": "gtc",
      "postOnly": true,
      "quantity": 0,
      "filledQuantity": 0,
      "avgFillCents": 0,
      "limitCents": 0,
      "stopCents": 0,
      "displayQuantity": 0,
      "algo": "twap",
      "algoEndsAt": "string",
      "funding": "string",
      "status": "string",
      "rejectReason": "string",
      "expiresAt": "string",
      "createdAt": "string",
      "updatedAt": "string",
      "holderAccountId": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/pro/orders" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/pro/orders', {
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
    "https://crossly.net/api/v1/vault-markets/pro/orders",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/pro/orders", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/pro/orders');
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

uri = URI('https://crossly.net/api/v1/vault-markets/pro/orders')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/pro/orders"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketproorders](https://crossly.net/docs/ref-listvaultmarketproorders). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
