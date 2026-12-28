<!-- Synced from https://crossly.net/docs/ref-createorderbulkmessage.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Message the buyers of up to 100 orders: one body or saved reply (templateId), {buyer} {item} {price} {tracking} filled per order, sent on each order's channel or its existing conversation. Per-order results.

> Read this page on crossly.net: **[crossly.net/docs/ref-createorderbulkmessage](https://crossly.net/docs/ref-createorderbulkmessage)**, the always-current version.

## Message the buyers of up to 100 orders: one body or saved reply (templateId), {buyer} {item} {price} {tracking} filled per order, sent on each order's channel or its existing conversation. Per-order results.

**`POST https://crossly.net/api/v1/orders/bulk-message`** — Message the buyers of up to 100 orders: one body or saved reply (templateId), {buyer} {item} {price} {tracking} filled per order, sent on each order's channel or its existing conversation. Per-order results.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `orderIds` | string[] | yes |  |
| `body` | string | no | The message as typed; {buyer} {item} {price} {tracking} are filled per order. |
| `templateId` | string | no | A saved reply (canned response) id instead of a body. |
| `subject` | string | no |  |

```json
{
  "orderIds": [
    "string"
  ],
  "body": "string",
  "templateId": "string",
  "subject": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `results` | CreateOrderBulkMessageResponseResults[] | yes |  |
| `results.orderId` | string | yes |  |
| `results.ok` | boolean | yes |  |
| `results.via` | string | no | How it went: the order's channel, the existing conversation, or handed to the managing app. One of: `order` \| `relay` \| `conversation`. |
| `results.error` | string | no |  |
| `results.code` | string | no |  |
| `summary` | object | yes |  |
| `summary.total` | number | yes |  |
| `summary.sent` | number | yes |  |
| `summary.failed` | number | yes |  |

```json
{
  "results": [
    {
      "orderId": "string",
      "ok": true,
      "via": "order",
      "error": "string",
      "code": "string"
    }
  ],
  "summary": {
    "total": 0,
    "sent": 0,
    "failed": 0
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
curl -X POST "https://crossly.net/api/v1/orders/bulk-message" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"orderIds":["string"],"body":"string","templateId":"string","subject":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/orders/bulk-message', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"orderIds":["string"],"body":"string","templateId":"string","subject":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/orders/bulk-message",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"orderIds": ["string"], "body": "string", "templateId": "string", "subject": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/orders/bulk-message", strings.NewReader(`{"orderIds":["string"],"body":"string","templateId":"string","subject":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/orders/bulk-message');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"orderIds":["string"],"body":"string","templateId":"string","subject":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/orders/bulk-message')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"orderIds":["string"],"body":"string","templateId":"string","subject":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/orders/bulk-message"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"orderIds\":[\"string\"],\"body\":\"string\",\"templateId\":\"string\",\"subject\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createorderbulkmessage](https://crossly.net/docs/ref-createorderbulkmessage). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
