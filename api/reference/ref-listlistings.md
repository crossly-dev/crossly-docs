<!-- Synced from https://crossly.net/docs/ref-listlistings.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# List active platform listings.

> Read this page on crossly.net: **[crossly.net/docs/ref-listlistings](https://crossly.net/docs/ref-listlistings)**, the always-current version.

## List active platform listings.

**`GET https://crossly.net/api/v1/listings`** — List active platform listings.

Each row carries `pricing`: `avgAsking` (average price across its active marketplace rows, per-platform overrides and price rules applied) and `avgSale` (average price per unit sold, refunds netted), each `{ amount, currency, count }` or null. Never averaged across currencies. `clientReferenceId` is your own id for the listing (set on create or PATCH), null when you gave none; another app’s reference is never shown. `dashboardUrl` is the listing’s page in the seller dashboard (https://crossly.net/listings/<id>/edit): link a seller there.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `page` | query | integer | no |  |
| `limit` | query | integer | no |  |
| `platform` | query | string | no |  |
| `status` | query | string | no |  |
| `clientReferenceId` | query | string | no | Only the listing carrying this clientReferenceId of yours (exact match; reaches chain children). |
| `sku` | query | string | no | Exact SKU match: look up the row a supplier product maps to. |
| `updatedSince` | query | string | no | Only rows created or changed at or after this time (ISO 8601), oldest change first. Poll with the updatedAt of the last row you saw. |
| `kind` | query | string | no | Physical goods or Web3 assets (NFT listings). Omit for both. |
| `tag` | query | string[] | no | Only listings carrying ANY of these tags (case-insensitive): repeat `tag` or comma-separate. |
| `stillLive` | query | boolean | no | Only listings still active on at least one marketplace. With status=sold: sold items still buyable somewhere (a delist failed, is pending or never ran). |
| `assignee` | query | string | no | Work assignment: 'me' (your own seat), 'none' (unassigned), 'any' (assigned to someone) or a team member id. |
| `sortBy` | query | string | no | Order (default created_at). health = quality score (asc = worst first); days_listed = days since first listed (desc = stalest first); last_price_change = when the price last changed (asc = longest unchanged); likes / watchers / views = current marketplace engagement summed across channels. Ignored with updatedSince (a cursor walks oldest change first). |
| `sortOrder` | query | string | no | Default desc. |
| `listedDaysMin` | query | integer | no | Listed at least this many days. |
| `listedDaysMax` | query | integer | no | Listed at most this many days. |
| `noPriceChangeDays` | query | integer | no | The price has not changed for at least this many days. |
| `engagementMin` | query | integer | no | At least this many likes + watchers across the listing's marketplaces. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListListingsItem[] | yes | The rows. |
| `data.daysListed` | number | no |  |
| `data.stale` | boolean | yes |  |
| `data.aiMedia` | boolean | yes |  |
| `data.aiMediaDetected` | boolean | yes |  |
| `data.pricing` | object | yes |  |
| `data.pricing.avgAsking` | object | no |  |
| `data.pricing.avgSale` | object | no |  |
| `data.pricing.byPlatform` | ListListingsItemPricingByPlatform[] | no | The asking price per marketplace (the dashboard grid's pinned "<platform> price" columns, shared listings-grid-layout.ts). Only when the caller asks for it (`rowPricingFor` opts.byPlatform): the public v1 list keeps its two averages. |
| `data.dashboardUrl` | string | yes |  |
| `data.condition` | string | no |  |
| `data.tags` | string[] | yes |  |
| `data.description` | string | no |  |
| `data.status` | string | yes |  |
| `data.pattern` | string | no |  |
| `data.id` | string | yes |  |
| `data.brand` | string | no |  |
| `data.name` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.userId` | string | yes |  |
| `data.currency` | string | no |  |
| `data.storefrontId` | string | no |  |
| `data.source` | string | yes |  |
| `data.images` | string[] | no |  |
| `data.title` | string | no |  |
| `data.price` | string | no |  |
| `data.size` | string | no |  |
| `data.department` | string | no |  |
| `data.sku` | string | no |  |
| `data.quantity` | number | yes |  |
| `data.quantityAvailable` | number | yes |  |
| `data.material` | string | no |  |
| `data.style` | string | no |  |
| `data.gender` | string | no |  |
| `data.itemType` | string | no |  |
| `data.sizeSystem` | string | no |  |
| `data.color` | string[] | yes |  |
| `data.videoUrl` | string | no |  |
| `data.gradeKey` | string | no |  |
| `data.grading` | object | no |  |
| `data.grading.graderSlug` | string | yes |  |
| `data.grading.grade` | string | yes | As the grader writes it: '10', '9.8', 'MS-65'. |
| `data.grading.qualifier` | string | no |  |
| `data.grading.sealGrade` | string | no | Second axis on a `dual` scale — WATA's seal grade. |
| `data.grading.certNumber` | string | no |  |
| `data.grading.gradeKey` | string | yes | Derived. Never assign by hand — call `gradeKey()`. |
| `data.grading.verifiedAt` | string | no |  |
| `data.firstListedAt` | string | no |  |
| `data.priceFloorCents` | number | no |  |
| `data.floorIsNet` | boolean | yes |  |
| `data.weightLb` | string | no |  |
| `data.weightOz` | string | no |  |
| `data.dimensionLIn` | string | no |  |
| `data.dimensionWIn` | string | no |  |
| `data.dimensionHIn` | string | no |  |
| `data.assigneeMemberId` | string | no |  |
| `data.descriptionHtml` | string | no |  |
| `data.aiMediaUrls` | string[] | yes |  |
| `data.aiMediaDeclared` | boolean | yes |  |
| `data.aiMediaDetectedUrls` | string[] | yes |  |
| `data.isDigital` | boolean | yes |  |
| `data.publishAt` | string | no |  |
| `data.scheduledPlatforms` | string[] | no |  |
| `data.parentListingId` | string | no |  |
| `data.groupKind` | string | no | One of: `bundle` \| `variation` \| `group`. |
| `data.isBundle` | boolean | yes |  |
| `data.automationAssignedRuleIds` | string[] | yes |  |
| `data.automationBlockedRuleIds` | string[] | yes |  |
| `data.automationAssignedChainIds` | string[] | yes |  |
| `data.automationBlockedChainIds` | string[] | yes |  |
| `data.workflowBlockedIds` | string[] | yes |  |
| `data.workflowAssignedIds` | string[] | yes |  |
| `data.hsCode` | string | no |  |
| `data.countryOfOrigin` | string | no |  |
| `data.delistedAt` | string | no |  |
| `data.soldAt` | string | no |  |
| `data.ebayAttributesEnrichedAt` | string | no |  |
| `data.ebaySpecificsReadAt` | string | no |  |
| `data.duplicateOfListingId` | string | no |  |
| `data.duplicatedFromId` | string | no |  |
| `data.attributedOauthAppId` | string | no |  |
| `data.attributedGrantId` | string | no |  |
| `data.quotaBucket` | string | no |  |
| `data.lastPriceChangeAt` | string | no |  |
| `data.qualityScore` | number | no |  |
| `data.clientReferenceId` | string | no |  |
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
      "daysListed": 0,
      "stale": true,
      "aiMedia": true,
      "aiMediaDetected": true,
      "pricing": {
        "avgAsking": {
          "amount": "string",
          "currency": "string",
          "count": 0
        },
        "avgSale": {
          "amount": "string",
          "currency": "string",
          "count": 0
        },
        "byPlatform": [
          {
            "platform": "string",
            "amount": "string",
            "currency": "string",
            "count": 0
          }
        ]
      },
      "dashboardUrl": "string",
      "condition": "string",
      "tags": [
        "string"
      ],
      "description": "string",
      "status": "string",
      "pattern": "string",
      "id": "string",
      "brand": "string",
      "name": "string",
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z",
      "userId": "string",
      "currency": "string",
      "storefrontId": "string",
      "source": "string",
      "images": [
        "string"
      ],
      "title": "string",
      "price": "string",
      "size": "string",
      "department": "string",
      "sku": "string",
      "quantity": 0,
      "quantityAvailable": 0,
      "material": "string",
      "style": "string",
      "gender": "string",
      "itemType": "string",
      "sizeSystem": "string",
      "color": [
        "string"
      ],
      "videoUrl": "string",
      "gradeKey": "string",
      "grading": {
        "graderSlug": "string",
        "grade": "string",
        "qualifier": "string",
        "sealGrade": "string",
        "certNumber": "string",
        "gradeKey": "string",
        "verifiedAt": "string"
      },
      "firstListedAt": "2024-01-01T00:00:00Z",
      "priceFloorCents": 0,
      "floorIsNet": true,
      "weightLb": "string",
      "weightOz": "string",
      "dimensionLIn": "string",
      "dimensionWIn": "string",
      "dimensionHIn": "string",
      "assigneeMemberId": "string",
      "descriptionHtml": "string",
      "aiMediaUrls": [
        "string"
      ],
      "aiMediaDeclared": true,
      "aiMediaDetectedUrls": [
        "string"
      ],
      "isDigital": true,
      "publishAt": "2024-01-01T00:00:00Z",
      "scheduledPlatforms": [
        "string"
      ],
      "parentListingId": "string",
      "groupKind": "bundle",
      "isBundle": true,
      "automationAssignedRuleIds": [
        "string"
      ],
      "automationBlockedRuleIds": [
        "string"
      ],
      "automationAssignedChainIds": [
        "string"
      ],
      "automationBlockedChainIds": [
        "string"
      ],
      "workflowBlockedIds": [
        "string"
      ],
      "workflowAssignedIds": [
        "string"
      ],
      "hsCode": "string",
      "countryOfOrigin": "string",
      "delistedAt": "2024-01-01T00:00:00Z",
      "soldAt": "2024-01-01T00:00:00Z",
      "ebayAttributesEnrichedAt": "2024-01-01T00:00:00Z",
      "ebaySpecificsReadAt": "2024-01-01T00:00:00Z",
      "duplicateOfListingId": "string",
      "duplicatedFromId": "string",
      "attributedOauthAppId": "string",
      "attributedGrantId": "string",
      "quotaBucket": "string",
      "lastPriceChangeAt": "2024-01-01T00:00:00Z",
      "qualityScore": 0,
      "clientReferenceId": "string"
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
curl -X GET "https://crossly.net/api/v1/listings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings', {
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
    "https://crossly.net/api/v1/listings",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/listings", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings');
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

uri = URI('https://crossly.net/api/v1/listings')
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
    .uri(URI.create("https://crossly.net/api/v1/listings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listlistings](https://crossly.net/docs/ref-listlistings). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
