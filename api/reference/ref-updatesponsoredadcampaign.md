<!-- Synced from https://crossly.net/docs/ref-updatesponsoredadcampaign.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Edit a campaign. Any of the create fields; listings and keywords, when given, replace the current set. Raising the total budget resumes a campaign stopped by it.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatesponsoredadcampaign](https://crossly.net/docs/ref-updatesponsoredadcampaign)**, the always-current version.

## Edit a campaign. Any of the create fields; listings and keywords, when given, replace the current set. Raising the total budget resumes a campaign stopped by it.

**`PATCH https://crossly.net/api/v1/sponsored-ads/campaigns/{id}`** — Edit a campaign. Any of the create fields; listings and keywords, when given, replace the current set. Raising the total budget resumes a campaign stopped by it.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | no |  |
| `goal` | string | no | One of: `sales` \| `visits`. |
| `dailyBudgetCents` | integer | no |  |
| `totalBudgetCents` | integer | no |  |
| `defaultBidCents` | integer | no |  |
| `bidStrategy` | string | no | One of: `manual` \| `auto`. |
| `startsAt` | string | no |  |
| `endsAt` | string | no |  |
| `placements` | UpdateSponsoredAdCampaignRequestPlacementsItem[] | no |  |
| `targetCategories` | string[] | no |  |
| `targetRegions` | string[] | no |  |
| `targetDevices` | UpdateSponsoredAdCampaignRequestTargetDevicesItem[] | no |  |
| `listings` | CreateSponsoredAdCampaignRequestListings[] | no |  |
| `listings.platformListingId` | string | yes |  |
| `listings.bidCents` | integer | no |  |
| `listings.status` | string | no | One of: `active` \| `paused`. Default: `active`. |
| `listings.boostBps` | integer | no |  |
| `keywords` | CreateSponsoredAdCampaignRequestKeywords[] | no |  |
| `keywords.keyword` | string | yes |  |
| `keywords.matchType` | string | no | One of: `broad` \| `phrase` \| `exact`. Default: `broad`. |
| `keywords.negative` | boolean | no | Default: `false`. |
| `keywords.bidCents` | integer | no |  |
| `worldTargets` | CreateSponsoredAdCampaignRequestWorldTargets[] | no |  |
| `worldTargets.kind` | string | yes | One of: `showroom` \| `convention`. |
| `worldTargets.id` | string | yes |  |
| `worldTargets.bidCents` | integer | no |  |
| `worldTargets.status` | string | no | One of: `active` \| `paused`. Default: `active`. |

