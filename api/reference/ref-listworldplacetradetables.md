<!-- Synced from https://crossly.net/docs/ref-listworldplacetradetables.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The open trade tables in a place: who is sitting and what is laid on the mat.

> Read this page on crossly.net: **[crossly.net/docs/ref-listworldplacetradetables](https://crossly.net/docs/ref-listworldplacetradetables)**, the always-current version.

## The open trade tables in a place: who is sitting and what is laid on the mat.

**`GET https://crossly.net/api/v1/world/places/{slug}/trade-tables`** — The open trade tables in a place: who is sitting and what is laid on the mat.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListWorldPlaceTradeTablesItem[] | yes | The rows. |
| `data.visitor` | object | no |  |
| `data.visitor.userId` | string | yes |  |
| `data.visitor.name` | string | yes |  |
| `data.totals` | object | yes |  |
| `data.totals.seller` | number | yes |  |
| `data.totals.visitor` | number | yes |  |
| `data.totals.feeCents` | number | yes |  |
| `data.you` | string | no | One of: `seller` \| `visitor`. |
| `data.line` | object | yes |  |
| `data.line.waiting` | number | yes |  |
| `data.line.yourPlace` | number | no |  |
| `data.line.priority` | boolean | yes |  |
| `data.id` | string | yes |  |
| `data.postId` | string | yes | The seller's trade post this table trades on. |
| `data.place` | string | yes | Where the table stands (a place slug, e.g. trade-floor). |
| `data.seller` | object | yes |  |
| `data.seller.userId` | string | yes |  |
| `data.seller.name` | string | yes |  |
| `data.mat` | object | yes |  |
| `data.mat.seller` | ListWorldTradeTableBinderItem[] | yes |  |
| `data.mat.visitor` | ListWorldTradeTableBinderItem[] | yes |  |
| `data.cash` | object | yes |  |
| `data.cash.cents` | number | yes |  |
| `data.cash.payer` | string | no | One of: `seller` \| `visitor`. |
| `data.shook` | object | yes |  |
| `data.shook.seller` | boolean | yes |  |
| `data.shook.visitor` | boolean | yes |  |
| `data.status` | string | yes | open: dealing at the mat · done: shaken, a trade exists · closed: the seller left. One of: `open` \| `done` \| `closed`. |
| `data.tradeId` | string | no |  |
| `data.version` | number | yes | Bumped on every change, so a client can drop a stale echo. |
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
      "visitor": {
        "userId": "string",
        "name": "string"
      },
      "totals": {
        "seller": 0,
        "visitor": 0,
        "feeCents": 0
      },
      "you": "seller",
      "line": {
        "waiting": 0,
        "yourPlace": 0,
        "priority": true
      },
      "id": "string",
      "postId": "string",
      "place": "string",
      "seller": {
        "userId": "string",
        "name": "string"
      },
      "mat": {
        "seller": [
          {
            "key": "string",
            "variantId": "string",
            "condition": "string",
            "gradeKey": "string",
            "portfolioId": "string",
            "name": "string",
            "imageUrl": "string",
            "valueCents": 0
          }
        ],
        "visitor": [
          {
            "key": "string",
            "variantId": "string",
            "condition": "string",
            "gradeKey": "string",
            "portfolioId": "string",
            "name": "string",
            "imageUrl": "string",
            "valueCents": 0
          }
        ]
      },
      "cash": {
        "cents": 0,
        "payer": "seller"
      },
      "shook": {
        "seller": true,
        "visitor": true
      },
      "status": "open",
      "tradeId": "string",
      "version": 0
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
curl -X GET "https://crossly.net/api/v1/world/places/{slug}/trade-tables" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/places/{slug}/trade-tables', {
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
    "https://crossly.net/api/v1/world/places/{slug}/trade-tables",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/places/{slug}/trade-tables", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/places/{slug}/trade-tables');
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

uri = URI('https://crossly.net/api/v1/world/places/{slug}/trade-tables')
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
    .uri(URI.create("https://crossly.net/api/v1/world/places/{slug}/trade-tables"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listworldplacetradetables](https://crossly.net/docs/ref-listworldplacetradetables). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
