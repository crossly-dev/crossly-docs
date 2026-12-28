<!-- Synced from https://crossly.net/docs/ref-listvaultmarketagentdrafts.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Limit orders the shopping agent drafted for you, newest first. A draft places nothing: send its orderBody to POST /api/v1/vault-markets/pro/orders to place it.

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketagentdrafts](https://crossly.net/docs/ref-listvaultmarketagentdrafts)**, the always-current version.

## Limit orders the shopping agent drafted for you, newest first. A draft places nothing: send its orderBody to POST /api/v1/vault-markets/pro/orders to place it.

**`GET https://crossly.net/api/v1/vault-markets/agent/drafts`** — Limit orders the shopping agent drafted for you, newest first. A draft places nothing: send its orderBody to POST /api/v1/vault-markets/pro/orders to place it.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultMarketAgentDraftsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.bookKey` | string | yes |  |
| `data.title` | string | yes |  |
| `data.side` | string | yes | One of: `buy` \| `sell`. |
| `data.quantity` | number | yes |  |
| `data.limitCents` | number | yes |  |
| `data.notionalCents` | number | yes |  |
| `data.funding` | string | yes | One of: `vault` \| `card` \| `custodian`. |
| `data.cardLabel` | string | no |  |
| `data.markCents` | number | no |  |
| `data.bestBidCents` | number | no |  |
| `data.bestAskCents` | number | no |  |
| `data.marketable` | boolean | yes | Fills at once at up to the limit (a buy at or over the lowest ask, a sell at or under the best bid). |
| `data.status` | string | yes | One of: `expired` \| `cancelled` \| `rejected` \| `drafted` \| `placing` \| `placed`. |
| `data.orderId` | string | no |  |
| `data.rejectReason` | string | no |  |
| `data.expiresAt` | string | yes |  |
| `data.notes` | string[] | yes |  |
| `data.marketHref` | string | yes |  |
| `data.orderBody` | object | yes |  |
| `data.orderBody.bookKey` | string | yes |  |
| `data.orderBody.side` | string | yes | One of: `buy` \| `sell`. |
| `data.orderBody.type` | string | yes |  |
| `data.orderBody.tif` | string | yes |  |
| `data.orderBody.quantity` | number | yes |  |
| `data.orderBody.limitCents` | number | yes |  |
| `data.orderBody.funding` | string | no | One of: `card` \| `custodian`. |
| `data.orderBody.stripePaymentMethodId` | string | no |  |
| `data.orderBody.clientOrderId` | string | yes |  |
| `data.completeWith` | string | yes |  |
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
      "id": "string",
      "bookKey": "string",
      "title": "string",
      "side": "buy",
      "quantity": 0,
      "limitCents": 0,
      "notionalCents": 0,
      "funding": "vault",
      "cardLabel": "string",
      "markCents": 0,
      "bestBidCents": 0,
      "bestAskCents": 0,
      "marketable": true,
      "status": "expired",
      "orderId": "string",
      "rejectReason": "string",
      "expiresAt": "string",
      "notes": [
        "string"
      ],
      "marketHref": "string",
      "orderBody": {
        "bookKey": "string",
        "side": "buy",
        "type": "string",
        "tif": "string",
        "quantity": 0,
        "limitCents": 0,
        "funding": "card",
        "stripePaymentMethodId": "string",
        "clientOrderId": "string"
      },
      "completeWith": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/agent/drafts" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/agent/drafts', {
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
    "https://crossly.net/api/v1/vault-markets/agent/drafts",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/agent/drafts", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/agent/drafts');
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

uri = URI('https://crossly.net/api/v1/vault-markets/agent/drafts')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/agent/drafts"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketagentdrafts](https://crossly.net/docs/ref-listvaultmarketagentdrafts). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
