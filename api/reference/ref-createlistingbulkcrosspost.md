<!-- Synced from https://crossly.net/docs/ref-createlistingbulkcrosspost.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Bulk crosspost (no delist phase)

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingbulkcrosspost](https://crossly.net/docs/ref-createlistingbulkcrosspost)**, the always-current version.

## Bulk crosspost (no delist phase)

**`POST https://crossly.net/api/v1/listings/bulk-crosspost`** — Bulk crosspost (no delist phase)

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `listingIds` | string[] | yes |  |
| `platforms` | string[] | no |  |
| `confirmOverFreeQuota` | boolean | no | Same opt-in escape hatch as CrosspostInputSchema — confirms the seller accepts eBay's per-listing overage fee for the listings past the free tier. The server returns 402 with details when the guard would block. |
| `filters` | object | no | Optional narrowing filters from the dialog's Advanced section. Applied server-side BEFORE coordinator fan-out. |
| `filters.listedMoreThanDays` | number | no | Listing went live > N days ago anywhere. Uses MIN(listed_at) across the listing's platform_listings; falls back to listings.createdAt when there's no platform_listing yet. |
| `filters.noSaleDays` | number | no | No sale in the last N days. Joins against the sales table on inventory_item_id. "Never sold" passes. |
| `filters.priceMin` | number | no | Effective price (listings.price → inventory_items.default_price) ≥ X. |
| `filters.priceMax` | number | no |  |
| `filters.viewsLessThan` | number | no | SUM(platform_listings.views) across all active PLs for the listing is strictly less than this. Use 1 to catch "zero views". |
| `filters.favoritesLessThan` | number | no | SUM(platform_listings.favorites) strictly less than this. |
| `filters.quantityAvailableLessThanOrEqual` | number | no | listings.quantity_available ≤ X. quantity=0 catches OOS items. |
| `filters.listedOnLessThan` | number | no | Count of distinct active platform_listings for this listing < X. listedOnLessThan=2 = "only on one platform" (under-crossposted). |
| `filters.listedOnAtLeast` | number | no | Count of distinct active platform_listings ≥ X (over-exposed). |
| `filters.brandContains` | string | no | Case-insensitive brand contains. Effective brand (listings.brand → inventory_items.brand). |
| `filters.hasAnyLabels` | string[] | no | OR-match: at least one of these labels present on the listing's inventory_item.labels array. |
| `filters.hasNoneLabels` | string[] | no | NONE of these labels present. |
| `filters.condition` | string | no | Effective condition exactly matches (e.g. 'used', 'new_with_tags'). |
| `textMode` | string | no | One of: `keep` \| `shorten_ai` \| `write_ai`. |
| `policyPresetId` | string | no |  |
| `drip` | object | no |  |
| `drip.perDay` | number | yes |  |
| `drip.startAt` | string | yes |  |
| `drip.tz` | string | no |  |
| `drip.times` | string[] | no | HH:MM times of the day in tz the day's listings spread across (shared listing-schedule.ts scheduleRunTimes). |
| `skipListed` | boolean | no | Leave out each (listing, marketplace) the listing is already live or pending on. Omitted = false (as before). |

```json
{
  "listingIds": [
    "string"
  ],
  "platforms": [
    "string"
  ],
  "confirmOverFreeQuota": true,
  "filters": {
    "listedMoreThanDays": 0,
    "noSaleDays": 0,
    "priceMin": 0,
    "priceMax": 0,
    "viewsLessThan": 0,
    "favoritesLessThan": 0,
    "quantityAvailableLessThanOrEqual": 0,
    "listedOnLessThan": 0,
    "listedOnAtLeast": 0,
    "brandContains": "string",
    "hasAnyLabels": [
      "string"
    ],
    "hasNoneLabels": [
      "string"
    ],
    "condition": "string"
  },
  "textMode": "keep",
  "policyPresetId": "string",
  "drip": {
    "perDay": 0,
    "startAt": "string",
    "tz": "string",
    "times": [
      "string"
    ]
  },
  "skipListed": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `refused` | object | no |  |
| `refused.count` | number | yes |  |
| `refused.listingIds` | string[] | yes |  |
| `refused.error` | object | yes |  |
| `refused.error.code` | string | yes |  |
| `refused.error.message` | string | yes |  |
| `schedule` | object | no |  |
| `schedule.scheduled` | number | yes |  |
| `schedule.perDay` | number | yes |  |
| `schedule.days` | number | yes |  |
| `schedule.firstAt` | string | yes |  |
| `schedule.lastAt` | string | yes |  |
| `message` | string | yes |  |
| `bulkJobId` | string | no |  |

```json
{
  "refused": {
    "count": 0,
    "listingIds": [
      "string"
    ],
    "error": {
      "code": "string",
      "message": "string"
    }
  },
  "schedule": {
    "scheduled": 0,
    "perDay": 0,
    "days": 0,
    "firstAt": "string",
    "lastAt": "string"
  },
  "message": "string",
  "bulkJobId": "string"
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
curl -X POST "https://crossly.net/api/v1/listings/bulk-crosspost" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"listingIds":["string"],"platforms":["string"],"confirmOverFreeQuota":true,"filters":{"listedMoreThanDays":0,"noSaleDays":0,"priceMin":0,"priceMax":0,"viewsLessThan":0,"favoritesLessThan":0,"quantityAvailableLessThanOrEqual":0,"listedOnLessThan":0,"listedOnAtLeast":0,"brandContains":"string","hasAnyLabels":["string"],"hasNoneLabels":["string"],"condition":"string"},"textMode":"keep","policyPresetId":"string","drip":{"perDay":0,"startAt":"string","tz":"string","times":["string"]},"skipListed":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/bulk-crosspost', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"listingIds":["string"],"platforms":["string"],"confirmOverFreeQuota":true,"filters":{"listedMoreThanDays":0,"noSaleDays":0,"priceMin":0,"priceMax":0,"viewsLessThan":0,"favoritesLessThan":0,"quantityAvailableLessThanOrEqual":0,"listedOnLessThan":0,"listedOnAtLeast":0,"brandContains":"string","hasAnyLabels":["string"],"hasNoneLabels":["string"],"condition":"string"},"textMode":"keep","policyPresetId":"string","drip":{"perDay":0,"startAt":"string","tz":"string","times":["string"]},"skipListed":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/bulk-crosspost",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"listingIds": ["string"], "platforms": ["string"], "confirmOverFreeQuota": True, "filters": {"listedMoreThanDays": 0, "noSaleDays": 0, "priceMin": 0, "priceMax": 0, "viewsLessThan": 0, "favoritesLessThan": 0, "quantityAvailableLessThanOrEqual": 0, "listedOnLessThan": 0, "listedOnAtLeast": 0, "brandContains": "string", "hasAnyLabels": ["string"], "hasNoneLabels": ["string"], "condition": "string"}, "textMode": "keep", "policyPresetId": "string", "drip": {"perDay": 0, "startAt": "string", "tz": "string", "times": ["string"]}, "skipListed": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/bulk-crosspost", strings.NewReader(`{"listingIds":["string"],"platforms":["string"],"confirmOverFreeQuota":true,"filters":{"listedMoreThanDays":0,"noSaleDays":0,"priceMin":0,"priceMax":0,"viewsLessThan":0,"favoritesLessThan":0,"quantityAvailableLessThanOrEqual":0,"listedOnLessThan":0,"listedOnAtLeast":0,"brandContains":"string","hasAnyLabels":["string"],"hasNoneLabels":["string"],"condition":"string"},"textMode":"keep","policyPresetId":"string","drip":{"perDay":0,"startAt":"string","tz":"string","times":["string"]},"skipListed":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/bulk-crosspost');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"listingIds":["string"],"platforms":["string"],"confirmOverFreeQuota":true,"filters":{"listedMoreThanDays":0,"noSaleDays":0,"priceMin":0,"priceMax":0,"viewsLessThan":0,"favoritesLessThan":0,"quantityAvailableLessThanOrEqual":0,"listedOnLessThan":0,"listedOnAtLeast":0,"brandContains":"string","hasAnyLabels":["string"],"hasNoneLabels":["string"],"condition":"string"},"textMode":"keep","policyPresetId":"string","drip":{"perDay":0,"startAt":"string","tz":"string","times":["string"]},"skipListed":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/bulk-crosspost')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"listingIds":["string"],"platforms":["string"],"confirmOverFreeQuota":true,"filters":{"listedMoreThanDays":0,"noSaleDays":0,"priceMin":0,"priceMax":0,"viewsLessThan":0,"favoritesLessThan":0,"quantityAvailableLessThanOrEqual":0,"listedOnLessThan":0,"listedOnAtLeast":0,"brandContains":"string","hasAnyLabels":["string"],"hasNoneLabels":["string"],"condition":"string"},"textMode":"keep","policyPresetId":"string","drip":{"perDay":0,"startAt":"string","tz":"string","times":["string"]},"skipListed":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/bulk-crosspost"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"listingIds\":[\"string\"],\"platforms\":[\"string\"],\"confirmOverFreeQuota\":true,\"filters\":{\"listedMoreThanDays\":0,\"noSaleDays\":0,\"priceMin\":0,\"priceMax\":0,\"viewsLessThan\":0,\"favoritesLessThan\":0,\"quantityAvailableLessThanOrEqual\":0,\"listedOnLessThan\":0,\"listedOnAtLeast\":0,\"brandContains\":\"string\",\"hasAnyLabels\":[\"string\"],\"hasNoneLabels\":[\"string\"],\"condition\":\"string\"},\"textMode\":\"keep\",\"policyPresetId\":\"string\",\"drip\":{\"perDay\":0,\"startAt\":\"string\",\"tz\":\"string\",\"times\":[\"string\"]},\"skipListed\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingbulkcrosspost](https://crossly.net/docs/ref-createlistingbulkcrosspost). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
