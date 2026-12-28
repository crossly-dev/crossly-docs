<!-- Synced from https://crossly.net/shop/docs/ref-createbuyerfeedback.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Leave feedback on up to 25 orders at once, with optional detailed seller ratings.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-createbuyerfeedback](https://crossly.net/shop/docs/ref-createbuyerfeedback)**, the always-current version.

## Leave feedback on up to 25 orders at once, with optional detailed seller ratings.

**`POST https://crossly.net/api/v1/buyer/feedback`** — Leave feedback on up to 25 orders at once, with optional detailed seller ratings.

Each entry is checked on its own — one refused comment never sinks the others; read `data[].ok`. Orders to review come from GET /v1/buyer/feedback/pending.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `reviews` | CreateBuyerFeedbackRequestReviews[] | yes | One entry per order. |
| `reviews.purchaseId` | string | yes | The order. |
| `reviews.rating` | integer | yes | Overall stars, 1-5. |
| `reviews.body` | string | no | Optional comment. |
| `reviews.ratingAsDescribed` | integer | no | Item as described, 1-5. |
| `reviews.ratingCommunication` | integer | no | Communication, 1-5. |
| `reviews.ratingShipSpeed` | integer | no | Shipping speed, 1-5. |
| `reviews.ratingShipCost` | integer | no | Shipping cost, 1-5. |

```json
{
  "reviews": [
    {
      "purchaseId": "string",
      "rating": 0,
      "body": "string",
      "ratingAsDescribed": 0,
      "ratingCommunication": 0,
      "ratingShipSpeed": 0,
      "ratingShipCost": 0
    }
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | CreateBuyerFeedbackItem[] | yes | The rows. |
| `data.purchaseId` | string | yes |  |
| `data.ok` | boolean | yes |  |
| `data.error` | string | no |  |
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
      "purchaseId": "string",
      "ok": true,
      "error": "string"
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
curl -X POST "https://crossly.net/api/v1/buyer/feedback" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"reviews":[{"purchaseId":"string","rating":0,"body":"string","ratingAsDescribed":0,"ratingCommunication":0,"ratingShipSpeed":0,"ratingShipCost":0}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/feedback', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"reviews":[{"purchaseId":"string","rating":0,"body":"string","ratingAsDescribed":0,"ratingCommunication":0,"ratingShipSpeed":0,"ratingShipCost":0}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/buyer/feedback",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"reviews": [{"purchaseId": "string", "rating": 0, "body": "string", "ratingAsDescribed": 0, "ratingCommunication": 0, "ratingShipSpeed": 0, "ratingShipCost": 0}]},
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
	"strings"
)

func main() {
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/feedback", strings.NewReader(`{"reviews":[{"purchaseId":"string","rating":0,"body":"string","ratingAsDescribed":0,"ratingCommunication":0,"ratingShipSpeed":0,"ratingShipCost":0}]}`))
	req.Header.Set("Authorization", "Bearer $CROSSLY_API_KEY")
	req.Header.Set("Content-Type", "application/json")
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/feedback');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"reviews":[{"purchaseId":"string","rating":0,"body":"string","ratingAsDescribed":0,"ratingCommunication":0,"ratingShipSpeed":0,"ratingShipCost":0}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/buyer/feedback')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"reviews":[{"purchaseId":"string","rating":0,"body":"string","ratingAsDescribed":0,"ratingCommunication":0,"ratingShipSpeed":0,"ratingShipCost":0}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/feedback"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"reviews\":[{\"purchaseId\":\"string\",\"rating\":0,\"body\":\"string\",\"ratingAsDescribed\":0,\"ratingCommunication\":0,\"ratingShipSpeed\":0,\"ratingShipCost\":0}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-createbuyerfeedback](https://crossly.net/shop/docs/ref-createbuyerfeedback). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
