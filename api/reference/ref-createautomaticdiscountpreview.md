<!-- Synced from https://crossly.net/docs/ref-createautomaticdiscountpreview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Preview a hypothetical cart of your listings against your automatic discounts (or an unsaved draft): what each line gets.

> Read this page on crossly.net: **[crossly.net/docs/ref-createautomaticdiscountpreview](https://crossly.net/docs/ref-createautomaticdiscountpreview)**, the always-current version.

## Preview a hypothetical cart of your listings against your automatic discounts (or an unsaved draft): what each line gets.

**`POST https://crossly.net/api/v1/automatic-discounts/preview`** — Preview a hypothetical cart of your listings against your automatic discounts (or an unsaved draft): what each line gets.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cart` | CreateAutomaticDiscountPreviewRequestCart[] | yes |  |
| `cart.platformListingId` | string | yes |  |
| `cart.quantity` | number | yes |  |
| `cart.unitPriceCents` | number | no |  |
| `draft` | object | no |  |
| `draft.name` | string | yes |  |
| `draft.kind` | string | yes | One of: `quantity` \| `mix`. |
| `draft.tiers` | MinQtyPercentBps[] | yes |  |
| `draft.tiers.minQty` | number | yes |  |
| `draft.tiers.percentBps` | number | yes |  |
| `draft.appliesTo` | object | no |  |
| `draft.appliesTo.mode` | string | no | One of: `all` \| `selection`. |
| `draft.appliesTo.listingIds` | string[] | no |  |
| `draft.appliesTo.categories` | string[] | no |  |
| `draft.appliesTo.tags` | string[] | no |  |
| `draft.appliesTo.brands` | string[] | no |  |
| `draft.appliesTo.conditions` | string[] | no |  |
| `draft.appliesTo.collectionIds` | string[] | no |  |
| `draft.appliesTo.catalogIds` | string[] | no |  |
| `draft.appliesTo.priceMinCents` | number | no |  |
| `draft.appliesTo.priceMaxCents` | number | no |  |
| `draft.exclusions` | object | no |  |
| `draft.exclusions.saleItems` | boolean | no |  |
| `draft.exclusions.listingIds` | string[] | no |  |
| `draft.exclusions.tags` | string[] | no |  |
| `draft.channels` | CreateAutomaticDiscountPreviewRequestDraftChannelsItem[] | no |  |
| `draft.schedule` | object | no |  |
| `draft.schedule.startsAt` | string | no |  |
| `draft.schedule.endsAt` | string | no |  |
| `draft.schedule.windows` | object[] | no |  |
| `draft.schedule.timeZone` | string | no | Whose clock the windows read. One of: `store` \| `buyer`. |
| `draft.schedule.storeTimeZone` | string | no | The store's IANA zone (the api fills it from the store at save time). |
| `draft.stacking` | object | no |  |
| `draft.stacking.withAutomatic` | boolean | no |  |
| `draft.stacking.withLoyalty` | boolean | no |  |
| `draft.stacking.withOtherCodes` | boolean | no |  |
| `draft.stacking.priority` | number | no | Lower runs first when two discounts compete (0..100). |
| `draft.active` | boolean | no |  |

```json
{
  "cart": [
    {
      "platformListingId": "string",
      "quantity": 0,
      "unitPriceCents": 0
    }
  ],
  "draft": {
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
        {}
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
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.subtotalCents` | number | yes |  |
| `data.discountCents` | number | yes |  |
| `data.totalCents` | number | yes |  |
| `data.lines` | CreateAutomaticDiscountPreviewResponseDataLines[] | yes |  |
| `data.lines.platformListingId` | string | yes |  |
| `data.lines.title` | string | yes |  |
| `data.lines.quantity` | number | yes |  |
| `data.lines.unitPriceCents` | number | yes |  |
| `data.lines.percentBps` | number | yes |  |
| `data.lines.rule` | string | no |  |
| `data.lines.discountCents` | number | yes |  |

```json
{
  "data": {
    "subtotalCents": 0,
    "discountCents": 0,
    "totalCents": 0,
    "lines": [
      {
        "platformListingId": "string",
        "title": "string",
        "quantity": 0,
        "unitPriceCents": 0,
        "percentBps": 0,
        "rule": "string",
        "discountCents": 0
      }
    ]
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
curl -X POST "https://crossly.net/api/v1/automatic-discounts/preview" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"cart":[{"platformListingId":"string","quantity":0,"unitPriceCents":0}],"draft":{"name":"string","kind":"quantity","tiers":[{"minQty":0,"percentBps":0}],"appliesTo":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0},"exclusions":{"saleItems":true,"listingIds":["string"],"tags":["string"]},"channels":["marketplace"],"schedule":{"startsAt":"string","endsAt":"string","windows":[{}],"timeZone":"store","storeTimeZone":"string"},"stacking":{"withAutomatic":true,"withLoyalty":true,"withOtherCodes":true,"priority":0},"active":true}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/automatic-discounts/preview', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"cart":[{"platformListingId":"string","quantity":0,"unitPriceCents":0}],"draft":{"name":"string","kind":"quantity","tiers":[{"minQty":0,"percentBps":0}],"appliesTo":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0},"exclusions":{"saleItems":true,"listingIds":["string"],"tags":["string"]},"channels":["marketplace"],"schedule":{"startsAt":"string","endsAt":"string","windows":[{}],"timeZone":"store","storeTimeZone":"string"},"stacking":{"withAutomatic":true,"withLoyalty":true,"withOtherCodes":true,"priority":0},"active":true}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/automatic-discounts/preview",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"cart": [{"platformListingId": "string", "quantity": 0, "unitPriceCents": 0}], "draft": {"name": "string", "kind": "quantity", "tiers": [{"minQty": 0, "percentBps": 0}], "appliesTo": {"mode": "all", "listingIds": ["string"], "categories": ["string"], "tags": ["string"], "brands": ["string"], "conditions": ["string"], "collectionIds": ["string"], "catalogIds": ["string"], "priceMinCents": 0, "priceMaxCents": 0}, "exclusions": {"saleItems": True, "listingIds": ["string"], "tags": ["string"]}, "channels": ["marketplace"], "schedule": {"startsAt": "string", "endsAt": "string", "windows": [{}], "timeZone": "store", "storeTimeZone": "string"}, "stacking": {"withAutomatic": True, "withLoyalty": True, "withOtherCodes": True, "priority": 0}, "active": True}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/automatic-discounts/preview", strings.NewReader(`{"cart":[{"platformListingId":"string","quantity":0,"unitPriceCents":0}],"draft":{"name":"string","kind":"quantity","tiers":[{"minQty":0,"percentBps":0}],"appliesTo":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0},"exclusions":{"saleItems":true,"listingIds":["string"],"tags":["string"]},"channels":["marketplace"],"schedule":{"startsAt":"string","endsAt":"string","windows":[{}],"timeZone":"store","storeTimeZone":"string"},"stacking":{"withAutomatic":true,"withLoyalty":true,"withOtherCodes":true,"priority":0},"active":true}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/automatic-discounts/preview');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"cart":[{"platformListingId":"string","quantity":0,"unitPriceCents":0}],"draft":{"name":"string","kind":"quantity","tiers":[{"minQty":0,"percentBps":0}],"appliesTo":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0},"exclusions":{"saleItems":true,"listingIds":["string"],"tags":["string"]},"channels":["marketplace"],"schedule":{"startsAt":"string","endsAt":"string","windows":[{}],"timeZone":"store","storeTimeZone":"string"},"stacking":{"withAutomatic":true,"withLoyalty":true,"withOtherCodes":true,"priority":0},"active":true}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/automatic-discounts/preview')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"cart":[{"platformListingId":"string","quantity":0,"unitPriceCents":0}],"draft":{"name":"string","kind":"quantity","tiers":[{"minQty":0,"percentBps":0}],"appliesTo":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0},"exclusions":{"saleItems":true,"listingIds":["string"],"tags":["string"]},"channels":["marketplace"],"schedule":{"startsAt":"string","endsAt":"string","windows":[{}],"timeZone":"store","storeTimeZone":"string"},"stacking":{"withAutomatic":true,"withLoyalty":true,"withOtherCodes":true,"priority":0},"active":true}}'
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
    .uri(URI.create("https://crossly.net/api/v1/automatic-discounts/preview"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"cart\":[{\"platformListingId\":\"string\",\"quantity\":0,\"unitPriceCents\":0}],\"draft\":{\"name\":\"string\",\"kind\":\"quantity\",\"tiers\":[{\"minQty\":0,\"percentBps\":0}],\"appliesTo\":{\"mode\":\"all\",\"listingIds\":[\"string\"],\"categories\":[\"string\"],\"tags\":[\"string\"],\"brands\":[\"string\"],\"conditions\":[\"string\"],\"collectionIds\":[\"string\"],\"catalogIds\":[\"string\"],\"priceMinCents\":0,\"priceMaxCents\":0},\"exclusions\":{\"saleItems\":true,\"listingIds\":[\"string\"],\"tags\":[\"string\"]},\"channels\":[\"marketplace\"],\"schedule\":{\"startsAt\":\"string\",\"endsAt\":\"string\",\"windows\":[{}],\"timeZone\":\"store\",\"storeTimeZone\":\"string\"},\"stacking\":{\"withAutomatic\":true,\"withLoyalty\":true,\"withOtherCodes\":true,\"priority\":0},\"active\":true}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createautomaticdiscountpreview](https://crossly.net/docs/ref-createautomaticdiscountpreview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
