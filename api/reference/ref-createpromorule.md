<!-- Synced from https://crossly.net/docs/ref-createpromorule.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a store promo rule.

> Read this page on crossly.net: **[crossly.net/docs/ref-createpromorule](https://crossly.net/docs/ref-createpromorule)**, the always-current version.

## Create a store promo rule.

**`POST https://crossly.net/api/v1/promo-rules`** — Create a store promo rule.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `kind` | string | yes | One of: `tiered_bundle` \| `bogo` \| `free_gift` \| `spend_threshold` \| `free_shipping_threshold`. |
| `reward` | object | yes |  |
| `reward.pctBps` | number | no | % off, basis points (1000 = 10%). bogo: how much of each free unit comes off (default 10000 = free). |
| `reward.amountCents` | number | no | A fixed amount off the eligible items, in cents (tiered_bundle, spend_threshold). |
| `reward.freeListingId` | string | no | free_gift: the platform listing given free once the conditions are met (one unit of it, when in the cart). |
| `reward.cheapestFreeQty` | number | no | bogo: free units per qualifying group (buy `minItems - cheapestFreeQty`, get the cheapest `cheapestFreeQty`). |
| `reward.shippingFree` | boolean | no | free_shipping_threshold: the store's postage comes off. |
| `reward.tiers` | ListPromoRulesItemRewardTiers[] | no | tiered_bundle: more off as the bundle grows; the highest tier reached wins. Overrides pctBps. |
| `reward.tiers.minItems` | number | yes |  |
| `reward.tiers.pctBps` | number | yes |  |
| `conditions` | object | no |  |
| `conditions.minItems` | number | no | Units of eligible items the cart must hold (quantities, not rows). 0 = no item minimum. |
| `conditions.minSubtotalCents` | number | no | Eligible subtotal (after the seller's own earlier promos) the cart must reach. 0 = no minimum. |
| `conditions.eligible` | object | no |  |
| `conditions.eligible.mode` | string | no | One of: `all` \| `selection`. |
| `conditions.eligible.listingIds` | string[] | no |  |
| `conditions.eligible.categories` | string[] | no |  |
| `conditions.eligible.tags` | string[] | no |  |
| `conditions.eligible.brands` | string[] | no |  |
| `conditions.eligible.conditions` | string[] | no |  |
| `conditions.eligible.collectionIds` | string[] | no |  |
| `conditions.eligible.catalogIds` | string[] | no |  |
| `conditions.eligible.priceMinCents` | number | no |  |
| `conditions.eligible.priceMaxCents` | number | no |  |
| `startsAt` | string | no |  |
| `endsAt` | string | no |  |
| `stackable` | boolean | no | Combines with the store's other stackable rules and with discount codes. |
| `priority` | number | no | Lower runs first among stackable rules, and wins a tie between non-stackable ones (0..100). |
| `status` | string | no | One of: `active` \| `paused` \| `archived`. |

```json
{
  "name": "string",
  "kind": "tiered_bundle",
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
  "startsAt": "string",
  "endsAt": "string",
  "stackable": true,
  "priority": 0,
  "status": "active"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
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

```json
{
  "data": {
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
curl -X POST "https://crossly.net/api/v1/promo-rules" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","kind":"tiered_bundle","reward":{"pctBps":0,"amountCents":0,"freeListingId":"string","cheapestFreeQty":0,"shippingFree":true,"tiers":[{"minItems":0,"pctBps":0}]},"conditions":{"minItems":0,"minSubtotalCents":0,"eligible":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0}},"startsAt":"string","endsAt":"string","stackable":true,"priority":0,"status":"active"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/promo-rules', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","kind":"tiered_bundle","reward":{"pctBps":0,"amountCents":0,"freeListingId":"string","cheapestFreeQty":0,"shippingFree":true,"tiers":[{"minItems":0,"pctBps":0}]},"conditions":{"minItems":0,"minSubtotalCents":0,"eligible":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0}},"startsAt":"string","endsAt":"string","stackable":true,"priority":0,"status":"active"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/promo-rules",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "kind": "tiered_bundle", "reward": {"pctBps": 0, "amountCents": 0, "freeListingId": "string", "cheapestFreeQty": 0, "shippingFree": True, "tiers": [{"minItems": 0, "pctBps": 0}]}, "conditions": {"minItems": 0, "minSubtotalCents": 0, "eligible": {"mode": "all", "listingIds": ["string"], "categories": ["string"], "tags": ["string"], "brands": ["string"], "conditions": ["string"], "collectionIds": ["string"], "catalogIds": ["string"], "priceMinCents": 0, "priceMaxCents": 0}}, "startsAt": "string", "endsAt": "string", "stackable": True, "priority": 0, "status": "active"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/promo-rules", strings.NewReader(`{"name":"string","kind":"tiered_bundle","reward":{"pctBps":0,"amountCents":0,"freeListingId":"string","cheapestFreeQty":0,"shippingFree":true,"tiers":[{"minItems":0,"pctBps":0}]},"conditions":{"minItems":0,"minSubtotalCents":0,"eligible":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0}},"startsAt":"string","endsAt":"string","stackable":true,"priority":0,"status":"active"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/promo-rules');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","kind":"tiered_bundle","reward":{"pctBps":0,"amountCents":0,"freeListingId":"string","cheapestFreeQty":0,"shippingFree":true,"tiers":[{"minItems":0,"pctBps":0}]},"conditions":{"minItems":0,"minSubtotalCents":0,"eligible":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0}},"startsAt":"string","endsAt":"string","stackable":true,"priority":0,"status":"active"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/promo-rules')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","kind":"tiered_bundle","reward":{"pctBps":0,"amountCents":0,"freeListingId":"string","cheapestFreeQty":0,"shippingFree":true,"tiers":[{"minItems":0,"pctBps":0}]},"conditions":{"minItems":0,"minSubtotalCents":0,"eligible":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0}},"startsAt":"string","endsAt":"string","stackable":true,"priority":0,"status":"active"}'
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
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"kind\":\"tiered_bundle\",\"reward\":{\"pctBps\":0,\"amountCents\":0,\"freeListingId\":\"string\",\"cheapestFreeQty\":0,\"shippingFree\":true,\"tiers\":[{\"minItems\":0,\"pctBps\":0}]},\"conditions\":{\"minItems\":0,\"minSubtotalCents\":0,\"eligible\":{\"mode\":\"all\",\"listingIds\":[\"string\"],\"categories\":[\"string\"],\"tags\":[\"string\"],\"brands\":[\"string\"],\"conditions\":[\"string\"],\"collectionIds\":[\"string\"],\"catalogIds\":[\"string\"],\"priceMinCents\":0,\"priceMaxCents\":0}},\"startsAt\":\"string\",\"endsAt\":\"string\",\"stackable\":true,\"priority\":0,\"status\":\"active\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createpromorule](https://crossly.net/docs/ref-createpromorule). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
