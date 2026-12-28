<!-- Synced from https://crossly.net/docs/ref-createworldexperienceproduct.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a product: price 50-100,000 cents (a private server may be free), optional per-country prices. Paid random items need an approved drop table and are never tradeable.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldexperienceproduct](https://crossly.net/docs/ref-createworldexperienceproduct)**, the always-current version.

## Create a product: price 50-100,000 cents (a private server may be free), optional per-country prices. Paid random items need an approved drop table and are never tradeable.

**`POST https://crossly.net/api/v1/worlds/experiences/{experienceId}/products`** — Create a product: price 50-100,000 cents (a private server may be free), optional per-country prices. Paid random items need an approved drop table and are never tradeable.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `kind` | string | yes | One of: `product` \| `pass` \| `subscription` \| `private_server` \| `paid_access`. |
| `name` | string | yes |  |
| `priceCents` | number | yes |  |
| `description` | string | no |  |
| `iconUrl` | string | no |  |
| `regionalPrices` | object | no |  |
| `placeId` | string | no |  |
| `paidRandom` | boolean | no |  |
| `dropTableId` | string | no |  |
| `hourlyLimit` | number | no |  |
| `active` | boolean | no |  |
| `tradeable` | boolean | no |  |

```json
{
  "kind": "product",
  "name": "string",
  "priceCents": 0,
  "description": "string",
  "iconUrl": "string",
  "regionalPrices": {},
  "placeId": "string",
  "paidRandom": true,
  "dropTableId": "string",
  "hourlyLimit": 0,
  "active": true,
  "tradeable": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.experienceId` | string | yes |  |
| `data.kind` | string | yes | One of: `product` \| `pass` \| `subscription` \| `private_server` \| `paid_access`. |
| `data.name` | string | yes |  |
| `data.description` | string | yes |  |
| `data.iconUrl` | string | no |  |
| `data.priceCents` | number | yes |  |
| `data.regionalPrices` | object | yes |  |
| `data.placeId` | string | no |  |
| `data.active` | boolean | yes |  |
| `data.paidRandom` | boolean | yes |  |
| `data.tradeable` | boolean | yes |  |
| `data.dropTableId` | string | no |  |
| `data.hourlyLimit` | number | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.archivedAt` | string | no |  |

```json
{
  "data": {
    "id": "string",
    "experienceId": "string",
    "kind": "product",
    "name": "string",
    "description": "string",
    "iconUrl": "string",
    "priceCents": 0,
    "regionalPrices": {},
    "placeId": "string",
    "active": true,
    "paidRandom": true,
    "tradeable": true,
    "dropTableId": "string",
    "hourlyLimit": 0,
    "createdAt": "string",
    "updatedAt": "string",
    "archivedAt": "string"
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
curl -X POST "https://crossly.net/api/v1/worlds/experiences/{experienceId}/products" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"kind":"product","name":"string","priceCents":0,"description":"string","iconUrl":"string","regionalPrices":{},"placeId":"string","paidRandom":true,"dropTableId":"string","hourlyLimit":0,"active":true,"tradeable":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/products', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"kind":"product","name":"string","priceCents":0,"description":"string","iconUrl":"string","regionalPrices":{},"placeId":"string","paidRandom":true,"dropTableId":"string","hourlyLimit":0,"active":true,"tradeable":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/products",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"kind": "product", "name": "string", "priceCents": 0, "description": "string", "iconUrl": "string", "regionalPrices": {}, "placeId": "string", "paidRandom": True, "dropTableId": "string", "hourlyLimit": 0, "active": True, "tradeable": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/products", strings.NewReader(`{"kind":"product","name":"string","priceCents":0,"description":"string","iconUrl":"string","regionalPrices":{},"placeId":"string","paidRandom":true,"dropTableId":"string","hourlyLimit":0,"active":true,"tradeable":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/products');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"kind":"product","name":"string","priceCents":0,"description":"string","iconUrl":"string","regionalPrices":{},"placeId":"string","paidRandom":true,"dropTableId":"string","hourlyLimit":0,"active":true,"tradeable":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/products')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"kind":"product","name":"string","priceCents":0,"description":"string","iconUrl":"string","regionalPrices":{},"placeId":"string","paidRandom":true,"dropTableId":"string","hourlyLimit":0,"active":true,"tradeable":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/products"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"kind\":\"product\",\"name\":\"string\",\"priceCents\":0,\"description\":\"string\",\"iconUrl\":\"string\",\"regionalPrices\":{},\"placeId\":\"string\",\"paidRandom\":true,\"dropTableId\":\"string\",\"hourlyLimit\":0,\"active\":true,\"tradeable\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldexperienceproduct](https://crossly.net/docs/ref-createworldexperienceproduct). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
