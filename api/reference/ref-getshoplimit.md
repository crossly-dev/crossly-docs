<!-- Synced from https://crossly.net/docs/ref-getshoplimit.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your Crossly Shop selling limit: live listings and listed value, used of limit, per store, and the next step.

> Read this page on crossly.net: **[crossly.net/docs/ref-getshoplimit](https://crossly.net/docs/ref-getshoplimit)**, the always-current version.

## Your Crossly Shop selling limit: live listings and listed value, used of limit, per store, and the next step.

**`GET https://crossly.net/api/v1/shop-limits`** — Your Crossly Shop selling limit: live listings and listed value, used of limit, per store, and the next step.

Per seller account, shared by all your stores. Counts live + scheduled Crossly Shop listings once each; value is the US-dollar shop price x quantity (an auction at max(start, reserve, buy-now)). Drafts, sold/ended listings and Trade Block posts are not counted, and selling frees space at once. `unlimited` is true for sandbox sellers.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.unlimited` | boolean | yes | Sandbox sellers are never limited: limits are null then. |
| `data.tier` | string | yes | One of: `new` \| `established` \| `building` \| `trusted`. |
| `data.limit` | object | yes |  |
| `data.limit.listings` | number | yes |  |
| `data.limit.valueCents` | number | yes |  |
| `data.used` | object | yes |  |
| `data.used.listings` | number | yes |  |
| `data.used.valueCents` | number | yes |  |
| `data.remaining` | object | yes |  |
| `data.remaining.listings` | number | yes |  |
| `data.remaining.valueCents` | number | yes |  |
| `data.percentUsed` | number | yes | 0-100: the fuller of the two numbers. |
| `data.source` | object | yes |  |
| `data.source.listings` | string | yes | One of: `earned` \| `grandfathered` \| `approved_request` \| `staff_override`. |
| `data.source.valueCents` | string | yes | One of: `earned` \| `grandfathered` \| `approved_request` \| `staff_override`. |
| `data.overrideExpiresAt` | string | no | When a staff override ends (null: permanent, or no override). |
| `data.stores` | GetShopLimitResponseDataStores[] | yes |  |
| `data.stores.storefrontId` | string | no | null: listings published before stores existed (counted in the default store). |
| `data.stores.name` | string | no |  |
| `data.stores.listings` | number | yes |  |
| `data.stores.valueCents` | number | yes |  |
| `data.appSpace` | GetShopLimitResponseDataAppSpace[] | yes |  |
| `data.appSpace.appId` | string | yes |  |
| `data.appSpace.appName` | string | yes |  |
| `data.appSpace.listings` | number | yes |  |
| `data.appSpace.valueCents` | number | yes |  |
| `data.appSpace.limit` | number | yes | The app allowance's per-seller listing limit. |
| `data.nextStep` | string | no |  |
| `data.pendingRequest` | object | no |  |
| `data.pendingRequest.id` | string | yes |  |
| `data.pendingRequest.status` | string | yes | One of: `pending` \| `cancelled` \| `declined` \| `approved`. |
| `data.pendingRequest.requestedListings` | number | no |  |
| `data.pendingRequest.requestedValueCents` | number | no |  |
| `data.pendingRequest.reason` | string | yes |  |
| `data.pendingRequest.grantedListings` | number | no | The limit granted (approved only). |
| `data.pendingRequest.grantedValueCents` | number | no |  |
| `data.pendingRequest.autoApproved` | boolean | yes |  |
| `data.pendingRequest.decisionNote` | string | no | Staff's note to the seller (approved or declined). |
| `data.pendingRequest.createdAt` | string | yes |  |
| `data.pendingRequest.decidedAt` | string | no |  |
| `data.canRequest` | boolean | yes | False while a request is pending. |
| `data.requestUrl` | string | yes |  |
| `data.computedAt` | string | yes |  |

```json
{
  "data": {
    "unlimited": true,
    "tier": "new",
    "limit": {
      "listings": 0,
      "valueCents": 0
    },
    "used": {
      "listings": 0,
      "valueCents": 0
    },
    "remaining": {
      "listings": 0,
      "valueCents": 0
    },
    "percentUsed": 0,
    "source": {
      "listings": "earned",
      "valueCents": "earned"
    },
    "overrideExpiresAt": "string",
    "stores": [
      {
        "storefrontId": "string",
        "name": "string",
        "listings": 0,
        "valueCents": 0
      }
    ],
    "appSpace": [
      {
        "appId": "string",
        "appName": "string",
        "listings": 0,
        "valueCents": 0,
        "limit": 0
      }
    ],
    "nextStep": "string",
    "pendingRequest": {
      "id": "string",
      "status": "pending",
      "requestedListings": 0,
      "requestedValueCents": 0,
      "reason": "string",
      "grantedListings": 0,
      "grantedValueCents": 0,
      "autoApproved": true,
      "decisionNote": "string",
      "createdAt": "string",
      "decidedAt": "string"
    },
    "canRequest": true,
    "requestUrl": "string",
    "computedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/shop-limits" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/shop-limits', {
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
    "https://crossly.net/api/v1/shop-limits",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/shop-limits", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/shop-limits');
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

uri = URI('https://crossly.net/api/v1/shop-limits')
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
    .uri(URI.create("https://crossly.net/api/v1/shop-limits"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getshoplimit](https://crossly.net/docs/ref-getshoplimit). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
