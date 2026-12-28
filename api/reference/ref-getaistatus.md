<!-- Synced from https://crossly.net/docs/ref-getaistatus.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# BYO-key state for the calling user.

> Read this page on crossly.net: **[crossly.net/docs/ref-getaistatus](https://crossly.net/docs/ref-getaistatus)**, the always-current version.

## BYO-key state for the calling user.

**`GET https://crossly.net/api/v1/ai/status`** — BYO-key state for the calling user.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `hasKey` | boolean | yes |  |
| `aiEnabled` | boolean | yes |  |
| `activeProvider` | string | no | One of: `custom` \| `openai` \| `anthropic` \| `google` \| `groq` \| `openrouter` \| `xai` \| `together`. |
| `capabilities` | object | yes |  |
| `capabilities.vision` | boolean | yes |  |
| `capabilities.jsonMode` | boolean | yes |  |
| `actions` |  | yes |  |
| `limited` | boolean | no |  |
| `providers` | object | no |  |
| `customConfig` | object | no |  |
| `customConfig.baseUrl` | string | yes |  |
| `customConfig.textModel` | string | yes |  |
| `customConfig.visionModel` | string | no |  |
| `customConfig.supportsVision` | boolean | yes |  |
| `customConfig.supportsJsonMode` | boolean | yes |  |
| `image` | object | no |  |
| `image.provider` | string | no | The explicit choice (grant or pin); null = automatic. One of: `openai` \| `google` \| `xai` \| `together`. |
| `image.model` | string | no |  |
| `image.resolvedProvider` | string | no | One of: `openai` \| `google` \| `xai` \| `together`. |
| `image.resolvedModel` | string | no |  |
| `image.supportedProviders` | GetAiRoutingResponseImageSupportedProvidersItem[] | yes |  |
| `image.error` | string | no |  |

```json
{
  "hasKey": true,
  "aiEnabled": true,
  "activeProvider": "custom",
  "capabilities": {
    "vision": true,
    "jsonMode": true
  },
  "actions": {},
  "limited": true,
  "providers": {},
  "customConfig": {
    "baseUrl": "string",
    "textModel": "string",
    "visionModel": "string",
    "supportsVision": true,
    "supportsJsonMode": true
  },
  "image": {
    "provider": "openai",
    "model": "string",
    "resolvedProvider": "openai",
    "resolvedModel": "string",
    "supportedProviders": [
      "openai"
    ],
    "error": "string"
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
curl -X GET "https://crossly.net/api/v1/ai/status" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/ai/status', {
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
    "https://crossly.net/api/v1/ai/status",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/ai/status", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/ai/status');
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

uri = URI('https://crossly.net/api/v1/ai/status')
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
    .uri(URI.create("https://crossly.net/api/v1/ai/status"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getaistatus](https://crossly.net/docs/ref-getaistatus). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
