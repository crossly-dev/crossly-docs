<!-- Synced from https://crossly.net/docs/ref-listmarketplaceads.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Every marketplace ad campaign in one list: platform, name, program, status, ad rate or budget, listings enrolled, sales while promoted and estimated ad fees over `days`. A marketplace Crossly cannot manage yet is one row with its state (not_connected, needs_capture, not_supported, error). Filters q, platform, status; sort platform | name | sales | listings; paged.

> Read this page on crossly.net: **[crossly.net/docs/ref-listmarketplaceads](https://crossly.net/docs/ref-listmarketplaceads)**, the always-current version.

## Every marketplace ad campaign in one list: platform, name, program, status, ad rate or budget, listings enrolled, sales while promoted and estimated ad fees over `days`. A marketplace Crossly cannot manage yet is one row with its state (not_connected, needs_capture, not_supported, error). Filters q, platform, status; sort platform | name | sales | listings; paged.

**`GET https://crossly.net/api/v1/marketplace-ads`** — Every marketplace ad campaign in one list: platform, name, program, status, ad rate or budget, listings enrolled, sales while promoted and estimated ad fees over `days`. A marketplace Crossly cannot manage yet is one row with its state (not_connected, needs_capture, not_supported, error). Filters q, platform, status; sort platform | name | sales | listings; paged.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `q` | query | string | no |  |
| `platform` | query | string | no |  |
| `status` | query | string | no |  |
| `sort` | query | string | no |  |
| `days` | query | number | no | Attribution window for sales while promoted, in days. |
| `refresh` | query | string | no |  |
| `page` | query | number | no |  |
| `pageSize` | query | number | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListMarketplaceAdsItem[] | yes | The rows. |
| `data.kind` | string | yes |  |
| `data.programLabel` | string | no | The registry program's name (Promoted Listings General, Boosted listings …). |
| `data.listingsEnrolled` | number | no |  |
| `data.salesWhilePromoted` | number | no | Sales of enrolled listings while their ad ran, in the window. |
| `data.salesWhilePromotedCents` | number | no |  |
| `data.estAdFeesCents` | number | no | Cost-per-sale programs: those sales at each listing's rate. Null where the marketplace bills otherwise. |
| `data.verbs` | object | no |  |
| `data.verbs.listAdCampaigns` | string | yes | One of: `unsupported` \| `wired` \| `needs_har`. |
| `data.verbs.createAdCampaign` | string | yes | One of: `unsupported` \| `wired` \| `needs_har`. |
| `data.verbs.addToCampaign` | string | yes | One of: `unsupported` \| `wired` \| `needs_har`. |
| `data.verbs.removeFromCampaign` | string | yes | One of: `unsupported` \| `wired` \| `needs_har`. |
| `data.verbs.setAdRate` | string | yes | One of: `unsupported` \| `wired` \| `needs_har`. |
| `data.verbs.getAdStatus` | string | yes | One of: `unsupported` \| `wired` \| `needs_har`. |
| `data.platform` | string | yes |  |
| `data.id` | string | no |  |
| `data.name` | string | no |  |
| `data.program` | string | no | One of: `none` \| `bump` \| `boost` \| `promoted_listing_rate` \| `cpc_campaign`. |
| `data.fundingModel` | string | no |  |
| `data.status` | string | no |  |
| `data.ratePct` | number | no |  |
| `data.dailyBudgetCents` | number | no |  |
| `data.startsAt` | string | no |  |
| `data.endsAt` | string | no |  |
| `data.syncedAt` | string | no |  |
| `data.state` | string | no | One of: `error` \| `not_connected` \| `not_supported` \| `needs_capture`. |
| `data.programs` | string[] | no | The marketplace's programs by name. |
| `data.uxPath` | string | no |  |
| `data.note` | string | no |  |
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
      "kind": "string",
      "programLabel": "string",
      "listingsEnrolled": 0,
      "salesWhilePromoted": 0,
      "salesWhilePromotedCents": 0,
      "estAdFeesCents": 0,
      "verbs": {
        "listAdCampaigns": "unsupported",
        "createAdCampaign": "unsupported",
        "addToCampaign": "unsupported",
        "removeFromCampaign": "unsupported",
        "setAdRate": "unsupported",
        "getAdStatus": "unsupported"
      },
      "platform": "string",
      "id": "string",
      "name": "string",
      "program": "none",
      "fundingModel": "string",
      "status": "string",
      "ratePct": 0,
      "dailyBudgetCents": 0,
      "startsAt": "string",
      "endsAt": "string",
      "syncedAt": "string",
      "state": "error",
      "programs": [
        "string"
      ],
      "uxPath": "string",
      "note": "string"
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
curl -X GET "https://crossly.net/api/v1/marketplace-ads" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/marketplace-ads', {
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
    "https://crossly.net/api/v1/marketplace-ads",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/marketplace-ads", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/marketplace-ads');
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

uri = URI('https://crossly.net/api/v1/marketplace-ads')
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
    .uri(URI.create("https://crossly.net/api/v1/marketplace-ads"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listmarketplaceads](https://crossly.net/docs/ref-listmarketplaceads). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
