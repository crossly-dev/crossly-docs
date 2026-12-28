<!-- Synced from https://crossly.net/docs/ref-updatediscountcode.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Update a discount code. The code itself can be renamed only until it is first used.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatediscountcode](https://crossly.net/docs/ref-updatediscountcode)**, the always-current version.

## Update a discount code. The code itself can be renamed only until it is first used.

**`PATCH https://crossly.net/api/v1/discount-codes/{id}`** — Update a discount code. The code itself can be renamed only until it is first used.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `code` | string | no |  |
| `name` | string | no |  |
| `kind` | string | no | One of: `fixed` \| `percent` \| `free_shipping` \| `bxgy` \| `spend_tiers` \| `fixed_price_set`. |
| `rules` | object | no |  |
| `rules.value` | object | no |  |
| `rules.value.percentBps` | number | no |  |
| `rules.value.amountCents` | number | no |  |
| `rules.value.maxDiscountCents` | number | no | The most one order can get off, whatever the % says. |
| `rules.value.rounding` | string | no | One of: `none` \| `down_dollar` \| `nearest_dollar`. |
| `rules.bxgy` | object | no |  |
| `rules.bxgy.buyQty` | number | yes |  |
| `rules.bxgy.getQty` | number | yes |  |
| `rules.bxgy.target` | string | no | `same`: the Y items come from the same eligible set; `chosen`: only the listings in getListingIds. One of: `same` \| `chosen`. |
| `rules.bxgy.getListingIds` | string[] | no |  |
| `rules.bxgy.reward` | string | no | One of: `free` \| `percent`. |
| `rules.bxgy.rewardBps` | number | no |  |
| `rules.bxgy.maxApplications` | number | no | How many times one order can use it (null = as often as the cart allows). |
| `rules.spendTiers` | CreateDiscountCodeRequestRulesSpendTiers[] | no |  |
| `rules.spendTiers.minSubtotalCents` | number | yes |  |
| `rules.spendTiers.offCents` | number | yes |  |
| `rules.fixedPriceSet` | object | no |  |
| `rules.fixedPriceSet.qty` | number | yes |  |
| `rules.fixedPriceSet.priceCents` | number | yes |  |
| `rules.requirements` | object | no |  |
| `rules.requirements.minSubtotalCents` | number | no |  |
| `rules.requirements.minItemCount` | number | no |  |
| `rules.requirements.firstOrderOnly` | boolean | no |  |
| `rules.requirements.returningOnly` | boolean | no |  |
| `rules.requirements.mustFollowStore` | boolean | no |  |
| `rules.requirements.loyaltyTierMinId` | string | no | A loyalty tier id: the buyer's tier must be this one or above. |
| `rules.requirements.verifiedTradeBuyer` | boolean | no |  |
| `rules.requirements.channel` | string | no | One of: `retail` \| `any` \| `wholesale`. |
| `rules.requirements.segmentId` | string | no | A store segment id (Hub → Marketing → Audiences): only people in that segment may use the code. |
| `rules.appliesTo` | object | no |  |
| `rules.appliesTo.mode` | string | no | One of: `all` \| `selection`. |
| `rules.appliesTo.listingIds` | string[] | no |  |
| `rules.appliesTo.categories` | string[] | no |  |
| `rules.appliesTo.tags` | string[] | no |  |
| `rules.appliesTo.brands` | string[] | no |  |
| `rules.appliesTo.conditions` | string[] | no |  |
| `rules.appliesTo.collectionIds` | string[] | no |  |
| `rules.appliesTo.catalogIds` | string[] | no |  |
| `rules.appliesTo.priceMinCents` | number | no |  |
| `rules.appliesTo.priceMaxCents` | number | no |  |
| `rules.exclusions` | object | no |  |
| `rules.exclusions.saleItems` | boolean | no |  |
| `rules.exclusions.listingIds` | string[] | no |  |
| `rules.exclusions.tags` | string[] | no |  |
| `rules.limits` | object | no |  |
| `rules.limits.totalUses` | number | no |  |
| `rules.limits.usesPerBuyer` | number | no |  |
| `rules.limits.usesPerDay` | number | no |  |
| `rules.limits.budgetCents` | number | no | Total $ the code may give away, across every order. |
| `rules.limits.onePerOrder` | boolean | no |  |
| `rules.limits.regions` | object | no |  |
| `rules.schedule` | object | no |  |
| `rules.schedule.startsAt` | string | no |  |
| `rules.schedule.endsAt` | string | no |  |
| `rules.schedule.windows` | object[] | no |  |
| `rules.schedule.timeZone` | string | no | Whose clock the windows read. One of: `store` \| `buyer`. |
| `rules.schedule.storeTimeZone` | string | no | The store's IANA zone (the api fills it from the store at save time). |
| `rules.stacking` | object | no |  |
| `rules.stacking.withAutomatic` | boolean | no |  |
| `rules.stacking.withLoyalty` | boolean | no |  |
| `rules.stacking.withOtherCodes` | boolean | no |  |
| `rules.stacking.priority` | number | no | Lower runs first when two discounts compete (0..100). |
| `rules.delivery` | string | no | One of: `code` \| `auto_apply` \| `unique_bulk`. |
| `rules.channels` | CreateDiscountCodeRequestRulesChannelsItem[] | no |  |
| `rules.display` | object | no |  |
| `rules.display.badge` | boolean | no |  |
| `rules.display.banner` | boolean | no |  |
| `rules.display.bannerText` | string | no |  |
| `rules.display.hidden` | boolean | no | Code only: never advertised anywhere. |

