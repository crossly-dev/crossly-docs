<!-- Synced from https://crossly.net/docs/ref-getstorefrontsetting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A store's settings: design (banner, logo, theme, SEO, social, published), ship-from, return address, policies (storePolicies: the store's preset picks + what each kind resolves to), custom-order flag, featured listings, bundle discount, custom domain. DEPRECATED aliases, resolved through the policy cascade: offersFreeShipping, freeShippingThresholdCents, offersLocalPickup, localCourierEnabled, acceptsLayaway, sellerProtections, requestArrivalCondition, arrivalConditionWindowHours — use /v1/storefronts/:id/policies and the preset fields.

> Read this page on crossly.net: **[crossly.net/docs/ref-getstorefrontsetting](https://crossly.net/docs/ref-getstorefrontsetting)**, the always-current version.

## A store's settings: design (banner, logo, theme, SEO, social, published), ship-from, return address, policies (storePolicies: the store's preset picks + what each kind resolves to), custom-order flag, featured listings, bundle discount, custom domain. DEPRECATED aliases, resolved through the policy cascade: offersFreeShipping, freeShippingThresholdCents, offersLocalPickup, localCourierEnabled, acceptsLayaway, sellerProtections, requestArrivalCondition, arrivalConditionWindowHours — use /v1/storefronts/:id/policies and the preset fields.

**`GET https://crossly.net/api/v1/storefronts/{id}/settings`** — A store's settings: design (banner, logo, theme, SEO, social, published), ship-from, return address, policies (storePolicies: the store's preset picks + what each kind resolves to), custom-order flag, featured listings, bundle discount, custom domain. DEPRECATED aliases, resolved through the policy cascade: offersFreeShipping, freeShippingThresholdCents, offersLocalPickup, localCourierEnabled, acceptsLayaway, sellerProtections, requestArrivalCondition, arrivalConditionWindowHours — use /v1/storefronts/:id/policies and the preset fields.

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
| `data` | object | no |  |
| `data.storePolicies` | object | yes |  |
| `data.storePolicies.shipping` | object | yes |  |
| `data.storePolicies.return` | object | yes |  |
| `data.storePolicies.payment` | object | yes |  |
| `data.offersFreeShipping` | boolean | no |  |
| `data.freeShippingThresholdCents` | number | no |  |
| `data.offersLocalPickup` | boolean | no |  |
| `data.localCourierEnabled` | boolean | no |  |
| `data.acceptsLayaway` | boolean | no |  |
| `data.sellerProtections` | string[] | no |  |
| `data.requestArrivalCondition` | boolean | no |  |
| `data.arrivalConditionWindowHours` | number | no |  |
| `data.theme` | object | no |  |
| `data.updatedAt` | string | yes |  |
| `data.storefrontId` | string | yes |  |
| `data.published` | boolean | yes |  |
| `data.publishedAt` | string | no |  |
| `data.bio` | string | no |  |
| `data.tagline` | string | no |  |
| `data.bannerImageUrl` | string | no |  |
| `data.bundleDiscountBps` | number | yes |  |
| `data.shipFromZip` | string | no |  |
| `data.featuredListingIds` | string[] | no |  |
| `data.shipFromCity` | string | no |  |
| `data.shipFromState` | string | no |  |
| `data.shipFromCountry` | string | no |  |
| `data.acceptsCustomOrders` | boolean | yes |  |
| `data.customDomain` | string | no |  |
| `data.customDomainVerifiedAt` | string | no |  |
| `data.logoImageUrl` | string | no |  |
| `data.seoTitle` | string | no |  |
| `data.seoDescription` | string | no |  |
| `data.autoShareHours` | number | no |  |
| `data.lastSharedAt` | string | no |  |
| `data.returnName` | string | no |  |
| `data.returnStreet1` | string | no |  |
| `data.returnStreet2` | string | no |  |
| `data.returnCity` | string | no |  |
| `data.returnState` | string | no |  |
| `data.returnZip` | string | no |  |
| `data.returnCountry` | string | no |  |
| `data.shipFromAddressId` | string | no |  |
| `data.returnAddressId` | string | no |  |
| `data.matchOwnPrices` | boolean | yes |  |
| `data.shippingPresetId` | string | no |  |
| `data.returnPresetId` | string | no |  |
| `data.paymentPresetId` | string | no |  |
| `data.sitePublishedAt` | string | no |  |
| `data.siteDraftUpdatedAt` | string | no |  |
| `data.siteEnabled` | boolean | yes |  |
| `data.brandingDefaults` | object | yes |  |
| `data.tradeSitePublishedAt` | string | no |  |
| `data.tradeSiteDraftUpdatedAt` | string | no |  |
| `data.tradeSiteEnabled` | boolean | yes |  |
| `data.tradeSiteGating` | string | yes | One of: `public` \| `approved_only` \| `prices_private`. |
| `data.hermeticaSubaccountId` | string | no |  |
| `data.hermeticaSubaccountAt` | string | no |  |
| `data.policySummary` | object | yes |  |
| `data.policySummary.shipping` | object | yes |  |
| `data.policySummary.return` | object | yes |  |
| `data.policySummary.payment` | object | yes |  |
| `data.policySource` | object | yes |  |
| `data.policySource.shipping` | string | yes | One of: `shared` \| `own`. |
| `data.policySource.return` | string | yes | One of: `shared` \| `own`. |
| `data.policySource.payment` | string | yes | One of: `shared` \| `own`. |
| `data.usesOwnPolicy` | boolean | yes |  |

