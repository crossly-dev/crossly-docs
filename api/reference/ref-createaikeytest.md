<!-- Synced from https://crossly.net/docs/ref-createaikeytest.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Test an AI provider key before saving it.

> Read this page on crossly.net: **[crossly.net/docs/ref-createaikeytest](https://crossly.net/docs/ref-createaikeytest)**, the always-current version.

## Test an AI provider key before saving it.

**`POST https://crossly.net/api/v1/ai/keys/test`** — Test an AI provider key before saving it.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `provider` | string | yes | One of: `custom` \| `openai` \| `anthropic` \| `google` \| `groq` \| `openrouter` \| `xai` \| `together`. |
| `apiKey` | string | yes |  |
| `customConfig` | object | no |  |
| `customConfig.baseUrl` | string | yes |  |
| `customConfig.textModel` | string | yes |  |
| `customConfig.visionModel` | string | no |  |
| `customConfig.supportsVision` | boolean | no |  |
| `customConfig.supportsJsonMode` | boolean | no |  |

```json
{
  "provider": "custom",
  "apiKey": "string",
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

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `ok` | boolean | yes |  |
| `message` | string | yes |  |

```json
{
  "ok": true,
  "message": "string"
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
curl -X POST "https://crossly.net/api/v1/ai/keys/test" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"provider":"custom","apiKey":"string","customConfig":{"baseUrl":"string","textModel":"string","visionModel":"string","supportsVision":true,"supportsJsonMode":true}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/ai/keys/test', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"provider":"custom","apiKey":"string","customConfig":{"baseUrl":"string","textModel":"string","visionModel":"string","supportsVision":true,"supportsJsonMode":true}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/ai/keys/test",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"provider": "custom", "apiKey": "string", "customConfig": {"baseUrl": "string", "textModel": "string", "visionModel": "string", "supportsVision": True, "supportsJsonMode": True}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/ai/keys/test", strings.NewReader(`{"provider":"custom","apiKey":"string","customConfig":{"baseUrl":"string","textModel":"string","visionModel":"string","supportsVision":true,"supportsJsonMode":true}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/ai/keys/test');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"provider":"custom","apiKey":"string","customConfig":{"baseUrl":"string","textModel":"string","visionModel":"string","supportsVision":true,"supportsJsonMode":true}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/ai/keys/test')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"provider":"custom","apiKey":"string","customConfig":{"baseUrl":"string","textModel":"string","visionModel":"string","supportsVision":true,"supportsJsonMode":true}}'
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
    .uri(URI.create("https://crossly.net/api/v1/ai/keys/test"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"provider\":\"custom\",\"apiKey\":\"string\",\"customConfig\":{\"baseUrl\":\"string\",\"textModel\":\"string\",\"visionModel\":\"string\",\"supportsVision\":true,\"supportsJsonMode\":true}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createaikeytest](https://crossly.net/docs/ref-createaikeytest). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