```json
{
  "code": "string",
  "name": "string",
  "kind": "fixed",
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
  }
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/discount-codes`.

```json
{
  "data": {
    "status": "string",
    "id": "string",
    "kind": "string",
    "active": true,
    "name": "string",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z",
    "expiresAt": "2024-01-01T00:00:00Z",
    "storefrontId": "string",
    "code": "string",
    "batchId": "string",
    "sellerUserId": "string",
    "startsAt": "2024-01-01T00:00:00Z",
    "discountType": "string",
    "percentOffBps": 0,
    "fixedOffCents": 0,
    "minOrderCents": 0,
    "platformListingIds": [
      "string"
    ],
    "maxRedemptions": 0,
    "redemptionCount": 0,
    "rules": {},
    "givenCents": 0,
    "parentCodeId": "string",
    "autoApply": true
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
curl -X PATCH "https://crossly.net/api/v1/discount-codes/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"code":"string","name":"string","kind":"fixed","rules":{"value":{"percentBps":0,"amountCents":0,"maxDiscountCents":0,"rounding":"none"},"bxgy":{"buyQty":0,"getQty":0,"target":"same","getListingIds":["string"],"reward":"free","rewardBps":0,"maxApplications":0},"spendTiers":[{"minSubtotalCents":0,"offCents":0}],"fixedPriceSet":{"qty":0,"priceCents":0},"requirements":{"minSubtotalCents":0,"minItemCount":0,"firstOrderOnly":true,"returningOnly":true,"mustFollowStore":true,"loyaltyTierMinId":"string","verifiedTradeBuyer":true,"channel":"retail","segmentId":"string"},"appliesTo":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0},"exclusions":{"saleItems":true,"listingIds":["string"],"tags":["string"]},"limits":{"totalUses":0,"usesPerBuyer":0,"usesPerDay":0,"budgetCents":0,"onePerOrder":true,"regions":{"allowCountries":["string"],"blockCountries":["string"],"allowStates":["string"],"blockStates":["string"],"allowPostalPrefixes":["string"],"blockPostalPrefixes":["string"],"caps":[{}]}},"schedule":{"startsAt":"string","endsAt":"string","windows":[{}],"timeZone":"store","storeTimeZone":"string"},"stacking":{"withAutomatic":true,"withLoyalty":true,"withOtherCodes":true,"priority":0},"delivery":"code","channels":["marketplace"],"display":{"badge":true,"banner":true,"bannerText":"string","hidden":true}}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/discount-codes/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"code":"string","name":"string","kind":"fixed","rules":{"value":{"percentBps":0,"amountCents":0,"maxDiscountCents":0,"rounding":"none"},"bxgy":{"buyQty":0,"getQty":0,"target":"same","getListingIds":["string"],"reward":"free","rewardBps":0,"maxApplications":0},"spendTiers":[{"minSubtotalCents":0,"offCents":0}],"fixedPriceSet":{"qty":0,"priceCents":0},"requirements":{"minSubtotalCents":0,"minItemCount":0,"firstOrderOnly":true,"returningOnly":true,"mustFollowStore":true,"loyaltyTierMinId":"string","verifiedTradeBuyer":true,"channel":"retail","segmentId":"string"},"appliesTo":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0},"exclusions":{"saleItems":true,"listingIds":["string"],"tags":["string"]},"limits":{"totalUses":0,"usesPerBuyer":0,"usesPerDay":0,"budgetCents":0,"onePerOrder":true,"regions":{"allowCountries":["string"],"blockCountries":["string"],"allowStates":["string"],"blockStates":["string"],"allowPostalPrefixes":["string"],"blockPostalPrefixes":["string"],"caps":[{}]}},"schedule":{"startsAt":"string","endsAt":"string","windows":[{}],"timeZone":"store","storeTimeZone":"string"},"stacking":{"withAutomatic":true,"withLoyalty":true,"withOtherCodes":true,"priority":0},"delivery":"code","channels":["marketplace"],"display":{"badge":true,"banner":true,"bannerText":"string","hidden":true}}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/discount-codes/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"code": "string", "name": "string", "kind": "fixed", "rules": {"value": {"percentBps": 0, "amountCents": 0, "maxDiscountCents": 0, "rounding": "none"}, "bxgy": {"buyQty": 0, "getQty": 0, "target": "same", "getListingIds": ["string"], "reward": "free", "rewardBps": 0, "maxApplications": 0}, "spendTiers": [{"minSubtotalCents": 0, "offCents": 0}], "fixedPriceSet": {"qty": 0, "priceCents": 0}, "requirements": {"minSubtotalCents": 0, "minItemCount": 0, "firstOrderOnly": True, "returningOnly": True, "mustFollowStore": True, "loyaltyTierMinId": "string", "verifiedTradeBuyer": True, "channel": "retail", "segmentId": "string"}, "appliesTo": {"mode": "all", "listingIds": ["string"], "categories": ["string"], "tags": ["string"], "brands": ["string"], "conditions": ["string"], "collectionIds": ["string"], "catalogIds": ["string"], "priceMinCents": 0, "priceMaxCents": 0}, "exclusions": {"saleItems": True, "listingIds": ["string"], "tags": ["string"]}, "limits": {"totalUses": 0, "usesPerBuyer": 0, "usesPerDay": 0, "budgetCents": 0, "onePerOrder": True, "regions": {"allowCountries": ["string"], "blockCountries": ["string"], "allowStates": ["string"], "blockStates": ["string"], "allowPostalPrefixes": ["string"], "blockPostalPrefixes": ["string"], "caps": [{}]}}, "schedule": {"startsAt": "string", "endsAt": "string", "windows": [{}], "timeZone": "store", "storeTimeZone": "string"}, "stacking": {"withAutomatic": True, "withLoyalty": True, "withOtherCodes": True, "priority": 0}, "delivery": "code", "channels": ["marketplace"], "display": {"badge": True, "banner": True, "bannerText": "string", "hidden": True}}},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/discount-codes/{id}", strings.NewReader(`{"code":"string","name":"string","kind":"fixed","rules":{"value":{"percentBps":0,"amountCents":0,"maxDiscountCents":0,"rounding":"none"},"bxgy":{"buyQty":0,"getQty":0,"target":"same","getListingIds":["string"],"reward":"free","rewardBps":0,"maxApplications":0},"spendTiers":[{"minSubtotalCents":0,"offCents":0}],"fixedPriceSet":{"qty":0,"priceCents":0},"requirements":{"minSubtotalCents":0,"minItemCount":0,"firstOrderOnly":true,"returningOnly":true,"mustFollowStore":true,"loyaltyTierMinId":"string","verifiedTradeBuyer":true,"channel":"retail","segmentId":"string"},"appliesTo":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0},"exclusions":{"saleItems":true,"listingIds":["string"],"tags":["string"]},"limits":{"totalUses":0,"usesPerBuyer":0,"usesPerDay":0,"budgetCents":0,"onePerOrder":true,"regions":{"allowCountries":["string"],"blockCountries":["string"],"allowStates":["string"],"blockStates":["string"],"allowPostalPrefixes":["string"],"blockPostalPrefixes":["string"],"caps":[{}]}},"schedule":{"startsAt":"string","endsAt":"string","windows":[{}],"timeZone":"store","storeTimeZone":"string"},"stacking":{"withAutomatic":true,"withLoyalty":true,"withOtherCodes":true,"priority":0},"delivery":"code","channels":["marketplace"],"display":{"badge":true,"banner":true,"bannerText":"string","hidden":true}}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/discount-codes/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"code":"string","name":"string","kind":"fixed","rules":{"value":{"percentBps":0,"amountCents":0,"maxDiscountCents":0,"rounding":"none"},"bxgy":{"buyQty":0,"getQty":0,"target":"same","getListingIds":["string"],"reward":"free","rewardBps":0,"maxApplications":0},"spendTiers":[{"minSubtotalCents":0,"offCents":0}],"fixedPriceSet":{"qty":0,"priceCents":0},"requirements":{"minSubtotalCents":0,"minItemCount":0,"firstOrderOnly":true,"returningOnly":true,"mustFollowStore":true,"loyaltyTierMinId":"string","verifiedTradeBuyer":true,"channel":"retail","segmentId":"string"},"appliesTo":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0},"exclusions":{"saleItems":true,"listingIds":["string"],"tags":["string"]},"limits":{"totalUses":0,"usesPerBuyer":0,"usesPerDay":0,"budgetCents":0,"onePerOrder":true,"regions":{"allowCountries":["string"],"blockCountries":["string"],"allowStates":["string"],"blockStates":["string"],"allowPostalPrefixes":["string"],"blockPostalPrefixes":["string"],"caps":[{}]}},"schedule":{"startsAt":"string","endsAt":"string","windows":[{}],"timeZone":"store","storeTimeZone":"string"},"stacking":{"withAutomatic":true,"withLoyalty":true,"withOtherCodes":true,"priority":0},"delivery":"code","channels":["marketplace"],"display":{"badge":true,"banner":true,"bannerText":"string","hidden":true}}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/discount-codes/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"code":"string","name":"string","kind":"fixed","rules":{"value":{"percentBps":0,"amountCents":0,"maxDiscountCents":0,"rounding":"none"},"bxgy":{"buyQty":0,"getQty":0,"target":"same","getListingIds":["string"],"reward":"free","rewardBps":0,"maxApplications":0},"spendTiers":[{"minSubtotalCents":0,"offCents":0}],"fixedPriceSet":{"qty":0,"priceCents":0},"requirements":{"minSubtotalCents":0,"minItemCount":0,"firstOrderOnly":true,"returningOnly":true,"mustFollowStore":true,"loyaltyTierMinId":"string","verifiedTradeBuyer":true,"channel":"retail","segmentId":"string"},"appliesTo":{"mode":"all","listingIds":["string"],"categories":["string"],"tags":["string"],"brands":["string"],"conditions":["string"],"collectionIds":["string"],"catalogIds":["string"],"priceMinCents":0,"priceMaxCents":0},"exclusions":{"saleItems":true,"listingIds":["string"],"tags":["string"]},"limits":{"totalUses":0,"usesPerBuyer":0,"usesPerDay":0,"budgetCents":0,"onePerOrder":true,"regions":{"allowCountries":["string"],"blockCountries":["string"],"allowStates":["string"],"blockStates":["string"],"allowPostalPrefixes":["string"],"blockPostalPrefixes":["string"],"caps":[{}]}},"schedule":{"startsAt":"string","endsAt":"string","windows":[{}],"timeZone":"store","storeTimeZone":"string"},"stacking":{"withAutomatic":true,"withLoyalty":true,"withOtherCodes":true,"priority":0},"delivery":"code","channels":["marketplace"],"display":{"badge":true,"banner":true,"bannerText":"string","hidden":true}}}'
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
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"code\":\"string\",\"name\":\"string\",\"kind\":\"fixed\",\"rules\":{\"value\":{\"percentBps\":0,\"amountCents\":0,\"maxDiscountCents\":0,\"rounding\":\"none\"},\"bxgy\":{\"buyQty\":0,\"getQty\":0,\"target\":\"same\",\"getListingIds\":[\"string\"],\"reward\":\"free\",\"rewardBps\":0,\"maxApplications\":0},\"spendTiers\":[{\"minSubtotalCents\":0,\"offCents\":0}],\"fixedPriceSet\":{\"qty\":0,\"priceCents\":0},\"requirements\":{\"minSubtotalCents\":0,\"minItemCount\":0,\"firstOrderOnly\":true,\"returningOnly\":true,\"mustFollowStore\":true,\"loyaltyTierMinId\":\"string\",\"verifiedTradeBuyer\":true,\"channel\":\"retail\",\"segmentId\":\"string\"},\"appliesTo\":{\"mode\":\"all\",\"listingIds\":[\"string\"],\"categories\":[\"string\"],\"tags\":[\"string\"],\"brands\":[\"string\"],\"conditions\":[\"string\"],\"collectionIds\":[\"string\"],\"catalogIds\":[\"string\"],\"priceMinCents\":0,\"priceMaxCents\":0},\"exclusions\":{\"saleItems\":true,\"listingIds\":[\"string\"],\"tags\":[\"string\"]},\"limits\":{\"totalUses\":0,\"usesPerBuyer\":0,\"usesPerDay\":0,\"budgetCents\":0,\"onePerOrder\":true,\"regions\":{\"allowCountries\":[\"string\"],\"blockCountries\":[\"string\"],\"allowStates\":[\"string\"],\"blockStates\":[\"string\"],\"allowPostalPrefixes\":[\"string\"],\"blockPostalPrefixes\":[\"string\"],\"caps\":[{}]}},\"schedule\":{\"startsAt\":\"string\",\"endsAt\":\"string\",\"windows\":[{}],\"timeZone\":\"store\",\"storeTimeZone\":\"string\"},\"stacking\":{\"withAutomatic\":true,\"withLoyalty\":true,\"withOtherCodes\":true,\"priority\":0},\"delivery\":\"code\",\"channels\":[\"marketplace\"],\"display\":{\"badge\":true,\"banner\":true,\"bannerText\":\"string\",\"hidden\":true}}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatediscountcode](https://crossly.net/docs/ref-updatediscountcode). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