```json
{
  "data": {
    "storePolicies": {
      "shipping": {
        "presetId": "string",
        "resolvedPresetId": "string",
        "resolvedPresetName": "string",
        "level": "store",
        "body": {}
      },
      "return": {
        "presetId": "string",
        "resolvedPresetId": "string",
        "resolvedPresetName": "string",
        "level": "store",
        "body": {}
      },
      "payment": {
        "presetId": "string",
        "resolvedPresetId": "string",
        "resolvedPresetName": "string",
        "level": "store",
        "body": {}
      }
    },
    "offersFreeShipping": true,
    "freeShippingThresholdCents": 0,
    "offersLocalPickup": true,
    "localCourierEnabled": true,
    "acceptsLayaway": true,
    "sellerProtections": [
      "string"
    ],
    "requestArrivalCondition": true,
    "arrivalConditionWindowHours": 0,
    "theme": {},
    "updatedAt": "2024-01-01T00:00:00Z",
    "storefrontId": "string",
    "published": true,
    "publishedAt": "2024-01-01T00:00:00Z",
    "bio": "string",
    "tagline": "string",
    "bannerImageUrl": "string",
    "bundleDiscountBps": 0,
    "shipFromZip": "string",
    "featuredListingIds": [
      "string"
    ],
    "shipFromCity": "string",
    "shipFromState": "string",
    "shipFromCountry": "string",
    "acceptsCustomOrders": true,
    "customDomain": "string",
    "customDomainVerifiedAt": "2024-01-01T00:00:00Z",
    "logoImageUrl": "string",
    "seoTitle": "string",
    "seoDescription": "string",
    "autoShareHours": 0,
    "lastSharedAt": "2024-01-01T00:00:00Z",
    "returnName": "string",
    "returnStreet1": "string",
    "returnStreet2": "string",
    "returnCity": "string",
    "returnState": "string",
    "returnZip": "string",
    "returnCountry": "string",
    "shipFromAddressId": "string",
    "returnAddressId": "string",
    "matchOwnPrices": true,
    "shippingPresetId": "string",
    "returnPresetId": "string",
    "paymentPresetId": "string",
    "sitePublishedAt": "2024-01-01T00:00:00Z",
    "siteDraftUpdatedAt": "2024-01-01T00:00:00Z",
    "siteEnabled": true,
    "brandingDefaults": {},
    "tradeSitePublishedAt": "2024-01-01T00:00:00Z",
    "tradeSiteDraftUpdatedAt": "2024-01-01T00:00:00Z",
    "tradeSiteEnabled": true,
    "tradeSiteGating": "public",
    "hermeticaSubaccountId": "string",
    "hermeticaSubaccountAt": "2024-01-01T00:00:00Z",
    "policySummary": {
      "shipping": {
        "summary": "string",
        "incomplete": true
      },
      "return": {
        "summary": "string",
        "incomplete": true
      },
      "payment": {
        "summary": "string",
        "incomplete": true
      }
    },
    "policySource": {
      "shipping": "shared",
      "return": "shared",
      "payment": "shared"
    },
    "usesOwnPolicy": true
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
curl -X GET "https://crossly.net/api/v1/storefronts/{id}/settings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefronts/{id}/settings', {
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
    "https://crossly.net/api/v1/storefronts/{id}/settings",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/storefronts/{id}/settings", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefronts/{id}/settings');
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

uri = URI('https://crossly.net/api/v1/storefronts/{id}/settings')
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
    .uri(URI.create("https://crossly.net/api/v1/storefronts/{id}/settings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getstorefrontsetting](https://crossly.net/docs/ref-getstorefrontsetting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
