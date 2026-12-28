<!-- Synced from https://crossly.net/docs/ref-getaikey.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The store's AI provider keys with their scopes and priority (never the key).

> Read this page on crossly.net: **[crossly.net/docs/ref-getaikey](https://crossly.net/docs/ref-getaikey)**, the always-current version.

## The store's AI provider keys with their scopes and priority (never the key).

**`GET https://crossly.net/api/v1/ai/keys`** — The store's AI provider keys with their scopes and priority (never the key).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `storefrontId` | string | no |  |
| `ownerKind` | string | yes | One of: `store` \| `personal`. |
| `keys` | GetAiKeyResponseKeys[] | yes |  |
| `keys.storefrontId` | string | no |  |
| `keys.customConfig` | object | no |  |
| `keys.customConfig.baseUrl` | string | yes |  |
| `keys.customConfig.textModel` | string | yes |  |
| `keys.customConfig.visionModel` | string | no |  |
| `keys.customConfig.supportsVision` | boolean | yes |  |
| `keys.customConfig.supportsJsonMode` | boolean | yes |  |
| `keys.lastTestError` | string | no |  |
| `keys.createdAt` | string | yes |  |
| `keys.id` | string | yes |  |
| `keys.provider` | string | yes |  |
| `keys.label` | string | no |  |
| `keys.ownerKind` | string | yes | One of: `store` \| `personal`. |
| `keys.last4` | string | no |  |
| `keys.status` | string | yes | One of: `ok` \| `failing` \| `untested`. |
| `keys.lastTestedAt` | string | no |  |
| `keys.lastUsedAt` | string | no |  |
| `keys.grants` | object[] | yes |  |

```json
{
  "storefrontId": "string",
  "ownerKind": "store",
  "keys": [
    {
      "storefrontId": "string",
      "customConfig": {
        "baseUrl": "string",
        "textModel": "string",
        "visionModel": "string",
        "supportsVision": true,
        "supportsJsonMode": true
      },
      "lastTestError": "string",
      "createdAt": "string",
      "id": "string",
      "provider": "string",
      "label": "string",
      "ownerKind": "store",
      "last4": "string",
      "status": "ok",
      "lastTestedAt": "string",
      "lastUsedAt": "string",
      "grants": [
        {}
      ]
    }
  ]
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
curl -X GET "https://crossly.net/api/v1/ai/keys" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/ai/keys', {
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
    "https://crossly.net/api/v1/ai/keys",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/ai/keys", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/ai/keys');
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

uri = URI('https://crossly.net/api/v1/ai/keys')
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
    .uri(URI.create("https://crossly.net/api/v1/ai/keys"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getaikey](https://crossly.net/docs/ref-getaikey). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
