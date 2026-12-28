<!-- Synced from https://crossly.net/docs/ref-getbreak.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A break’s board with every spot, its buyer and its hits.

> Read this page on crossly.net: **[crossly.net/docs/ref-getbreak](https://crossly.net/docs/ref-getbreak)**, the always-current version.

## A break’s board with every spot, its buyer and its hits.

**`GET https://crossly.net/api/v1/breaks/{id}`** — A break’s board with every spot, its buyer and its hits.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.spots` | GetBreakResponseDataSpots[] | yes |  |
| `data.spots.buyer` | string | no |  |
| `data.spots.orderId` | string | no |  |
| `data.spots.id` | string | yes |  |
| `data.spots.position` | number | yes |  |
| `data.spots.label` | string | yes |  |
| `data.spots.taken` | boolean | yes |  |
| `data.spots.mine` | boolean | yes |  |
| `data.spots.heldByMe` | boolean | yes |  |
| `data.spots.heldByOther` | boolean | yes |  |
| `data.spots.heldUntil` | string | no |  |
| `data.spots.hits` | string | no |  |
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
| `data.spotsLeft` | number | yes |  |
| `data.seedCommit` | string | yes | sha256(seed), published when the break opened. |
| `data.seed` | string | no | Revealed at the draw (random breaks only). |
| `data.draw` | GetBreakResponseDataDraw[] | no | For checking the draw: the k-th paid entry → the spot position it got. |
| `data.draw.entry` | number | yes |  |
| `data.draw.position` | number | yes |  |
| `data.createdAt` | string | yes |  |
| `data.assignedAt` | string | no |  |

```json
{
  "data": {
    "spots": [
      {
        "buyer": "string",
        "orderId": "string",
        "id": "string",
        "position": 0,
        "label": "string",
        "taken": true,
        "mine": true,
        "heldByMe": true,
        "heldByOther": true,
        "heldUntil": "string",
        "hits": "string"
      }
    ],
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
curl -X GET "https://crossly.net/api/v1/breaks/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/breaks/{id}', {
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
    "https://crossly.net/api/v1/breaks/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/breaks/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/breaks/{id}');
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

uri = URI('https://crossly.net/api/v1/breaks/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/breaks/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getbreak](https://crossly.net/docs/ref-getbreak). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
