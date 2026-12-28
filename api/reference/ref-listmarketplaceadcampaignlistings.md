<!-- Synced from https://crossly.net/docs/ref-listmarketplaceadcampaignlistings.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A marketplace campaign's enrolled listings: price, ad status, rate, the rule that enrolled it. Filters q, status; paged.

> Read this page on crossly.net: **[crossly.net/docs/ref-listmarketplaceadcampaignlistings](https://crossly.net/docs/ref-listmarketplaceadcampaignlistings)**, the always-current version.

## A marketplace campaign's enrolled listings: price, ad status, rate, the rule that enrolled it. Filters q, status; paged.

**`GET https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}/listings`** — A marketplace campaign's enrolled listings: price, ad status, rate, the rule that enrolled it. Filters q, status; paged.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `platform` | path | string | yes |  |
| `campaignId` | path | string | yes |  |
| `q` | query | string | no |  |
| `status` | query | string | no |  |
| `page` | query | number | no |  |
| `pageSize` | query | number | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListMarketplaceAdCampaignListingsItem[] | yes | The rows. |
| `data.platformListingId` | string | yes | Crossly platform_listings.id. |
| `data.listingId` | string | yes |  |
| `data.title` | string | no |  |
| `data.thumbnail` | string | no |  |
| `data.priceCents` | number | no |  |
| `data.status` | string | yes | One of: `live` \| `paused` \| `pending` \| `failed` \| `rejected` \| `ended` \| `removed`. |
| `data.ratePct` | number | no |  |
| `data.error` | string | no |  |
| `data.enrolledByRuleId` | string | no | The auto-enrol rule that added it; null = by hand. |
| `data.lastSyncedAt` | string | no |  |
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
      "platformListingId": "string",
      "listingId": "string",
      "title": "string",
      "thumbnail": "string",
      "priceCents": 0,
      "status": "live",
      "ratePct": 0,
      "error": "string",
      "enrolledByRuleId": "string",
      "lastSyncedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}/listings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}/listings', {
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
    "https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}/listings",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}/listings", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}/listings');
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

uri = URI('https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}/listings')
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
    .uri(URI.create("https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}/listings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listmarketplaceadcampaignlistings](https://crossly.net/docs/ref-listmarketplaceadcampaignlistings). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
