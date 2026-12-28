<!-- Synced from https://crossly.net/docs/ref-updateaikeybyid.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Edit an AI key: replace it, rename it, or change its scopes, priority and models.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateaikeybyid](https://crossly.net/docs/ref-updateaikeybyid)**, the always-current version.

## Edit an AI key: replace it, rename it, or change its scopes, priority and models.

**`PATCH https://crossly.net/api/v1/ai/keys/{id}`** — Edit an AI key: replace it, rename it, or change its scopes, priority and models.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `apiKey` | string | no |  |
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

```json
{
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
  ]
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/ai/keys`.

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
curl -X PATCH "https://crossly.net/api/v1/ai/keys/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"apiKey":"string","label":"string","customConfig":{"baseUrl":"string","textModel":"string","visionModel":"string","supportsVision":true,"supportsJsonMode":true},"grants":[{"scope":"string","priority":0,"model":"string"}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/ai/keys/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"apiKey":"string","label":"string","customConfig":{"baseUrl":"string","textModel":"string","visionModel":"string","supportsVision":true,"supportsJsonMode":true},"grants":[{"scope":"string","priority":0,"model":"string"}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/ai/keys/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"apiKey": "string", "label": "string", "customConfig": {"baseUrl": "string", "textModel": "string", "visionModel": "string", "supportsVision": True, "supportsJsonMode": True}, "grants": [{"scope": "string", "priority": 0, "model": "string"}]},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/ai/keys/{id}", strings.NewReader(`{"apiKey":"string","label":"string","customConfig":{"baseUrl":"string","textModel":"string","visionModel":"string","supportsVision":true,"supportsJsonMode":true},"grants":[{"scope":"string","priority":0,"model":"string"}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/ai/keys/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"apiKey":"string","label":"string","customConfig":{"baseUrl":"string","textModel":"string","visionModel":"string","supportsVision":true,"supportsJsonMode":true},"grants":[{"scope":"string","priority":0,"model":"string"}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/ai/keys/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"apiKey":"string","label":"string","customConfig":{"baseUrl":"string","textModel":"string","visionModel":"string","supportsVision":true,"supportsJsonMode":true},"grants":[{"scope":"string","priority":0,"model":"string"}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/ai/keys/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"apiKey\":\"string\",\"label\":\"string\",\"customConfig\":{\"baseUrl\":\"string\",\"textModel\":\"string\",\"visionModel\":\"string\",\"supportsVision\":true,\"supportsJsonMode\":true},\"grants\":[{\"scope\":\"string\",\"priority\":0,\"model\":\"string\"}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateaikeybyid](https://crossly.net/docs/ref-updateaikeybyid). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
