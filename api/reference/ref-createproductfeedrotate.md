<!-- Synced from https://crossly.net/docs/ref-createproductfeedrotate.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Give the feed a new secret URL. The old URL keeps answering for graceHours (default: the feed’s setting; 0 = stops at once).

> Read this page on crossly.net: **[crossly.net/docs/ref-createproductfeedrotate](https://crossly.net/docs/ref-createproductfeedrotate)**, the always-current version.

## Give the feed a new secret URL. The old URL keeps answering for graceHours (default: the feed’s setting; 0 = stops at once).

**`POST https://crossly.net/api/v1/product-feeds/{id}/rotate`** — Give the feed a new secret URL. The old URL keeps answering for graceHours (default: the feed’s setting; 0 = stops at once).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `graceHours` | number | no | Keep the old URL answering this many hours (0 = dead at once). Absent = the feed's own setting. |

```json
{
  "graceHours": 0
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/product-feeds`.

```json
{
  "id": "string",
  "storefrontId": "string",
  "channel": "json",
  "channelLabel": "string",
  "kind": "marketplace",
  "name": "string",
  "format": "json",
  "formats": [
    "json"
  ],
  "formatLabels": {
    "json": "string",
    "csv": "string",
    "xml": "string",
    "tsv": "string",
    "atom": "string"
  },
  "enabled": true,
  "url": "string",
  "urls": {
    "json": "string",
    "csv": "string",
    "xml": "string",
    "tsv": "string",
    "atom": "string"
  },
  "destination": "string",
  "recommendedSchedule": "string",
  "filters": {
    "includeCategories": [
      "string"
    ],
    "excludeCategories": [
      "string"
    ],
    "includeBrands": [
      "string"
    ],
    "excludeBrands": [
      "string"
    ],
    "includeTags": [
      "string"
    ],
    "excludeTags": [
      "string"
    ],
    "includeListingIds": [
      "string"
    ],
    "excludeListingIds": [
      "string"
    ],
    "minPrice": 0,
    "maxPrice": 0,
    "includeOutOfStock": true,
    "minQuantity": 0,
    "statuses": [
      "out_of_stock"
    ],
    "conditions": [
      "new"
    ],
    "onPlatforms": [
      "string"
    ],
    "notOnPlatforms": [
      "string"
    ],
    "listedWithinDays": 0
  },
  "settings": {
    "fallbackBrand": "string",
    "idPrefix": "string",
    "fieldMap": {},
    "defaultGoogleCategory": "string",
    "columns": [
      "string"
    ],
    "currency": "string",
    "targetCountry": "string",
    "language": "string",
    "shipping": [
      {
        "country": "string",
        "region": "string",
        "service": "string",
        "price": 0
      }
    ],
    "images": {
      "primaryIndex": 0,
      "maxAdditional": 0,
      "skipVideos": true
    },
    "utm": {
      "enabled": true,
      "source": "string",
      "medium": "string",
      "campaign": "string",
      "content": "string",
      "term": "string"
    },
    "refresh": {
      "mode": "string"
    },
    "rotationGraceHours": 0
  },
  "tokenRotatedAt": "string",
  "previousUrlExpiresAt": "string",
  "lastFetchedAt": "string",
  "lastFetchedBy": "string",
  "fetchCount": 0,
  "lastItemCount": 0,
  "lastStats": {
    "items": 0,
    "itemsWithErrors": 0,
    "issues": {
      "invalid_link": 0,
      "missing_image": 0,
      "missing_title": 0,
      "missing_price": 0,
      "missing_description": 0,
      "missing_brand": 0,
      "missing_gtin": 0,
      "missing_category": 0,
      "invalid_gtin": 0,
      "missing_link": 0,
      "title_too_long": 0,
      "description_too_long": 0
    },
    "generatedAt": "string"
  },
  "createdAt": "string",
  "updatedAt": "string"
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
curl -X POST "https://crossly.net/api/v1/product-feeds/{id}/rotate" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"graceHours":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/product-feeds/{id}/rotate', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"graceHours":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/product-feeds/{id}/rotate",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"graceHours": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/product-feeds/{id}/rotate", strings.NewReader(`{"graceHours":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/product-feeds/{id}/rotate');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"graceHours":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/product-feeds/{id}/rotate')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"graceHours":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/product-feeds/{id}/rotate"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"graceHours\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createproductfeedrotate](https://crossly.net/docs/ref-createproductfeedrotate). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
