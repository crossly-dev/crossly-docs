<!-- Synced from https://crossly.net/docs/ref-updatelistingdefault.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Update the store's listing defaults.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatelistingdefault](https://crossly.net/docs/ref-updatelistingdefault)**, the always-current version.

## Update the store's listing defaults.

**`PUT https://crossly.net/api/v1/listing-defaults`** — Update the store's listing defaults.

Only the fields sent change. `ai` merges one level deep (`{ ai: { tone: "friendly" } }` keeps the rest); `ai.templates` (at most 10, each { id?, name, prompt }; a template without an id gets one), `marketplaceFooters`, `defaultMarketplaces` and `photoFit` (marketplace id → none | crop | pad_white | pad_black) replace the whole list or map. Unknown keys are a 400. Send `expectedVersion` to refuse a save over a newer one (409). Returns the listing defaults.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.ai` | object | yes |  |
| `data.ai.tone` | string | yes | One of: `neutral` \| `friendly` \| `professional` \| `humorous`. |
| `data.ai.length` | string | yes | One of: `standard` \| `concise`. |
| `data.ai.fillOptionalFields` | boolean | yes | Fill with AI writes the optional details too (material, style, pattern, package…); off = the core fields only. |
| `data.ai.instructions` | object | yes |  |
| `data.ai.templates` | object[] | yes | Named prompts the seller picks in Fill with AI. |
| `data.descriptionFooter` | string | yes |  |
| `data.marketplaceFooters` | object | yes |  |
| `data.defaultMarketplaces` | string[] | yes |  |
| `data.photoFit` | object | yes | Marketplace id → crop \| pad_white \| pad_black (Settings › Listing defaults › Photos); absent = as uploaded. |
| `data.staleAfterDays` | number | yes |  |
| `data.requireSku` | boolean | yes |  |
| `data.version` | number | no | The store row's version (send it back as `expectedVersion` to refuse a stale save). |

```json
{
  "data": {
    "ai": {
      "tone": "neutral",
      "length": "standard",
      "fillOptionalFields": true,
      "instructions": {
        "title": "string",
        "description": "string",
        "condition": "string"
      },
      "templates": [
        {}
      ]
    },
    "descriptionFooter": "string",
    "marketplaceFooters": {},
    "defaultMarketplaces": [
      "string"
    ],
    "photoFit": {},
    "staleAfterDays": 0,
    "requireSku": true,
    "version": 0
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
curl -X PUT "https://crossly.net/api/v1/listing-defaults" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listing-defaults', {
  method: 'PUT',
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
    "PUT",
    "https://crossly.net/api/v1/listing-defaults",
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/listing-defaults", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listing-defaults');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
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

uri = URI('https://crossly.net/api/v1/listing-defaults')
req = Net::HTTP::Put.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/listing-defaults"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("PUT", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatelistingdefault](https://crossly.net/docs/ref-updatelistingdefault). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
