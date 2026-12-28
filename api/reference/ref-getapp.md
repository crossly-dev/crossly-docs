<!-- Synced from https://crossly.net/docs/ref-getapp.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Get one listed app by client id or profile slug. 404 if it is not in the directory.

> Read this page on crossly.net: **[crossly.net/docs/ref-getapp](https://crossly.net/docs/ref-getapp)**, the always-current version.

## Get one listed app by client id or profile slug. 404 if it is not in the directory.

**`GET https://crossly.net/api/v1/apps/{clientId}`** — Get one listed app by client id or profile slug. 404 if it is not in the directory.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `clientId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `clientId` | string | yes |  |
| `slug` | string | no |  |
| `name` | string | yes |  |
| `tagline` | string | no |  |
| `description` | string | no | The one-line description the consent screen shows. |
| `longDescription` | string | no | Markdown. Render it sanitized (no raw HTML). |
| `category` | string | no |  |
| `audience` | string | yes | One of: `both` \| `seller` \| `buyer`. |
| `logoUrl` | string | no |  |
| `bannerUrl` | string | no |  |
| `screenshots` | string[] | yes |  |
| `demoVideoUrl` | string | no |  |
| `verified` | boolean | yes |  |
| `featured` | boolean | yes |  |
| `developerName` | string | no | "Built by" (api-kit lib/oauth-provider/developer-name.ts): the app's developer name, its store, its owner. |
| `scopes` | string[] | yes |  |
| `capabilities` | ListAppsItemCapabilities[] | yes | "What it can access": each scope in the consent screen's own words. |
| `capabilities.id` | string | yes |  |
| `capabilities.label` | string | yes |  |
| `capabilities.description` | string | yes |  |
| `monetization` | string | yes |  |
| `revShareBps` | number | no |  |
| `revShareCapCents` | number | no |  |
| `revShareMinOrderCents` | number | no |  |
| `revShareSummary` | string | no | The consent screen's revenue-share line, or null for a free app. |
| `pricingNote` | string | no |  |
| `homepageUrl` | string | no |  |
| `installUrl` | string | no | Where Install sends a person: the app's install URL, else its https homepage. Null = nowhere. |
| `supportEmail` | string | no |  |
| `supportUrl` | string | no |  |
| `privacyUrl` | string | no |  |
| `termsUrl` | string | no |  |
| `docsLinks` | LabelUrl[] | yes |  |
| `docsLinks.label` | string | yes |  |
| `docsLinks.url` | string | yes |  |
| `installCount` | number | yes | Live connections (grants not revoked). |
| `listedAt` | string | no |  |
| `profilePath` | string | yes | The canonical profile path, e.g. `/seller-apps/labelbot`. |

```json
{
  "clientId": "string",
  "slug": "string",
  "name": "string",
  "tagline": "string",
  "description": "string",
  "longDescription": "string",
  "category": "string",
  "audience": "both",
  "logoUrl": "string",
  "bannerUrl": "string",
  "screenshots": [
    "string"
  ],
  "demoVideoUrl": "string",
  "verified": true,
  "featured": true,
  "developerName": "string",
  "scopes": [
    "string"
  ],
  "capabilities": [
    {
      "id": "string",
      "label": "string",
      "description": "string"
    }
  ],
  "monetization": "string",
  "revShareBps": 0,
  "revShareCapCents": 0,
  "revShareMinOrderCents": 0,
  "revShareSummary": "string",
  "pricingNote": "string",
  "homepageUrl": "string",
  "installUrl": "string",
  "supportEmail": "string",
  "supportUrl": "string",
  "privacyUrl": "string",
  "termsUrl": "string",
  "docsLinks": [
    {
      "label": "string",
      "url": "string"
    }
  ],
  "installCount": 0,
  "listedAt": "string",
  "profilePath": "string"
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
curl -X GET "https://crossly.net/api/v1/apps/{clientId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/apps/{clientId}', {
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
    "https://crossly.net/api/v1/apps/{clientId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/apps/{clientId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/apps/{clientId}');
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

uri = URI('https://crossly.net/api/v1/apps/{clientId}')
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
    .uri(URI.create("https://crossly.net/api/v1/apps/{clientId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getapp](https://crossly.net/docs/ref-getapp). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
