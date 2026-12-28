<!-- Synced from https://crossly.net/docs/ref-listsponsoredadcampaigns.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your Sponsored Listings campaigns with status, pacing (spent today, daily cap reached), budgets, bids, placements and stats for the range (from/to, YYYY-MM-DD; default last 30 days).

> Read this page on crossly.net: **[crossly.net/docs/ref-listsponsoredadcampaigns](https://crossly.net/docs/ref-listsponsoredadcampaigns)**, the always-current version.

## Your Sponsored Listings campaigns with status, pacing (spent today, daily cap reached), budgets, bids, placements and stats for the range (from/to, YYYY-MM-DD; default last 30 days).

**`GET https://crossly.net/api/v1/sponsored-ads/campaigns`** — Your Sponsored Listings campaigns with status, pacing (spent today, daily cap reached), budgets, bids, placements and stats for the range (from/to, YYYY-MM-DD; default last 30 days).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `from` | query | string | no |  |
| `to` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListSponsoredAdCampaignsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.status` | string | yes | One of: `active` \| `draft` \| `paused` \| `ended` \| `out_of_budget`. |
| `data.statusReason` | string | no |  |
| `data.pacing` | object | yes |  |
| `data.pacing.spentTodayCents` | number | yes |  |
| `data.pacing.dailyCapped` | boolean | yes |  |
| `data.pacing.reason` | string | no |  |
| `data.dailyBudgetCents` | number | yes |  |
| `data.totalBudgetCents` | number | no |  |
| `data.spentTotalCents` | number | yes |  |
| `data.defaultBidCents` | number | yes |  |
| `data.bidStrategy` | string | yes | One of: `manual` \| `auto`. |
| `data.startsAt` | string | no |  |
| `data.endsAt` | string | no |  |
| `data.placements` | ListSponsoredAdCampaignsItemPlacementsItem[] | yes |  |
| `data.goal` | string | yes | One of: `sales` \| `visits`. |
| `data.targetCategories` | string[] | yes |  |
| `data.targetRegions` | string[] | yes |  |
| `data.targetDevices` | string[] | yes |  |
| `data.targetType` | string | yes | One of: `listings` \| `wholesale_catalog`. |
| `data.targetCatalogId` | string | no |  |
| `data.listingCount` | number | yes |  |
| `data.stats` | object | yes |  |
| `data.stats.spendCents` | number | yes |  |
| `data.stats.impressions` | number | yes |  |
| `data.stats.clicks` | number | yes |  |
| `data.stats.ctr` | number | yes | clicks / impressions, 0..1 |
| `data.stats.avgCpcCents` | number | yes | spend / clicks, cents |
| `data.stats.orders` | number | yes |  |
| `data.stats.revenueCents` | number | yes |  |
| `data.stats.roas` | number | no | revenue / spend; null with no spend |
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
      "status": "active",
      "statusReason": "string",
      "pacing": {
        "spentTodayCents": 0,
        "dailyCapped": true,
        "reason": "string"
      },
      "dailyBudgetCents": 0,
      "totalBudgetCents": 0,
      "spentTotalCents": 0,
      "defaultBidCents": 0,
      "bidStrategy": "manual",
      "startsAt": "string",
      "endsAt": "string",
      "placements": [
        "search"
      ],
      "goal": "sales",
      "targetCategories": [
        "string"
      ],
      "targetRegions": [
        "string"
      ],
      "targetDevices": [
        "string"
      ],
      "targetType": "listings",
      "targetCatalogId": "string",
      "listingCount": 0,
      "stats": {
        "spendCents": 0,
        "impressions": 0,
        "clicks": 0,
        "ctr": 0,
        "avgCpcCents": 0,
        "orders": 0,
        "revenueCents": 0,
        "roas": 0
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
curl -X GET "https://crossly.net/api/v1/sponsored-ads/campaigns" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/sponsored-ads/campaigns', {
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
    "https://crossly.net/api/v1/sponsored-ads/campaigns",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/sponsored-ads/campaigns", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/sponsored-ads/campaigns');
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

uri = URI('https://crossly.net/api/v1/sponsored-ads/campaigns')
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
    .uri(URI.create("https://crossly.net/api/v1/sponsored-ads/campaigns"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listsponsoredadcampaigns](https://crossly.net/docs/ref-listsponsoredadcampaigns). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
