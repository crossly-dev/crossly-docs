<!-- Synced from https://crossly.net/docs/ref-createlistingbulkcrosspostpreflight.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Preflight a bulk crosspost: which marketplaces can take the selection

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingbulkcrosspostpreflight](https://crossly.net/docs/ref-createlistingbulkcrosspostpreflight)**, the always-current version.

## Preflight a bulk crosspost: which marketplaces can take the selection

**`POST https://crossly.net/api/v1/listings/bulk-crosspost/preflight`** — Preflight a bulk crosspost: which marketplaces can take the selection

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `listingIds` | string[] | yes |  |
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
| `platforms` | string[] | no | The marketplaces to check; omitted = every marketplace the seller has an account on. |

```json
{
  "listingIds": [
    "string"
  ],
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
  "platforms": [
    "string"
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `matched` | number | yes | The selection after the filters. |
| `sample` | object | no | A listing to preview prices with: the first of the selection. |
| `sample.listingId` | string | yes |  |
| `sample.title` | string | no |  |
| `sample.price` | string | no |  |
| `sample.currency` | string | no |  |
| `accounts` | CreateListingBulkCrosspostPreflightResponseAccounts[] | yes |  |
| `accounts.platform` | string | yes |  |
| `accounts.accountLabel` | string | no | The account's name on the marketplace, when Crossly knows it. |
| `accounts.accountStatus` | string | yes | One of: `active` \| `not_connected` \| `needs_login`. |
| `accounts.ready` | boolean | yes | True when the account is usable and at least one listing will go. |
| `accounts.action` | object | no | Set when the whole marketplace is blocked (not connected, logged out, a selling limit). |
| `accounts.action.kind` | string | yes | One of: `connect` \| `login` \| `fix`. |
| `accounts.action.label` | string | yes | The button: "Connect", "Log in", "Fix". |
| `accounts.action.message` | string | yes | One sentence for the row. |
| `accounts.action.fixPath` | string | yes | Where the button goes in the web app (the seller app maps it to its own screen). |
| `accounts.notice` | string | no | A fee the seller has to accept (eBay past its free listings): send confirmOverFreeQuota to go ahead. |
| `accounts.readyCount` | number | yes | How many of the selection would be published there. |
| `accounts.blocked` | object[] | yes | The listings that will not go, with why (at most PREFLIGHT_BLOCKED_SAMPLE of them). |
| `accounts.blockedCounts` | object | yes | Counts per reason over the whole selection (blocked[] is a sample). |
| `accounts.blockedCounts.category_not_allowed` | number | no |  |
| `accounts.blockedCounts.missing_fields` | number | no |  |
| `accounts.blockedCounts.already_listed` | number | no |  |
| `accounts.blockedCounts.no_title` | number | no |  |

```json
{
  "matched": 0,
  "sample": {
    "listingId": "string",
    "title": "string",
    "price": "string",
    "currency": "string"
  },
  "accounts": [
    {
      "platform": "string",
      "accountLabel": "string",
      "accountStatus": "active",
      "ready": true,
      "action": {
        "kind": "connect",
        "label": "string",
        "message": "string",
        "fixPath": "string"
      },
      "notice": "string",
      "readyCount": 0,
      "blocked": [
        {}
      ],
      "blockedCounts": {
        "category_not_allowed": 0,
        "missing_fields": 0,
        "already_listed": 0,
        "no_title": 0
      }
    }
  ]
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
curl -X POST "https://crossly.net/api/v1/listings/bulk-crosspost/preflight" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"listingIds":["string"],"filters":{"listedMoreThanDays":0,"noSaleDays":0,"priceMin":0,"priceMax":0,"viewsLessThan":0,"favoritesLessThan":0,"quantityAvailableLessThanOrEqual":0,"listedOnLessThan":0,"listedOnAtLeast":0,"brandContains":"string","hasAnyLabels":["string"],"hasNoneLabels":["string"],"condition":"string"},"platforms":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/bulk-crosspost/preflight', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"listingIds":["string"],"filters":{"listedMoreThanDays":0,"noSaleDays":0,"priceMin":0,"priceMax":0,"viewsLessThan":0,"favoritesLessThan":0,"quantityAvailableLessThanOrEqual":0,"listedOnLessThan":0,"listedOnAtLeast":0,"brandContains":"string","hasAnyLabels":["string"],"hasNoneLabels":["string"],"condition":"string"},"platforms":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/bulk-crosspost/preflight",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"listingIds": ["string"], "filters": {"listedMoreThanDays": 0, "noSaleDays": 0, "priceMin": 0, "priceMax": 0, "viewsLessThan": 0, "favoritesLessThan": 0, "quantityAvailableLessThanOrEqual": 0, "listedOnLessThan": 0, "listedOnAtLeast": 0, "brandContains": "string", "hasAnyLabels": ["string"], "hasNoneLabels": ["string"], "condition": "string"}, "platforms": ["string"]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/bulk-crosspost/preflight", strings.NewReader(`{"listingIds":["string"],"filters":{"listedMoreThanDays":0,"noSaleDays":0,"priceMin":0,"priceMax":0,"viewsLessThan":0,"favoritesLessThan":0,"quantityAvailableLessThanOrEqual":0,"listedOnLessThan":0,"listedOnAtLeast":0,"brandContains":"string","hasAnyLabels":["string"],"hasNoneLabels":["string"],"condition":"string"},"platforms":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/bulk-crosspost/preflight');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"listingIds":["string"],"filters":{"listedMoreThanDays":0,"noSaleDays":0,"priceMin":0,"priceMax":0,"viewsLessThan":0,"favoritesLessThan":0,"quantityAvailableLessThanOrEqual":0,"listedOnLessThan":0,"listedOnAtLeast":0,"brandContains":"string","hasAnyLabels":["string"],"hasNoneLabels":["string"],"condition":"string"},"platforms":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/bulk-crosspost/preflight')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"listingIds":["string"],"filters":{"listedMoreThanDays":0,"noSaleDays":0,"priceMin":0,"priceMax":0,"viewsLessThan":0,"favoritesLessThan":0,"quantityAvailableLessThanOrEqual":0,"listedOnLessThan":0,"listedOnAtLeast":0,"brandContains":"string","hasAnyLabels":["string"],"hasNoneLabels":["string"],"condition":"string"},"platforms":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/bulk-crosspost/preflight"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"listingIds\":[\"string\"],\"filters\":{\"listedMoreThanDays\":0,\"noSaleDays\":0,\"priceMin\":0,\"priceMax\":0,\"viewsLessThan\":0,\"favoritesLessThan\":0,\"quantityAvailableLessThanOrEqual\":0,\"listedOnLessThan\":0,\"listedOnAtLeast\":0,\"brandContains\":\"string\",\"hasAnyLabels\":[\"string\"],\"hasNoneLabels\":[\"string\"],\"condition\":\"string\"},\"platforms\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingbulkcrosspostpreflight](https://crossly.net/docs/ref-createlistingbulkcrosspostpreflight). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
