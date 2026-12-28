<!-- Synced from https://crossly.net/docs/ref-createpromorulepreview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Preview a hypothetical cart of your listings against your promo rules (or one unsaved draft): what each line gets, free shipping, and why each rule did or did not apply.

> Read this page on crossly.net: **[crossly.net/docs/ref-createpromorulepreview](https://crossly.net/docs/ref-createpromorulepreview)**, the always-current version.

## Preview a hypothetical cart of your listings against your promo rules (or one unsaved draft): what each line gets, free shipping, and why each rule did or did not apply.

**`POST https://crossly.net/api/v1/promo-rules/preview`** — Preview a hypothetical cart of your listings against your promo rules (or one unsaved draft): what each line gets, free shipping, and why each rule did or did not apply.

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
| `draft.kind` | string | yes | One of: `tiered_bundle` \| `bogo` \| `free_gift` \| `spend_threshold` \| `free_shipping_threshold`. |
| `draft.reward` | object | yes |  |
| `draft.reward.pctBps` | number | no | % off, basis points (1000 = 10%). bogo: how much of each free unit comes off (default 10000 = free). |
| `draft.reward.amountCents` | number | no | A fixed amount off the eligible items, in cents (tiered_bundle, spend_threshold). |
| `draft.reward.freeListingId` | string | no | free_gift: the platform listing given free once the conditions are met (one unit of it, when in the cart). |
| `draft.reward.cheapestFreeQty` | number | no | bogo: free units per qualifying group (buy `minItems - cheapestFreeQty`, get the cheapest `cheapestFreeQty`). |
| `draft.reward.shippingFree` | boolean | no | free_shipping_threshold: the store's postage comes off. |
| `draft.reward.tiers` | object[] | no | tiered_bundle: more off as the bundle grows; the highest tier reached wins. Overrides pctBps. |
| `draft.conditions` | object | no |  |
| `draft.conditions.minItems` | number | no | Units of eligible items the cart must hold (quantities, not rows). 0 = no item minimum. |
| `draft.conditions.minSubtotalCents` | number | no | Eligible subtotal (after the seller's own earlier promos) the cart must reach. 0 = no minimum. |
| `draft.conditions.eligible` | object | no |  |
| `draft.startsAt` | string | no |  |
| `draft.endsAt` | string | no |  |
| `draft.stackable` | boolean | no | Combines with the store's other stackable rules and with discount codes. |
| `draft.priority` | number | no | Lower runs first among stackable rules, and wins a tie between non-stackable ones (0..100). |
| `draft.status` | string | no | One of: `active` \| `paused` \| `archived`. |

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
    "kind": "tiered_bundle",
    "reward": {
      "pctBps": 0,
      "amountCents": 0,
      "freeListingId": "string",
      "cheapestFreeQty": 0,
      "shippingFree": true,
      "tiers": [
        {}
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
| `data.freeShipping` | boolean | yes |  |
| `data.lines` | CreatePromoRulePreviewResponseDataLines[] | yes |  |
| `data.lines.platformListingId` | string | yes |  |
| `data.lines.title` | string | yes |  |
| `data.lines.quantity` | number | yes |  |
| `data.lines.unitPriceCents` | number | yes |  |
| `data.lines.discountCents` | number | yes |  |
| `data.applied` | CreatePromoRulePreviewResponseDataApplied[] | yes |  |
| `data.applied.ruleId` | string | yes |  |
| `data.applied.name` | string | yes |  |
| `data.applied.kind` | string | yes | One of: `tiered_bundle` \| `bogo` \| `free_gift` \| `spend_threshold` \| `free_shipping_threshold`. |
| `data.applied.cents` | number | yes | Cents the rule gives (0 for free shipping and for a rule that did not apply). |
| `data.applied.text` | string | yes | A sentence a buyer or seller can read: what it gave, or what is missing. |
| `data.applied.short` | object | no | When it did not apply: how far the cart is from it. |
| `data.missed` | CreatePromoRulePreviewResponseDataApplied[] | yes |  |
| `data.missed.ruleId` | string | yes |  |
| `data.missed.name` | string | yes |  |
| `data.missed.kind` | string | yes | One of: `tiered_bundle` \| `bogo` \| `free_gift` \| `spend_threshold` \| `free_shipping_threshold`. |
| `data.missed.cents` | number | yes | Cents the rule gives (0 for free shipping and for a rule that did not apply). |
| `data.missed.text` | string | yes | A sentence a buyer or seller can read: what it gave, or what is missing. |
| `data.missed.short` | object | no | When it did not apply: how far the cart is from it. |

```json
{
  "data": {
    "subtotalCents": 0,
    "discountCents": 0,
    "totalCents": 0,
    "freeShipping": true,
    "lines": [
      {
        "platformListingId": "string",
        "title": "string",
        "quantity": 0,
        "unitPriceCents": 0,
        "discountCents": 0
      }
    ],
    "applied": [
      {
        "ruleId": "string",
        "name": "string",
        "kind": "tiered_bundle",
        "cents": 0,
        "text": "string",
        "short": {
          "items": 0,
          "cents": 0
        }
      }
    ],
    "missed": [
      {
        "ruleId": "string",
        "name": "string",
        "kind": "tiered_bundle",
        "cents": 0,
        "text": "string",
        "short": {
          "items": 0,
          "cents": 0
        }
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
curl -X POST "https://crossly.net/api/v1/promo-rules/preview" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"cart":[{"platformListingId":"string","quantity":0,"unitPriceCents":0}],"draft":{"name":"string","kind":"tiered_bundle","reward":{"pctBps":0,"amountCents":0,"freeListingId":"string","cheapestFreeQty":0,"shippingFree":true,"tiers":[{}]},"conditions":{"minItems":0,"minSubtotalCents":0,"eligible":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0}},"startsAt":"string","endsAt":"string","stackable":true,"priority":0,"status":"active"}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/promo-rules/preview', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"cart":[{"platformListingId":"string","quantity":0,"unitPriceCents":0}],"draft":{"name":"string","kind":"tiered_bundle","reward":{"pctBps":0,"amountCents":0,"freeListingId":"string","cheapestFreeQty":0,"shippingFree":true,"tiers":[{}]},"conditions":{"minItems":0,"minSubtotalCents":0,"eligible":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0}},"startsAt":"string","endsAt":"string","stackable":true,"priority":0,"status":"active"}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/promo-rules/preview",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"cart": [{"platformListingId": "string", "quantity": 0, "unitPriceCents": 0}], "draft": {"name": "string", "kind": "tiered_bundle", "reward": {"pctBps": 0, "amountCents": 0, "freeListingId": "string", "cheapestFreeQty": 0, "shippingFree": True, "tiers": [{}]}, "conditions": {"minItems": 0, "minSubtotalCents": 0, "eligible": {"mode": "all", "listingIds": ["string"], "categories": ["string"], "tags": ["string"], "brands": ["string"], "conditions": ["string"], "collectionIds": ["string"], "catalogIds": ["string"], "priceMinCents": 0, "priceMaxCents": 0}}, "startsAt": "string", "endsAt": "string", "stackable": True, "priority": 0, "status": "active"}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/promo-rules/preview", strings.NewReader(`{"cart":[{"platformListingId":"string","quantity":0,"unitPriceCents":0}],"draft":{"name":"string","kind":"tiered_bundle","reward":{"pctBps":0,"amountCents":0,"freeListingId":"string","cheapestFreeQty":0,"shippingFree":true,"tiers":[{}]},"conditions":{"minItems":0,"minSubtotalCents":0,"eligible":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0}},"startsAt":"string","endsAt":"string","stackable":true,"priority":0,"status":"active"}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/promo-rules/preview');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"cart":[{"platformListingId":"string","quantity":0,"unitPriceCents":0}],"draft":{"name":"string","kind":"tiered_bundle","reward":{"pctBps":0,"amountCents":0,"freeListingId":"string","cheapestFreeQty":0,"shippingFree":true,"tiers":[{}]},"conditions":{"minItems":0,"minSubtotalCents":0,"eligible":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0}},"startsAt":"string","endsAt":"string","stackable":true,"priority":0,"status":"active"}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/promo-rules/preview')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"cart":[{"platformListingId":"string","quantity":0,"unitPriceCents":0}],"draft":{"name":"string","kind":"tiered_bundle","reward":{"pctBps":0,"amountCents":0,"freeListingId":"string","cheapestFreeQty":0,"shippingFree":true,"tiers":[{}]},"conditions":{"minItems":0,"minSubtotalCents":0,"eligible":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0}},"startsAt":"string","endsAt":"string","stackable":true,"priority":0,"status":"active"}}'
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
    .uri(URI.create("https://crossly.net/api/v1/promo-rules/preview"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"cart\":[{\"platformListingId\":\"string\",\"quantity\":0,\"unitPriceCents\":0}],\"draft\":{\"name\":\"string\",\"kind\":\"tiered_bundle\",\"reward\":{\"pctBps\":0,\"amountCents\":0,\"freeListingId\":\"string\",\"cheapestFreeQty\":0,\"shippingFree\":true,\"tiers\":[{}]},\"conditions\":{\"minItems\":0,\"minSubtotalCents\":0,\"eligible\":{\"mode\":\"all\",\"listingIds\":[\"string\"],\"categories\":[\"string\"],\"tags\":[\"string\"],\"brands\":[\"string\"],\"conditions\":[\"string\"],\"collectionIds\":[\"string\"],\"catalogIds\":[\"string\"],\"priceMinCents\":0,\"priceMaxCents\":0}},\"startsAt\":\"string\",\"endsAt\":\"string\",\"stackable\":true,\"priority\":0,\"status\":\"active\"}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createpromorulepreview](https://crossly.net/docs/ref-createpromorulepreview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
