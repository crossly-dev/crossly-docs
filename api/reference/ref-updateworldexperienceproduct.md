<!-- Synced from https://crossly.net/docs/ref-updateworldexperienceproduct.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Edit a product: name, description, icon, price, regional prices, hourly limit, on/off sale. Kind and place never change.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateworldexperienceproduct](https://crossly.net/docs/ref-updateworldexperienceproduct)**, the always-current version.

## Edit a product: name, description, icon, price, regional prices, hourly limit, on/off sale. Kind and place never change.

**`PATCH https://crossly.net/api/v1/worlds/experiences/{experienceId}/products/{productId}`** — Edit a product: name, description, icon, price, regional prices, hourly limit, on/off sale. Kind and place never change.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |
| `productId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `kind` | string | no | One of: `product` \| `pass` \| `subscription` \| `private_server` \| `paid_access`. |
| `name` | string | no |  |
| `description` | string | no |  |
| `iconUrl` | string | no |  |
| `priceCents` | number | no |  |
| `regionalPrices` | object | no |  |
| `placeId` | string | no |  |
| `paidRandom` | boolean | no |  |
| `hourlyLimit` | number | no |  |
| `active` | boolean | no |  |
| `tradeable` | boolean | no |  |
| `dropTableId` | string | no |  |

```json
{
  "kind": "product",
  "name": "string",
  "description": "string",
  "iconUrl": "string",
  "priceCents": 0,
  "regionalPrices": {},
  "placeId": "string",
  "paidRandom": true,
  "hourlyLimit": 0,
  "active": true,
  "tradeable": true,
  "dropTableId": "string"
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/worlds/experiences/{experienceId}/products`.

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
curl -X PATCH "https://crossly.net/api/v1/worlds/experiences/{experienceId}/products/{productId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"kind":"product","name":"string","description":"string","iconUrl":"string","priceCents":0,"regionalPrices":{},"placeId":"string","paidRandom":true,"hourlyLimit":0,"active":true,"tradeable":true,"dropTableId":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/products/{productId}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"kind":"product","name":"string","description":"string","iconUrl":"string","priceCents":0,"regionalPrices":{},"placeId":"string","paidRandom":true,"hourlyLimit":0,"active":true,"tradeable":true,"dropTableId":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/products/{productId}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"kind": "product", "name": "string", "description": "string", "iconUrl": "string", "priceCents": 0, "regionalPrices": {}, "placeId": "string", "paidRandom": True, "hourlyLimit": 0, "active": True, "tradeable": True, "dropTableId": "string"},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/products/{productId}", strings.NewReader(`{"kind":"product","name":"string","description":"string","iconUrl":"string","priceCents":0,"regionalPrices":{},"placeId":"string","paidRandom":true,"hourlyLimit":0,"active":true,"tradeable":true,"dropTableId":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/products/{productId}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"kind":"product","name":"string","description":"string","iconUrl":"string","priceCents":0,"regionalPrices":{},"placeId":"string","paidRandom":true,"hourlyLimit":0,"active":true,"tradeable":true,"dropTableId":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/products/{productId}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"kind":"product","name":"string","description":"string","iconUrl":"string","priceCents":0,"regionalPrices":{},"placeId":"string","paidRandom":true,"hourlyLimit":0,"active":true,"tradeable":true,"dropTableId":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/products/{productId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"kind\":\"product\",\"name\":\"string\",\"description\":\"string\",\"iconUrl\":\"string\",\"priceCents\":0,\"regionalPrices\":{},\"placeId\":\"string\",\"paidRandom\":true,\"hourlyLimit\":0,\"active\":true,\"tradeable\":true,\"dropTableId\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateworldexperienceproduct](https://crossly.net/docs/ref-updateworldexperienceproduct). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
