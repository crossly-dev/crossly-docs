<!-- Synced from https://crossly.net/docs/ref-getaikeyresolution.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Which key runs each AI feature (store providers, your personal key, Crossly credits) and its calls in the last 30 days.

> Read this page on crossly.net: **[crossly.net/docs/ref-getaikeyresolution](https://crossly.net/docs/ref-getaikeyresolution)**, the always-current version.

## Which key runs each AI feature (store providers, your personal key, Crossly credits) and its calls in the last 30 days.

**`GET https://crossly.net/api/v1/ai/keys/resolution`** — Which key runs each AI feature (store providers, your personal key, Crossly credits) and its calls in the last 30 days.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `storefrontId` | string | no |  |
| `windowDays` | number | yes |  |
| `personalKey` | boolean | yes | True when the caller has a personal key (personal surfaces use it). |
| `groups` | GetAiKeyResolutionResponseGroups[] | yes |  |
| `groups.id` | string | yes | One of: `listing` \| `photo` \| `magic` \| `support` \| `workflows` \| `images` \| `creator` \| `marketing`. |
| `groups.label` | string | yes |  |
| `features` | GetAiKeyResolutionResponseFeatures[] | yes |  |
| `features.scope` | string | yes | An AI action id or 'image-generate'. |
| `features.label` | string | yes |  |
| `features.group` | string | yes | One of: `listing` \| `photo` \| `magic` \| `support` \| `workflows` \| `images` \| `creator` \| `marketing`. |
| `features.capability` | string | yes | One of: `image` \| `text` \| `vision`. |
| `features.enabled` | boolean | yes |  |
| `features.source` | string | yes | One of: `store` \| `off` \| `none` \| `crossly` \| `personal`. |
| `features.keyId` | string | no | The key that would run it (store or personal); null for Crossly, off, none. |
| `features.provider` | string | no |  |
| `features.model` | string | no |  |
| `features.fallback` | object | no | Crossly first: the key that takes over when the plan's allowance is used up (null when none can). |
| `features.fallback.source` | string | yes | One of: `store` \| `personal`. |
| `features.fallback.keyId` | string | no |  |
| `features.fallback.provider` | string | yes |  |
| `features.calls30d` | number | yes | Calls in the last `windowDays` days, whichever key (or Crossly) ran them. |
| `features.problem` | string | no | One line when nothing can run it. |

```json
{
  "storefrontId": "string",
  "windowDays": 0,
  "personalKey": true,
  "groups": [
    {
      "id": "listing",
      "label": "string"
    }
  ],
  "features": [
    {
      "scope": "string",
      "label": "string",
      "group": "listing",
      "capability": "image",
      "enabled": true,
      "source": "store",
      "keyId": "string",
      "provider": "string",
      "model": "string",
      "fallback": {
        "source": "store",
        "keyId": "string",
        "provider": "string"
      },
      "calls30d": 0,
      "problem": "string"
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
curl -X GET "https://crossly.net/api/v1/ai/keys/resolution" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/ai/keys/resolution', {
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
    "https://crossly.net/api/v1/ai/keys/resolution",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/ai/keys/resolution", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/ai/keys/resolution');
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

uri = URI('https://crossly.net/api/v1/ai/keys/resolution')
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
    .uri(URI.create("https://crossly.net/api/v1/ai/keys/resolution"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getaikeyresolution](https://crossly.net/docs/ref-getaikeyresolution). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
