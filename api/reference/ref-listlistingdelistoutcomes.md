<!-- Synced from https://crossly.net/docs/ref-listlistingdelistoutcomes.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# List delist outcomes: per sale, what happened on every other marketplace.

> Read this page on crossly.net: **[crossly.net/docs/ref-listlistingdelistoutcomes](https://crossly.net/docs/ref-listlistingdelistoutcomes)**, the always-current version.

## List delist outcomes: per sale, what happened on every other marketplace.

**`GET https://crossly.net/api/v1/listings/delist-outcomes`** — List delist outcomes: per sale, what happened on every other marketplace.

Sales newest first, the last 60 days by default (`from` reaches further, up to 90). Each row: `saleId`, `listingId`, `listingTitle`, `soldOn`, `detectedAt`, `qtySold`, `qtyRemaining` and `outcomes[]` ({ platform, accountSlot, code, at, error, attempt }), code one of delisted, delisted_after_offer_cancel, qty_decremented, not_listed, already_delisted, disabled_by_policy, failed_connection, failed_unexpected, pending. `status` narrows to sales with a failed outcome, one still pending, or all settled (done). Retry a failed one with POST /api/v1/listings/delist-outcomes/:saleId/retry.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `from` | query | string | no | Only sales from this time on (ISO date or date-time). |
| `status` | query | string | no |  |
| `listingId` | query | string | no | Only this listing's sales. |
| `page` | query | integer | no |  |
| `limit` | query | integer | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListListingDelistOutcomesItem[] | yes | The rows. |
| `data.saleId` | string | yes |  |
| `data.listingId` | string | yes |  |
| `data.listingTitle` | string | no |  |
| `data.listingImage` | string | no |  |
| `data.soldOn` | string | yes | The marketplace the item sold on. |
| `data.detectedAt` | string | yes |  |
| `data.qtySold` | number | yes |  |
| `data.qtyRemaining` | number | no | Units the listing could still fill after the sale; null when it was not recorded. |
| `data.outcomes` | ListListingDelistOutcomesItemOutcomes[] | yes |  |
| `data.outcomes.id` | string | yes |  |
| `data.outcomes.platform` | string | yes |  |
| `data.outcomes.accountSlot` | number | yes |  |
| `data.outcomes.code` | string | yes | One of: `pending` \| `delisted` \| `delisted_after_offer_cancel` \| `qty_decremented` \| `not_listed` \| `already_delisted` \| `disabled_by_policy` \| `failed_connection` \| `failed_unexpected`. |
| `data.outcomes.at` | string | yes | When the outcome last changed (ISO). |
| `data.outcomes.error` | string | no | The marketplace's or executor's own words for a failure; null otherwise. |
| `data.outcomes.platformListingDbId` | string | no |  |
| `data.outcomes.attempt` | number | yes | How many times the delist was sent for this sale (a retry adds one). |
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
      "saleId": "string",
      "listingId": "string",
      "listingTitle": "string",
      "listingImage": "string",
      "soldOn": "string",
      "detectedAt": "string",
      "qtySold": 0,
      "qtyRemaining": 0,
      "outcomes": [
        {
          "id": "string",
          "platform": "string",
          "accountSlot": 0,
          "code": "pending",
          "at": "string",
          "error": "string",
          "platformListingDbId": "string",
          "attempt": 0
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
curl -X GET "https://crossly.net/api/v1/listings/delist-outcomes" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/delist-outcomes', {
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
    "https://crossly.net/api/v1/listings/delist-outcomes",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/listings/delist-outcomes", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/delist-outcomes');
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

uri = URI('https://crossly.net/api/v1/listings/delist-outcomes')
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
    .uri(URI.create("https://crossly.net/api/v1/listings/delist-outcomes"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listlistingdelistoutcomes](https://crossly.net/docs/ref-listlistingdelistoutcomes). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
