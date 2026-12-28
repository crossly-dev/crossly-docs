<!-- Synced from https://crossly.net/docs/ref-createproductsetbulk.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Run a bulk action (delist / relist / check-status) against the set's current members.

> Read this page on crossly.net: **[crossly.net/docs/ref-createproductsetbulk](https://crossly.net/docs/ref-createproductsetbulk)**, the always-current version.

## Run a bulk action (delist / relist / check-status) against the set's current members.

**`POST https://crossly.net/api/v1/product-sets/{id}/bulk`** — Run a bulk action (delist / relist / check-status) against the set's current members.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `action` | string | yes | One of: `relist` \| `delist` \| `check-status`. |
| `platforms` | string[] | no | Limit delist / relist to these platforms. Omit for every platform. |
| `confirmOverFreeQuota` | boolean | no | Relist only: proceed past the eBay free-listing quota (eBay charges per listing over). |

```json
{
  "action": "relist",
  "platforms": [
    "string"
  ],
  "confirmOverFreeQuota": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bulkJobId` | string | no |  |
| `listingCount` | number | yes |  |
| `message` | string | yes |  |
| `refused` | object | no |  |
| `refused.count` | number | yes |  |
| `refused.listingIds` | string[] | yes |  |
| `refused.error` | object | yes |  |
| `refused.error.code` | string | yes |  |
| `refused.error.message` | string | yes |  |

```json
{
  "bulkJobId": "string",
  "listingCount": 0,
  "message": "string",
  "refused": {
    "count": 0,
    "listingIds": [
      "string"
    ],
    "error": {
      "code": "string",
      "message": "string"
    }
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
curl -X POST "https://crossly.net/api/v1/product-sets/{id}/bulk" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"action":"relist","platforms":["string"],"confirmOverFreeQuota":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/product-sets/{id}/bulk', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"action":"relist","platforms":["string"],"confirmOverFreeQuota":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/product-sets/{id}/bulk",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"action": "relist", "platforms": ["string"], "confirmOverFreeQuota": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/product-sets/{id}/bulk", strings.NewReader(`{"action":"relist","platforms":["string"],"confirmOverFreeQuota":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/product-sets/{id}/bulk');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"action":"relist","platforms":["string"],"confirmOverFreeQuota":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/product-sets/{id}/bulk')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"action":"relist","platforms":["string"],"confirmOverFreeQuota":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/product-sets/{id}/bulk"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"action\":\"relist\",\"platforms\":[\"string\"],\"confirmOverFreeQuota\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createproductsetbulk](https://crossly.net/docs/ref-createproductsetbulk). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
