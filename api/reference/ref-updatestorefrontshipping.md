<!-- Synced from https://crossly.net/docs/ref-updatestorefrontshipping.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Set your shipping policy (international.enabled, shipsTo worldwide or ISO codes, excludes) and/or the default ship-from address of the store named by X-Storefront-Id, else your default store (any country; 422 for a sanctioned origin).

> Read this page on crossly.net: **[crossly.net/docs/ref-updatestorefrontshipping](https://crossly.net/docs/ref-updatestorefrontshipping)**, the always-current version.

## Set your shipping policy (international.enabled, shipsTo worldwide or ISO codes, excludes) and/or the default ship-from address of the store named by X-Storefront-Id, else your default store (any country; 422 for a sanctioned origin).

**`PUT https://crossly.net/api/v1/storefront/shipping`** — Set your shipping policy (international.enabled, shipsTo worldwide or ISO codes, excludes) and/or the default ship-from address of the store named by X-Storefront-Id, else your default store (any country; 422 for a sanctioned origin).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `shippingPolicy` | object | no | Replaces the whole policy; null clears it. |
| `shippingPolicy.handlingTimeDays` | number | yes |  |
| `shippingPolicy.domestic` | object | yes |  |
| `shippingPolicy.domestic.costType` | string | yes | One of: `free` \| `flat` \| `calculated`. |
| `shippingPolicy.domestic.carriers` | UpdateStorefrontShippingRequestShippingPolicyDomesticCarriersItem[] | yes |  |
| `shippingPolicy.domestic.flatRateCents` | number | no |  |
| `shippingPolicy.domestic.additionalItemCents` | number | no |  |
| `shippingPolicy.domestic.services` | object[] | no |  |
| `shippingPolicy.domestic.calculated` | object | no |  |
| `shippingPolicy.domestic.freeOverCents` | number | no | Free shipping once the seller's cart subtotal reaches this (cents); null = off (§0.1). |
| `shippingPolicy.international` | object | yes |  |
| `shippingPolicy.international.costType` | string | yes | One of: `free` \| `flat` \| `not_offered` \| `calculated`. |
| `shippingPolicy.international.flatRateCents` | number | no |  |
| `shippingPolicy.international.additionalItemCents` | number | no |  |
| `shippingPolicy.international.carriers` | UpdateStorefrontShippingRequestShippingPolicyInternationalCarriersItem[] | no |  |
| `shippingPolicy.international.excludedRegions` | string[] | no |  |
| `shippingPolicy.international.enabled` | boolean | no |  |
| `shippingPolicy.international.shipsTo` |  | no |  |
| `shippingPolicy.international.excludes` | string[] | no |  |
| `shippingPolicy.international.services` | object[] | no |  |
| `shippingPolicy.international.importChargesNote` | boolean | no |  |
| `shippingPolicy.localPickup` | boolean | yes |  |
| `shippingPolicy.pickupInstructions` | string | no | Shown to a buyer who picks local pickup (§0.1). |
| `shippingPolicy.courier` | object | no | Same-day local courier (api-orders services/courier.ts). |
| `shippingPolicy.courier.enabled` | boolean | yes |  |
| `shippingPolicy.courier.radiusMiles` | number | no |  |
| `shippingPolicy.courier.feeCents` | number | no |  |
| `shippingPolicy.courier.cutoffLocal` | string | no | Last order time for same-day, the seller's local clock. |
| `shippingPolicy.freight` | object | no | Wholesale LTL freight. |
| `shippingPolicy.freight.enabled` | boolean | yes |  |
| `shippingPolicy.freight.palletThresholdLbs` | number | no |  |
| `shippingPolicy.freight.quoteOnly` | boolean | no |  |
| `shippingPolicy.origin` | object | no |  |
| `shippingPolicy.origin.postalCode` | string | yes |  |
| `shippingPolicy.origin.country` | string | no |  |
| `shippingPolicy.packageInfo` | object | no |  |
| `shippingPolicy.packageInfo.weightOz` | number | no |  |
| `shippingPolicy.packageInfo.lengthIn` | number | no |  |
| `shippingPolicy.packageInfo.widthIn` | number | no |  |
| `shippingPolicy.packageInfo.heightIn` | number | no |  |
| `shippingPolicy.locationRules` | object | no |  |
| `shippingPolicy.locationRules.version` | number | no |  |
| `shippingPolicy.locationRules.include` | object[] | no |  |
| `shippingPolicy.locationRules.exclude` | object[] | no |  |
| `shippingPolicy.locationRules.onUnsupported` | string | no | One of: `block` \| `closest`. |
| `shippingPolicy.locationRules.source` | string | no | One of: `legacy` \| `seller`. |
| `shipFrom` | object | no |  |
| `shipFrom.fullName` | string | yes |  |
| `shipFrom.street1` | string | yes |  |
| `shipFrom.city` | string | yes |  |
| `shipFrom.company` | string | no |  |
| `shipFrom.street2` | string | no |  |
| `shipFrom.state` | string | no |  |
| `shipFrom.zip` | string | no |  |
| `shipFrom.country` | string | no | ISO 3166-1 alpha-2; absent = US. |
| `shipFrom.phone` | string | no |  |

```json
{
  "shippingPolicy": {
    "handlingTimeDays": 0,
    "domestic": {
      "costType": "free",
      "carriers": [
        "USPS"
      ],
      "flatRateCents": 0,
      "additionalItemCents": 0,
      "services": [
        {}
      ],
      "calculated": {
        "enabled": true,
        "services": [
          "string"
        ],
        "handlingFeeCents": 0,
        "autoPurchaseLabel": true
      },
      "freeOverCents": 0
    },
    "international": {
      "costType": "free",
      "flatRateCents": 0,
      "additionalItemCents": 0,
      "carriers": [
        "USPS"
      ],
      "excludedRegions": [
        "string"
      ],
      "enabled": true,
      "shipsTo": {},
      "excludes": [
        "string"
      ],
      "services": [
        {}
      ],
      "importChargesNote": true
    },
    "localPickup": true,
    "pickupInstructions": "string",
    "courier": {
      "enabled": true,
      "radiusMiles": 0,
      "feeCents": 0,
      "cutoffLocal": "string"
    },
    "freight": {
      "enabled": true,
      "palletThresholdLbs": 0,
      "quoteOnly": true
    },
    "origin": {
      "postalCode": "string",
      "country": "string"
    },
    "packageInfo": {
      "weightOz": 0,
      "lengthIn": 0,
      "widthIn": 0,
      "heightIn": 0
    },
    "locationRules": {
      "version": 0,
      "include": [
        {}
      ],
      "exclude": [
        {}
      ],
      "onUnsupported": "block",
      "source": "legacy"
    }
  },
  "shipFrom": {
    "fullName": "string",
    "street1": "string",
    "city": "string",
    "company": "string",
    "street2": "string",
    "state": "string",
    "zip": "string",
    "country": "string",
    "phone": "string"
  }
}
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/storefront/shipping`.

```json
{
  "data": {
    "shippingPolicy": {},
    "shippingPolicySummary": {
      "summary": "string",
      "incomplete": true
    },
    "shipFrom": {
      "fullName": "string",
      "company": "string",
      "street1": "string",
      "street2": "string",
      "city": "string",
      "state": "string",
      "zip": "string",
      "country": "string",
      "phone": "string"
    }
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
curl -X PUT "https://crossly.net/api/v1/storefront/shipping" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"shippingPolicy":{"handlingTimeDays":0,"domestic":{"costType":"free","carriers":["USPS"],"flatRateCents":0,"additionalItemCents":0,"services":[{}],"calculated":{"enabled":true,"services":["string"],"handlingFeeCents":0,"autoPurchaseLabel":true},"freeOverCents":0},"international":{"costType":"free","flatRateCents":0,"additionalItemCents":0,"carriers":["USPS"],"excludedRegions":["string"],"enabled":true,"shipsTo":{},"excludes":["string"],"services":[{}],"importChargesNote":true},"localPickup":true,"pickupInstructions":"string","courier":{"enabled":true,"radiusMiles":0,"feeCents":0,"cutoffLocal":"string"},"freight":{"enabled":true,"palletThresholdLbs":0,"quoteOnly":true},"origin":{"postalCode":"string","country":"string"},"packageInfo":{"weightOz":0,"lengthIn":0,"widthIn":0,"heightIn":0},"locationRules":{"version":0,"include":[{}],"exclude":[{}],"onUnsupported":"block","source":"legacy"}},"shipFrom":{"fullName":"string","street1":"string","city":"string","company":"string","street2":"string","state":"string","zip":"string","country":"string","phone":"string"}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefront/shipping', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"shippingPolicy":{"handlingTimeDays":0,"domestic":{"costType":"free","carriers":["USPS"],"flatRateCents":0,"additionalItemCents":0,"services":[{}],"calculated":{"enabled":true,"services":["string"],"handlingFeeCents":0,"autoPurchaseLabel":true},"freeOverCents":0},"international":{"costType":"free","flatRateCents":0,"additionalItemCents":0,"carriers":["USPS"],"excludedRegions":["string"],"enabled":true,"shipsTo":{},"excludes":["string"],"services":[{}],"importChargesNote":true},"localPickup":true,"pickupInstructions":"string","courier":{"enabled":true,"radiusMiles":0,"feeCents":0,"cutoffLocal":"string"},"freight":{"enabled":true,"palletThresholdLbs":0,"quoteOnly":true},"origin":{"postalCode":"string","country":"string"},"packageInfo":{"weightOz":0,"lengthIn":0,"widthIn":0,"heightIn":0},"locationRules":{"version":0,"include":[{}],"exclude":[{}],"onUnsupported":"block","source":"legacy"}},"shipFrom":{"fullName":"string","street1":"string","city":"string","company":"string","street2":"string","state":"string","zip":"string","country":"string","phone":"string"}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/storefront/shipping",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"shippingPolicy": {"handlingTimeDays": 0, "domestic": {"costType": "free", "carriers": ["USPS"], "flatRateCents": 0, "additionalItemCents": 0, "services": [{}], "calculated": {"enabled": True, "services": ["string"], "handlingFeeCents": 0, "autoPurchaseLabel": True}, "freeOverCents": 0}, "international": {"costType": "free", "flatRateCents": 0, "additionalItemCents": 0, "carriers": ["USPS"], "excludedRegions": ["string"], "enabled": True, "shipsTo": {}, "excludes": ["string"], "services": [{}], "importChargesNote": True}, "localPickup": True, "pickupInstructions": "string", "courier": {"enabled": True, "radiusMiles": 0, "feeCents": 0, "cutoffLocal": "string"}, "freight": {"enabled": True, "palletThresholdLbs": 0, "quoteOnly": True}, "origin": {"postalCode": "string", "country": "string"}, "packageInfo": {"weightOz": 0, "lengthIn": 0, "widthIn": 0, "heightIn": 0}, "locationRules": {"version": 0, "include": [{}], "exclude": [{}], "onUnsupported": "block", "source": "legacy"}}, "shipFrom": {"fullName": "string", "street1": "string", "city": "string", "company": "string", "street2": "string", "state": "string", "zip": "string", "country": "string", "phone": "string"}},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/storefront/shipping", strings.NewReader(`{"shippingPolicy":{"handlingTimeDays":0,"domestic":{"costType":"free","carriers":["USPS"],"flatRateCents":0,"additionalItemCents":0,"services":[{}],"calculated":{"enabled":true,"services":["string"],"handlingFeeCents":0,"autoPurchaseLabel":true},"freeOverCents":0},"international":{"costType":"free","flatRateCents":0,"additionalItemCents":0,"carriers":["USPS"],"excludedRegions":["string"],"enabled":true,"shipsTo":{},"excludes":["string"],"services":[{}],"importChargesNote":true},"localPickup":true,"pickupInstructions":"string","courier":{"enabled":true,"radiusMiles":0,"feeCents":0,"cutoffLocal":"string"},"freight":{"enabled":true,"palletThresholdLbs":0,"quoteOnly":true},"origin":{"postalCode":"string","country":"string"},"packageInfo":{"weightOz":0,"lengthIn":0,"widthIn":0,"heightIn":0},"locationRules":{"version":0,"include":[{}],"exclude":[{}],"onUnsupported":"block","source":"legacy"}},"shipFrom":{"fullName":"string","street1":"string","city":"string","company":"string","street2":"string","state":"string","zip":"string","country":"string","phone":"string"}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefront/shipping');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"shippingPolicy":{"handlingTimeDays":0,"domestic":{"costType":"free","carriers":["USPS"],"flatRateCents":0,"additionalItemCents":0,"services":[{}],"calculated":{"enabled":true,"services":["string"],"handlingFeeCents":0,"autoPurchaseLabel":true},"freeOverCents":0},"international":{"costType":"free","flatRateCents":0,"additionalItemCents":0,"carriers":["USPS"],"excludedRegions":["string"],"enabled":true,"shipsTo":{},"excludes":["string"],"services":[{}],"importChargesNote":true},"localPickup":true,"pickupInstructions":"string","courier":{"enabled":true,"radiusMiles":0,"feeCents":0,"cutoffLocal":"string"},"freight":{"enabled":true,"palletThresholdLbs":0,"quoteOnly":true},"origin":{"postalCode":"string","country":"string"},"packageInfo":{"weightOz":0,"lengthIn":0,"widthIn":0,"heightIn":0},"locationRules":{"version":0,"include":[{}],"exclude":[{}],"onUnsupported":"block","source":"legacy"}},"shipFrom":{"fullName":"string","street1":"string","city":"string","company":"string","street2":"string","state":"string","zip":"string","country":"string","phone":"string"}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/storefront/shipping')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"shippingPolicy":{"handlingTimeDays":0,"domestic":{"costType":"free","carriers":["USPS"],"flatRateCents":0,"additionalItemCents":0,"services":[{}],"calculated":{"enabled":true,"services":["string"],"handlingFeeCents":0,"autoPurchaseLabel":true},"freeOverCents":0},"international":{"costType":"free","flatRateCents":0,"additionalItemCents":0,"carriers":["USPS"],"excludedRegions":["string"],"enabled":true,"shipsTo":{},"excludes":["string"],"services":[{}],"importChargesNote":true},"localPickup":true,"pickupInstructions":"string","courier":{"enabled":true,"radiusMiles":0,"feeCents":0,"cutoffLocal":"string"},"freight":{"enabled":true,"palletThresholdLbs":0,"quoteOnly":true},"origin":{"postalCode":"string","country":"string"},"packageInfo":{"weightOz":0,"lengthIn":0,"widthIn":0,"heightIn":0},"locationRules":{"version":0,"include":[{}],"exclude":[{}],"onUnsupported":"block","source":"legacy"}},"shipFrom":{"fullName":"string","street1":"string","city":"string","company":"string","street2":"string","state":"string","zip":"string","country":"string","phone":"string"}}'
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
    .uri(URI.create("https://crossly.net/api/v1/storefront/shipping"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"shippingPolicy\":{\"handlingTimeDays\":0,\"domestic\":{\"costType\":\"free\",\"carriers\":[\"USPS\"],\"flatRateCents\":0,\"additionalItemCents\":0,\"services\":[{}],\"calculated\":{\"enabled\":true,\"services\":[\"string\"],\"handlingFeeCents\":0,\"autoPurchaseLabel\":true},\"freeOverCents\":0},\"international\":{\"costType\":\"free\",\"flatRateCents\":0,\"additionalItemCents\":0,\"carriers\":[\"USPS\"],\"excludedRegions\":[\"string\"],\"enabled\":true,\"shipsTo\":{},\"excludes\":[\"string\"],\"services\":[{}],\"importChargesNote\":true},\"localPickup\":true,\"pickupInstructions\":\"string\",\"courier\":{\"enabled\":true,\"radiusMiles\":0,\"feeCents\":0,\"cutoffLocal\":\"string\"},\"freight\":{\"enabled\":true,\"palletThresholdLbs\":0,\"quoteOnly\":true},\"origin\":{\"postalCode\":\"string\",\"country\":\"string\"},\"packageInfo\":{\"weightOz\":0,\"lengthIn\":0,\"widthIn\":0,\"heightIn\":0},\"locationRules\":{\"version\":0,\"include\":[{}],\"exclude\":[{}],\"onUnsupported\":\"block\",\"source\":\"legacy\"}},\"shipFrom\":{\"fullName\":\"string\",\"street1\":\"string\",\"city\":\"string\",\"company\":\"string\",\"street2\":\"string\",\"state\":\"string\",\"zip\":\"string\",\"country\":\"string\",\"phone\":\"string\"}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatestorefrontshipping](https://crossly.net/docs/ref-updatestorefrontshipping). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
