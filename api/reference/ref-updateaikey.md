<!-- Synced from https://crossly.net/docs/ref-updateaikey.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Save a BYO-key for an AI provider on the store and make it the store's default.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateaikey](https://crossly.net/docs/ref-updateaikey)**, the always-current version.

## Save a BYO-key for an AI provider on the store and make it the store's default.

**`PUT https://crossly.net/api/v1/ai/key`** — Save a BYO-key for an AI provider on the store and make it the store's default.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `apiKey` | string | yes |  |
| `provider` | string | no | One of: `custom` \| `openai` \| `anthropic` \| `google` \| `groq` \| `openrouter` \| `xai` \| `together`. |
| `customConfig` | object | no |  |
| `customConfig.baseUrl` | string | yes |  |
| `customConfig.textModel` | string | yes |  |
| `customConfig.visionModel` | string | no |  |
| `customConfig.supportsVision` | boolean | no |  |
| `customConfig.supportsJsonMode` | boolean | no |  |

```json
{
  "apiKey": "string",
  "provider": "custom",
  "customConfig": {
    "baseUrl": "string",
    "textModel": "string",
    "visionModel": "string",
    "supportsVision": true,
    "supportsJsonMode": true
  }
}
```

### Responses

**200** — OK

Fields: as for `200` of `DELETE /v1/me/templates/{id}/share`.

```json
{
  "success": true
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
curl -X PUT "https://crossly.net/api/v1/ai/key" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"apiKey":"string","provider":"custom","customConfig":{"baseUrl":"string","textModel":"string","visionModel":"string","supportsVision":true,"supportsJsonMode":true}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/ai/key', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"apiKey":"string","provider":"custom","customConfig":{"baseUrl":"string","textModel":"string","visionModel":"string","supportsVision":true,"supportsJsonMode":true}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/ai/key",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"apiKey": "string", "provider": "custom", "customConfig": {"baseUrl": "string", "textModel": "string", "visionModel": "string", "supportsVision": True, "supportsJsonMode": True}},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/ai/key", strings.NewReader(`{"apiKey":"string","provider":"custom","customConfig":{"baseUrl":"string","textModel":"string","visionModel":"string","supportsVision":true,"supportsJsonMode":true}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/ai/key');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"apiKey":"string","provider":"custom","customConfig":{"baseUrl":"string","textModel":"string","visionModel":"string","supportsVision":true,"supportsJsonMode":true}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/ai/key')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"apiKey":"string","provider":"custom","customConfig":{"baseUrl":"string","textModel":"string","visionModel":"string","supportsVision":true,"supportsJsonMode":true}}'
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
    .uri(URI.create("https://crossly.net/api/v1/ai/key"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"apiKey\":\"string\",\"provider\":\"custom\",\"customConfig\":{\"baseUrl\":\"string\",\"textModel\":\"string\",\"visionModel\":\"string\",\"supportsVision\":true,\"supportsJsonMode\":true}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateaikey](https://crossly.net/docs/ref-updateaikey). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
