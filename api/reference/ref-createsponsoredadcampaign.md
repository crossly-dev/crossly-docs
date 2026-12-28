<!-- Synced from https://crossly.net/docs/ref-createsponsoredadcampaign.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a Sponsored Listings campaign: name, dailyBudgetCents (≥100), optional totalBudgetCents, defaultBidCents (5–10000; the max bid under bidStrategy "auto"), placements (search, browse, product_page, home_rail, storefront, worlds_surface), goal (sales | visits), optional targetCategories / targetRegions (ISO countries) / targetDevices (mobile, desktop, app), optional startsAt/endsAt, listings [{platformListingId, bidCents?, boostBps? (100–2000, pay-on-sale Boost; null clears)}], keywords [{keyword, matchType broad|phrase|exact, negative?, bidCents?}], worldTargets [{kind showroom|convention, id, bidCents?, status?}] (your showroom or a convention you host, promoted in the Crossly World directory; at least one listing or world target), status active|draft. A catalog boost: targetType "wholesale_catalog" + targetCatalogId (your catalog), no listings, keywords or world targets; it ranks Sponsored in the wholesale directory. bidStrategy defaults to your account default. Clicks are charged from your ad funds (ad balance and/or CBX, ad credit first); with none it waits as out_of_budget.

> Read this page on crossly.net: **[crossly.net/docs/ref-createsponsoredadcampaign](https://crossly.net/docs/ref-createsponsoredadcampaign)**, the always-current version.

## Create a Sponsored Listings campaign: name, dailyBudgetCents (≥100), optional totalBudgetCents, defaultBidCents (5–10000; the max bid under bidStrategy "auto"), placements (search, browse, product_page, home_rail, storefront, worlds_surface), goal (sales | visits), optional targetCategories / targetRegions (ISO countries) / targetDevices (mobile, desktop, app), optional startsAt/endsAt, listings [{platformListingId, bidCents?, boostBps? (100–2000, pay-on-sale Boost; null clears)}], keywords [{keyword, matchType broad|phrase|exact, negative?, bidCents?}], worldTargets [{kind showroom|convention, id, bidCents?, status?}] (your showroom or a convention you host, promoted in the Crossly World directory; at least one listing or world target), status active|draft. A catalog boost: targetType "wholesale_catalog" + targetCatalogId (your catalog), no listings, keywords or world targets; it ranks Sponsored in the wholesale directory. bidStrategy defaults to your account default. Clicks are charged from your ad funds (ad balance and/or CBX, ad credit first); with none it waits as out_of_budget.

**`POST https://crossly.net/api/v1/sponsored-ads/campaigns`** — Create a Sponsored Listings campaign: name, dailyBudgetCents (≥100), optional totalBudgetCents, defaultBidCents (5–10000; the max bid under bidStrategy "auto"), placements (search, browse, product_page, home_rail, storefront, worlds_surface), goal (sales | visits), optional targetCategories / targetRegions (ISO countries) / targetDevices (mobile, desktop, app), optional startsAt/endsAt, listings [{platformListingId, bidCents?, boostBps? (100–2000, pay-on-sale Boost; null clears)}], keywords [{keyword, matchType broad|phrase|exact, negative?, bidCents?}], worldTargets [{kind showroom|convention, id, bidCents?, status?}] (your showroom or a convention you host, promoted in the Crossly World directory; at least one listing or world target), status active|draft. A catalog boost: targetType "wholesale_catalog" + targetCatalogId (your catalog), no listings, keywords or world targets; it ranks Sponsored in the wholesale directory. bidStrategy defaults to your account default. Clicks are charged from your ad funds (ad balance and/or CBX, ad credit first); with none it waits as out_of_budget.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `goal` | string | no | One of: `sales` \| `visits`. Default: `sales`. |
| `dailyBudgetCents` | integer | yes |  |
| `totalBudgetCents` | integer | no |  |
| `defaultBidCents` | integer | yes |  |
| `bidStrategy` | string | no | One of: `manual` \| `auto`. |
| `startsAt` | string | no |  |
| `endsAt` | string | no |  |
| `placements` | CreateSponsoredAdCampaignRequestPlacementsItem[] | no | Default: `["search","browse","product_page","home_rail"]`. |
| `targetCategories` | string[] | no | Default: `[]`. |
| `targetRegions` | string[] | no | Default: `[]`. |
| `targetDevices` | CreateSponsoredAdCampaignRequestTargetDevicesItem[] | no | Default: `[]`. |
| `listings` | CreateSponsoredAdCampaignRequestListings[] | no | Default: `[]`. |
| `listings.platformListingId` | string | yes |  |
| `listings.bidCents` | integer | no |  |
| `listings.status` | string | no | One of: `active` \| `paused`. Default: `active`. |
| `listings.boostBps` | integer | no |  |
| `keywords` | CreateSponsoredAdCampaignRequestKeywords[] | no | Default: `[]`. |
| `keywords.keyword` | string | yes |  |
| `keywords.matchType` | string | no | One of: `broad` \| `phrase` \| `exact`. Default: `broad`. |
| `keywords.negative` | boolean | no | Default: `false`. |
| `keywords.bidCents` | integer | no |  |
| `worldTargets` | CreateSponsoredAdCampaignRequestWorldTargets[] | no | Default: `[]`. |
| `worldTargets.kind` | string | yes | One of: `showroom` \| `convention`. |
| `worldTargets.id` | string | yes |  |
| `worldTargets.bidCents` | integer | no |  |
| `worldTargets.status` | string | no | One of: `active` \| `paused`. Default: `active`. |
| `targetType` | string | no | One of: `listings` \| `wholesale_catalog`. Default: `listings`. |
| `targetCatalogId` | string | no |  |
| `status` | string | no | One of: `active` \| `draft`. Default: `active`. |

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
    "search",
    "browse",
    "product_page",
    "home_rail"
  ],
  "targetCategories": [],
  "targetRegions": [],
  "targetDevices": [],
  "listings": [],
  "keywords": [],
  "worldTargets": [],
  "targetType": "listings",
  "targetCatalogId": "string",
  "status": "active"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.catalogs` | SponsoredAdCampaignResponseDataCatalogs[] | yes |  |
| `data.catalogs.spendCents` | number | yes |  |
| `data.catalogs.impressions` | number | yes |  |
| `data.catalogs.clicks` | number | yes |  |
| `data.catalogs.ctr` | number | yes | clicks / impressions, 0..1 |
| `data.catalogs.avgCpcCents` | number | yes | spend / clicks, cents |
| `data.catalogs.orders` | number | yes |  |
| `data.catalogs.revenueCents` | number | yes |  |
| `data.catalogs.roas` | number | no | revenue / spend; null with no spend |
| `data.catalogs.catalogId` | string | yes |  |
| `data.catalogs.catalogName` | string | yes |  |
| `data.catalogs.catalogSlug` | string | no |  |
| `data.listings` | SponsoredAdCampaignResponseDataListings[] | yes |  |
| `data.listings.platformListingId` | string | yes |  |
| `data.listings.slug` | string | no |  |
| `data.listings.title` | string | yes |  |
| `data.listings.thumbnail` | string | no |  |
| `data.listings.priceCents` | number | no |  |
| `data.listings.live` | boolean | yes |  |
| `data.listings.bidCents` | number | no |  |
| `data.listings.boostBps` | number | no |  |
| `data.listings.suggestedBidCents` | number | yes |  |
| `data.listings.status` | string | yes | One of: `active` \| `paused`. |
| `data.keywords` | SponsoredAdCampaignResponseDataKeywords[] | yes |  |
| `data.keywords.keyword` | string | yes |  |
| `data.keywords.matchType` | string | yes | One of: `exact` \| `broad` \| `phrase`. |
| `data.keywords.negative` | boolean | yes |  |
| `data.keywords.bidCents` | number | no |  |
| `data.worldTargets` | SponsoredAdCampaignResponseDataWorldTargets[] | yes |  |
| `data.worldTargets.kind` | string | yes | One of: `showroom` \| `convention`. |
| `data.worldTargets.id` | string | yes |  |
| `data.worldTargets.name` | string | yes |  |
| `data.worldTargets.live` | boolean | yes | False when the showroom or convention is gone (the target no longer serves). |
| `data.worldTargets.bidCents` | number | no |  |
| `data.worldTargets.status` | string | yes | One of: `active` \| `paused`. |
| `data.worldTargets.impressions` | number | yes | Lifetime counters on the target row: served, clicked, and sales from the seller credited to its clicks. |
| `data.worldTargets.clicks` | number | yes |  |
| `data.worldTargets.orders` | number | yes |  |
| `data.worldTargets.revenueCents` | number | yes |  |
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
| `data.placements` | SponsoredAdCampaignResponseDataPlacementsItem[] | yes |  |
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
curl -X POST "https://crossly.net/api/v1/sponsored-ads/campaigns" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","goal":"sales","dailyBudgetCents":0,"totalBudgetCents":0,"defaultBidCents":0,"bidStrategy":"manual","startsAt":"2024-01-01T00:00:00Z","endsAt":"2024-01-01T00:00:00Z","placements":["search","browse","product_page","home_rail"],"targetCategories":[],"targetRegions":[],"targetDevices":[],"listings":[],"keywords":[],"worldTargets":[],"targetType":"listings","targetCatalogId":"string","status":"active"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/sponsored-ads/campaigns', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","goal":"sales","dailyBudgetCents":0,"totalBudgetCents":0,"defaultBidCents":0,"bidStrategy":"manual","startsAt":"2024-01-01T00:00:00Z","endsAt":"2024-01-01T00:00:00Z","placements":["search","browse","product_page","home_rail"],"targetCategories":[],"targetRegions":[],"targetDevices":[],"listings":[],"keywords":[],"worldTargets":[],"targetType":"listings","targetCatalogId":"string","status":"active"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/sponsored-ads/campaigns",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "goal": "sales", "dailyBudgetCents": 0, "totalBudgetCents": 0, "defaultBidCents": 0, "bidStrategy": "manual", "startsAt": "2024-01-01T00:00:00Z", "endsAt": "2024-01-01T00:00:00Z", "placements": ["search", "browse", "product_page", "home_rail"], "targetCategories": [], "targetRegions": [], "targetDevices": [], "listings": [], "keywords": [], "worldTargets": [], "targetType": "listings", "targetCatalogId": "string", "status": "active"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/sponsored-ads/campaigns", strings.NewReader(`{"name":"string","goal":"sales","dailyBudgetCents":0,"totalBudgetCents":0,"defaultBidCents":0,"bidStrategy":"manual","startsAt":"2024-01-01T00:00:00Z","endsAt":"2024-01-01T00:00:00Z","placements":["search","browse","product_page","home_rail"],"targetCategories":[],"targetRegions":[],"targetDevices":[],"listings":[],"keywords":[],"worldTargets":[],"targetType":"listings","targetCatalogId":"string","status":"active"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/sponsored-ads/campaigns');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","goal":"sales","dailyBudgetCents":0,"totalBudgetCents":0,"defaultBidCents":0,"bidStrategy":"manual","startsAt":"2024-01-01T00:00:00Z","endsAt":"2024-01-01T00:00:00Z","placements":["search","browse","product_page","home_rail"],"targetCategories":[],"targetRegions":[],"targetDevices":[],"listings":[],"keywords":[],"worldTargets":[],"targetType":"listings","targetCatalogId":"string","status":"active"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/sponsored-ads/campaigns')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","goal":"sales","dailyBudgetCents":0,"totalBudgetCents":0,"defaultBidCents":0,"bidStrategy":"manual","startsAt":"2024-01-01T00:00:00Z","endsAt":"2024-01-01T00:00:00Z","placements":["search","browse","product_page","home_rail"],"targetCategories":[],"targetRegions":[],"targetDevices":[],"listings":[],"keywords":[],"worldTargets":[],"targetType":"listings","targetCatalogId":"string","status":"active"}'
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
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"goal\":\"sales\",\"dailyBudgetCents\":0,\"totalBudgetCents\":0,\"defaultBidCents\":0,\"bidStrategy\":\"manual\",\"startsAt\":\"2024-01-01T00:00:00Z\",\"endsAt\":\"2024-01-01T00:00:00Z\",\"placements\":[\"search\",\"browse\",\"product_page\",\"home_rail\"],\"targetCategories\":[],\"targetRegions\":[],\"targetDevices\":[],\"listings\":[],\"keywords\":[],\"worldTargets\":[],\"targetType\":\"listings\",\"targetCatalogId\":\"string\",\"status\":\"active\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createsponsoredadcampaign](https://crossly.net/docs/ref-createsponsoredadcampaign). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
