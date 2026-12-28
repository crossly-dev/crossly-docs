<!-- Synced from https://crossly.net/docs/ref-getstorefrontonboarding.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Crossly Shop setup state: whether you have a store, the generated name/slug a skip would use, each optional step and whether it is done, the listing-gate requirements, payouts readiness and the public URL once live.

> Read this page on crossly.net: **[crossly.net/docs/ref-getstorefrontonboarding](https://crossly.net/docs/ref-getstorefrontonboarding)**, the always-current version.

## Crossly Shop setup state: whether you have a store, the generated name/slug a skip would use, each optional step and whether it is done, the listing-gate requirements, payouts readiness and the public URL once live.

**`GET https://crossly.net/api/v1/storefronts/onboarding`** — Crossly Shop setup state: whether you have a store, the generated name/slug a skip would use, each optional step and whether it is done, the listing-gate requirements, payouts readiness and the public URL once live.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `hasStore` | boolean | yes |  |
| `storefront` | object | no |  |
| `storefront.status` | string | yes | One of: `draft` \| `live` \| `paused` \| `archived`. |
| `storefront.id` | string | yes |  |
| `storefront.name` | string | yes |  |
| `storefront.createdAt` | string | yes |  |
| `storefront.updatedAt` | string | yes |  |
| `storefront.isDefault` | boolean | yes |  |
| `storefront.ownerUserId` | string | yes |  |
| `storefront.slug` | string | yes |  |
| `storefront.nameAuto` | boolean | yes |  |
| `storefront.onboardedAt` | string | no |  |
| `storefront.currency` | string | no |  |
| `suggestedName` | string | yes | The name/slug a skip (or "+ New store") would use right now. |
| `suggestedSlug` | string | yes |  |
| `nameAuto` | boolean | yes | True when the current (or suggested) name is a generated one. |
| `steps` | GetStorefrontOnboardingResponseSteps[] | yes |  |
| `steps.key` | string | yes | One of: `name` \| `payouts` \| `publish` \| `look` \| `shipping_returns` \| `first_listing`. |
| `steps.done` | boolean | yes |  |
| `steps.skippable` | boolean | yes | Always true — no step is required (design decision). |
| `steps.path` | string | yes | Where the hub fixes/does this step. |
| `requirements` | object | yes | The listing gate, so the wizard and the inline "finish setup" panel agree. |
| `requirements.ok` | boolean | yes |  |
| `requirements.missing` | GetStorefrontOnboardingResponseRequirementsMissingItem[] | yes |  |
| `requirements.fix` | object | yes |  |
| `payoutsReady` | boolean | yes |  |
| `liveListingCount` | number | yes |  |
| `publicPath` | string | no | `/shop/s/<slug>` once the store is public (live + ≥1 live listing), else null. |

```json
{
  "hasStore": true,
  "storefront": {
    "status": "draft",
    "id": "string",
    "name": "string",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z",
    "isDefault": true,
    "ownerUserId": "string",
    "slug": "string",
    "nameAuto": true,
    "onboardedAt": "2024-01-01T00:00:00Z",
    "currency": "string"
  },
  "suggestedName": "string",
  "suggestedSlug": "string",
  "nameAuto": true,
  "steps": [
    {
      "key": "name",
      "done": true,
      "skippable": true,
      "path": "string"
    }
  ],
  "requirements": {
    "ok": true,
    "missing": [
      "payouts"
    ],
    "fix": {}
  },
  "payoutsReady": true,
  "liveListingCount": 0,
  "publicPath": "string"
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
curl -X GET "https://crossly.net/api/v1/storefronts/onboarding" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefronts/onboarding', {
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
    "https://crossly.net/api/v1/storefronts/onboarding",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/storefronts/onboarding", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefronts/onboarding');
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

uri = URI('https://crossly.net/api/v1/storefronts/onboarding')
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
    .uri(URI.create("https://crossly.net/api/v1/storefronts/onboarding"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getstorefrontonboarding](https://crossly.net/docs/ref-getstorefrontonboarding). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
