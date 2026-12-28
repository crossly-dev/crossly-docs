<!-- Synced from https://crossly.net/docs/ref-getwebhookdelivery.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Get one delivery to a webhook: event, status, attempts, the request sent (body and non-secret headers) and the response (HTTP status, body truncated to 2,000 characters, latency).

> Read this page on crossly.net: **[crossly.net/docs/ref-getwebhookdelivery](https://crossly.net/docs/ref-getwebhookdelivery)**, the always-current version.

## Get one delivery to a webhook: event, status, attempts, the request sent (body and non-secret headers) and the response (HTTP status, body truncated to 2,000 characters, latency).

**`GET https://crossly.net/api/v1/webhooks/{id}/deliveries/{deliveryId}`** — Get one delivery to a webhook: event, status, attempts, the request sent (body and non-secret headers) and the response (HTTP status, body truncated to 2,000 characters, latency).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |
| `deliveryId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `request` | object | yes |  |
| `request.body` | string | yes | The body as sent (cut to REQUEST_BODY_MAX characters). |
| `request.truncated` | boolean | yes |  |
| `request.headers` | object | yes | The non-secret headers Crossly set (a json endpoint's custom header values are left out). |
| `response` | object | yes |  |
| `response.statusCode` | number | no |  |
| `response.body` | string | no |  |
| `response.durationMs` | number | no |  |
| `status` | string | yes |  |
| `id` | string | yes |  |
| `createdAt` | string | yes |  |
| `userId` | string | yes |  |
| `deliveredAt` | string | no |  |
| `lastError` | string | no |  |
| `attempts` | number | yes |  |
| `lastAttemptAt` | string | no |  |
| `eventId` | string | yes |  |
| `responseBody` | string | no |  |
| `webhookId` | string | yes |  |
| `eventName` | string | yes |  |
| `lastStatusCode` | number | no |  |
| `durationMs` | number | no |  |
| `redeliveryOf` | string | no |  |

```json
{
  "request": {
    "body": "string",
    "truncated": true,
    "headers": {}
  },
  "response": {
    "statusCode": 0,
    "body": "string",
    "durationMs": 0
  },
  "status": "string",
  "id": "string",
  "createdAt": "2024-01-01T00:00:00Z",
  "userId": "string",
  "deliveredAt": "2024-01-01T00:00:00Z",
  "lastError": "string",
  "attempts": 0,
  "lastAttemptAt": "2024-01-01T00:00:00Z",
  "eventId": "string",
  "responseBody": "string",
  "webhookId": "string",
  "eventName": "string",
  "lastStatusCode": 0,
  "durationMs": 0,
  "redeliveryOf": "string"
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
curl -X GET "https://crossly.net/api/v1/webhooks/{id}/deliveries/{deliveryId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/webhooks/{id}/deliveries/{deliveryId}', {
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
    "https://crossly.net/api/v1/webhooks/{id}/deliveries/{deliveryId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/webhooks/{id}/deliveries/{deliveryId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/webhooks/{id}/deliveries/{deliveryId}');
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

uri = URI('https://crossly.net/api/v1/webhooks/{id}/deliveries/{deliveryId}')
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
    .uri(URI.create("https://crossly.net/api/v1/webhooks/{id}/deliveries/{deliveryId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getwebhookdelivery](https://crossly.net/docs/ref-getwebhookdelivery). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
