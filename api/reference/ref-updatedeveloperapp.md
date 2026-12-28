<!-- Synced from https://crossly.net/docs/ref-updatedeveloperapp.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Edit an app's name, redirect URIs, scopes and revenue share. Existing installs keep the terms they agreed to.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatedeveloperapp](https://crossly.net/docs/ref-updatedeveloperapp)**, the always-current version.

## Edit an app's name, redirect URIs, scopes and revenue share. Existing installs keep the terms they agreed to.

**`PATCH https://crossly.net/api/v1/developer/apps/{appId}`** — Edit an app's name, redirect URIs, scopes and revenue share. Existing installs keep the terms they agreed to.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `appId` | path | string | yes |  |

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
  "payoutMethod": "external"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.ok` | boolean | yes |  |
| `data.listingStatus` | string | yes |  |
| `data.reReview` | UpdateDeveloperAppResponseDataReReviewItem[] | yes |  |

```json
{
  "data": {
    "ok": true,
    "listingStatus": "string",
    "reReview": [
      "name"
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
curl -X PATCH "https://crossly.net/api/v1/developer/apps/{appId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","description":"string","homepageUrl":"string","logoUrl":"string","redirectUris":["string"],"scopes":["string"],"isPublic":false,"tagline":"string","category":"string","screenshots":["string"],"supportEmail":"string","supportUrl":"string","privacyUrl":"string","termsUrl":"string","monetization":"free","revShareBps":0,"revShareCapCents":0,"revShareMinOrderCents":0,"payoutMethod":"external"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","description":"string","homepageUrl":"string","logoUrl":"string","redirectUris":["string"],"scopes":["string"],"isPublic":false,"tagline":"string","category":"string","screenshots":["string"],"supportEmail":"string","supportUrl":"string","privacyUrl":"string","termsUrl":"string","monetization":"free","revShareBps":0,"revShareCapCents":0,"revShareMinOrderCents":0,"payoutMethod":"external"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/developer/apps/{appId}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "description": "string", "homepageUrl": "string", "logoUrl": "string", "redirectUris": ["string"], "scopes": ["string"], "isPublic": False, "tagline": "string", "category": "string", "screenshots": ["string"], "supportEmail": "string", "supportUrl": "string", "privacyUrl": "string", "termsUrl": "string", "monetization": "free", "revShareBps": 0, "revShareCapCents": 0, "revShareMinOrderCents": 0, "payoutMethod": "external"},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/developer/apps/{appId}", strings.NewReader(`{"name":"string","description":"string","homepageUrl":"string","logoUrl":"string","redirectUris":["string"],"scopes":["string"],"isPublic":false,"tagline":"string","category":"string","screenshots":["string"],"supportEmail":"string","supportUrl":"string","privacyUrl":"string","termsUrl":"string","monetization":"free","revShareBps":0,"revShareCapCents":0,"revShareMinOrderCents":0,"payoutMethod":"external"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","description":"string","homepageUrl":"string","logoUrl":"string","redirectUris":["string"],"scopes":["string"],"isPublic":false,"tagline":"string","category":"string","screenshots":["string"],"supportEmail":"string","supportUrl":"string","privacyUrl":"string","termsUrl":"string","monetization":"free","revShareBps":0,"revShareCapCents":0,"revShareMinOrderCents":0,"payoutMethod":"external"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","description":"string","homepageUrl":"string","logoUrl":"string","redirectUris":["string"],"scopes":["string"],"isPublic":false,"tagline":"string","category":"string","screenshots":["string"],"supportEmail":"string","supportUrl":"string","privacyUrl":"string","termsUrl":"string","monetization":"free","revShareBps":0,"revShareCapCents":0,"revShareMinOrderCents":0,"payoutMethod":"external"}'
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
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"name\":\"string\",\"description\":\"string\",\"homepageUrl\":\"string\",\"logoUrl\":\"string\",\"redirectUris\":[\"string\"],\"scopes\":[\"string\"],\"isPublic\":false,\"tagline\":\"string\",\"category\":\"string\",\"screenshots\":[\"string\"],\"supportEmail\":\"string\",\"supportUrl\":\"string\",\"privacyUrl\":\"string\",\"termsUrl\":\"string\",\"monetization\":\"free\",\"revShareBps\":0,\"revShareCapCents\":0,\"revShareMinOrderCents\":0,\"payoutMethod\":\"external\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatedeveloperapp](https://crossly.net/docs/ref-updatedeveloperapp). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
