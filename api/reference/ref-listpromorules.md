<!-- Synced from https://crossly.net/docs/ref-listpromorules.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your store promo rules: tiered bundles, buy one get one, free gifts, spend thresholds and free shipping over a threshold, with conditions, reward, schedule, priority and stacking.

> Read this page on crossly.net: **[crossly.net/docs/ref-listpromorules](https://crossly.net/docs/ref-listpromorules)**, the always-current version.

## Your store promo rules: tiered bundles, buy one get one, free gifts, spend thresholds and free shipping over a threshold, with conditions, reward, schedule, priority and stacking.

**`GET https://crossly.net/api/v1/promo-rules`** — Your store promo rules: tiered bundles, buy one get one, free gifts, spend thresholds and free shipping over a threshold, with conditions, reward, schedule, priority and stacking.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `archived` | query | boolean | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListPromoRulesItem[] | yes | The rows. |
| `data.storefrontId` | string | no |  |
| `data.source` | string | no | 'store_bundle_discount' for the rule that mirrors the store's bundle % (see the module note), else null. |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.kind` | string | yes | One of: `tiered_bundle` \| `bogo` \| `free_gift` \| `spend_threshold` \| `free_shipping_threshold`. |
| `data.conditions` | object | yes |  |
| `data.conditions.minItems` | number | yes | Units of eligible items the cart must hold (quantities, not rows). 0 = no item minimum. |
| `data.conditions.minSubtotalCents` | number | yes | Eligible subtotal (after the seller's own earlier promos) the cart must reach. 0 = no minimum. |
| `data.conditions.eligible` | object | yes |  |
| `data.reward` | object | yes |  |
| `data.reward.pctBps` | number | no | % off, basis points (1000 = 10%). bogo: how much of each free unit comes off (default 10000 = free). |
| `data.reward.amountCents` | number | no | A fixed amount off the eligible items, in cents (tiered_bundle, spend_threshold). |
| `data.reward.freeListingId` | string | no | free_gift: the platform listing given free once the conditions are met (one unit of it, when in the cart). |
| `data.reward.cheapestFreeQty` | number | no | bogo: free units per qualifying group (buy `minItems - cheapestFreeQty`, get the cheapest `cheapestFreeQty`). |
| `data.reward.shippingFree` | boolean | no | free_shipping_threshold: the store's postage comes off. |
| `data.reward.tiers` | ListPromoRulesItemRewardTiers[] | no | tiered_bundle: more off as the bundle grows; the highest tier reached wins. Overrides pctBps. |
| `data.startsAt` | string | no |  |
| `data.endsAt` | string | no |  |
| `data.stackable` | boolean | yes |  |
| `data.priority` | number | yes |  |
| `data.status` | string | yes | One of: `active` \| `paused` \| `archived`. |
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
      "storefrontId": "string",
      "source": "string",
      "createdAt": "string",
      "updatedAt": "string",
      "id": "string",
      "name": "string",
      "kind": "tiered_bundle",
      "conditions": {
        "minItems": 0,
        "minSubtotalCents": 0,
        "eligible": {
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
        }
      },
      "reward": {
        "pctBps": 0,
        "amountCents": 0,
        "freeListingId": "string",
        "cheapestFreeQty": 0,
        "shippingFree": true,
        "tiers": [
          {
            "minItems": 0,
            "pctBps": 0
          }
        ]
      },
      "startsAt": "string",
      "endsAt": "string",
      "stackable": true,
      "priority": 0,
      "status": "active"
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
curl -X GET "https://crossly.net/api/v1/promo-rules" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/promo-rules', {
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
    "https://crossly.net/api/v1/promo-rules",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/promo-rules", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/promo-rules');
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

uri = URI('https://crossly.net/api/v1/promo-rules')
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
    .uri(URI.create("https://crossly.net/api/v1/promo-rules"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listpromorules](https://crossly.net/docs/ref-listpromorules). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
