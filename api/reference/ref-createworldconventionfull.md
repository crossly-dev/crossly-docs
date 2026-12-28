<!-- Synced from https://crossly.net/docs/ref-createworldconventionfull.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a convention in full: venue + days (rented and paid now on the rail), hours, theme, booth tiers and prices, application or open booking, seller limits, promotion. Full-access token and Idempotency-Key required.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldconventionfull](https://crossly.net/docs/ref-createworldconventionfull)**, the always-current version.

## Create a convention in full: venue + days (rented and paid now on the rail), hours, theme, booth tiers and prices, application or open booking, seller limits, promotion. Full-access token and Idempotency-Key required.

**`POST https://crossly.net/api/v1/world/conventions/full`** — Create a convention in full: venue + days (rented and paid now on the rail), hours, theme, booth tiers and prices, application or open booking, seller limits, promotion. Full-access token and Idempotency-Key required.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | string | yes |  |
| `venueId` | string | yes | The venue to rent and its days (inclusive). |
| `startsOn` | string | yes |  |
| `endsOn` | string | yes |  |
| `rail` | string | yes | One of: `cash` \| `cbx`. |
| `tiers` | CreateWorldConventionFullRequestTiers[] | yes |  |
| `tiers.name` | string | yes |  |
| `tiers.size` | string | yes | One of: `small` \| `large` \| `medium`. |
| `tiers.priceCents` | number | yes |  |
| `tiers.count` | number | yes |  |
| `tiers.id` | string | no |  |
| `tiers.perks` | string[] | no |  |
| `description` | string | no |  |
| `theme` | string | no | One of: `classic` \| `neon` \| `gallery` \| `arcade` \| `market_hall` \| `garden`. |
| `categorySlug` | string | no |  |
| `opensHour` | number | no | Opening hours each day, in the convention's timezone. |
| `closesHour` | number | no |  |
| `timezone` | string | no |  |
| `bookingMode` | string | no | One of: `open` \| `application`. |
| `revenueShareBps` | number | no |  |
| `sellerLimits` | object | no |  |
| `sellerLimits.maxSellers` | number | no |  |
| `sellerLimits.perSellerBooths` | number | no |  |
| `sellerLimits.categories` | string[] | no | Market category slugs exhibitors must sell in; empty = any. |
| `promotion` | object | no |  |
| `promotion.adsCampaignId` | string | no | An Ads campaign promoting the convention (Hub > Ads), when the organiser links one. |
| `promotion.brandingEvent` | boolean | no | Listed in Branding > Events (buyers find it there). On by default. |
| `promotion.featuredRequested` | boolean | no | Ask Crossly to feature it on the world's What's on board. |

