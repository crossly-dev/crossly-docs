<!-- Synced from https://crossly.net/docs/ref-createdeveloperapp.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Register an OAuth app for one of your stores (storefrontId; default: the store in X-Storefront-Id, else your default store). The store is paid what the app earns. clientSecret is returned ONCE.

> Read this page on crossly.net: **[crossly.net/docs/ref-createdeveloperapp](https://crossly.net/docs/ref-createdeveloperapp)**, the always-current version.

## Register an OAuth app for one of your stores (storefrontId; default: the store in X-Storefront-Id, else your default store). The store is paid what the app earns. clientSecret is returned ONCE.

**`POST https://crossly.net/api/v1/developer/apps`** — Register an OAuth app for one of your stores (storefrontId; default: the store in X-Storefront-Id, else your default store). The store is paid what the app earns. clientSecret is returned ONCE.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `description` | string | no |  |
| `homepageUrl` | string | no |  |
| `logoUrl` | string | no |  |
| `redirectUris` | string[] | yes |  |
| `scopes` | string[] | yes |  |
| `isPublic` | boolean | no | Default: `false`. |
| `tagline` | string | no |  |
| `category` | string | no |  |
| `screenshots` | string[] | no |  |
| `supportEmail` | string | no |  |
| `supportUrl` | string | no |  |
| `privacyUrl` | string | no |  |
| `termsUrl` | string | no |  |
| `monetization` | string | no | One of: `free` \| `revenue_share`. |
| `revShareBps` | integer | no |  |
| `revShareCapCents` | integer | no |  |
| `revShareMinOrderCents` | integer | no |  |
| `payoutMethod` | string | no | One of: `external` \| `cbx`. |
| `storefrontId` | string | no |  |

```json
{
  "name": "string",
  "description": "string",
  "homepageUrl": "string",
  "logoUrl": "string",
  "redirectUris": [
    "string"
  ],
  "scopes": [
    "string"
  ],
  "isPublic": false,
  "tagline": "string",
  "category": "string",
  "screenshots": [
    "string"
  ],
  "supportEmail": "string",
  "supportUrl": "string",
  "privacyUrl": "string",
  "termsUrl": "string",
  "monetization": "free",
  "revShareBps": 0,
  "revShareCapCents": 0,
  "revShareMinOrderCents": 0,
  "payoutMethod": "external",
  "storefrontId": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.clientSecret` | string | no |  |
| `data.clientId` | string | yes |  |
| `data.storeName` | string | yes |  |
| `data.description` | string | no |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.revokedAt` | string | no |  |
| `data.verifiedAt` | string | no |  |
| `data.scopes` | string[] | yes |  |
| `data.slug` | string | no |  |
| `data.category` | string | no |  |
| `data.payoutMethod` | string | yes |  |
| `data.listedAt` | string | no |  |
| `data.verified` | boolean | yes |  |
| `data.featured` | boolean | yes |  |
| `data.audience` | string | yes |  |
| `data.isPublic` | boolean | yes |  |
| `data.termsUrl` | string | no |  |
| `data.tagline` | string | no |  |
| `data.listingStatus` | string | yes |  |
| `data.logoUrl` | string | no |  |
| `data.homepageUrl` | string | no |  |
| `data.revShareBps` | number | no |  |
| `data.supportUrl` | string | no |  |
| `data.privacyUrl` | string | no |  |
| `data.secretRotatedAt` | string | no |  |
| `data.bannerUrl` | string | no |  |
| `data.ownerStorefrontId` | string | no |  |
| `data.needsStoreChoice` | boolean | yes |  |
| `data.clientSecretPrefix` | string | yes |  |
| `data.redirectUris` | string[] | yes |  |
| `data.screenshots` | string[] | yes |  |
| `data.supportEmail` | string | no |  |
| `data.audienceOverride` | string | no |  |
| `data.longDescription` | string | no |  |
| `data.docsLinks` | LabelUrl[] | yes |  |
| `data.docsLinks.label` | string | yes |  |
| `data.docsLinks.url` | string | yes |  |
| `data.demoVideoUrl` | string | no |  |
| `data.pricingNote` | string | no |  |
| `data.installUrl` | string | no |  |
| `data.monetization` | string | yes |  |
| `data.revShareCapCents` | number | no |  |
| `data.revShareMinOrderCents` | number | no |  |
| `data.payoutState` | string | yes |  |

```json
{
  "data": {
    "clientSecret": "string",
    "clientId": "string",
    "storeName": "string",
    "description": "string",
    "id": "string",
    "name": "string",
    "createdAt": "2024-01-01T00:00:00Z",
    "revokedAt": "2024-01-01T00:00:00Z",
    "verifiedAt": "2024-01-01T00:00:00Z",
    "scopes": [
      "string"
    ],
    "slug": "string",
    "category": "string",
    "payoutMethod": "string",
    "listedAt": "2024-01-01T00:00:00Z",
    "verified": true,
    "featured": true,
    "audience": "string",
    "isPublic": true,
    "termsUrl": "string",
    "tagline": "string",
    "listingStatus": "string",
    "logoUrl": "string",
    "homepageUrl": "string",
    "revShareBps": 0,
    "supportUrl": "string",
    "privacyUrl": "string",
    "secretRotatedAt": "2024-01-01T00:00:00Z",
    "bannerUrl": "string",
    "ownerStorefrontId": "string",
    "needsStoreChoice": true,
    "clientSecretPrefix": "string",
    "redirectUris": [
      "string"
    ],
    "screenshots": [
      "string"
    ],
    "supportEmail": "string",
    "audienceOverride": "string",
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
    "monetization": "string",
    "revShareCapCents": 0,
    "revShareMinOrderCents": 0,
    "payoutState": "string"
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
curl -X POST "https://crossly.net/api/v1/developer/apps" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","description":"string","homepageUrl":"string","logoUrl":"string","redirectUris":["string"],"scopes":["string"],"isPublic":false,"tagline":"string","category":"string","screenshots":["string"],"supportEmail":"string","supportUrl":"string","privacyUrl":"string","termsUrl":"string","monetization":"free","revShareBps":0,"revShareCapCents":0,"revShareMinOrderCents":0,"payoutMethod":"external","storefrontId":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","description":"string","homepageUrl":"string","logoUrl":"string","redirectUris":["string"],"scopes":["string"],"isPublic":false,"tagline":"string","category":"string","screenshots":["string"],"supportEmail":"string","supportUrl":"string","privacyUrl":"string","termsUrl":"string","monetization":"free","revShareBps":0,"revShareCapCents":0,"revShareMinOrderCents":0,"payoutMethod":"external","storefrontId":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/developer/apps",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "description": "string", "homepageUrl": "string", "logoUrl": "string", "redirectUris": ["string"], "scopes": ["string"], "isPublic": False, "tagline": "string", "category": "string", "screenshots": ["string"], "supportEmail": "string", "supportUrl": "string", "privacyUrl": "string", "termsUrl": "string", "monetization": "free", "revShareBps": 0, "revShareCapCents": 0, "revShareMinOrderCents": 0, "payoutMethod": "external", "storefrontId": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/developer/apps", strings.NewReader(`{"name":"string","description":"string","homepageUrl":"string","logoUrl":"string","redirectUris":["string"],"scopes":["string"],"isPublic":false,"tagline":"string","category":"string","screenshots":["string"],"supportEmail":"string","supportUrl":"string","privacyUrl":"string","termsUrl":"string","monetization":"free","revShareBps":0,"revShareCapCents":0,"revShareMinOrderCents":0,"payoutMethod":"external","storefrontId":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","description":"string","homepageUrl":"string","logoUrl":"string","redirectUris":["string"],"scopes":["string"],"isPublic":false,"tagline":"string","category":"string","screenshots":["string"],"supportEmail":"string","supportUrl":"string","privacyUrl":"string","termsUrl":"string","monetization":"free","revShareBps":0,"revShareCapCents":0,"revShareMinOrderCents":0,"payoutMethod":"external","storefrontId":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/developer/apps')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","description":"string","homepageUrl":"string","logoUrl":"string","redirectUris":["string"],"scopes":["string"],"isPublic":false,"tagline":"string","category":"string","screenshots":["string"],"supportEmail":"string","supportUrl":"string","privacyUrl":"string","termsUrl":"string","monetization":"free","revShareBps":0,"revShareCapCents":0,"revShareMinOrderCents":0,"payoutMethod":"external","storefrontId":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"description\":\"string\",\"homepageUrl\":\"string\",\"logoUrl\":\"string\",\"redirectUris\":[\"string\"],\"scopes\":[\"string\"],\"isPublic\":false,\"tagline\":\"string\",\"category\":\"string\",\"screenshots\":[\"string\"],\"supportEmail\":\"string\",\"supportUrl\":\"string\",\"privacyUrl\":\"string\",\"termsUrl\":\"string\",\"monetization\":\"free\",\"revShareBps\":0,\"revShareCapCents\":0,\"revShareMinOrderCents\":0,\"payoutMethod\":\"external\",\"storefrontId\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createdeveloperapp](https://crossly.net/docs/ref-createdeveloperapp). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
