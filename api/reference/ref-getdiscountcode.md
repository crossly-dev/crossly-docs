<!-- Synced from https://crossly.net/docs/ref-getdiscountcode.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One discount code with its rules and usage.

> Read this page on crossly.net: **[crossly.net/docs/ref-getdiscountcode](https://crossly.net/docs/ref-getdiscountcode)**, the always-current version.

## One discount code with its rules and usage.

**`GET https://crossly.net/api/v1/discount-codes/{id}`** — One discount code with its rules and usage.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.code` | string | yes |  |
| `data.name` | string | no |  |
| `data.kind` | string | yes | One of: `fixed` \| `percent` \| `free_shipping` \| `bxgy` \| `spend_tiers` \| `fixed_price_set`. |
| `data.status` | string | yes | One of: `active` \| `expired` \| `paused` \| `archived` \| `scheduled` \| `exhausted`. |
| `data.rules` | object | yes |  |
| `data.rules.value` | object | yes |  |
| `data.rules.bxgy` | object | no |  |
| `data.rules.spendTiers` | CreateDiscountCodeRequestRulesSpendTiers[] | yes |  |
| `data.rules.fixedPriceSet` | object | no |  |
| `data.rules.requirements` | object | yes |  |
| `data.rules.appliesTo` | object | yes |  |
| `data.rules.exclusions` | object | yes |  |
| `data.rules.limits` | object | yes |  |
| `data.rules.schedule` | object | yes |  |
| `data.rules.stacking` | object | yes |  |
| `data.rules.delivery` | string | yes | One of: `code` \| `auto_apply` \| `unique_bulk`. |
| `data.rules.channels` | ListDiscountCodesItemRulesChannelsItem[] | yes |  |
| `data.rules.display` | object | yes |  |
| `data.usage` | object | yes |  |
| `data.usage.usesTotal` | number | yes |  |
| `data.usage.givenCents` | number | yes |  |
| `data.usage.buyers` | number | yes |  |
| `data.generatedCount` | number | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.discountType` | string | yes | One of: `fixed` \| `percent`. |
| `data.percentOffBps` | number | no |  |
| `data.fixedOffCents` | number | no |  |
| `data.minOrderCents` | number | yes |  |
| `data.redemptionCount` | number | yes |  |
| `data.maxRedemptions` | number | no |  |
| `data.expiresAt` | string | no |  |
| `data.active` | boolean | yes |  |

```json
{
  "data": {
    "id": "string",
    "code": "string",
    "name": "string",
    "kind": "fixed",
    "status": "active",
    "rules": {
      "value": {
        "percentBps": 0,
        "amountCents": 0,
        "maxDiscountCents": 0,
        "rounding": "none"
      },
      "bxgy": {
        "buyQty": 0,
        "getQty": 0,
        "target": "same",
        "getListingIds": [
          "string"
        ],
        "reward": "free",
        "rewardBps": 0,
        "maxApplications": 0
      },
      "spendTiers": [
        {
          "minSubtotalCents": 0,
          "offCents": 0
        }
      ],
      "fixedPriceSet": {
        "qty": 0,
        "priceCents": 0
      },
      "requirements": {
        "minSubtotalCents": 0,
        "minItemCount": 0,
        "firstOrderOnly": true,
        "returningOnly": true,
        "mustFollowStore": true,
        "loyaltyTierMinId": "string",
        "verifiedTradeBuyer": true,
        "channel": "retail",
        "segmentId": "string"
      },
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
      "limits": {
        "totalUses": 0,
        "usesPerBuyer": 0,
        "usesPerDay": 0,
        "budgetCents": 0,
        "onePerOrder": true,
        "regions": {
          "allowCountries": [
            "string"
          ],
          "blockCountries": [
            "string"
          ],
          "allowStates": [
            "string"
          ],
          "blockStates": [
            "string"
          ],
          "allowPostalPrefixes": [
            "string"
          ],
          "blockPostalPrefixes": [
            "string"
          ],
          "caps": [
            {}
          ]
        }
      },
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
      "delivery": "code",
      "channels": [
        "marketplace"
      ],
      "display": {
        "badge": true,
        "banner": true,
        "bannerText": "string",
        "hidden": true
      }
    },
    "usage": {
      "usesTotal": 0,
      "givenCents": 0,
      "buyers": 0
    },
    "generatedCount": 0,
    "createdAt": "string",
    "updatedAt": "string",
    "discountType": "fixed",
    "percentOffBps": 0,
    "fixedOffCents": 0,
    "minOrderCents": 0,
    "redemptionCount": 0,
    "maxRedemptions": 0,
    "expiresAt": "string",
    "active": true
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
curl -X GET "https://crossly.net/api/v1/discount-codes/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/discount-codes/{id}', {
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
    "https://crossly.net/api/v1/discount-codes/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/discount-codes/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/discount-codes/{id}');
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

uri = URI('https://crossly.net/api/v1/discount-codes/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/discount-codes/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getdiscountcode](https://crossly.net/docs/ref-getdiscountcode). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
