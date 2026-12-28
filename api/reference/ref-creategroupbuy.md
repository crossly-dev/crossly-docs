<!-- Synced from https://crossly.net/docs/ref-creategroupbuy.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Run a group buy on a listing with stock: price tiers by committed quantity, a goal and minimum to proceed, a per-buyer max, a deadline, authorize-now or pay-now-refund-the-difference, a goal-miss policy (cancel, proceed, extend once), visibility, placement and share copy. The original body (tiers by buyer count, minBuyers, days) is still accepted.

> Read this page on crossly.net: **[crossly.net/docs/ref-creategroupbuy](https://crossly.net/docs/ref-creategroupbuy)**, the always-current version.

## Run a group buy on a listing with stock: price tiers by committed quantity, a goal and minimum to proceed, a per-buyer max, a deadline, authorize-now or pay-now-refund-the-difference, a goal-miss policy (cancel, proceed, extend once), visibility, placement and share copy. The original body (tiers by buyer count, minBuyers, days) is still accepted.

**`POST https://crossly.net/api/v1/group-buys`** — Run a group buy on a listing with stock: price tiers by committed quantity, a goal and minimum to proceed, a per-buyer max, a deadline, authorize-now or pay-now-refund-the-difference, a goal-miss policy (cancel, proceed, extend once), visibility, placement and share copy. The original body (tiers by buyer count, minBuyers, days) is still accepted.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `listingSlug` | string | yes |  |
| `tiers` | MinQtyPriceCents[] | yes |  |
| `tiers.minQty` | number | yes |  |
| `tiers.priceCents` | number | yes |  |
| `title` | string | no |  |
| `description` | string | no |  |
| `goalQty` | number | no | The headline goal (units). Default: the top tier's quantity. |
| `minQtyToProceed` | number | no | Fewer units committed than this at the deadline → the goal-miss policy runs. |
| `perBuyerMax` | number | no |  |
| `endsAt` | string | no | ISO deadline; or `days` from now. |
| `days` | number | no |  |
| `paymentMode` | string | no | One of: `authorize` \| `pay_refund`. |
| `goalMiss` | string | no | One of: `cancel` \| `proceed` \| `extend_once`. |
| `extendDays` | number | no | Days added once by `extend_once`. |
| `visibility` | string | no | One of: `link` \| `public` \| `loyalty_tier` \| `followers`. |
| `visibilityTierId` | string | no |  |
| `placement` | object | no |  |
| `placement.storefront` | boolean | no |  |
| `placement.site` | boolean | no |  |
| `placement.marketplace` | boolean | no |  |
| `placement.pinned` | boolean | no |  |
| `shareCopy` | string | no |  |
| `shareImageUrl` | string | no |  |

```json
{
  "listingSlug": "string",
  "tiers": [
    {
      "minQty": 0,
      "priceCents": 0
    }
  ],
  "title": "string",
  "description": "string",
  "goalQty": 0,
  "minQtyToProceed": 0,
  "perBuyerMax": 0,
  "endsAt": "string",
  "days": 0,
  "paymentMode": "authorize",
  "goalMiss": "cancel",
  "extendDays": 0,
  "visibility": "link",
  "visibilityTierId": "string",
  "placement": {
    "storefront": true,
    "site": true,
    "marketplace": true,
    "pinned": true
  },
  "shareCopy": "string",
  "shareImageUrl": "string"
}
```

### Responses

**200** — OK

Fields: as for `200` of `DELETE /v1/world/hall/loans/{id}`.

```json
{
  "data": {
    "id": "string"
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
curl -X POST "https://crossly.net/api/v1/group-buys" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"listingSlug":"string","tiers":[{"minQty":0,"priceCents":0}],"title":"string","description":"string","goalQty":0,"minQtyToProceed":0,"perBuyerMax":0,"endsAt":"string","days":0,"paymentMode":"authorize","goalMiss":"cancel","extendDays":0,"visibility":"link","visibilityTierId":"string","placement":{"storefront":true,"site":true,"marketplace":true,"pinned":true},"shareCopy":"string","shareImageUrl":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/group-buys', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"listingSlug":"string","tiers":[{"minQty":0,"priceCents":0}],"title":"string","description":"string","goalQty":0,"minQtyToProceed":0,"perBuyerMax":0,"endsAt":"string","days":0,"paymentMode":"authorize","goalMiss":"cancel","extendDays":0,"visibility":"link","visibilityTierId":"string","placement":{"storefront":true,"site":true,"marketplace":true,"pinned":true},"shareCopy":"string","shareImageUrl":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/group-buys",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"listingSlug": "string", "tiers": [{"minQty": 0, "priceCents": 0}], "title": "string", "description": "string", "goalQty": 0, "minQtyToProceed": 0, "perBuyerMax": 0, "endsAt": "string", "days": 0, "paymentMode": "authorize", "goalMiss": "cancel", "extendDays": 0, "visibility": "link", "visibilityTierId": "string", "placement": {"storefront": True, "site": True, "marketplace": True, "pinned": True}, "shareCopy": "string", "shareImageUrl": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/group-buys", strings.NewReader(`{"listingSlug":"string","tiers":[{"minQty":0,"priceCents":0}],"title":"string","description":"string","goalQty":0,"minQtyToProceed":0,"perBuyerMax":0,"endsAt":"string","days":0,"paymentMode":"authorize","goalMiss":"cancel","extendDays":0,"visibility":"link","visibilityTierId":"string","placement":{"storefront":true,"site":true,"marketplace":true,"pinned":true},"shareCopy":"string","shareImageUrl":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/group-buys');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"listingSlug":"string","tiers":[{"minQty":0,"priceCents":0}],"title":"string","description":"string","goalQty":0,"minQtyToProceed":0,"perBuyerMax":0,"endsAt":"string","days":0,"paymentMode":"authorize","goalMiss":"cancel","extendDays":0,"visibility":"link","visibilityTierId":"string","placement":{"storefront":true,"site":true,"marketplace":true,"pinned":true},"shareCopy":"string","shareImageUrl":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/group-buys')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"listingSlug":"string","tiers":[{"minQty":0,"priceCents":0}],"title":"string","description":"string","goalQty":0,"minQtyToProceed":0,"perBuyerMax":0,"endsAt":"string","days":0,"paymentMode":"authorize","goalMiss":"cancel","extendDays":0,"visibility":"link","visibilityTierId":"string","placement":{"storefront":true,"site":true,"marketplace":true,"pinned":true},"shareCopy":"string","shareImageUrl":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/group-buys"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"listingSlug\":\"string\",\"tiers\":[{\"minQty\":0,\"priceCents\":0}],\"title\":\"string\",\"description\":\"string\",\"goalQty\":0,\"minQtyToProceed\":0,\"perBuyerMax\":0,\"endsAt\":\"string\",\"days\":0,\"paymentMode\":\"authorize\",\"goalMiss\":\"cancel\",\"extendDays\":0,\"visibility\":\"link\",\"visibilityTierId\":\"string\",\"placement\":{\"storefront\":true,\"site\":true,\"marketplace\":true,\"pinned\":true},\"shareCopy\":\"string\",\"shareImageUrl\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-creategroupbuy](https://crossly.net/docs/ref-creategroupbuy). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
