<!-- Synced from https://crossly.net/docs/ref-updategroupbuy.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Edit a group buy. Copy, visibility, placement and the per-buyer max change any time; tiers, goal, minimum, payment mode and goal-miss policy only before anyone commits.

> Read this page on crossly.net: **[crossly.net/docs/ref-updategroupbuy](https://crossly.net/docs/ref-updategroupbuy)**, the always-current version.

## Edit a group buy. Copy, visibility, placement and the per-buyer max change any time; tiers, goal, minimum, payment mode and goal-miss policy only before anyone commits.

**`PATCH https://crossly.net/api/v1/group-buys/{id}`** — Edit a group buy. Copy, visibility, placement and the per-buyer max change any time; tiers, goal, minimum, payment mode and goal-miss policy only before anyone commits.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | string | no |  |
| `description` | string | no |  |
| `tiers` | MinQtyPriceCents[] | no |  |
| `tiers.minQty` | number | yes |  |
| `tiers.priceCents` | number | yes |  |
| `goalQty` | number | no |  |
| `minQtyToProceed` | number | no |  |
| `perBuyerMax` | number | no |  |
| `paymentMode` | string | no | One of: `authorize` \| `pay_refund`. |
| `goalMiss` | string | no | One of: `cancel` \| `proceed` \| `extend_once`. |
| `extendDays` | number | no |  |
| `visibility` | string | no | One of: `link` \| `public` \| `loyalty_tier` \| `followers`. |
| `visibilityTierId` | string | no |  |
| `placement` | object | no |  |
| `placement.storefront` | boolean | yes |  |
| `placement.site` | boolean | yes |  |
| `placement.marketplace` | boolean | yes |  |
| `placement.pinned` | boolean | yes |  |
| `shareCopy` | string | no |  |
| `shareImageUrl` | string | no |  |

```json
{
  "title": "string",
  "description": "string",
  "tiers": [
    {
      "minQty": 0,
      "priceCents": 0
    }
  ],
  "goalQty": 0,
  "minQtyToProceed": 0,
  "perBuyerMax": 0,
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

Fields: as for `200` of `DELETE /v1/variation-groups/{id}`.

```json
{
  "data": {
    "ok": true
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
curl -X PATCH "https://crossly.net/api/v1/group-buys/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"title":"string","description":"string","tiers":[{"minQty":0,"priceCents":0}],"goalQty":0,"minQtyToProceed":0,"perBuyerMax":0,"paymentMode":"authorize","goalMiss":"cancel","extendDays":0,"visibility":"link","visibilityTierId":"string","placement":{"storefront":true,"site":true,"marketplace":true,"pinned":true},"shareCopy":"string","shareImageUrl":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/group-buys/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"title":"string","description":"string","tiers":[{"minQty":0,"priceCents":0}],"goalQty":0,"minQtyToProceed":0,"perBuyerMax":0,"paymentMode":"authorize","goalMiss":"cancel","extendDays":0,"visibility":"link","visibilityTierId":"string","placement":{"storefront":true,"site":true,"marketplace":true,"pinned":true},"shareCopy":"string","shareImageUrl":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/group-buys/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"title": "string", "description": "string", "tiers": [{"minQty": 0, "priceCents": 0}], "goalQty": 0, "minQtyToProceed": 0, "perBuyerMax": 0, "paymentMode": "authorize", "goalMiss": "cancel", "extendDays": 0, "visibility": "link", "visibilityTierId": "string", "placement": {"storefront": True, "site": True, "marketplace": True, "pinned": True}, "shareCopy": "string", "shareImageUrl": "string"},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/group-buys/{id}", strings.NewReader(`{"title":"string","description":"string","tiers":[{"minQty":0,"priceCents":0}],"goalQty":0,"minQtyToProceed":0,"perBuyerMax":0,"paymentMode":"authorize","goalMiss":"cancel","extendDays":0,"visibility":"link","visibilityTierId":"string","placement":{"storefront":true,"site":true,"marketplace":true,"pinned":true},"shareCopy":"string","shareImageUrl":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/group-buys/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"title":"string","description":"string","tiers":[{"minQty":0,"priceCents":0}],"goalQty":0,"minQtyToProceed":0,"perBuyerMax":0,"paymentMode":"authorize","goalMiss":"cancel","extendDays":0,"visibility":"link","visibilityTierId":"string","placement":{"storefront":true,"site":true,"marketplace":true,"pinned":true},"shareCopy":"string","shareImageUrl":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/group-buys/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"title":"string","description":"string","tiers":[{"minQty":0,"priceCents":0}],"goalQty":0,"minQtyToProceed":0,"perBuyerMax":0,"paymentMode":"authorize","goalMiss":"cancel","extendDays":0,"visibility":"link","visibilityTierId":"string","placement":{"storefront":true,"site":true,"marketplace":true,"pinned":true},"shareCopy":"string","shareImageUrl":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/group-buys/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"title\":\"string\",\"description\":\"string\",\"tiers\":[{\"minQty\":0,\"priceCents\":0}],\"goalQty\":0,\"minQtyToProceed\":0,\"perBuyerMax\":0,\"paymentMode\":\"authorize\",\"goalMiss\":\"cancel\",\"extendDays\":0,\"visibility\":\"link\",\"visibilityTierId\":\"string\",\"placement\":{\"storefront\":true,\"site\":true,\"marketplace\":true,\"pinned\":true},\"shareCopy\":\"string\",\"shareImageUrl\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updategroupbuy](https://crossly.net/docs/ref-updategroupbuy). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
