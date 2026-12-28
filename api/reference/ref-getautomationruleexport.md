<!-- Synced from https://crossly.net/docs/ref-getautomationruleexport.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Export the user's full rule library as a portable recipe bundle.

> Read this page on crossly.net: **[crossly.net/docs/ref-getautomationruleexport](https://crossly.net/docs/ref-getautomationruleexport)**, the always-current version.

## Export the user's full rule library as a portable recipe bundle.

**`GET https://crossly.net/api/v1/automation/rules/export`** — Export the user's full rule library as a portable recipe bundle.

Deprecated: automation rules are workflows now. Use /v1/workflows.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `$schema` | string | yes |  |
| `schemaVersion` | number | yes |  |
| `exportedAt` | string | yes |  |
| `recipes` | GetAutomationRuleExportByIdResponse[] | yes |  |
| `recipes.schemaVersion` | number | yes |  |
| `recipes.name` | string | yes |  |
| `recipes.trigger` | object | yes |  |
| `recipes.trigger.type` | string | yes |  |
| `recipes.trigger.config` | object | yes |  |
| `recipes.action` | object | yes |  |
| `recipes.action.type` | string | yes |  |
| `recipes.action.config` | object | yes |  |
| `recipes.$schema` | string | no | Optional reference to the public schema URL — purely cosmetic. |
| `recipes.description` | string | no |  |
| `recipes.condition` | object | no | Omit or set `type: 'none'` to fire on every match. |
| `recipes.condition.type` | string | yes |  |
| `recipes.condition.config` | object | yes |  |
| `recipes.platforms` | string[] | no |  |
| `recipes.metadata` | object | no | Community-library metadata. Server ignores; UI may render. |
| `recipes.metadata.author` | string | no |  |
| `recipes.metadata.sourceUrl` | string | no |  |
| `recipes.metadata.tags` | string[] | no |  |

```json
{
  "$schema": "string",
  "schemaVersion": 0,
  "exportedAt": "string",
  "recipes": [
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
      }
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
curl -X GET "https://crossly.net/api/v1/automation/rules/export" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/automation/rules/export', {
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
    "https://crossly.net/api/v1/automation/rules/export",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/automation/rules/export", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/automation/rules/export');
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

uri = URI('https://crossly.net/api/v1/automation/rules/export')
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
    .uri(URI.create("https://crossly.net/api/v1/automation/rules/export"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getautomationruleexport](https://crossly.net/docs/ref-getautomationruleexport). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
