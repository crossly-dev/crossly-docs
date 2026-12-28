<!-- Synced from https://crossly.net/shop/docs/ref-updatebuyerboardlayout.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Replace a board’s layout: items by platform listing id or slug, with x, y, w (0–1) and z. At most 40.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-updatebuyerboardlayout](https://crossly.net/shop/docs/ref-updatebuyerboardlayout)**, the always-current version.

## Replace a board’s layout: items by platform listing id or slug, with x, y, w (0–1) and z. At most 40.

**`PUT https://crossly.net/api/v1/buyer/boards/{id}/layout`** — Replace a board’s layout: items by platform listing id or slug, with x, y, w (0–1) and z. At most 40.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `items` | UpdateBuyerBoardLayoutRequestItems[] | yes |  |
| `items.platformListingId` | string | yes |  |
| `items.x` | number | yes |  |
| `items.y` | number | yes |  |
| `items.w` | number | yes |  |
| `items.z` | number | yes |  |
| `items.note` | string | no |  |

```json
{
  "items": [
    {
      "platformListingId": "string",
      "x": 0,
      "y": 0,
      "w": 0,
      "z": 0,
      "note": "string"
    }
  ]
}
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/buyer/boards/shared/{token}`.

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
curl -X PUT "https://crossly.net/api/v1/buyer/boards/{id}/layout" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"items":[{"platformListingId":"string","x":0,"y":0,"w":0,"z":0,"note":"string"}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/boards/{id}/layout', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"items":[{"platformListingId":"string","x":0,"y":0,"w":0,"z":0,"note":"string"}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/buyer/boards/{id}/layout",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"items": [{"platformListingId": "string", "x": 0, "y": 0, "w": 0, "z": 0, "note": "string"}]},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/buyer/boards/{id}/layout", strings.NewReader(`{"items":[{"platformListingId":"string","x":0,"y":0,"w":0,"z":0,"note":"string"}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/boards/{id}/layout');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"items":[{"platformListingId":"string","x":0,"y":0,"w":0,"z":0,"note":"string"}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/buyer/boards/{id}/layout')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"items":[{"platformListingId":"string","x":0,"y":0,"w":0,"z":0,"note":"string"}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/boards/{id}/layout"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"items\":[{\"platformListingId\":\"string\",\"x\":0,\"y\":0,\"w\":0,\"z\":0,\"note\":\"string\"}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-updatebuyerboardlayout](https://crossly.net/shop/docs/ref-updatebuyerboardlayout). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
