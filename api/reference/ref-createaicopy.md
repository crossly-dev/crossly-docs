<!-- Synced from https://crossly.net/docs/ref-createaicopy.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Draft store copy (ads, branding, policy wording, lookbook copy) from the facts you give, on your AI key.

> Read this page on crossly.net: **[crossly.net/docs/ref-createaicopy](https://crossly.net/docs/ref-createaicopy)**, the always-current version.

## Draft store copy (ads, branding, policy wording, lookbook copy) from the facts you give, on your AI key.

**`POST https://crossly.net/api/v1/ai/copy`** — Draft store copy (ads, branding, policy wording, lookbook copy) from the facts you give, on your AI key.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `action` | string | yes | One of: `ads-copy` \| `branding-copy` \| `policy-wording` \| `lookbook-copy` \| `email-copy`. |
| `kind` | string | yes |  |
| `facts` | object | no |  |
| `current` | string | no |  |
| `tone` | string | no | One of: `friendly` \| `professional` \| `minimal` \| `playful`. |
| `variants` | number | no |  |
| `maxChars` | number | no |  |

```json
{
  "action": "ads-copy",
  "kind": "string",
  "facts": {},
  "current": "string",
  "tone": "friendly",
  "variants": 0,
  "maxChars": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `variants` | string[] | yes |  |
| `dropped` | number | yes |  |

```json
{
  "variants": [
    "string"
  ],
  "dropped": 0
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
curl -X POST "https://crossly.net/api/v1/ai/copy" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"action":"ads-copy","kind":"string","facts":{},"current":"string","tone":"friendly","variants":0,"maxChars":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/ai/copy', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"action":"ads-copy","kind":"string","facts":{},"current":"string","tone":"friendly","variants":0,"maxChars":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/ai/copy",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"action": "ads-copy", "kind": "string", "facts": {}, "current": "string", "tone": "friendly", "variants": 0, "maxChars": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/ai/copy", strings.NewReader(`{"action":"ads-copy","kind":"string","facts":{},"current":"string","tone":"friendly","variants":0,"maxChars":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/ai/copy');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"action":"ads-copy","kind":"string","facts":{},"current":"string","tone":"friendly","variants":0,"maxChars":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/ai/copy')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"action":"ads-copy","kind":"string","facts":{},"current":"string","tone":"friendly","variants":0,"maxChars":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/ai/copy"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"action\":\"ads-copy\",\"kind\":\"string\",\"facts\":{},\"current\":\"string\",\"tone\":\"friendly\",\"variants\":0,\"maxChars\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createaicopy](https://crossly.net/docs/ref-createaicopy). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
