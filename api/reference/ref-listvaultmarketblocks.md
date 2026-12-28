<!-- Synced from https://crossly.net/docs/ref-listvaultmarketblocks.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# An entity's block orders, newest first, each with its plan and how it was allocated.

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketblocks](https://crossly.net/docs/ref-listvaultmarketblocks)**, the always-current version.

## An entity's block orders, newest first, each with its plan and how it was allocated.

**`GET https://crossly.net/api/v1/vault-markets/blocks`** — An entity's block orders, newest first, each with its plan and how it was allocated.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultMarketBlocksItem[] | yes | The rows. |
| `data.orderId` | string | yes |  |
| `data.entityId` | string | yes |  |
| `data.status` | string | yes |  |
| `data.note` | string | no |  |
| `data.fixAllocId` | string | no |  |
| `data.order` | object | no |  |
| `data.order.bookKey` | string | yes |  |
| `data.order.side` | string | yes | One of: `buy` \| `sell`. |
| `data.order.quantity` | number | yes |  |
| `data.order.filledQuantity` | number | yes |  |
| `data.order.avgFillCents` | number | no |  |
| `data.order.status` | string | yes |  |
| `data.order.limitCents` | number | no |  |
| `data.lines` | ListVaultMarketBlocksItemLines[] | yes |  |
| `data.lines.subaccountId` | string | yes |  |
| `data.lines.accountId` | string | yes |  |
| `data.lines.lead` | boolean | yes |  |
| `data.lines.plannedQuantity` | number | yes |  |
| `data.lines.allocatedQuantity` | number | no |  |
| `data.lines.avgPriceCents` | number | no |  |
| `data.lines.cashCents` | number | no |  |
| `data.lines.status` | string | yes |  |
| `data.lines.error` | string | no |  |
| `data.lines.allocatedAt` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.allocatedAt` | string | no |  |
| `data.method` | string | yes |  |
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
      "orderId": "string",
      "entityId": "string",
      "status": "string",
      "note": "string",
      "fixAllocId": "string",
      "order": {
        "bookKey": "string",
        "side": "buy",
        "quantity": 0,
        "filledQuantity": 0,
        "avgFillCents": 0,
        "status": "string",
        "limitCents": 0
      },
      "lines": [
        {
          "subaccountId": "string",
          "accountId": "string",
          "lead": true,
          "plannedQuantity": 0,
          "allocatedQuantity": 0,
          "avgPriceCents": 0,
          "cashCents": 0,
          "status": "string",
          "error": "string",
          "allocatedAt": "string"
        }
      ],
      "createdAt": "string",
      "allocatedAt": "string",
      "method": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/blocks" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/blocks', {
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
    "https://crossly.net/api/v1/vault-markets/blocks",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/blocks", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/blocks');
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

uri = URI('https://crossly.net/api/v1/vault-markets/blocks')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/blocks"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketblocks](https://crossly.net/docs/ref-listvaultmarketblocks). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
