<!-- Synced from https://crossly.net/docs/ref-listmarketplaceadrules.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The store's auto-enrol rules for marketplace campaigns, with each one's last run.

> Read this page on crossly.net: **[crossly.net/docs/ref-listmarketplaceadrules](https://crossly.net/docs/ref-listmarketplaceadrules)**, the always-current version.

## The store's auto-enrol rules for marketplace campaigns, with each one's last run.

**`GET https://crossly.net/api/v1/marketplace-ads/rules`** — The store's auto-enrol rules for marketplace campaigns, with each one's last run.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListMarketplaceAdRulesItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.platform` | string | yes |  |
| `data.campaignId` | string | yes |  |
| `data.campaignName` | string | no |  |
| `data.filters` | object | yes |  |
| `data.filters.minDaysListed` | number | no | Listed on the marketplace at least this many days. |
| `data.filters.category` | string | no | The master listing's category contains this text (case-insensitive). |
| `data.filters.priceMinCents` | number | no |  |
| `data.filters.priceMaxCents` | number | no |  |
| `data.filters.labels` | string[] | no | The listing carries at least one of these labels (its tags). |
| `data.ratePct` | number | no |  |
| `data.maxRateByMargin` | boolean | yes |  |
| `data.enabled` | boolean | yes |  |
| `data.lastRunAt` | string | no |  |
| `data.lastRunSummary` | object | no |  |
| `data.lastRunSummary.matched` | number | yes |  |
| `data.lastRunSummary.enrolled` | number | yes |  |
| `data.lastRunSummary.removed` | number | yes |  |
| `data.lastRunSummary.skippedMargin` | number | yes |  |
| `data.lastRunSummary.failed` | number | yes |  |
| `data.lastRunSummary.error` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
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
      "name": "string",
      "platform": "string",
      "campaignId": "string",
      "campaignName": "string",
      "filters": {
        "minDaysListed": 0,
        "category": "string",
        "priceMinCents": 0,
        "priceMaxCents": 0,
        "labels": [
          "string"
        ]
      },
      "ratePct": 0,
      "maxRateByMargin": true,
      "enabled": true,
      "lastRunAt": "string",
      "lastRunSummary": {
        "matched": 0,
        "enrolled": 0,
        "removed": 0,
        "skippedMargin": 0,
        "failed": 0,
        "error": "string"
      },
      "createdAt": "string",
      "updatedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/marketplace-ads/rules" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/marketplace-ads/rules', {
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
    "https://crossly.net/api/v1/marketplace-ads/rules",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/marketplace-ads/rules", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/marketplace-ads/rules');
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

uri = URI('https://crossly.net/api/v1/marketplace-ads/rules')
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
    .uri(URI.create("https://crossly.net/api/v1/marketplace-ads/rules"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listmarketplaceadrules](https://crossly.net/docs/ref-listmarketplaceadrules). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
