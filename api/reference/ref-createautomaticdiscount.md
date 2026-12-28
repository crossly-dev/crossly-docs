<!-- Synced from https://crossly.net/docs/ref-createautomaticdiscount.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create an automatic discount.

> Read this page on crossly.net: **[crossly.net/docs/ref-createautomaticdiscount](https://crossly.net/docs/ref-createautomaticdiscount)**, the always-current version.

## Create an automatic discount.

**`POST https://crossly.net/api/v1/automatic-discounts`** — Create an automatic discount.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `kind` | string | yes | One of: `quantity` \| `mix`. |
| `tiers` | MinQtyPercentBps[] | yes |  |
| `tiers.minQty` | number | yes |  |
| `tiers.percentBps` | number | yes |  |
| `appliesTo` | object | no |  |
| `appliesTo.mode` | string | no | One of: `all` \| `selection`. |
| `appliesTo.listingIds` | string[] | no |  |
| `appliesTo.categories` | string[] | no |  |
| `appliesTo.tags` | string[] | no |  |
| `appliesTo.brands` | string[] | no |  |
| `appliesTo.conditions` | string[] | no |  |
| `appliesTo.collectionIds` | string[] | no |  |
| `appliesTo.catalogIds` | string[] | no |  |
| `appliesTo.priceMinCents` | number | no |  |
| `appliesTo.priceMaxCents` | number | no |  |
| `exclusions` | object | no |  |
| `exclusions.saleItems` | boolean | no |  |
| `exclusions.listingIds` | string[] | no |  |
| `exclusions.tags` | string[] | no |  |
| `channels` | CreateAutomaticDiscountRequestChannelsItem[] | no |  |
| `schedule` | object | no |  |
| `schedule.startsAt` | string | no |  |
| `schedule.endsAt` | string | no |  |
| `schedule.windows` | CreateAutomaticDiscountRequestScheduleWindows[] | no |  |
| `schedule.windows.startMinute` | number | yes |  |
| `schedule.windows.endMinute` | number | yes |  |
| `schedule.windows.days` | number[] | no | 0 = Sunday … 6 = Saturday. Empty = every day. |
| `schedule.timeZone` | string | no | Whose clock the windows read. One of: `store` \| `buyer`. |
| `schedule.storeTimeZone` | string | no | The store's IANA zone (the api fills it from the store at save time). |
| `stacking` | object | no |  |
| `stacking.withAutomatic` | boolean | no |  |
| `stacking.withLoyalty` | boolean | no |  |
| `stacking.withOtherCodes` | boolean | no |  |
| `stacking.priority` | number | no | Lower runs first when two discounts compete (0..100). |
| `active` | boolean | no |  |

```json
{
  "name": "string",
  "kind": "quantity",
  "tiers": [
    {
      "minQty": 0,
      "percentBps": 0
    }
  ],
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
        "startMinute": 0,
        "endMinute": 0,
        "days": [
          0
        ]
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
  "active": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.kind` | string | yes | One of: `quantity` \| `mix`. |
| `data.tiers` | MinQtyPercentBps[] | yes |  |
| `data.tiers.minQty` | number | yes |  |
| `data.tiers.percentBps` | number | yes |  |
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
| `data.channels` | ListAutomaticDiscountsItemChannelsItem[] | yes |  |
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
| `data.active` | boolean | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "name": "string",
    "kind": "quantity",
    "tiers": [
      {
        "minQty": 0,
        "percentBps": 0
      }
    ],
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
    "active": true,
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
curl -X POST "https://crossly.net/api/v1/automatic-discounts" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","kind":"quantity","tiers":[{"minQty":0,"percentBps":0}],"appliesTo":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0},"exclusions":{"saleItems":true,"listingIds":["string"],"tags":["string"]},"channels":["marketplace"],"schedule":{"startsAt":"string","endsAt":"string","windows":[{"startMinute":0,"endMinute":0,"days":[0]}],"timeZone":"store","storeTimeZone":"string"},"stacking":{"withAutomatic":true,"withLoyalty":true,"withOtherCodes":true,"priority":0},"active":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/automatic-discounts', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","kind":"quantity","tiers":[{"minQty":0,"percentBps":0}],"appliesTo":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0},"exclusions":{"saleItems":true,"listingIds":["string"],"tags":["string"]},"channels":["marketplace"],"schedule":{"startsAt":"string","endsAt":"string","windows":[{"startMinute":0,"endMinute":0,"days":[0]}],"timeZone":"store","storeTimeZone":"string"},"stacking":{"withAutomatic":true,"withLoyalty":true,"withOtherCodes":true,"priority":0},"active":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/automatic-discounts",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "kind": "quantity", "tiers": [{"minQty": 0, "percentBps": 0}], "appliesTo": {"mode": "all", "listingIds": ["string"], "categories": ["string"], "tags": ["string"], "brands": ["string"], "conditions": ["string"], "collectionIds": ["string"], "catalogIds": ["string"], "priceMinCents": 0, "priceMaxCents": 0}, "exclusions": {"saleItems": True, "listingIds": ["string"], "tags": ["string"]}, "channels": ["marketplace"], "schedule": {"startsAt": "string", "endsAt": "string", "windows": [{"startMinute": 0, "endMinute": 0, "days": [0]}], "timeZone": "store", "storeTimeZone": "string"}, "stacking": {"withAutomatic": True, "withLoyalty": True, "withOtherCodes": True, "priority": 0}, "active": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/automatic-discounts", strings.NewReader(`{"name":"string","kind":"quantity","tiers":[{"minQty":0,"percentBps":0}],"appliesTo":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0},"exclusions":{"saleItems":true,"listingIds":["string"],"tags":["string"]},"channels":["marketplace"],"schedule":{"startsAt":"string","endsAt":"string","windows":[{"startMinute":0,"endMinute":0,"days":[0]}],"timeZone":"store","storeTimeZone":"string"},"stacking":{"withAutomatic":true,"withLoyalty":true,"withOtherCodes":true,"priority":0},"active":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/automatic-discounts');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","kind":"quantity","tiers":[{"minQty":0,"percentBps":0}],"appliesTo":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0},"exclusions":{"saleItems":true,"listingIds":["string"],"tags":["string"]},"channels":["marketplace"],"schedule":{"startsAt":"string","endsAt":"string","windows":[{"startMinute":0,"endMinute":0,"days":[0]}],"timeZone":"store","storeTimeZone":"string"},"stacking":{"withAutomatic":true,"withLoyalty":true,"withOtherCodes":true,"priority":0},"active":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/automatic-discounts')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","kind":"quantity","tiers":[{"minQty":0,"percentBps":0}],"appliesTo":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0},"exclusions":{"saleItems":true,"listingIds":["string"],"tags":["string"]},"channels":["marketplace"],"schedule":{"startsAt":"string","endsAt":"string","windows":[{"startMinute":0,"endMinute":0,"days":[0]}],"timeZone":"store","storeTimeZone":"string"},"stacking":{"withAutomatic":true,"withLoyalty":true,"withOtherCodes":true,"priority":0},"active":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/automatic-discounts"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"kind\":\"quantity\",\"tiers\":[{\"minQty\":0,\"percentBps\":0}],\"appliesTo\":{\"mode\":\"all\",\"listingIds\":[\"string\"],\"categories\":[\"string\"],\"tags\":[\"string\"],\"brands\":[\"string\"],\"conditions\":[\"string\"],\"collectionIds\":[\"string\"],\"catalogIds\":[\"string\"],\"priceMinCents\":0,\"priceMaxCents\":0},\"exclusions\":{\"saleItems\":true,\"listingIds\":[\"string\"],\"tags\":[\"string\"]},\"channels\":[\"marketplace\"],\"schedule\":{\"startsAt\":\"string\",\"endsAt\":\"string\",\"windows\":[{\"startMinute\":0,\"endMinute\":0,\"days\":[0]}],\"timeZone\":\"store\",\"storeTimeZone\":\"string\"},\"stacking\":{\"withAutomatic\":true,\"withLoyalty\":true,\"withOtherCodes\":true,\"priority\":0},\"active\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createautomaticdiscount](https://crossly.net/docs/ref-createautomaticdiscount). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
