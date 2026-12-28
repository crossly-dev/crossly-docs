<!-- Synced from https://crossly.net/docs/ref-getpublictemplate.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A shared template by its share token (public, no auth).

> Read this page on crossly.net: **[crossly.net/docs/ref-getpublictemplate](https://crossly.net/docs/ref-getpublictemplate)**, the always-current version.

## A shared template by its share token (public, no auth).

**`GET https://crossly.net/api/v1/public/templates/{token}`** — A shared template by its share token (public, no auth).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `token` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `template` | object | yes |  |
| `template.id` | string | yes |  |
| `template.scope` | string | yes |  |
| `template.name` | string | yes |  |
| `template.notes` | string | no |  |
| `template.description` | string | no |  |
| `template.descriptionVariants` | string[] | no |  |
| `template.title` | string | no |  |
| `template.titleVariants` | string[] | no |  |
| `template.brand` | string | no |  |
| `template.condition` | string | no |  |
| `template.color` | string | no |  |
| `template.material` | string | no |  |
| `template.size` | string | no |  |
| `template.sizeSystem` | string | no |  |
| `template.weightOz` | number | no |  |
| `template.department` | string | no |  |
| `template.gender` | string | no |  |
| `template.style` | string | no |  |
| `template.pattern` | string | no |  |
| `template.itemType` | string | no |  |
| `template.tags` | string[] | no |  |
| `template.createdAt` | string | yes |  |

```json
{
  "template": {
    "id": "string",
    "scope": "string",
    "name": "string",
    "notes": "string",
    "description": "string",
    "descriptionVariants": [
      "string"
    ],
    "title": "string",
    "titleVariants": [
      "string"
    ],
    "brand": "string",
    "condition": "string",
    "color": "string",
    "material": "string",
    "size": "string",
    "sizeSystem": "string",
    "weightOz": 0,
    "department": "string",
    "gender": "string",
    "style": "string",
    "pattern": "string",
    "itemType": "string",
    "tags": [
      "string"
    ],
    "createdAt": "2024-01-01T00:00:00Z"
  }
}
```

**400** — Error

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `error` | object | yes |  |
| `error.code` | string | yes | Stable across versions — branch on this, not on the message. |
| `error.message` | string | yes | Human-readable. May change. |
| `error.retryable` | boolean | no | Whether the same request can succeed if sent again. false: it gets the same answer until the body, the seller's setup or their plan changes. true: retry after Retry-After, or with backoff. |
| `error.docsUrl` | string | no | Where this error code is documented. |
| `error.details` |  | no | Optional structured context. Where the seller must act, `requirements` lists each step as { id, label, url } (url: the absolute link to the page that fixes it). |
| `correlationId` | string | no | Thread this back to server logs when reporting a problem. |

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
curl -X GET "https://crossly.net/api/v1/public/templates/{token}"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/public/templates/{token}', {
  method: 'GET',
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "GET",
    "https://crossly.net/api/v1/public/templates/{token}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/public/templates/{token}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/public/templates/{token}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'GET');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/public/templates/{token}')
req = Net::HTTP::Get.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/public/templates/{token}"))
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getpublictemplate](https://crossly.net/docs/ref-getpublictemplate). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
