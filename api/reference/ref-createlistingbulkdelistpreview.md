<!-- Synced from https://crossly.net/docs/ref-createlistingbulkdelistpreview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Preview which marketplaces a delist would touch

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingbulkdelistpreview](https://crossly.net/docs/ref-createlistingbulkdelistpreview)**, the always-current version.

## Preview which marketplaces a delist would touch

**`POST https://crossly.net/api/v1/listings/bulk-delist-preview`** — Preview which marketplaces a delist would touch

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `listingIds` | string[] | yes |  |
| `allowLive` | boolean | no | bulk-hard-delete only: also delete listings that are NOT archived/sold. They stay live on the marketplaces (delete never delists — archive does) and Crossly stops tracking them. Without it, such a request 409s with the counts a confirmation needs. |
| `dryRun` | boolean | no | bulk-hard-delete only: return the counts (found / live / per marketplace) without deleting — what the confirmation dialog shows. |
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

```json
{
  "listingIds": [
    "string"
  ],
  "allowLive": true,
  "dryRun": true,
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
  }
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `marketplaces` | CreateListingBulkDelistPreviewResponseMarketplaces[] | yes |  |
| `marketplaces.platform` | string | yes |  |
| `marketplaces.activeCount` | number | yes |  |
| `marketplaces.accountStatus` | string | yes | One of: `unknown` \| `active` \| `needs_reauth`. |
| `totalActive` | number | yes |  |
| `totalSelected` | number | yes |  |
| `matched` | number | yes |  |

```json
{
  "marketplaces": [
    {
      "platform": "string",
      "activeCount": 0,
      "accountStatus": "unknown"
    }
  ],
  "totalActive": 0,
  "totalSelected": 0,
  "matched": 0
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
curl -X POST "https://crossly.net/api/v1/listings/bulk-delist-preview" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"listingIds":["string"],"allowLive":true,"dryRun":true,"filters":{"listedMoreThanDays":0,"noSaleDays":0,"priceMin":0,"priceMax":0,"viewsLessThan":0,"favoritesLessThan":0,"quantityAvailableLessThanOrEqual":0,"listedOnLessThan":0,"listedOnAtLeast":0,"brandContains":"string","hasAnyLabels":["string"],"hasNoneLabels":["string"],"condition":"string"}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/bulk-delist-preview', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"listingIds":["string"],"allowLive":true,"dryRun":true,"filters":{"listedMoreThanDays":0,"noSaleDays":0,"priceMin":0,"priceMax":0,"viewsLessThan":0,"favoritesLessThan":0,"quantityAvailableLessThanOrEqual":0,"listedOnLessThan":0,"listedOnAtLeast":0,"brandContains":"string","hasAnyLabels":["string"],"hasNoneLabels":["string"],"condition":"string"}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/bulk-delist-preview",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"listingIds": ["string"], "allowLive": True, "dryRun": True, "filters": {"listedMoreThanDays": 0, "noSaleDays": 0, "priceMin": 0, "priceMax": 0, "viewsLessThan": 0, "favoritesLessThan": 0, "quantityAvailableLessThanOrEqual": 0, "listedOnLessThan": 0, "listedOnAtLeast": 0, "brandContains": "string", "hasAnyLabels": ["string"], "hasNoneLabels": ["string"], "condition": "string"}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/bulk-delist-preview", strings.NewReader(`{"listingIds":["string"],"allowLive":true,"dryRun":true,"filters":{"listedMoreThanDays":0,"noSaleDays":0,"priceMin":0,"priceMax":0,"viewsLessThan":0,"favoritesLessThan":0,"quantityAvailableLessThanOrEqual":0,"listedOnLessThan":0,"listedOnAtLeast":0,"brandContains":"string","hasAnyLabels":["string"],"hasNoneLabels":["string"],"condition":"string"}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/bulk-delist-preview');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"listingIds":["string"],"allowLive":true,"dryRun":true,"filters":{"listedMoreThanDays":0,"noSaleDays":0,"priceMin":0,"priceMax":0,"viewsLessThan":0,"favoritesLessThan":0,"quantityAvailableLessThanOrEqual":0,"listedOnLessThan":0,"listedOnAtLeast":0,"brandContains":"string","hasAnyLabels":["string"],"hasNoneLabels":["string"],"condition":"string"}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/bulk-delist-preview')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"listingIds":["string"],"allowLive":true,"dryRun":true,"filters":{"listedMoreThanDays":0,"noSaleDays":0,"priceMin":0,"priceMax":0,"viewsLessThan":0,"favoritesLessThan":0,"quantityAvailableLessThanOrEqual":0,"listedOnLessThan":0,"listedOnAtLeast":0,"brandContains":"string","hasAnyLabels":["string"],"hasNoneLabels":["string"],"condition":"string"}}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/bulk-delist-preview"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"listingIds\":[\"string\"],\"allowLive\":true,\"dryRun\":true,\"filters\":{\"listedMoreThanDays\":0,\"noSaleDays\":0,\"priceMin\":0,\"priceMax\":0,\"viewsLessThan\":0,\"favoritesLessThan\":0,\"quantityAvailableLessThanOrEqual\":0,\"listedOnLessThan\":0,\"listedOnAtLeast\":0,\"brandContains\":\"string\",\"hasAnyLabels\":[\"string\"],\"hasNoneLabels\":[\"string\"],\"condition\":\"string\"}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingbulkdelistpreview](https://crossly.net/docs/ref-createlistingbulkdelistpreview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
