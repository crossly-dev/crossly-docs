<!-- Synced from https://crossly.net/docs/ref-getsponsoredadcampaign.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One campaign: settings, its listings (bid, suggested bid, live, per-listing stats) and keywords. A catalog boost (targetType wholesale_catalog) has `catalogs`: per boosted catalog impressions, clicks, spend, attributed trade orders and revenue, CTR and ROAS.

> Read this page on crossly.net: **[crossly.net/docs/ref-getsponsoredadcampaign](https://crossly.net/docs/ref-getsponsoredadcampaign)**, the always-current version.

## One campaign: settings, its listings (bid, suggested bid, live, per-listing stats) and keywords. A catalog boost (targetType wholesale_catalog) has `catalogs`: per boosted catalog impressions, clicks, spend, attributed trade orders and revenue, CTR and ROAS.

**`GET https://crossly.net/api/v1/sponsored-ads/campaigns/{id}`** — One campaign: settings, its listings (bid, suggested bid, live, per-listing stats) and keywords. A catalog boost (targetType wholesale_catalog) has `catalogs`: per boosted catalog impressions, clicks, spend, attributed trade orders and revenue, CTR and ROAS.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |
| `from` | query | string | no |  |
| `to` | query | string | no |  |

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/sponsored-ads/campaigns`.

```json
{
  "data": {
    "catalogs": [
      {
        "spendCents": 0,
        "impressions": 0,
        "clicks": 0,
        "ctr": 0,
        "avgCpcCents": 0,
        "orders": 0,
        "revenueCents": 0,
        "roas": 0,
        "catalogId": "string",
        "catalogName": "string",
        "catalogSlug": "string"
      }
    ],
    "listings": [
      {
        "platformListingId": "string",
        "slug": "string",
        "title": "string",
        "thumbnail": "string",
        "priceCents": 0,
        "live": true,
        "bidCents": 0,
        "boostBps": 0,
        "suggestedBidCents": 0,
        "status": "active"
      }
    ],
    "keywords": [
      {
        "keyword": "string",
        "matchType": "exact",
        "negative": true,
        "bidCents": 0
      }
    ],
    "worldTargets": [
      {
        "kind": "showroom",
        "id": "string",
        "name": "string",
        "live": true,
        "bidCents": 0,
        "status": "active",
        "impressions": 0,
        "clicks": 0,
        "orders": 0,
        "revenueCents": 0
      }
    ],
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
curl -X GET "https://crossly.net/api/v1/sponsored-ads/campaigns/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/sponsored-ads/campaigns/{id}', {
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
    "https://crossly.net/api/v1/sponsored-ads/campaigns/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/sponsored-ads/campaigns/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/sponsored-ads/campaigns/{id}');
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

uri = URI('https://crossly.net/api/v1/sponsored-ads/campaigns/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/sponsored-ads/campaigns/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getsponsoredadcampaign](https://crossly.net/docs/ref-getsponsoredadcampaign). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
