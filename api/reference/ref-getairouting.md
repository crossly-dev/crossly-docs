<!-- Synced from https://crossly.net/docs/ref-getairouting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Which AI provider serves each feature of the store, in order, and whether it is on.

> Read this page on crossly.net: **[crossly.net/docs/ref-getairouting](https://crossly.net/docs/ref-getairouting)**, the always-current version.

## Which AI provider serves each feature of the store, in order, and whether it is on.

**`GET https://crossly.net/api/v1/ai/routing`** — Which AI provider serves each feature of the store, in order, and whether it is on.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `groups` | GetAiRoutingResponseGroups[] | yes |  |
| `groups.id` | string | yes | One of: `listing` \| `photo` \| `magic` \| `support` \| `workflows` \| `images` \| `creator` \| `marketing`. |
| `groups.label` | string | yes |  |
| `groups.scopes` | object[] | yes |  |
| `image` | object | yes |  |
| `image.provider` | string | no | The explicit choice (grant or pin); null = automatic. One of: `openai` \| `google` \| `xai` \| `together`. |
| `image.model` | string | no |  |
| `image.resolvedProvider` | string | no | One of: `openai` \| `google` \| `xai` \| `together`. |
| `image.resolvedModel` | string | no |  |
| `image.supportedProviders` | GetAiRoutingResponseImageSupportedProvidersItem[] | yes |  |
| `image.error` | string | no |  |
| `configured` | boolean | yes | True when the store has at least one key. |
| `storefrontId` | string | no |  |
| `ownerKind` | string | yes | One of: `store` \| `personal`. |

```json
{
  "groups": [
    {
      "id": "listing",
      "label": "string",
      "scopes": [
        {}
      ]
    }
  ],
  "image": {
    "provider": "openai",
    "model": "string",
    "resolvedProvider": "openai",
    "resolvedModel": "string",
    "supportedProviders": [
      "openai"
    ],
    "error": "string"
  },
  "configured": true,
  "storefrontId": "string",
  "ownerKind": "store"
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
curl -X GET "https://crossly.net/api/v1/ai/routing" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/ai/routing', {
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
    "https://crossly.net/api/v1/ai/routing",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/ai/routing", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/ai/routing');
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

uri = URI('https://crossly.net/api/v1/ai/routing')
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
    .uri(URI.create("https://crossly.net/api/v1/ai/routing"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getairouting](https://crossly.net/docs/ref-getairouting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
