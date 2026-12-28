<!-- Synced from https://crossly.net/docs/ref-gettoolboxasset.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One asset: versions, credits (assets it includes), licence, contents, your purchase.

> Read this page on crossly.net: **[crossly.net/docs/ref-gettoolboxasset](https://crossly.net/docs/ref-gettoolboxasset)**, the always-current version.

## One asset: versions, credits (assets it includes), licence, contents, your purchase.

**`GET https://crossly.net/api/v1/toolbox/assets/{assetId}`** — One asset: versions, credits (assets it includes), licence, contents, your purchase.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `assetId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.status` | string | yes |  |
| `data.versions` | GetToolboxAssetResponseDataVersions[] | yes |  |
| `data.versions.number` | number | yes |  |
| `data.versions.notes` | string | yes |  |
| `data.versions.reviewState` | string | yes |  |
| `data.versions.createdAt` | string | yes |  |
| `data.credits` | CreateToolboxAssetUseResponseDataCredits[] | yes |  |
| `data.credits.assetId` | string | yes |  |
| `data.credits.versionNumber` | number | no |  |
| `data.credits.authorUserId` | string | yes |  |
| `data.credits.name` | string | yes |  |
| `data.credits.priceCents` | number | yes |  |
| `data.licence` | string | yes |  |
| `data.nodeCount` | number | yes |  |
| `data.hasScripts` | boolean | yes |  |
| `data.classes` | object | yes | Class → count over the live payload, for the preview. |
| `data.purchase` | object | no |  |
| `data.purchase.id` | string | yes |  |
| `data.purchase.status` | string | yes |  |
| `data.purchase.paidAt` | string | no |  |
| `data.purchase.refundableUntil` | string | no |  |
| `data.id` | string | yes |  |
| `data.kind` | string | yes | One of: `image` \| `model` \| `script` \| `package` \| `sound` \| `animation`. |
| `data.name` | string | yes |  |
| `data.description` | string | yes |  |
| `data.tags` | string[] | yes |  |
| `data.priceCents` | number | yes |  |
| `data.author` | object | yes |  |
| `data.author.userId` | string | yes |  |
| `data.author.handle` | string | no |  |
| `data.author.displayName` | string | no |  |
| `data.installs` | number | yes |  |
| `data.rating` | object | yes | 1172 ratings: average stars (null before the first) and how many. |
| `data.rating.average` | number | no |  |
| `data.rating.count` | number | yes |  |
| `data.thumbnailUrl` | string | no |  |
| `data.version` | number | yes | Live version number (0 while the first is in review). |
| `data.updatedAt` | string | yes |  |
| `data.owned` | boolean | yes | May the viewer insert it: free, theirs, or licensed. |

```json
{
  "data": {
    "status": "string",
    "versions": [
      {
        "number": 0,
        "notes": "string",
        "reviewState": "string",
        "createdAt": "string"
      }
    ],
    "credits": [
      {
        "assetId": "string",
        "versionNumber": 0,
        "authorUserId": "string",
        "name": "string",
        "priceCents": 0
      }
    ],
    "licence": "string",
    "nodeCount": 0,
    "hasScripts": true,
    "classes": {},
    "purchase": {
      "id": "string",
      "status": "string",
      "paidAt": "string",
      "refundableUntil": "string"
    },
    "id": "string",
    "kind": "image",
    "name": "string",
    "description": "string",
    "tags": [
      "string"
    ],
    "priceCents": 0,
    "author": {
      "userId": "string",
      "handle": "string",
      "displayName": "string"
    },
    "installs": 0,
    "rating": {
      "average": 0,
      "count": 0
    },
    "thumbnailUrl": "string",
    "version": 0,
    "updatedAt": "string",
    "owned": true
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
curl -X GET "https://crossly.net/api/v1/toolbox/assets/{assetId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/toolbox/assets/{assetId}', {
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
    "https://crossly.net/api/v1/toolbox/assets/{assetId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/toolbox/assets/{assetId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/toolbox/assets/{assetId}');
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

uri = URI('https://crossly.net/api/v1/toolbox/assets/{assetId}')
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
    .uri(URI.create("https://crossly.net/api/v1/toolbox/assets/{assetId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-gettoolboxasset](https://crossly.net/docs/ref-gettoolboxasset). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
