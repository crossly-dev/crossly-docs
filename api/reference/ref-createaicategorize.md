<!-- Synced from https://crossly.net/docs/ref-createaicategorize.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Taxonomy guess from a single image URL.

> Read this page on crossly.net: **[crossly.net/docs/ref-createaicategorize](https://crossly.net/docs/ref-createaicategorize)**, the always-current version.

## Taxonomy guess from a single image URL.

**`POST https://crossly.net/api/v1/ai/categorize`** — Taxonomy guess from a single image URL.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `imageUrl` | string | yes |  |

```json
{
  "imageUrl": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `category` | object | no |  |
| `category.value` | string | yes |  |
| `category.confidence` | number | yes |  |
| `subCategory` | object | no |  |
| `subCategory.value` | string | yes |  |
| `subCategory.confidence` | number | yes |  |
| `brand` | object | no |  |
| `brand.value` | string | yes |  |
| `brand.confidence` | number | yes |  |
| `condition` | object | no |  |
| `condition.value` | string | yes |  |
| `condition.confidence` | number | yes |  |
| `colors` | object | no |  |
| `colors.value` | string[] | yes |  |
| `colors.confidence` | number | yes |  |
| `size` | object | no |  |
| `size.value` | string | yes |  |
| `size.confidence` | number | yes |  |
| `tags` | object | no |  |
| `tags.value` | string[] | yes |  |
| `tags.confidence` | number | yes |  |
| `suggestedTitle` | object | no |  |
| `suggestedTitle.value` | string | yes |  |
| `suggestedTitle.confidence` | number | yes |  |
| `material` | object | no |  |
| `material.value` | string | yes |  |
| `material.confidence` | number | yes |  |
| `style` | object | no |  |
| `style.value` | string | yes |  |
| `style.confidence` | number | yes |  |
| `pattern` | object | no |  |
| `pattern.value` | string | yes |  |
| `pattern.confidence` | number | yes |  |
| `department` | object | no |  |
| `department.value` | string | yes |  |
| `department.confidence` | number | yes |  |
| `gender` | object | no |  |
| `gender.value` | string | yes |  |
| `gender.confidence` | number | yes |  |
| `itemType` | object | no |  |
| `itemType.value` | string | yes |  |
| `itemType.confidence` | number | yes |  |
| `sizeSystem` | object | no |  |
| `sizeSystem.value` | string | yes |  |
| `sizeSystem.confidence` | number | yes |  |

```json
{
  "category": {
    "value": "string",
    "confidence": 0
  },
  "subCategory": {
    "value": "string",
    "confidence": 0
  },
  "brand": {
    "value": "string",
    "confidence": 0
  },
  "condition": {
    "value": "string",
    "confidence": 0
  },
  "colors": {
    "value": [
      "string"
    ],
    "confidence": 0
  },
  "size": {
    "value": "string",
    "confidence": 0
  },
  "tags": {
    "value": [
      "string"
    ],
    "confidence": 0
  },
  "suggestedTitle": {
    "value": "string",
    "confidence": 0
  },
  "material": {
    "value": "string",
    "confidence": 0
  },
  "style": {
    "value": "string",
    "confidence": 0
  },
  "pattern": {
    "value": "string",
    "confidence": 0
  },
  "department": {
    "value": "string",
    "confidence": 0
  },
  "gender": {
    "value": "string",
    "confidence": 0
  },
  "itemType": {
    "value": "string",
    "confidence": 0
  },
  "sizeSystem": {
    "value": "string",
    "confidence": 0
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
curl -X POST "https://crossly.net/api/v1/ai/categorize" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"imageUrl":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/ai/categorize', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"imageUrl":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/ai/categorize",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"imageUrl": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/ai/categorize", strings.NewReader(`{"imageUrl":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/ai/categorize');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"imageUrl":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/ai/categorize')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"imageUrl":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/ai/categorize"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"imageUrl\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createaicategorize](https://crossly.net/docs/ref-createaicategorize). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
