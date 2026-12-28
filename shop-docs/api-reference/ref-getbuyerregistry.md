<!-- Synced from https://crossly.net/shop/docs/ref-getbuyerregistry.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One of your registries: items with how many are wanted and bought.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyerregistry](https://crossly.net/shop/docs/ref-getbuyerregistry)**, the always-current version.

## One of your registries: items with how many are wanted and bought.

**`GET https://crossly.net/api/v1/buyer/registries/{id}`** — One of your registries: items with how many are wanted and bought.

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
| `data` | object | yes |  |
| `data.items` | BuyerRegistryResponseDataItems[] | yes |  |
| `data.items.platformListingId` | string | yes |  |
| `data.items.slug` | string | yes |  |
| `data.items.title` | string | yes |  |
| `data.items.note` | string | no |  |
| `data.items.priceCents` | number | yes |  |
| `data.items.imageUrl` | string | yes |  |
| `data.items.available` | boolean | yes |  |
| `data.items.desired` | number | yes |  |
| `data.items.purchased` | number | yes |  |
| `data.items.remaining` | number | yes |  |
| `data.wishlistId` | string | no |  |
| `data.shipAddressId` | string | no |  |
| `data.id` | string | yes |  |
| `data.title` | string | yes |  |
| `data.kind` | string | yes |  |
| `data.eventDate` | string | no |  |
| `data.message` | string | no |  |
| `data.registrantName` | string | yes |  |
| `data.token` | string | yes |  |
| `data.mine` | boolean | yes |  |
| `data.canShip` | boolean | yes |  |

```json
{
  "data": {
    "items": [
      {
        "platformListingId": "string",
        "slug": "string",
        "title": "string",
        "note": "string",
        "priceCents": 0,
        "imageUrl": "string",
        "available": true,
        "desired": 0,
        "purchased": 0,
        "remaining": 0
      }
    ],
    "wishlistId": "string",
    "shipAddressId": "string",
    "id": "string",
    "title": "string",
    "kind": "string",
    "eventDate": "string",
    "message": "string",
    "registrantName": "string",
    "token": "string",
    "mine": true,
    "canShip": true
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
curl -X GET "https://crossly.net/api/v1/buyer/registries/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/registries/{id}', {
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
    "https://crossly.net/api/v1/buyer/registries/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/registries/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/registries/{id}');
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

uri = URI('https://crossly.net/api/v1/buyer/registries/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/registries/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyerregistry](https://crossly.net/shop/docs/ref-getbuyerregistry). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
