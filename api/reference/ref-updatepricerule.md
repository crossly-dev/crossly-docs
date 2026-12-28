<!-- Synced from https://crossly.net/docs/ref-updatepricerule.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create or replace the price rule for a platform (and optional account / category).

> Read this page on crossly.net: **[crossly.net/docs/ref-updatepricerule](https://crossly.net/docs/ref-updatepricerule)**, the always-current version.

## Create or replace the price rule for a platform (and optional account / category).

**`PUT https://crossly.net/api/v1/price-rules`** — Create or replace the price rule for a platform (and optional account / category).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `platform` | string | yes |  |
| `accountSlot` | integer | no |  |
| `categoryPrefix` | string | no |  |
| `enabled` | boolean | no |  |
| `adjustPercent` | number | no |  |
| `adjustFixed` | number | no |  |
| `rounding` | string | no | One of: `95` \| `99` \| `none` \| `whole`. |
| `minPrice` | number | no |  |
| `maxPrice` | number | no |  |
| `targetCurrency` | string | no |  |
| `fxBufferPercent` | number | no |  |
| `mode` | string | no | One of: `adjust` \| `net_equalize`. |
| `primaryPlatform` | string | no |  |

```json
{
  "platform": "string",
  "accountSlot": 0,
  "categoryPrefix": "string",
  "enabled": true,
  "adjustPercent": 0,
  "adjustFixed": 0,
  "rounding": "95",
  "minPrice": 0,
  "maxPrice": 0,
  "targetCurrency": "string",
  "fxBufferPercent": 0,
  "mode": "adjust",
  "primaryPlatform": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `name` | string | no |  |
| `createdAt` | string | yes |  |
| `updatedAt` | string | yes |  |
| `platform` | string | yes |  |
| `accountSlot` | number | no |  |
| `categoryPrefix` | string | no |  |
| `enabled` | boolean | yes |  |
| `adjustPercent` | number | no |  |
| `adjustFixed` | number | no |  |
| `rounding` | string | yes | One of: `none` \| `99` \| `95` \| `whole`. |
| `minPrice` | number | no |  |
| `maxPrice` | number | no |  |
| `targetCurrency` | string | no |  |
| `fxBufferPercent` | number | yes |  |
| `mode` | string | no | Present only on a net_equalize rule. One of: `net_equalize`. |
| `primaryPlatform` | string | no |  |

```json
{
  "id": "string",
  "name": "string",
  "createdAt": "string",
  "updatedAt": "string",
  "platform": "string",
  "accountSlot": 0,
  "categoryPrefix": "string",
  "enabled": true,
  "adjustPercent": 0,
  "adjustFixed": 0,
  "rounding": "none",
  "minPrice": 0,
  "maxPrice": 0,
  "targetCurrency": "string",
  "fxBufferPercent": 0,
  "mode": "net_equalize",
  "primaryPlatform": "string"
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
curl -X PUT "https://crossly.net/api/v1/price-rules" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"platform":"string","accountSlot":0,"categoryPrefix":"string","enabled":true,"adjustPercent":0,"adjustFixed":0,"rounding":"95","minPrice":0,"maxPrice":0,"targetCurrency":"string","fxBufferPercent":0,"mode":"adjust","primaryPlatform":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/price-rules', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"platform":"string","accountSlot":0,"categoryPrefix":"string","enabled":true,"adjustPercent":0,"adjustFixed":0,"rounding":"95","minPrice":0,"maxPrice":0,"targetCurrency":"string","fxBufferPercent":0,"mode":"adjust","primaryPlatform":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/price-rules",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"platform": "string", "accountSlot": 0, "categoryPrefix": "string", "enabled": True, "adjustPercent": 0, "adjustFixed": 0, "rounding": "95", "minPrice": 0, "maxPrice": 0, "targetCurrency": "string", "fxBufferPercent": 0, "mode": "adjust", "primaryPlatform": "string"},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/price-rules", strings.NewReader(`{"platform":"string","accountSlot":0,"categoryPrefix":"string","enabled":true,"adjustPercent":0,"adjustFixed":0,"rounding":"95","minPrice":0,"maxPrice":0,"targetCurrency":"string","fxBufferPercent":0,"mode":"adjust","primaryPlatform":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/price-rules');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"platform":"string","accountSlot":0,"categoryPrefix":"string","enabled":true,"adjustPercent":0,"adjustFixed":0,"rounding":"95","minPrice":0,"maxPrice":0,"targetCurrency":"string","fxBufferPercent":0,"mode":"adjust","primaryPlatform":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/price-rules')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"platform":"string","accountSlot":0,"categoryPrefix":"string","enabled":true,"adjustPercent":0,"adjustFixed":0,"rounding":"95","minPrice":0,"maxPrice":0,"targetCurrency":"string","fxBufferPercent":0,"mode":"adjust","primaryPlatform":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/price-rules"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"platform\":\"string\",\"accountSlot\":0,\"categoryPrefix\":\"string\",\"enabled\":true,\"adjustPercent\":0,\"adjustFixed\":0,\"rounding\":\"95\",\"minPrice\":0,\"maxPrice\":0,\"targetCurrency\":\"string\",\"fxBufferPercent\":0,\"mode\":\"adjust\",\"primaryPlatform\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatepricerule](https://crossly.net/docs/ref-updatepricerule). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
