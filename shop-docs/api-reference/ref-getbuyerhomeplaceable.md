<!-- Synced from https://crossly.net/shop/docs/ref-getbuyerhomeplaceable.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What you could place in your home: your items and delivered furniture.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyerhomeplaceable](https://crossly.net/shop/docs/ref-getbuyerhomeplaceable)**, the always-current version.

## What you could place in your home: your items and delivered furniture.

**`GET https://crossly.net/api/v1/buyer/home/placeable`** — What you could place in your home: your items and delivered furniture.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.items` | GetBuyerHomePlaceableResponseDataItems[] | yes |  |
| `data.items.ref` | object | yes |  |
| `data.items.title` | string | yes |  |
| `data.items.imageUrl` | string | no |  |
| `data.items.grade` | string | no |  |
| `data.items.listed` | boolean | yes |  |
| `data.items.model` | string | no |  |
| `data.items.crossly` | boolean | no |  |
| `data.items.space` | string | no |  |
| `data.items.market` | string | no |  |
| `data.items.object` | string | no |  |
| `data.furniture` | GetBuyerHomePlaceableResponseDataItems[] | yes |  |
| `data.furniture.ref` | object | yes |  |
| `data.furniture.title` | string | yes |  |
| `data.furniture.imageUrl` | string | no |  |
| `data.furniture.grade` | string | no |  |
| `data.furniture.listed` | boolean | yes |  |
| `data.furniture.model` | string | no |  |
| `data.furniture.crossly` | boolean | no |  |
| `data.furniture.space` | string | no |  |
| `data.furniture.market` | string | no |  |
| `data.furniture.object` | string | no |  |

```json
{
  "data": {
    "items": [
      {
        "ref": {
          "kind": "vault",
          "id": "string"
        },
        "title": "string",
        "imageUrl": "string",
        "grade": "string",
        "listed": true,
        "model": "string",
        "crossly": true,
        "space": "string",
        "market": "string",
        "object": "string"
      }
    ],
    "furniture": [
      {
        "ref": {
          "kind": "vault",
          "id": "string"
        },
        "title": "string",
        "imageUrl": "string",
        "grade": "string",
        "listed": true,
        "model": "string",
        "crossly": true,
        "space": "string",
        "market": "string",
        "object": "string"
      }
    ]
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
curl -X GET "https://crossly.net/api/v1/buyer/home/placeable" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/home/placeable', {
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
    "https://crossly.net/api/v1/buyer/home/placeable",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/home/placeable", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/home/placeable');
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

uri = URI('https://crossly.net/api/v1/buyer/home/placeable')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/home/placeable"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyerhomeplaceable](https://crossly.net/shop/docs/ref-getbuyerhomeplaceable). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
