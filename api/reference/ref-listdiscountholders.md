<!-- Synced from https://crossly.net/docs/ref-listdiscountholders.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The store’s Collection holders deals: a percent off for buyers holding any token of a collection (by chain + contract), with scope, channels, schedule, stacking and limits.

> Read this page on crossly.net: **[crossly.net/docs/ref-listdiscountholders](https://crossly.net/docs/ref-listdiscountholders)**, the always-current version.

## The store’s Collection holders deals: a percent off for buyers holding any token of a collection (by chain + contract), with scope, channels, schedule, stacking and limits.

**`GET https://crossly.net/api/v1/discounts/holders`** — The store’s Collection holders deals: a percent off for buyers holding any token of a collection (by chain + contract), with scope, channels, schedule, stacking and limits.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `q` | query | string | no |  |
| `status` | query | string | no |  |
| `page` | query | number | no |  |
| `pageSize` | query | number | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListDiscountHoldersItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.storefrontId` | string | no |  |
| `data.name` | string | yes |  |
| `data.kind` | string | yes |  |
| `data.holder` | object | yes |  |
| `data.holder.chain` | string | yes |  |
| `data.holder.contract` | string | yes |  |
| `data.holder.collectionName` | string | no |  |
| `data.percentBps` | number | yes |  |
| `data.appliesTo` | object | yes |  |
| `data.appliesTo.mode` | string | yes | One of: `all` \| `selection`. |
| `data.appliesTo.listingIds` | string[] | yes |  |
| `data.appliesTo.categories` | string[] | yes |  |
| `data.appliesTo.tags` | string[] | yes |  |
| `data.appliesTo.brands` | string[] | yes |  |
| `data.appliesTo.conditions` | string[] | yes |  |
| `data.appliesTo.collectionIds` | string[] | yes |  |
| `data.appliesTo.catalogIds` | string[] | yes |  |
| `data.appliesTo.priceMinCents` | number | no |  |
| `data.appliesTo.priceMaxCents` | number | no |  |
| `data.exclusions` | object | yes |  |
| `data.exclusions.saleItems` | boolean | yes |  |
| `data.exclusions.listingIds` | string[] | yes |  |
| `data.exclusions.tags` | string[] | yes |  |
| `data.channels` | ListDiscountHoldersItemChannelsItem[] | yes |  |
| `data.schedule` | object | yes |  |
| `data.schedule.startsAt` | string | no |  |
| `data.schedule.endsAt` | string | no |  |
| `data.schedule.windows` | ListAutomaticDiscountsItemScheduleWindows[] | yes |  |
| `data.schedule.timeZone` | string | yes | Whose clock the windows read. One of: `store` \| `buyer`. |
| `data.schedule.storeTimeZone` | string | no | The store's IANA zone (the api fills it from the store at save time). |
| `data.stacking` | object | yes |  |
| `data.stacking.withAutomatic` | boolean | yes |  |
| `data.stacking.withLoyalty` | boolean | yes |  |
| `data.stacking.withOtherCodes` | boolean | yes |  |
| `data.stacking.priority` | number | yes | Lower runs first when two discounts compete (0..100). |
| `data.limits` | object | yes |  |
| `data.limits.perBuyerUses` | number | no |  |
| `data.limits.totalUses` | number | no |  |
| `data.limits.budgetCents` | number | no |  |
| `data.active` | boolean | yes |  |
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
      "storefrontId": "string",
      "name": "string",
      "kind": "string",
      "holder": {
        "chain": "string",
        "contract": "string",
        "collectionName": "string"
      },
      "percentBps": 0,
      "appliesTo": {
        "mode": "all",
        "listingIds": [
          "string"
        ],
        "categories": [
          "string"
        ],
        "tags": [
          "string"
        ],
        "brands": [
          "string"
        ],
        "conditions": [
          "string"
        ],
        "collectionIds": [
          "string"
        ],
        "catalogIds": [
          "string"
        ],
        "priceMinCents": 0,
        "priceMaxCents": 0
      },
      "exclusions": {
        "saleItems": true,
        "listingIds": [
          "string"
        ],
        "tags": [
          "string"
        ]
      },
      "channels": [
        "marketplace"
      ],
      "schedule": {
        "startsAt": "string",
        "endsAt": "string",
        "windows": [
          {
            "days": [
              0
            ],
            "startMinute": 0,
            "endMinute": 0
          }
        ],
        "timeZone": "store",
        "storeTimeZone": "string"
      },
      "stacking": {
        "withAutomatic": true,
        "withLoyalty": true,
        "withOtherCodes": true,
        "priority": 0
      },
      "limits": {
        "perBuyerUses": 0,
        "totalUses": 0,
        "budgetCents": 0
      },
      "active": true,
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
curl -X GET "https://crossly.net/api/v1/discounts/holders" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/discounts/holders', {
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
    "https://crossly.net/api/v1/discounts/holders",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/discounts/holders", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/discounts/holders');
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

uri = URI('https://crossly.net/api/v1/discounts/holders')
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
    .uri(URI.create("https://crossly.net/api/v1/discounts/holders"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listdiscountholders](https://crossly.net/docs/ref-listdiscountholders). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
