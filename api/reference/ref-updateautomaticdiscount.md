<!-- Synced from https://crossly.net/docs/ref-updateautomaticdiscount.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Replace an automatic discount.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateautomaticdiscount](https://crossly.net/docs/ref-updateautomaticdiscount)**, the always-current version.

## Replace an automatic discount.

**`PUT https://crossly.net/api/v1/automatic-discounts/{id}`** — Replace an automatic discount.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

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

Fields: as for `200` of `POST /v1/automatic-discounts`.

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
curl -X PUT "https://crossly.net/api/v1/automatic-discounts/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","kind":"quantity","tiers":[{"minQty":0,"percentBps":0}],"appliesTo":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0},"exclusions":{"saleItems":true,"listingIds":["string"],"tags":["string"]},"channels":["marketplace"],"schedule":{"startsAt":"string","endsAt":"string","windows":[{"startMinute":0,"endMinute":0,"days":[0]}],"timeZone":"store","storeTimeZone":"string"},"stacking":{"withAutomatic":true,"withLoyalty":true,"withOtherCodes":true,"priority":0},"active":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/automatic-discounts/{id}', {
  method: 'PUT',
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
    "PUT",
    "https://crossly.net/api/v1/automatic-discounts/{id}",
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/automatic-discounts/{id}", strings.NewReader(`{"name":"string","kind":"quantity","tiers":[{"minQty":0,"percentBps":0}],"appliesTo":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0},"exclusions":{"saleItems":true,"listingIds":["string"],"tags":["string"]},"channels":["marketplace"],"schedule":{"startsAt":"string","endsAt":"string","windows":[{"startMinute":0,"endMinute":0,"days":[0]}],"timeZone":"store","storeTimeZone":"string"},"stacking":{"withAutomatic":true,"withLoyalty":true,"withOtherCodes":true,"priority":0},"active":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/automatic-discounts/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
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

uri = URI('https://crossly.net/api/v1/automatic-discounts/{id}')
req = Net::HTTP::Put.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/automatic-discounts/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"name\":\"string\",\"kind\":\"quantity\",\"tiers\":[{\"minQty\":0,\"percentBps\":0}],\"appliesTo\":{\"mode\":\"all\",\"listingIds\":[\"string\"],\"categories\":[\"string\"],\"tags\":[\"string\"],\"brands\":[\"string\"],\"conditions\":[\"string\"],\"collectionIds\":[\"string\"],\"catalogIds\":[\"string\"],\"priceMinCents\":0,\"priceMaxCents\":0},\"exclusions\":{\"saleItems\":true,\"listingIds\":[\"string\"],\"tags\":[\"string\"]},\"channels\":[\"marketplace\"],\"schedule\":{\"startsAt\":\"string\",\"endsAt\":\"string\",\"windows\":[{\"startMinute\":0,\"endMinute\":0,\"days\":[0]}],\"timeZone\":\"store\",\"storeTimeZone\":\"string\"},\"stacking\":{\"withAutomatic\":true,\"withLoyalty\":true,\"withOtherCodes\":true,\"priority\":0},\"active\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateautomaticdiscount](https://crossly.net/docs/ref-updateautomaticdiscount). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
