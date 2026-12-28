<!-- Synced from https://crossly.net/docs/ref-createaikey.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Connect an AI provider key to the store, with scopes and priority.

> Read this page on crossly.net: **[crossly.net/docs/ref-createaikey](https://crossly.net/docs/ref-createaikey)**, the always-current version.

## Connect an AI provider key to the store, with scopes and priority.

**`POST https://crossly.net/api/v1/ai/keys`** — Connect an AI provider key to the store, with scopes and priority.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `provider` | string | yes | One of: `custom` \| `openai` \| `anthropic` \| `google` \| `groq` \| `openrouter` \| `xai` \| `together`. |
| `apiKey` | string | yes |  |
| `label` | string | no |  |
| `customConfig` | object | no |  |
| `customConfig.baseUrl` | string | yes |  |
| `customConfig.textModel` | string | yes |  |
| `customConfig.visionModel` | string | no |  |
| `customConfig.supportsVision` | boolean | no |  |
| `customConfig.supportsJsonMode` | boolean | no |  |
| `grants` | CreateAiKeyResponseKeyGrants[] | no |  |
| `grants.scope` | string | yes | An AI action id, 'image-generate', or '*' (All). |
| `grants.priority` | number | yes | Lower runs first: 1 = primary, 2 = first fallback… |
| `grants.model` | string | no |  |
| `test` | boolean | no |  |

```json
{
  "provider": "custom",
  "apiKey": "string",
  "label": "string",
  "customConfig": {
    "baseUrl": "string",
    "textModel": "string",
    "visionModel": "string",
    "supportsVision": true,
    "supportsJsonMode": true
  },
  "grants": [
    {
      "scope": "string",
      "priority": 0,
      "model": "string"
    }
  ],
  "test": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `key` | object | no |  |
| `key.storefrontId` | string | no |  |
| `key.customConfig` | object | no |  |
| `key.customConfig.baseUrl` | string | yes |  |
| `key.customConfig.textModel` | string | yes |  |
| `key.customConfig.visionModel` | string | no |  |
| `key.customConfig.supportsVision` | boolean | yes |  |
| `key.customConfig.supportsJsonMode` | boolean | yes |  |
| `key.lastTestError` | string | no |  |
| `key.createdAt` | string | yes |  |
| `key.id` | string | yes |  |
| `key.provider` | string | yes |  |
| `key.label` | string | no |  |
| `key.ownerKind` | string | yes | One of: `store` \| `personal`. |
| `key.last4` | string | no |  |
| `key.status` | string | yes | One of: `ok` \| `failing` \| `untested`. |
| `key.lastTestedAt` | string | no |  |
| `key.lastUsedAt` | string | no |  |
| `key.grants` | CreateAiKeyResponseKeyGrants[] | yes |  |
| `key.grants.scope` | string | yes | An AI action id, 'image-generate', or '*' (All). |
| `key.grants.priority` | number | yes | Lower runs first: 1 = primary, 2 = first fallback… |
| `key.grants.model` | string | no |  |
| `test` | object | no |  |
| `test.ok` | boolean | yes |  |
| `test.message` | string | yes |  |

```json
{
  "key": {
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
      {
        "scope": "string",
        "priority": 0,
        "model": "string"
      }
    ]
  },
  "test": {
    "ok": true,
    "message": "string"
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
curl -X POST "https://crossly.net/api/v1/ai/keys" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"provider":"custom","apiKey":"string","label":"string","customConfig":{"baseUrl":"string","textModel":"string","visionModel":"string","supportsVision":true,"supportsJsonMode":true},"grants":[{"scope":"string","priority":0,"model":"string"}],"test":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/ai/keys', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"provider":"custom","apiKey":"string","label":"string","customConfig":{"baseUrl":"string","textModel":"string","visionModel":"string","supportsVision":true,"supportsJsonMode":true},"grants":[{"scope":"string","priority":0,"model":"string"}],"test":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/ai/keys",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"provider": "custom", "apiKey": "string", "label": "string", "customConfig": {"baseUrl": "string", "textModel": "string", "visionModel": "string", "supportsVision": True, "supportsJsonMode": True}, "grants": [{"scope": "string", "priority": 0, "model": "string"}], "test": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/ai/keys", strings.NewReader(`{"provider":"custom","apiKey":"string","label":"string","customConfig":{"baseUrl":"string","textModel":"string","visionModel":"string","supportsVision":true,"supportsJsonMode":true},"grants":[{"scope":"string","priority":0,"model":"string"}],"test":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/ai/keys');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"provider":"custom","apiKey":"string","label":"string","customConfig":{"baseUrl":"string","textModel":"string","visionModel":"string","supportsVision":true,"supportsJsonMode":true},"grants":[{"scope":"string","priority":0,"model":"string"}],"test":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/ai/keys')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"provider":"custom","apiKey":"string","label":"string","customConfig":{"baseUrl":"string","textModel":"string","visionModel":"string","supportsVision":true,"supportsJsonMode":true},"grants":[{"scope":"string","priority":0,"model":"string"}],"test":true}'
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
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"provider\":\"custom\",\"apiKey\":\"string\",\"label\":\"string\",\"customConfig\":{\"baseUrl\":\"string\",\"textModel\":\"string\",\"visionModel\":\"string\",\"supportsVision\":true,\"supportsJsonMode\":true},\"grants\":[{\"scope\":\"string\",\"priority\":0,\"model\":\"string\"}],\"test\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createaikey](https://crossly.net/docs/ref-createaikey). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
