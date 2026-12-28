<!-- Synced from https://crossly.net/docs/ref-getlistingphotocleanup.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A photo cleanup's progress and every photo it replaced (sourceUrl → url, with the variant id to revert).

> Read this page on crossly.net: **[crossly.net/docs/ref-getlistingphotocleanup](https://crossly.net/docs/ref-getlistingphotocleanup)**, the always-current version.

## A photo cleanup's progress and every photo it replaced (sourceUrl → url, with the variant id to revert).

**`GET https://crossly.net/api/v1/listings/photos/cleanup/{jobId}`** — A photo cleanup's progress and every photo it replaced (sourceUrl → url, with the variant id to revert).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `jobId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `jobId` | string | yes |  |
| `status` | string | yes | One of: `partial` \| `running` \| `completed` \| `failed` \| `queued`. |
| `ops` | string[] | yes |  |
| `photoScope` | string | yes | One of: `all` \| `cover`. |
| `totalItems` | number | yes |  |
| `completedItems` | number | yes |  |
| `failedItems` | number | yes |  |
| `lastError` | string | no |  |
| `variants` | CreateListingPhotoVariantRevertResponse[] | yes |  |
| `variants.id` | string | yes |  |
| `variants.listingId` | string | no |  |
| `variants.batchItemId` | string | no | Set for a bulk-list batch item instead of a listing. |
| `variants.position` | number | yes |  |
| `variants.sourceUrl` | string | yes | The photo this one replaced. Revert puts it back. |
| `variants.originalUrl` | string | yes | The first photo of the chain (the seller's own upload), when edits were stacked. |
| `variants.url` | string | yes |  |
| `variants.ops` | string[] | yes |  |
| `variants.status` | string | yes | One of: `applied` \| `reverted`. |
| `variants.createdAt` | string | yes |  |
| `createdAt` | string | yes |  |
| `finishedAt` | string | no |  |

```json
{
  "jobId": "string",
  "status": "partial",
  "ops": [
    "string"
  ],
  "photoScope": "all",
  "totalItems": 0,
  "completedItems": 0,
  "failedItems": 0,
  "lastError": "string",
  "variants": [
    {
      "id": "string",
      "listingId": "string",
      "batchItemId": "string",
      "position": 0,
      "sourceUrl": "string",
      "originalUrl": "string",
      "url": "string",
      "ops": [
        "string"
      ],
      "status": "applied",
      "createdAt": "string"
    }
  ],
  "createdAt": "string",
  "finishedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/listings/photos/cleanup/{jobId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/photos/cleanup/{jobId}', {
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
    "https://crossly.net/api/v1/listings/photos/cleanup/{jobId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/listings/photos/cleanup/{jobId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/photos/cleanup/{jobId}');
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

uri = URI('https://crossly.net/api/v1/listings/photos/cleanup/{jobId}')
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
    .uri(URI.create("https://crossly.net/api/v1/listings/photos/cleanup/{jobId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getlistingphotocleanup](https://crossly.net/docs/ref-getlistingphotocleanup). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
