<!-- Synced from https://crossly.net/docs/ref-getpolicy.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The store's shipping / return / payment policy presets by kind, with each kind's default (X-Storefront-Id, else the default store).

> Read this page on crossly.net: **[crossly.net/docs/ref-getpolicy](https://crossly.net/docs/ref-getpolicy)**, the always-current version.

## The store's shipping / return / payment policy presets by kind, with each kind's default (X-Storefront-Id, else the default store).

**`GET https://crossly.net/api/v1/policies`** — The store's shipping / return / payment policy presets by kind, with each kind's default (X-Storefront-Id, else the default store).

Pass a preset `id` as `policies.shippingPresetId` / `returnPresetId` / `paymentPresetId` on POST or PATCH /v1/listings (null = the marketplace's own default). A kind you omit uses `defaultPresetId`.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `shipping` | object | yes |  |
| `shipping.defaultPresetId` | string | no |  |
| `shipping.presets` | GetPolicyResponseShippingPresets[] | yes |  |
| `shipping.presets.summary` | string | yes |  |
| `shipping.presets.incomplete` | boolean | yes |  |
| `shipping.presets.listingCount` | number | yes |  |
| `shipping.presets.id` | string | yes |  |
| `shipping.presets.kind` | string | yes |  |
| `shipping.presets.name` | string | yes |  |
| `shipping.presets.createdAt` | string | yes |  |
| `shipping.presets.updatedAt` | string | yes |  |
| `shipping.presets.userId` | string | yes |  |
| `shipping.presets.isDefault` | boolean | yes |  |
| `shipping.presets.storefrontId` | string | no |  |
| `shipping.presets.revision` | number | yes |  |
| `shipping.presets.hasDomesticRules` | boolean | yes |  |
| `shipping.presets.inherited` | boolean | no |  |
| `return` | object | yes |  |
| `return.defaultPresetId` | string | no |  |
| `return.presets` | GetPolicyResponseShippingPresets[] | yes |  |
| `return.presets.summary` | string | yes |  |
| `return.presets.incomplete` | boolean | yes |  |
| `return.presets.listingCount` | number | yes |  |
| `return.presets.id` | string | yes |  |
| `return.presets.kind` | string | yes |  |
| `return.presets.name` | string | yes |  |
| `return.presets.createdAt` | string | yes |  |
| `return.presets.updatedAt` | string | yes |  |
| `return.presets.userId` | string | yes |  |
| `return.presets.isDefault` | boolean | yes |  |
| `return.presets.storefrontId` | string | no |  |
| `return.presets.revision` | number | yes |  |
| `return.presets.hasDomesticRules` | boolean | yes |  |
| `return.presets.inherited` | boolean | no |  |
| `payment` | object | yes |  |
| `payment.defaultPresetId` | string | no |  |
| `payment.presets` | GetPolicyResponseShippingPresets[] | yes |  |
| `payment.presets.summary` | string | yes |  |
| `payment.presets.incomplete` | boolean | yes |  |
| `payment.presets.listingCount` | number | yes |  |
| `payment.presets.id` | string | yes |  |
| `payment.presets.kind` | string | yes |  |
| `payment.presets.name` | string | yes |  |
| `payment.presets.createdAt` | string | yes |  |
| `payment.presets.updatedAt` | string | yes |  |
| `payment.presets.userId` | string | yes |  |
| `payment.presets.isDefault` | boolean | yes |  |
| `payment.presets.storefrontId` | string | no |  |
| `payment.presets.revision` | number | yes |  |
| `payment.presets.hasDomesticRules` | boolean | yes |  |
| `payment.presets.inherited` | boolean | no |  |

```json
{
  "shipping": {
    "defaultPresetId": "string",
    "presets": [
      {
        "summary": "string",
        "incomplete": true,
        "listingCount": 0,
        "id": "string",
        "kind": "string",
        "name": "string",
        "createdAt": "2024-01-01T00:00:00Z",
        "updatedAt": "2024-01-01T00:00:00Z",
        "userId": "string",
        "isDefault": true,
        "storefrontId": "string",
        "revision": 0,
        "hasDomesticRules": true,
        "inherited": true
      }
    ]
  },
  "return": {
    "defaultPresetId": "string",
    "presets": [
      {
        "summary": "string",
        "incomplete": true,
        "listingCount": 0,
        "id": "string",
        "kind": "string",
        "name": "string",
        "createdAt": "2024-01-01T00:00:00Z",
        "updatedAt": "2024-01-01T00:00:00Z",
        "userId": "string",
        "isDefault": true,
        "storefrontId": "string",
        "revision": 0,
        "hasDomesticRules": true,
        "inherited": true
      }
    ]
  },
  "payment": {
    "defaultPresetId": "string",
    "presets": [
      {
        "summary": "string",
        "incomplete": true,
        "listingCount": 0,
        "id": "string",
        "kind": "string",
        "name": "string",
        "createdAt": "2024-01-01T00:00:00Z",
        "updatedAt": "2024-01-01T00:00:00Z",
        "userId": "string",
        "isDefault": true,
        "storefrontId": "string",
        "revision": 0,
        "hasDomesticRules": true,
        "inherited": true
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
curl -X GET "https://crossly.net/api/v1/policies" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/policies', {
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
    "https://crossly.net/api/v1/policies",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/policies", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/policies');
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

uri = URI('https://crossly.net/api/v1/policies')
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
    .uri(URI.create("https://crossly.net/api/v1/policies"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getpolicy](https://crossly.net/docs/ref-getpolicy). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
