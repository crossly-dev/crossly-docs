<!-- Synced from https://crossly.net/docs/ref-getdeveloperapp.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One of your OAuth apps, with the store that owns it.

> Read this page on crossly.net: **[crossly.net/docs/ref-getdeveloperapp](https://crossly.net/docs/ref-getdeveloperapp)**, the always-current version.

## One of your OAuth apps, with the store that owns it.

**`GET https://crossly.net/api/v1/developer/apps/{appId}`** — One of your OAuth apps, with the store that owns it.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `appId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.installs` | number | yes |  |
| `data.lifetimeEarningsCents` | number | yes |  |
| `data.status` | string | yes | One of: `live` \| `listed` \| `in_review` \| `revoked` \| `needs_store`. |
| `data.storeName` | string | no |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.description` | string | no |  |
| `data.homepageUrl` | string | no |  |
| `data.logoUrl` | string | no |  |
| `data.clientId` | string | yes |  |
| `data.clientSecretPrefix` | string | yes |  |
| `data.secretRotatedAt` | string | no |  |
| `data.redirectUris` | string[] | yes |  |
| `data.scopes` | string[] | yes |  |
| `data.isPublic` | boolean | yes |  |
| `data.tagline` | string | no |  |
| `data.category` | string | no |  |
| `data.screenshots` | string[] | yes |  |
| `data.supportEmail` | string | no |  |
| `data.supportUrl` | string | no |  |
| `data.privacyUrl` | string | no |  |
| `data.termsUrl` | string | no |  |
| `data.listingStatus` | string | yes |  |
| `data.slug` | string | no |  |
| `data.audience` | string | yes |  |
| `data.audienceOverride` | string | no |  |
| `data.bannerUrl` | string | no |  |
| `data.longDescription` | string | no |  |
| `data.docsLinks` | LabelUrl[] | yes |  |
| `data.docsLinks.label` | string | yes |  |
| `data.docsLinks.url` | string | yes |  |
| `data.demoVideoUrl` | string | no |  |
| `data.pricingNote` | string | no |  |
| `data.installUrl` | string | no |  |
| `data.featured` | boolean | yes |  |
| `data.listedAt` | string | no |  |
| `data.verified` | boolean | yes |  |
| `data.verifiedAt` | string | no |  |
| `data.monetization` | string | yes |  |
| `data.revShareBps` | number | no |  |
| `data.revShareCapCents` | number | no |  |
| `data.revShareMinOrderCents` | number | no |  |
| `data.payoutMethod` | string | yes |  |
| `data.payoutState` | string | yes |  |
| `data.ownerStorefrontId` | string | no |  |
| `data.needsStoreChoice` | boolean | yes |  |
| `data.createdAt` | string | yes |  |
| `data.revokedAt` | string | no |  |
| `meta` | object | yes |  |
| `meta.stores` | GetDeveloperAppResponseMetaStores[] | yes |  |
| `meta.stores.id` | string | yes |  |
| `meta.stores.name` | string | yes |  |
| `meta.stores.slug` | string | yes |  |
| `meta.stores.isDefault` | boolean | yes |  |

```json
{
  "data": {
    "installs": 0,
    "lifetimeEarningsCents": 0,
    "status": "live",
    "storeName": "string",
    "id": "string",
    "name": "string",
    "description": "string",
    "homepageUrl": "string",
    "logoUrl": "string",
    "clientId": "string",
    "clientSecretPrefix": "string",
    "secretRotatedAt": "2024-01-01T00:00:00Z",
    "redirectUris": [
      "string"
    ],
    "scopes": [
      "string"
    ],
    "isPublic": true,
    "tagline": "string",
    "category": "string",
    "screenshots": [
      "string"
    ],
    "supportEmail": "string",
    "supportUrl": "string",
    "privacyUrl": "string",
    "termsUrl": "string",
    "listingStatus": "string",
    "slug": "string",
    "audience": "string",
    "audienceOverride": "string",
    "bannerUrl": "string",
    "longDescription": "string",
    "docsLinks": [
      {
        "label": "string",
        "url": "string"
      }
    ],
    "demoVideoUrl": "string",
    "pricingNote": "string",
    "installUrl": "string",
    "featured": true,
    "listedAt": "2024-01-01T00:00:00Z",
    "verified": true,
    "verifiedAt": "2024-01-01T00:00:00Z",
    "monetization": "string",
    "revShareBps": 0,
    "revShareCapCents": 0,
    "revShareMinOrderCents": 0,
    "payoutMethod": "string",
    "payoutState": "string",
    "ownerStorefrontId": "string",
    "needsStoreChoice": true,
    "createdAt": "2024-01-01T00:00:00Z",
    "revokedAt": "2024-01-01T00:00:00Z"
  },
  "meta": {
    "stores": [
      {
        "id": "string",
        "name": "string",
        "slug": "string",
        "isDefault": true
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
curl -X GET "https://crossly.net/api/v1/developer/apps/{appId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}', {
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
    "https://crossly.net/api/v1/developer/apps/{appId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/developer/apps/{appId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}')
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getdeveloperapp](https://crossly.net/docs/ref-getdeveloperapp). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
