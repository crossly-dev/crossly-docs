<!-- Synced from https://crossly.net/docs/ref-createstorefrontpolicyuseshared.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Make a store use your shared policies: a non-default store drops its own return/shipping/payment policy copies and shows your default policies from then on. No change on the default store. Returns the store settings (policySource per kind, usesOwnPolicy).

> Read this page on crossly.net: **[crossly.net/docs/ref-createstorefrontpolicyuseshared](https://crossly.net/docs/ref-createstorefrontpolicyuseshared)**, the always-current version.

## Make a store use your shared policies: a non-default store drops its own return/shipping/payment policy copies and shows your default policies from then on. No change on the default store. Returns the store settings (policySource per kind, usesOwnPolicy).

**`POST https://crossly.net/api/v1/storefronts/{id}/policies/use-shared`** — Make a store use your shared policies: a non-default store drops its own return/shipping/payment policy copies and shows your default policies from then on. No change on the default store. Returns the store settings (policySource per kind, usesOwnPolicy).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/storefronts/{id}/settings`.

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
curl -X POST "https://crossly.net/api/v1/storefronts/{id}/policies/use-shared" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefronts/{id}/policies/use-shared', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/storefronts/{id}/policies/use-shared",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/storefronts/{id}/policies/use-shared", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefronts/{id}/policies/use-shared');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/storefronts/{id}/policies/use-shared')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/storefronts/{id}/policies/use-shared"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createstorefrontpolicyuseshared](https://crossly.net/docs/ref-createstorefrontpolicyuseshared). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
