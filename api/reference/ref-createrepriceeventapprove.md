<!-- Synced from https://crossly.net/docs/ref-createrepriceeventapprove.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Apply a pending reprice proposal: the recorded price goes to the recorded platform listing. Proposals older than three days expire instead.

> Read this page on crossly.net: **[crossly.net/docs/ref-createrepriceeventapprove](https://crossly.net/docs/ref-createrepriceeventapprove)**, the always-current version.

## Apply a pending reprice proposal: the recorded price goes to the recorded platform listing. Proposals older than three days expire instead.

**`POST https://crossly.net/api/v1/reprice-events/{id}/approve`** — Apply a pending reprice proposal: the recorded price goes to the recorded platform listing. Proposals older than three days expire instead.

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
| `data.id` | string | yes |  |
| `data.platform` | string | no |  |
| `data.ruleId` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.userId` | string | yes |  |
| `data.listingId` | string | no |  |
| `data.platformListingId` | string | no |  |
| `data.reason` | string | yes |  |
| `data.floorCents` | number | no |  |
| `data.decidedAt` | string | no |  |
| `data.strategy` | string | yes |  |
| `data.newPriceCents` | number | no |  |
| `data.approval` | string | no |  |
| `data.oldPriceCents` | number | no |  |
| `data.changed` | boolean | yes |  |
| `data.floorWasNet` | boolean | yes |  |

```json
{
  "data": {
    "id": "string",
    "platform": "string",
    "ruleId": "string",
    "createdAt": "2024-01-01T00:00:00Z",
    "userId": "string",
    "listingId": "string",
    "platformListingId": "string",
    "reason": "string",
    "floorCents": 0,
    "decidedAt": "2024-01-01T00:00:00Z",
    "strategy": "string",
    "newPriceCents": 0,
    "approval": "string",
    "oldPriceCents": 0,
    "changed": true,
    "floorWasNet": true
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
curl -X POST "https://crossly.net/api/v1/reprice-events/{id}/approve" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/reprice-events/{id}/approve', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/reprice-events/{id}/approve",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/reprice-events/{id}/approve", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/reprice-events/{id}/approve');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/reprice-events/{id}/approve')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/reprice-events/{id}/approve"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createrepriceeventapprove](https://crossly.net/docs/ref-createrepriceeventapprove). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
