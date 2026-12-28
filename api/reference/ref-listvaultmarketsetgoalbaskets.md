<!-- Synced from https://crossly.net/docs/ref-listvaultmarketsetgoalbaskets.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A set goal basket bids, newest first, each with its budget, what it committed and spent, and every leg (piece, book key, limit, pro order id, status).

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketsetgoalbaskets](https://crossly.net/docs/ref-listvaultmarketsetgoalbaskets)**, the always-current version.

## A set goal basket bids, newest first, each with its budget, what it committed and spent, and every leg (piece, book key, limit, pro order id, status).

**`GET https://crossly.net/api/v1/vault-markets/set-goals/{id}/baskets`** — A set goal basket bids, newest first, each with its budget, what it committed and spent, and every leg (piece, book key, limit, pro order id, status).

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
| `data` | ListVaultMarketSetGoalBasketsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.goalId` | string | yes |  |
| `data.clientBasketId` | string | yes |  |
| `data.status` | string | yes | One of: `completed` \| `cancelled` \| `ended` \| `working`. |
| `data.endReason` | string | no |  |
| `data.budgetCents` | number | yes |  |
| `data.maxBpsOverMark` | number | yes |  |
| `data.feeBoundBps` | number | yes |  |
| `data.funding` | string | yes | One of: `card` \| `custodian`. |
| `data.source` | string | yes |  |
| `data.committedCents` | number | yes |  |
| `data.spentCents` | number | yes |  |
| `data.leftCents` | number | yes |  |
| `data.counts` | object | yes |  |
| `data.counts.working` | number | yes |  |
| `data.counts.filled` | number | yes |  |
| `data.counts.cancelled` | number | yes |  |
| `data.counts.rejected` | number | yes |  |
| `data.createdAt` | string | yes |  |
| `data.endedAt` | string | no |  |
| `data.legs` | ListVaultMarketSetGoalBasketsItemLegs[] | yes |  |
| `data.legs.id` | string | yes |  |
| `data.legs.skuId` | string | yes |  |
| `data.legs.title` | string | yes |  |
| `data.legs.bookKey` | string | yes |  |
| `data.legs.markCents` | number | no |  |
| `data.legs.limitCents` | number | yes |  |
| `data.legs.orderId` | string | no |  |
| `data.legs.status` | string | yes | One of: `pending` \| `cancelled` \| `rejected` \| `filled` \| `working`. |
| `data.legs.error` | string | no |  |
| `data.legs.filledCents` | number | no |  |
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
      "goalId": "string",
      "clientBasketId": "string",
      "status": "completed",
      "endReason": "string",
      "budgetCents": 0,
      "maxBpsOverMark": 0,
      "feeBoundBps": 0,
      "funding": "card",
      "source": "string",
      "committedCents": 0,
      "spentCents": 0,
      "leftCents": 0,
      "counts": {
        "working": 0,
        "filled": 0,
        "cancelled": 0,
        "rejected": 0
      },
      "createdAt": "string",
      "endedAt": "string",
      "legs": [
        {
          "id": "string",
          "skuId": "string",
          "title": "string",
          "bookKey": "string",
          "markCents": 0,
          "limitCents": 0,
          "orderId": "string",
          "status": "pending",
          "error": "string",
          "filledCents": 0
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
curl -X GET "https://crossly.net/api/v1/vault-markets/set-goals/{id}/baskets" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/set-goals/{id}/baskets', {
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
    "https://crossly.net/api/v1/vault-markets/set-goals/{id}/baskets",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/set-goals/{id}/baskets", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/set-goals/{id}/baskets');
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

uri = URI('https://crossly.net/api/v1/vault-markets/set-goals/{id}/baskets')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/set-goals/{id}/baskets"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketsetgoalbaskets](https://crossly.net/docs/ref-listvaultmarketsetgoalbaskets). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
