<!-- Synced from https://crossly.net/shop/docs/ref-getbuyerboardshared.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A shared outfit board, by its link token.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyerboardshared](https://crossly.net/shop/docs/ref-getbuyerboardshared)**, the always-current version.

## A shared outfit board, by its link token.

**`GET https://crossly.net/api/v1/buyer/boards/shared/{token}`** — A shared outfit board, by its link token.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `token` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.title` | string | yes |  |
| `data.description` | string | no |  |
| `data.isPublic` | boolean | yes |  |
| `data.shareToken` | string | no |  |
| `data.coverUrl` | string | no |  |
| `data.ownerName` | string | yes |  |
| `data.mine` | boolean | yes |  |
| `data.items` | BuyerBoardResponseDataItems[] | yes |  |
| `data.items.platformListingId` | string | yes |  |
| `data.items.slug` | string | no |  |
| `data.items.title` | string | no |  |
| `data.items.priceCents` | number | yes |  |
| `data.items.imageUrl` | string | no |  |
| `data.items.available` | boolean | yes |  |
| `data.items.x` | number | yes |  |
| `data.items.y` | number | yes |  |
| `data.items.w` | number | yes |  |
| `data.items.z` | number | yes |  |
| `data.items.note` | string | no |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "title": "string",
    "description": "string",
    "isPublic": true,
    "shareToken": "string",
    "coverUrl": "string",
    "ownerName": "string",
    "mine": true,
    "items": [
      {
        "platformListingId": "string",
        "slug": "string",
        "title": "string",
        "priceCents": 0,
        "imageUrl": "string",
        "available": true,
        "x": 0,
        "y": 0,
        "w": 0,
        "z": 0,
        "note": "string"
      }
    ],
    "updatedAt": "string"
  }
}
```

**400** — Error

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X GET "https://crossly.net/api/v1/buyer/boards/shared/{token}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/boards/shared/{token}', {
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
    "https://crossly.net/api/v1/buyer/boards/shared/{token}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/boards/shared/{token}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/boards/shared/{token}');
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

uri = URI('https://crossly.net/api/v1/buyer/boards/shared/{token}')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/boards/shared/{token}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyerboardshared](https://crossly.net/shop/docs/ref-getbuyerboardshared). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
