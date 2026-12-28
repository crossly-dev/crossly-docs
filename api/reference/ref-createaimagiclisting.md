<!-- Synced from https://crossly.net/docs/ref-createaimagiclisting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Generate full listing fields from base64 photos.

> Read this page on crossly.net: **[crossly.net/docs/ref-createaimagiclisting](https://crossly.net/docs/ref-createaimagiclisting)**, the always-current version.

## Generate full listing fields from base64 photos.

**`POST https://crossly.net/api/v1/ai/magic-listing`** — Generate full listing fields from base64 photos.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `imagesBase64` | string[] | yes |  |
| `brandHint` | string | no |  |
| `conditionHint` | string | no |  |

```json
{
  "imagesBase64": [
    "string"
  ],
  "brandHint": "string",
  "conditionHint": "string"
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/ai/generate-listing`.

```json
{
  "description": {
    "value": "string",
    "confidence": 0
  },
  "suggestedPrice": {
    "value": 0,
    "confidence": 0
  },
  "priceRange": {
    "value": {
      "low": 0,
      "high": 0
    },
    "confidence": 0
  },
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
curl -X POST "https://crossly.net/api/v1/ai/magic-listing" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"imagesBase64":["string"],"brandHint":"string","conditionHint":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/ai/magic-listing', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"imagesBase64":["string"],"brandHint":"string","conditionHint":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/ai/magic-listing",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"imagesBase64": ["string"], "brandHint": "string", "conditionHint": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/ai/magic-listing", strings.NewReader(`{"imagesBase64":["string"],"brandHint":"string","conditionHint":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/ai/magic-listing');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"imagesBase64":["string"],"brandHint":"string","conditionHint":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/ai/magic-listing')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"imagesBase64":["string"],"brandHint":"string","conditionHint":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/ai/magic-listing"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"imagesBase64\":[\"string\"],\"brandHint\":\"string\",\"conditionHint\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createaimagiclisting](https://crossly.net/docs/ref-createaimagiclisting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
