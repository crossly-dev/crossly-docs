<!-- Synced from https://crossly.net/docs/ref-createautomationrulevalidaterecipe.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Dry-run validate one or more recipes against the live catalog.

> Read this page on crossly.net: **[crossly.net/docs/ref-createautomationrulevalidaterecipe](https://crossly.net/docs/ref-createautomationrulevalidaterecipe)**, the always-current version.

## Dry-run validate one or more recipes against the live catalog.

**`POST https://crossly.net/api/v1/automation/rules/validate-recipe`** — Dry-run validate one or more recipes against the live catalog.

Deprecated: automation rules are workflows now. Use /v1/workflows.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `schemaVersion` | number | yes |  |
| `name` | string | no |  |
| `trigger` | object | no |  |
| `trigger.type` | string | yes |  |
| `trigger.config` | object | no |  |
| `action` | object | no |  |
| `action.type` | string | yes |  |
| `action.config` | object | no |  |
| `$schema` | string | no |  |
| `description` | string | no |  |
| `condition` | object | no |  |
| `condition.type` | string | yes |  |
| `condition.config` | object | no |  |
| `platforms` | string[] | no |  |
| `metadata` | object | no | Community-library metadata. Server ignores; UI may render. |
| `metadata.author` | string | no |  |
| `metadata.sourceUrl` | string | no |  |
| `metadata.tags` | string[] | no |  |
| `recipes` | CreateAutomationRuleImportRequestOneOf1Recipes[] | no |  |
| `recipes.schemaVersion` | number | yes |  |
| `recipes.name` | string | yes |  |
| `recipes.trigger` | object | yes |  |
| `recipes.action` | object | yes |  |
| `recipes.$schema` | string | no | Optional reference to the public schema URL — purely cosmetic. |
| `recipes.description` | string | no |  |
| `recipes.condition` | object | no | Omit or set `type: 'none'` to fire on every match. |
| `recipes.platforms` | string[] | no |  |
| `recipes.metadata` | object | no | Community-library metadata. Server ignores; UI may render. |
| `exportedAt` | string | no |  |

```json
{
  "schemaVersion": 0,
  "name": "string",
  "trigger": {
    "type": "string",
    "config": {}
  },
  "action": {
    "type": "string",
    "config": {}
  },
  "$schema": "string",
  "description": "string",
  "condition": {
    "type": "string",
    "config": {}
  },
  "platforms": [
    "string"
  ],
  "metadata": {
    "author": "string",
    "sourceUrl": "string",
    "tags": [
      "string"
    ]
  },
  "recipes": [
    {
      "schemaVersion": 0,
      "name": "string",
      "trigger": {},
      "action": {},
      "$schema": "string",
      "description": "string",
      "condition": {},
      "platforms": [
        "string"
      ],
      "metadata": {}
    }
  ],
  "exportedAt": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `valid` | boolean | yes |  |
| `count` | number | yes |  |
| `results` | CreateAutomationRuleValidateRecipeResponseResults[] | yes |  |
| `results.name` | string | yes |  |
| `results.valid` | boolean | yes |  |
| `results.errors` | object[] | yes |  |

```json
{
  "valid": true,
  "count": 0,
  "results": [
    {
      "name": "string",
      "valid": true,
      "errors": [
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
curl -X POST "https://crossly.net/api/v1/automation/rules/validate-recipe" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"schemaVersion":0,"name":"string","trigger":{"type":"string","config":{}},"action":{"type":"string","config":{}},"$schema":"string","description":"string","condition":{"type":"string","config":{}},"platforms":["string"],"metadata":{"author":"string","sourceUrl":"string","tags":["string"]},"recipes":[{"schemaVersion":0,"name":"string","trigger":{},"action":{},"$schema":"string","description":"string","condition":{},"platforms":["string"],"metadata":{}}],"exportedAt":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/automation/rules/validate-recipe', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"schemaVersion":0,"name":"string","trigger":{"type":"string","config":{}},"action":{"type":"string","config":{}},"$schema":"string","description":"string","condition":{"type":"string","config":{}},"platforms":["string"],"metadata":{"author":"string","sourceUrl":"string","tags":["string"]},"recipes":[{"schemaVersion":0,"name":"string","trigger":{},"action":{},"$schema":"string","description":"string","condition":{},"platforms":["string"],"metadata":{}}],"exportedAt":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/automation/rules/validate-recipe",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"schemaVersion": 0, "name": "string", "trigger": {"type": "string", "config": {}}, "action": {"type": "string", "config": {}}, "$schema": "string", "description": "string", "condition": {"type": "string", "config": {}}, "platforms": ["string"], "metadata": {"author": "string", "sourceUrl": "string", "tags": ["string"]}, "recipes": [{"schemaVersion": 0, "name": "string", "trigger": {}, "action": {}, "$schema": "string", "description": "string", "condition": {}, "platforms": ["string"], "metadata": {}}], "exportedAt": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/automation/rules/validate-recipe", strings.NewReader(`{"schemaVersion":0,"name":"string","trigger":{"type":"string","config":{}},"action":{"type":"string","config":{}},"$schema":"string","description":"string","condition":{"type":"string","config":{}},"platforms":["string"],"metadata":{"author":"string","sourceUrl":"string","tags":["string"]},"recipes":[{"schemaVersion":0,"name":"string","trigger":{},"action":{},"$schema":"string","description":"string","condition":{},"platforms":["string"],"metadata":{}}],"exportedAt":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/automation/rules/validate-recipe');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"schemaVersion":0,"name":"string","trigger":{"type":"string","config":{}},"action":{"type":"string","config":{}},"$schema":"string","description":"string","condition":{"type":"string","config":{}},"platforms":["string"],"metadata":{"author":"string","sourceUrl":"string","tags":["string"]},"recipes":[{"schemaVersion":0,"name":"string","trigger":{},"action":{},"$schema":"string","description":"string","condition":{},"platforms":["string"],"metadata":{}}],"exportedAt":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/automation/rules/validate-recipe')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"schemaVersion":0,"name":"string","trigger":{"type":"string","config":{}},"action":{"type":"string","config":{}},"$schema":"string","description":"string","condition":{"type":"string","config":{}},"platforms":["string"],"metadata":{"author":"string","sourceUrl":"string","tags":["string"]},"recipes":[{"schemaVersion":0,"name":"string","trigger":{},"action":{},"$schema":"string","description":"string","condition":{},"platforms":["string"],"metadata":{}}],"exportedAt":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/automation/rules/validate-recipe"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"schemaVersion\":0,\"name\":\"string\",\"trigger\":{\"type\":\"string\",\"config\":{}},\"action\":{\"type\":\"string\",\"config\":{}},\"$schema\":\"string\",\"description\":\"string\",\"condition\":{\"type\":\"string\",\"config\":{}},\"platforms\":[\"string\"],\"metadata\":{\"author\":\"string\",\"sourceUrl\":\"string\",\"tags\":[\"string\"]},\"recipes\":[{\"schemaVersion\":0,\"name\":\"string\",\"trigger\":{},\"action\":{},\"$schema\":\"string\",\"description\":\"string\",\"condition\":{},\"platforms\":[\"string\"],\"metadata\":{}}],\"exportedAt\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createautomationrulevalidaterecipe](https://crossly.net/docs/ref-createautomationrulevalidaterecipe). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
