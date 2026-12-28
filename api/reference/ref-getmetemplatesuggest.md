<!-- Synced from https://crossly.net/docs/ref-getmetemplatesuggest.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The seller's default template for a category (no category: the default for all new listings).

> Read this page on crossly.net: **[crossly.net/docs/ref-getmetemplatesuggest](https://crossly.net/docs/ref-getmetemplatesuggest)**, the always-current version.

## The seller's default template for a category (no category: the default for all new listings).

**`GET https://crossly.net/api/v1/me/templates/suggest`** — The seller's default template for a category (no category: the default for all new listings).

Returns { template: null } rather than 404 when the seller has no default for that category — "no default" is a normal answer, not an error, and callers hydrate a form from it.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `template` | object | yes |  |
| `template.condition` | string | no |  |
| `template.tags` | string[] | no |  |
| `template.description` | string | no |  |
| `template.pattern` | string | no |  |
| `template.id` | string | yes |  |
| `template.brand` | string | no |  |
| `template.name` | string | yes |  |
| `template.createdAt` | string | yes |  |
| `template.updatedAt` | string | yes |  |
| `template.userId` | string | yes |  |
| `template.notes` | string | no |  |
| `template.isDefault` | boolean | yes |  |
| `template.title` | string | no |  |
| `template.size` | string | no |  |
| `template.department` | string | no |  |
| `template.material` | string | no |  |
| `template.style` | string | no |  |
| `template.gender` | string | no |  |
| `template.itemType` | string | no |  |
| `template.sizeSystem` | string | no |  |
| `template.color` | string | no |  |
| `template.sortOrder` | number | yes |  |
| `template.weightOz` | number | no |  |
| `template.scope` | string | yes |  |
| `template.descriptionVariants` | string[] | no |  |
| `template.titleVariants` | string[] | no |  |
| `template.defaultForCategory` | string | no |  |
| `template.defaultForAll` | boolean | yes |  |
| `template.shareToken` | string | no |  |

```json
{
  "template": {
    "condition": "string",
    "tags": [
      "string"
    ],
    "description": "string",
    "pattern": "string",
    "id": "string",
    "brand": "string",
    "name": "string",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z",
    "userId": "string",
    "notes": "string",
    "isDefault": true,
    "title": "string",
    "size": "string",
    "department": "string",
    "material": "string",
    "style": "string",
    "gender": "string",
    "itemType": "string",
    "sizeSystem": "string",
    "color": "string",
    "sortOrder": 0,
    "weightOz": 0,
    "scope": "string",
    "descriptionVariants": [
      "string"
    ],
    "titleVariants": [
      "string"
    ],
    "defaultForCategory": "string",
    "defaultForAll": true,
    "shareToken": "string"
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
curl -X GET "https://crossly.net/api/v1/me/templates/suggest" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/me/templates/suggest', {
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
    "https://crossly.net/api/v1/me/templates/suggest",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/me/templates/suggest", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/me/templates/suggest');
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

uri = URI('https://crossly.net/api/v1/me/templates/suggest')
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
    .uri(URI.create("https://crossly.net/api/v1/me/templates/suggest"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getmetemplatesuggest](https://crossly.net/docs/ref-getmetemplatesuggest). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
