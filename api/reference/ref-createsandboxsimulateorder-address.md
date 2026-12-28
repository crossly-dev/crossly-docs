<!-- Synced from https://crossly.net/docs/ref-createsandboxsimulateorder-address.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The buyer address of an order simulated with address "delayed" arrives now (order.address_available).

> Read this page on crossly.net: **[crossly.net/docs/ref-createsandboxsimulateorder-address](https://crossly.net/docs/ref-createsandboxsimulateorder-address)**, the always-current version.

## The buyer address of an order simulated with address "delayed" arrives now (order.address_available).

**`POST https://crossly.net/api/v1/sandbox/simulate/order.address`** — The buyer address of an order simulated with address "delayed" arrives now (order.address_available).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `orderId` | string | yes |  |
| `address` | object | no |  |
| `address.name` | string | yes |  |
| `address.line1` | string | yes |  |
| `address.city` | string | yes |  |
| `address.state` | string | yes |  |
| `address.zip` | string | yes |  |
| `address.country` | string | yes |  |
| `address.line2` | string | no |  |
| `address.phone` | string | no |  |

```json
{
  "orderId": "string",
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
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `address` | object | yes |  |
| `address.name` | string | yes |  |
| `address.line1` | string | yes |  |
| `address.line2` | string | no |  |
| `address.city` | string | yes |  |
| `address.state` | string | yes |  |
| `address.zip` | string | yes |  |
| `address.country` | string | yes |  |
| `address.phone` | string | no |  |

```json
{
  "address": {
    "name": "string",
    "line1": "string",
    "line2": "string",
    "city": "string",
    "state": "string",
    "zip": "string",
    "country": "string",
    "phone": "string"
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
curl -X POST "https://crossly.net/api/v1/sandbox/simulate/order.address" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"orderId":"string","address":{"name":"string","line1":"string","city":"string","state":"string","zip":"string","country":"string","line2":"string","phone":"string"}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/sandbox/simulate/order.address', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"orderId":"string","address":{"name":"string","line1":"string","city":"string","state":"string","zip":"string","country":"string","line2":"string","phone":"string"}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/sandbox/simulate/order.address",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"orderId": "string", "address": {"name": "string", "line1": "string", "city": "string", "state": "string", "zip": "string", "country": "string", "line2": "string", "phone": "string"}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/sandbox/simulate/order.address", strings.NewReader(`{"orderId":"string","address":{"name":"string","line1":"string","city":"string","state":"string","zip":"string","country":"string","line2":"string","phone":"string"}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/sandbox/simulate/order.address');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"orderId":"string","address":{"name":"string","line1":"string","city":"string","state":"string","zip":"string","country":"string","line2":"string","phone":"string"}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/sandbox/simulate/order.address')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"orderId":"string","address":{"name":"string","line1":"string","city":"string","state":"string","zip":"string","country":"string","line2":"string","phone":"string"}}'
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
    .uri(URI.create("https://crossly.net/api/v1/sandbox/simulate/order.address"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"orderId\":\"string\",\"address\":{\"name\":\"string\",\"line1\":\"string\",\"city\":\"string\",\"state\":\"string\",\"zip\":\"string\",\"country\":\"string\",\"line2\":\"string\",\"phone\":\"string\"}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createsandboxsimulateorder-address](https://crossly.net/docs/ref-createsandboxsimulateorder-address). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
