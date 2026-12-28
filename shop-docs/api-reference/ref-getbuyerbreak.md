<!-- Synced from https://crossly.net/shop/docs/ref-getbuyerbreak.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A card break’s board: spots, holders, and the seed after the draw.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyerbreak](https://crossly.net/shop/docs/ref-getbuyerbreak)**, the always-current version.

## A card break’s board: spots, holders, and the seed after the draw.

**`GET https://crossly.net/api/v1/buyer/breaks/{id}`** — A card break’s board: spots, holders, and the seed after the draw.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | no |  |
| `data.id` | string | yes |  |
| `data.title` | string | yes |  |
| `data.product` | string | no |  |
| `data.format` | string | yes |  |
| `data.status` | string | yes |  |
| `data.slug` | string | no |  |
| `data.priceCents` | number | yes |  |
| `data.streamId` | string | no |  |
| `data.seller` | object | yes |  |
| `data.seller.username` | string | no |  |
| `data.seller.displayName` | string | no |  |
| `data.spots` | GetBuyerBreakResponseDataSpots[] | yes |  |
| `data.spots.id` | string | yes |  |
| `data.spots.position` | number | yes |  |
| `data.spots.label` | string | yes |  |
| `data.spots.taken` | boolean | yes |  |
| `data.spots.mine` | boolean | yes |  |
| `data.spots.heldByMe` | boolean | yes |  |
| `data.spots.heldByOther` | boolean | yes |  |
| `data.spots.heldUntil` | string | no |  |
| `data.spots.buyer` | string | no |  |
| `data.spots.hits` | string | no |  |
| `data.spotsLeft` | number | yes |  |
| `data.seedCommit` | string | yes |  |
| `data.seed` | string | no |  |
| `data.draw` | GetBuyerBreakResponseDataDraw[] | no |  |
| `data.draw.entry` | number | yes |  |
| `data.draw.position` | number | yes |  |
| `data.createdAt` | string | yes |  |
| `data.assignedAt` | string | no |  |

```json
{
  "data": {
    "id": "string",
    "title": "string",
    "product": "string",
    "format": "string",
    "status": "string",
    "slug": "string",
    "priceCents": 0,
    "streamId": "string",
    "seller": {
      "username": "string",
      "displayName": "string"
    },
    "spots": [
      {
        "id": "string",
        "position": 0,
        "label": "string",
        "taken": true,
        "mine": true,
        "heldByMe": true,
        "heldByOther": true,
        "heldUntil": "string",
        "buyer": "string",
        "hits": "string"
      }
    ],
    "spotsLeft": 0,
    "seedCommit": "string",
    "seed": "string",
    "draw": [
      {
        "entry": 0,
        "position": 0
      }
    ],
    "createdAt": "string",
    "assignedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/buyer/breaks/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/breaks/{id}', {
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
    "https://crossly.net/api/v1/buyer/breaks/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/breaks/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/breaks/{id}');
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

uri = URI('https://crossly.net/api/v1/buyer/breaks/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/breaks/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyerbreak](https://crossly.net/shop/docs/ref-getbuyerbreak). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
