<!-- Synced from https://crossly.net/docs/ref-getproductfeedfetch.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Who fetched the feed and when (90 days): the channel, status, served from copy or live, item count, size.

> Read this page on crossly.net: **[crossly.net/docs/ref-getproductfeedfetch](https://crossly.net/docs/ref-getproductfeedfetch)**, the always-current version.

## Who fetched the feed and when (90 days): the channel, status, served from copy or live, item count, size.

**`GET https://crossly.net/api/v1/product-feeds/{id}/fetches`** — Who fetched the feed and when (90 days): the channel, status, served from copy or live, item count, size.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `before` | query | string | no |  |
| `limit` | query | integer | no |  |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fetches` | GetProductFeedFetchResponseFetches[] | yes |  |
| `fetches.id` | string | yes |  |
| `fetches.fetchedAt` | string | yes |  |
| `fetches.fetcher` | string | yes | One of: `google` \| `other` \| `tiktok` \| `meta` \| `pinterest` \| `bing` \| `snapchat` \| `feed_reader` \| `browser`. |
| `fetches.fetcherLabel` | string | yes |  |
| `fetches.userAgent` | string | no |  |
| `fetches.client` | string | no | Short hash: the same value = the same address. |
| `fetches.format` | string | yes |  |
| `fetches.status` | number | yes |  |
| `fetches.servedFrom` | string | yes |  |
| `fetches.tokenKind` | string | yes |  |
| `fetches.itemCount` | number | no |  |
| `fetches.bytes` | number | no |  |
| `fetches.durationMs` | number | no |  |
| `nextCursor` | string | no |  |
| `byFetcher` | GetProductFeedFetchResponseByFetcher[] | yes |  |
| `byFetcher.fetcher` | string | yes | One of: `google` \| `other` \| `tiktok` \| `meta` \| `pinterest` \| `bing` \| `snapchat` \| `feed_reader` \| `browser`. |
| `byFetcher.label` | string | yes |  |
| `byFetcher.count` | number | yes |  |
| `byFetcher.lastAt` | string | yes |  |

```json
{
  "fetches": [
    {
      "id": "string",
      "fetchedAt": "string",
      "fetcher": "google",
      "fetcherLabel": "string",
      "userAgent": "string",
      "client": "string",
      "format": "string",
      "status": 0,
      "servedFrom": "string",
      "tokenKind": "string",
      "itemCount": 0,
      "bytes": 0,
      "durationMs": 0
    }
  ],
  "nextCursor": "string",
  "byFetcher": [
    {
      "fetcher": "google",
      "label": "string",
      "count": 0,
      "lastAt": "string"
    }
  ]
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
curl -X GET "https://crossly.net/api/v1/product-feeds/{id}/fetches" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/product-feeds/{id}/fetches', {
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
    "https://crossly.net/api/v1/product-feeds/{id}/fetches",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/product-feeds/{id}/fetches", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/product-feeds/{id}/fetches');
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

uri = URI('https://crossly.net/api/v1/product-feeds/{id}/fetches')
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
    .uri(URI.create("https://crossly.net/api/v1/product-feeds/{id}/fetches"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getproductfeedfetch](https://crossly.net/docs/ref-getproductfeedfetch). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