```json
{
  "name": "string",
  "goal": "sales",
  "dailyBudgetCents": 0,
  "totalBudgetCents": 0,
  "defaultBidCents": 0,
  "bidStrategy": "manual",
  "startsAt": "2024-01-01T00:00:00Z",
  "endsAt": "2024-01-01T00:00:00Z",
  "placements": [
    "search"
  ],
  "targetCategories": [
    "string"
  ],
  "targetRegions": [
    "string"
  ],
  "targetDevices": [
    "mobile"
  ],
  "listings": [
    {
      "platformListingId": "string",
      "bidCents": 0,
      "status": "active",
      "boostBps": 0
    }
  ],
  "keywords": [
    {
      "keyword": "string",
      "matchType": "broad",
      "negative": false,
      "bidCents": 0
    }
  ],
  "worldTargets": [
    {
      "kind": "showroom",
      "id": "string",
      "bidCents": 0,
      "status": "active"
    }
  ]
}
```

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
curl -X PATCH "https://crossly.net/api/v1/sponsored-ads/campaigns/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","goal":"sales","dailyBudgetCents":0,"totalBudgetCents":0,"defaultBidCents":0,"bidStrategy":"manual","startsAt":"2024-01-01T00:00:00Z","endsAt":"2024-01-01T00:00:00Z","placements":["search"],"targetCategories":["string"],"targetRegions":["string"],"targetDevices":["mobile"],"listings":[{"platformListingId":"string","bidCents":0,"status":"active","boostBps":0}],"keywords":[{"keyword":"string","matchType":"broad","negative":false,"bidCents":0}],"worldTargets":[{"kind":"showroom","id":"string","bidCents":0,"status":"active"}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/sponsored-ads/campaigns/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","goal":"sales","dailyBudgetCents":0,"totalBudgetCents":0,"defaultBidCents":0,"bidStrategy":"manual","startsAt":"2024-01-01T00:00:00Z","endsAt":"2024-01-01T00:00:00Z","placements":["search"],"targetCategories":["string"],"targetRegions":["string"],"targetDevices":["mobile"],"listings":[{"platformListingId":"string","bidCents":0,"status":"active","boostBps":0}],"keywords":[{"keyword":"string","matchType":"broad","negative":false,"bidCents":0}],"worldTargets":[{"kind":"showroom","id":"string","bidCents":0,"status":"active"}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/sponsored-ads/campaigns/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "goal": "sales", "dailyBudgetCents": 0, "totalBudgetCents": 0, "defaultBidCents": 0, "bidStrategy": "manual", "startsAt": "2024-01-01T00:00:00Z", "endsAt": "2024-01-01T00:00:00Z", "placements": ["search"], "targetCategories": ["string"], "targetRegions": ["string"], "targetDevices": ["mobile"], "listings": [{"platformListingId": "string", "bidCents": 0, "status": "active", "boostBps": 0}], "keywords": [{"keyword": "string", "matchType": "broad", "negative": False, "bidCents": 0}], "worldTargets": [{"kind": "showroom", "id": "string", "bidCents": 0, "status": "active"}]},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/sponsored-ads/campaigns/{id}", strings.NewReader(`{"name":"string","goal":"sales","dailyBudgetCents":0,"totalBudgetCents":0,"defaultBidCents":0,"bidStrategy":"manual","startsAt":"2024-01-01T00:00:00Z","endsAt":"2024-01-01T00:00:00Z","placements":["search"],"targetCategories":["string"],"targetRegions":["string"],"targetDevices":["mobile"],"listings":[{"platformListingId":"string","bidCents":0,"status":"active","boostBps":0}],"keywords":[{"keyword":"string","matchType":"broad","negative":false,"bidCents":0}],"worldTargets":[{"kind":"showroom","id":"string","bidCents":0,"status":"active"}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/sponsored-ads/campaigns/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","goal":"sales","dailyBudgetCents":0,"totalBudgetCents":0,"defaultBidCents":0,"bidStrategy":"manual","startsAt":"2024-01-01T00:00:00Z","endsAt":"2024-01-01T00:00:00Z","placements":["search"],"targetCategories":["string"],"targetRegions":["string"],"targetDevices":["mobile"],"listings":[{"platformListingId":"string","bidCents":0,"status":"active","boostBps":0}],"keywords":[{"keyword":"string","matchType":"broad","negative":false,"bidCents":0}],"worldTargets":[{"kind":"showroom","id":"string","bidCents":0,"status":"active"}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/sponsored-ads/campaigns/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","goal":"sales","dailyBudgetCents":0,"totalBudgetCents":0,"defaultBidCents":0,"bidStrategy":"manual","startsAt":"2024-01-01T00:00:00Z","endsAt":"2024-01-01T00:00:00Z","placements":["search"],"targetCategories":["string"],"targetRegions":["string"],"targetDevices":["mobile"],"listings":[{"platformListingId":"string","bidCents":0,"status":"active","boostBps":0}],"keywords":[{"keyword":"string","matchType":"broad","negative":false,"bidCents":0}],"worldTargets":[{"kind":"showroom","id":"string","bidCents":0,"status":"active"}]}'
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
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"name\":\"string\",\"goal\":\"sales\",\"dailyBudgetCents\":0,\"totalBudgetCents\":0,\"defaultBidCents\":0,\"bidStrategy\":\"manual\",\"startsAt\":\"2024-01-01T00:00:00Z\",\"endsAt\":\"2024-01-01T00:00:00Z\",\"placements\":[\"search\"],\"targetCategories\":[\"string\"],\"targetRegions\":[\"string\"],\"targetDevices\":[\"mobile\"],\"listings\":[{\"platformListingId\":\"string\",\"bidCents\":0,\"status\":\"active\",\"boostBps\":0}],\"keywords\":[{\"keyword\":\"string\",\"matchType\":\"broad\",\"negative\":false,\"bidCents\":0}],\"worldTargets\":[{\"kind\":\"showroom\",\"id\":\"string\",\"bidCents\":0,\"status\":\"active\"}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatesponsoredadcampaign](https://crossly.net/docs/ref-updatesponsoredadcampaign). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