```json
{
  "title": "string",
  "venueId": "string",
  "startsOn": "string",
  "endsOn": "string",
  "rail": "cash",
  "tiers": [
    {
      "name": "string",
      "size": "small",
      "priceCents": 0,
      "count": 0,
      "id": "string",
      "perks": [
        "string"
      ]
    }
  ],
  "description": "string",
  "theme": "classic",
  "categorySlug": "string",
  "opensHour": 0,
  "closesHour": 0,
  "timezone": "string",
  "bookingMode": "open",
  "revenueShareBps": 0,
  "sellerLimits": {
    "maxSellers": 0,
    "perSellerBooths": 0,
    "categories": [
      "string"
    ]
  },
  "promotion": {
    "adsCampaignId": "string",
    "brandingEvent": true,
    "featuredRequested": true
  }
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `convention` | object | yes |  |
| `convention.id` | string | yes |  |
| `convention.title` | string | yes |  |
| `convention.description` | string | no |  |
| `convention.status` | string | yes | One of: `draft` \| `live` \| `open` \| `cancelled` \| `ended`. |
| `convention.startsAt` | string | yes |  |
| `convention.endsAt` | string | yes |  |
| `convention.opensHour` | number | yes |  |
| `convention.closesHour` | number | yes |  |
| `convention.timezone` | string | yes |  |
| `convention.theme` | string | yes |  |
| `convention.bookingMode` | string | yes |  |
| `convention.revenueShareBps` | number | yes |  |
| `convention.sellerEventId` | string | no |  |
| `convention.floorPlanVersion` | number | yes |  |
| `tiers` | GetWorldConventionManageResponseTiers[] | yes |  |
| `tiers.id` | string | yes |  |
| `tiers.name` | string | yes |  |
| `tiers.size` | string | yes |  |
| `tiers.priceCents` | number | yes |  |
| `tiers.count` | number | yes |  |
| `tiers.perks` | string[] | yes |  |
| `walkIn` | object | no | Where the organiser walks in to design the hall (the Worlds app's hall builder), and visitors walk in. |
| `walkIn.app` | string | yes |  |
| `walkIn.web` | string | yes |  |
| `sellers` | GetWorldConventionManageResponseSellers[] | yes |  |
| `sellers.exhibitorId` | string | yes |  |
| `sellers.userId` | string | yes |  |
| `sellers.name` | string | yes |  |
| `sellers.status` | string | yes | One of: `accepted` \| `declined` \| `applied` \| `withdrawn` \| `invited`. |
| `sellers.tierId` | string | no |  |
| `sellers.boothKey` | string | no |  |
| `sellers.feeCents` | number | yes |  |
| `sellers.paidCents` | number | yes |  |
| `sellers.paid` | boolean | yes |  |
| `sellers.paymentRail` | string | no |  |
| `sellers.checkedInAt` | string | no |  |
| `sellers.listingIds` | string[] | yes |  |
| `sellers.note` | string | no |  |
| `sellers.appliedAt` | string | yes |  |
| `venue` | object | no |  |
| `venue.bookingId` | string | yes |  |
| `venue.name` | string | yes |  |
| `venue.size` | string | yes | One of: `hall_s` \| `hall_m` \| `hall_l` \| `full_floor`. |
| `venue.startsOn` | string | yes |  |
| `venue.endsOn` | string | yes |  |
| `venue.totalCents` | number | yes |  |
| `venue.rail` | string | yes |  |
| `venue.status` | string | yes |  |

```json
{
  "convention": {
    "id": "string",
    "title": "string",
    "description": "string",
    "status": "draft",
    "startsAt": "string",
    "endsAt": "string",
    "opensHour": 0,
    "closesHour": 0,
    "timezone": "string",
    "theme": "string",
    "bookingMode": "string",
    "revenueShareBps": 0,
    "sellerEventId": "string",
    "floorPlanVersion": 0
  },
  "tiers": [
    {
      "id": "string",
      "name": "string",
      "size": "string",
      "priceCents": 0,
      "count": 0,
      "perks": [
        "string"
      ]
    }
  ],
  "walkIn": {
    "app": "string",
    "web": "string"
  },
  "sellers": [
    {
      "exhibitorId": "string",
      "userId": "string",
      "name": "string",
      "status": "accepted",
      "tierId": "string",
      "boothKey": "string",
      "feeCents": 0,
      "paidCents": 0,
      "paid": true,
      "paymentRail": "string",
      "checkedInAt": "string",
      "listingIds": [
        "string"
      ],
      "note": "string",
      "appliedAt": "string"
    }
  ],
  "venue": {
    "bookingId": "string",
    "name": "string",
    "size": "hall_s",
    "startsOn": "string",
    "endsOn": "string",
    "totalCents": 0,
    "rail": "string",
    "status": "string"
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
curl -X POST "https://crossly.net/api/v1/world/conventions/full" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"title":"string","venueId":"string","startsOn":"string","endsOn":"string","rail":"cash","tiers":[{"name":"string","size":"small","priceCents":0,"count":0,"id":"string","perks":["string"]}],"description":"string","theme":"classic","categorySlug":"string","opensHour":0,"closesHour":0,"timezone":"string","bookingMode":"open","revenueShareBps":0,"sellerLimits":{"maxSellers":0,"perSellerBooths":0,"categories":["string"]},"promotion":{"adsCampaignId":"string","brandingEvent":true,"featuredRequested":true}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/conventions/full', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"title":"string","venueId":"string","startsOn":"string","endsOn":"string","rail":"cash","tiers":[{"name":"string","size":"small","priceCents":0,"count":0,"id":"string","perks":["string"]}],"description":"string","theme":"classic","categorySlug":"string","opensHour":0,"closesHour":0,"timezone":"string","bookingMode":"open","revenueShareBps":0,"sellerLimits":{"maxSellers":0,"perSellerBooths":0,"categories":["string"]},"promotion":{"adsCampaignId":"string","brandingEvent":true,"featuredRequested":true}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/world/conventions/full",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"title": "string", "venueId": "string", "startsOn": "string", "endsOn": "string", "rail": "cash", "tiers": [{"name": "string", "size": "small", "priceCents": 0, "count": 0, "id": "string", "perks": ["string"]}], "description": "string", "theme": "classic", "categorySlug": "string", "opensHour": 0, "closesHour": 0, "timezone": "string", "bookingMode": "open", "revenueShareBps": 0, "sellerLimits": {"maxSellers": 0, "perSellerBooths": 0, "categories": ["string"]}, "promotion": {"adsCampaignId": "string", "brandingEvent": True, "featuredRequested": True}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/world/conventions/full", strings.NewReader(`{"title":"string","venueId":"string","startsOn":"string","endsOn":"string","rail":"cash","tiers":[{"name":"string","size":"small","priceCents":0,"count":0,"id":"string","perks":["string"]}],"description":"string","theme":"classic","categorySlug":"string","opensHour":0,"closesHour":0,"timezone":"string","bookingMode":"open","revenueShareBps":0,"sellerLimits":{"maxSellers":0,"perSellerBooths":0,"categories":["string"]},"promotion":{"adsCampaignId":"string","brandingEvent":true,"featuredRequested":true}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/conventions/full');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"title":"string","venueId":"string","startsOn":"string","endsOn":"string","rail":"cash","tiers":[{"name":"string","size":"small","priceCents":0,"count":0,"id":"string","perks":["string"]}],"description":"string","theme":"classic","categorySlug":"string","opensHour":0,"closesHour":0,"timezone":"string","bookingMode":"open","revenueShareBps":0,"sellerLimits":{"maxSellers":0,"perSellerBooths":0,"categories":["string"]},"promotion":{"adsCampaignId":"string","brandingEvent":true,"featuredRequested":true}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/world/conventions/full')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"title":"string","venueId":"string","startsOn":"string","endsOn":"string","rail":"cash","tiers":[{"name":"string","size":"small","priceCents":0,"count":0,"id":"string","perks":["string"]}],"description":"string","theme":"classic","categorySlug":"string","opensHour":0,"closesHour":0,"timezone":"string","bookingMode":"open","revenueShareBps":0,"sellerLimits":{"maxSellers":0,"perSellerBooths":0,"categories":["string"]},"promotion":{"adsCampaignId":"string","brandingEvent":true,"featuredRequested":true}}'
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
    .uri(URI.create("https://crossly.net/api/v1/world/conventions/full"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"title\":\"string\",\"venueId\":\"string\",\"startsOn\":\"string\",\"endsOn\":\"string\",\"rail\":\"cash\",\"tiers\":[{\"name\":\"string\",\"size\":\"small\",\"priceCents\":0,\"count\":0,\"id\":\"string\",\"perks\":[\"string\"]}],\"description\":\"string\",\"theme\":\"classic\",\"categorySlug\":\"string\",\"opensHour\":0,\"closesHour\":0,\"timezone\":\"string\",\"bookingMode\":\"open\",\"revenueShareBps\":0,\"sellerLimits\":{\"maxSellers\":0,\"perSellerBooths\":0,\"categories\":[\"string\"]},\"promotion\":{\"adsCampaignId\":\"string\",\"brandingEvent\":true,\"featuredRequested\":true}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldconventionfull](https://crossly.net/docs/ref-createworldconventionfull). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
