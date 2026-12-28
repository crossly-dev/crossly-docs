<!-- Synced from https://crossly.net/docs/ref-createlistingaiimage.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Generate a listing photo with the caller's own image-provider key; the result is marked AI-generated.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingaiimage](https://crossly.net/docs/ref-createlistingaiimage)**, the always-current version.

## Generate a listing photo with the caller's own image-provider key; the result is marked AI-generated.

**`POST https://crossly.net/api/v1/listings/ai-image`** — Generate a listing photo with the caller's own image-provider key; the result is marked AI-generated.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `listingId` | string | no |  |
| `title` | string | no |  |
| `brand` | string | no |  |
| `model` | string | no |  |
| `color` |  | no |  |
| `material` | string | no |  |
| `size` | string | no |  |
| `condition` | string | no |  |
| `category` | string | no |  |
| `description` | string | no |  |
| `style` | string | no | One of: `detail` \| `studio` \| `lifestyle` \| `flatlay`. |
| `extra` | string | no |  |
| `referenceImageUrl` | string | no | One of the listing's photos on the Crossly CDN; the model keeps that exact item. |
| `prompt` | string | no | Use this prompt verbatim (e.g. the one /prompt returned, edited by the seller). |

```json
{
  "listingId": "string",
  "title": "string",
  "brand": "string",
  "model": "string",
  "color": {},
  "material": "string",
  "size": "string",
  "condition": "string",
  "category": "string",
  "description": "string",
  "style": "detail",
  "extra": "string",
  "referenceImageUrl": "string",
  "prompt": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `url` | string | yes |  |
| `prompt` | string | yes |  |
| `provider` | string | yes |  |
| `model` | string | yes |  |
| `listingId` | string | no |  |
| `aiGenerated` | boolean | yes | Always true — the image is recorded as AI-generated. |

```json
{
  "url": "string",
  "prompt": "string",
  "provider": "string",
  "model": "string",
  "listingId": "string",
  "aiGenerated": true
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
curl -X POST "https://crossly.net/api/v1/listings/ai-image" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"listingId":"string","title":"string","brand":"string","model":"string","color":{},"material":"string","size":"string","condition":"string","category":"string","description":"string","style":"detail","extra":"string","referenceImageUrl":"string","prompt":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/ai-image', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"listingId":"string","title":"string","brand":"string","model":"string","color":{},"material":"string","size":"string","condition":"string","category":"string","description":"string","style":"detail","extra":"string","referenceImageUrl":"string","prompt":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/ai-image",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"listingId": "string", "title": "string", "brand": "string", "model": "string", "color": {}, "material": "string", "size": "string", "condition": "string", "category": "string", "description": "string", "style": "detail", "extra": "string", "referenceImageUrl": "string", "prompt": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/ai-image", strings.NewReader(`{"listingId":"string","title":"string","brand":"string","model":"string","color":{},"material":"string","size":"string","condition":"string","category":"string","description":"string","style":"detail","extra":"string","referenceImageUrl":"string","prompt":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/ai-image');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"listingId":"string","title":"string","brand":"string","model":"string","color":{},"material":"string","size":"string","condition":"string","category":"string","description":"string","style":"detail","extra":"string","referenceImageUrl":"string","prompt":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/ai-image')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"listingId":"string","title":"string","brand":"string","model":"string","color":{},"material":"string","size":"string","condition":"string","category":"string","description":"string","style":"detail","extra":"string","referenceImageUrl":"string","prompt":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/ai-image"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"listingId\":\"string\",\"title\":\"string\",\"brand\":\"string\",\"model\":\"string\",\"color\":{},\"material\":\"string\",\"size\":\"string\",\"condition\":\"string\",\"category\":\"string\",\"description\":\"string\",\"style\":\"detail\",\"extra\":\"string\",\"referenceImageUrl\":\"string\",\"prompt\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingaiimage](https://crossly.net/docs/ref-createlistingaiimage). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
