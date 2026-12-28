<!-- Synced from https://crossly.net/shop/docs/ref-updatebuyerregistry.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Edit a registry: title, kind, date, message, ship-to address.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-updatebuyerregistry](https://crossly.net/shop/docs/ref-updatebuyerregistry)**, the always-current version.

## Edit a registry: title, kind, date, message, ship-to address.

**`PATCH https://crossly.net/api/v1/buyer/registries/{id}`** — Edit a registry: title, kind, date, message, ship-to address.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | string | no |  |
| `kind` | string | no | One of: `other` \| `birthday` \| `wedding` \| `baby` \| `housewarming` \| `graduation`. |
| `eventDate` | string | no |  |
| `message` | string | no |  |
| `shipAddressId` | string | no |  |

```json
{
  "title": "string",
  "kind": "other",
  "eventDate": "string",
  "message": "string",
  "shipAddressId": "string"
}
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/buyer/registries/{id}`.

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
curl -X PATCH "https://crossly.net/api/v1/buyer/registries/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"title":"string","kind":"other","eventDate":"string","message":"string","shipAddressId":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/registries/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"title":"string","kind":"other","eventDate":"string","message":"string","shipAddressId":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/buyer/registries/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"title": "string", "kind": "other", "eventDate": "string", "message": "string", "shipAddressId": "string"},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/buyer/registries/{id}", strings.NewReader(`{"title":"string","kind":"other","eventDate":"string","message":"string","shipAddressId":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/registries/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"title":"string","kind":"other","eventDate":"string","message":"string","shipAddressId":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/buyer/registries/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"title":"string","kind":"other","eventDate":"string","message":"string","shipAddressId":"string"}'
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
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"title\":\"string\",\"kind\":\"other\",\"eventDate\":\"string\",\"message\":\"string\",\"shipAddressId\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-updatebuyerregistry](https://crossly.net/shop/docs/ref-updatebuyerregistry). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
