<!-- Synced from https://crossly.net/docs/ref-createsandboxsimulateorder.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Simulate a sale through the real sale pipeline (order.created, sale.detected, stock and cross-channel updates).

> Read this page on crossly.net: **[crossly.net/docs/ref-createsandboxsimulateorder](https://crossly.net/docs/ref-createsandboxsimulateorder)**, the always-current version.

## Simulate a sale through the real sale pipeline (order.created, sale.detected, stock and cross-channel updates).

**`POST https://crossly.net/api/v1/sandbox/simulate/order`** — Simulate a sale through the real sale pipeline (order.created, sale.detected, stock and cross-channel updates).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `lines` | CreateSandboxSimulateOrderRequestLines[] | yes |  |
| `lines.listingId` | string | no |  |
| `lines.sku` | string | no |  |
| `lines.quantity` | number | no |  |
| `lines.unitPrice` | number | no |  |
| `platform` | string | no |  |
| `address` | string | no | One of: `inline` \| `delayed`. |
| `buyer` | object | no |  |
| `buyer.username` | string | no |  |
| `buyer.email` | string | no |  |
| `buyer.address` | object | no |  |
| `buyer.address.name` | string | yes |  |
| `buyer.address.line1` | string | yes |  |
| `buyer.address.city` | string | yes |  |
| `buyer.address.state` | string | yes |  |
| `buyer.address.zip` | string | yes |  |
| `buyer.address.country` | string | yes |  |
| `buyer.address.line2` | string | no |  |
| `buyer.address.phone` | string | no |  |
| `shippingCharged` | number | no |  |

```json
{
  "lines": [
    {
      "listingId": "string",
      "sku": "string",
      "quantity": 0,
      "unitPrice": 0
    }
  ],
  "platform": "string",
  "address": "inline",
  "buyer": {
    "username": "string",
    "email": "string",
    "address": {
      "name": "string",
      "line1": "string",
      "city": "string",
      "state": "string",
      "zip": "string",
      "country": "string",
      "line2": "string",
      "phone": "string"
    }
  },
  "shippingCharged": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `platform` | string | yes |  |
| `platformOrderId` | string | yes |  |
| `orderIds` | string[] | yes |  |
| `addressPending` | boolean | yes |  |

```json
{
  "platform": "string",
  "platformOrderId": "string",
  "orderIds": [
    "string"
  ],
  "addressPending": true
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
curl -X POST "https://crossly.net/api/v1/sandbox/simulate/order" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"lines":[{"listingId":"string","sku":"string","quantity":0,"unitPrice":0}],"platform":"string","address":"inline","buyer":{"username":"string","email":"string","address":{"name":"string","line1":"string","city":"string","state":"string","zip":"string","country":"string","line2":"string","phone":"string"}},"shippingCharged":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/sandbox/simulate/order', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"lines":[{"listingId":"string","sku":"string","quantity":0,"unitPrice":0}],"platform":"string","address":"inline","buyer":{"username":"string","email":"string","address":{"name":"string","line1":"string","city":"string","state":"string","zip":"string","country":"string","line2":"string","phone":"string"}},"shippingCharged":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/sandbox/simulate/order",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"lines": [{"listingId": "string", "sku": "string", "quantity": 0, "unitPrice": 0}], "platform": "string", "address": "inline", "buyer": {"username": "string", "email": "string", "address": {"name": "string", "line1": "string", "city": "string", "state": "string", "zip": "string", "country": "string", "line2": "string", "phone": "string"}}, "shippingCharged": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/sandbox/simulate/order", strings.NewReader(`{"lines":[{"listingId":"string","sku":"string","quantity":0,"unitPrice":0}],"platform":"string","address":"inline","buyer":{"username":"string","email":"string","address":{"name":"string","line1":"string","city":"string","state":"string","zip":"string","country":"string","line2":"string","phone":"string"}},"shippingCharged":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/sandbox/simulate/order');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"lines":[{"listingId":"string","sku":"string","quantity":0,"unitPrice":0}],"platform":"string","address":"inline","buyer":{"username":"string","email":"string","address":{"name":"string","line1":"string","city":"string","state":"string","zip":"string","country":"string","line2":"string","phone":"string"}},"shippingCharged":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/sandbox/simulate/order')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"lines":[{"listingId":"string","sku":"string","quantity":0,"unitPrice":0}],"platform":"string","address":"inline","buyer":{"username":"string","email":"string","address":{"name":"string","line1":"string","city":"string","state":"string","zip":"string","country":"string","line2":"string","phone":"string"}},"shippingCharged":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/sandbox/simulate/order"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"lines\":[{\"listingId\":\"string\",\"sku\":\"string\",\"quantity\":0,\"unitPrice\":0}],\"platform\":\"string\",\"address\":\"inline\",\"buyer\":{\"username\":\"string\",\"email\":\"string\",\"address\":{\"name\":\"string\",\"line1\":\"string\",\"city\":\"string\",\"state\":\"string\",\"zip\":\"string\",\"country\":\"string\",\"line2\":\"string\",\"phone\":\"string\"}},\"shippingCharged\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createsandboxsimulateorder](https://crossly.net/docs/ref-createsandboxsimulateorder). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
