<!-- Synced from https://crossly.net/docs/ref-createprintmailcredential.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Save a Lob or PostGrid key (tested against the provider first), with the return address and your per-piece prices.

> Read this page on crossly.net: **[crossly.net/docs/ref-createprintmailcredential](https://crossly.net/docs/ref-createprintmailcredential)**, the always-current version.

## Save a Lob or PostGrid key (tested against the provider first), with the return address and your per-piece prices.

**`POST https://crossly.net/api/v1/print-mail/credentials`** — Save a Lob or PostGrid key (tested against the provider first), with the return address and your per-piece prices.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `provider` | string | yes | One of: `lob` \| `postgrid`. |
| `apiKey` | string | yes |  |
| `label` | string | no |  |
| `returnAddress` | object | no |  |
| `piecePriceCents` | object | no |  |

```json
{
  "provider": "lob",
  "apiKey": "string",
  "label": "string",
  "returnAddress": {},
  "piecePriceCents": {}
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.provider` | string | yes |  |
| `data.providerLabel` | string | yes |  |
| `data.mode` | string | yes |  |
| `data.label` | string | yes |  |
| `data.keyLast4` | string | yes |  |
| `data.returnAddress` | object | no |  |
| `data.returnAddress.name` | string | yes |  |
| `data.returnAddress.company` | string | no |  |
| `data.returnAddress.line1` | string | yes |  |
| `data.returnAddress.line2` | string | no |  |
| `data.returnAddress.city` | string | yes |  |
| `data.returnAddress.state` | string | yes |  |
| `data.returnAddress.zip` | string | yes |  |
| `data.returnAddress.country` | string | yes | ISO 3166-1 alpha-2. |
| `data.piecePriceCents` | object | yes |  |
| `data.storefrontId` | string | no |  |
| `data.lastTestedAt` | string | no |  |
| `data.lastTestOk` | boolean | no |  |
| `data.createdAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "provider": "string",
    "providerLabel": "string",
    "mode": "string",
    "label": "string",
    "keyLast4": "string",
    "returnAddress": {
      "name": "string",
      "company": "string",
      "line1": "string",
      "line2": "string",
      "city": "string",
      "state": "string",
      "zip": "string",
      "country": "string"
    },
    "piecePriceCents": {},
    "storefrontId": "string",
    "lastTestedAt": "2024-01-01T00:00:00Z",
    "lastTestOk": true,
    "createdAt": "2024-01-01T00:00:00Z"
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
curl -X POST "https://crossly.net/api/v1/print-mail/credentials" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"provider":"lob","apiKey":"string","label":"string","returnAddress":{},"piecePriceCents":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/print-mail/credentials', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"provider":"lob","apiKey":"string","label":"string","returnAddress":{},"piecePriceCents":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/print-mail/credentials",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"provider": "lob", "apiKey": "string", "label": "string", "returnAddress": {}, "piecePriceCents": {}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/print-mail/credentials", strings.NewReader(`{"provider":"lob","apiKey":"string","label":"string","returnAddress":{},"piecePriceCents":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/print-mail/credentials');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"provider":"lob","apiKey":"string","label":"string","returnAddress":{},"piecePriceCents":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/print-mail/credentials')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"provider":"lob","apiKey":"string","label":"string","returnAddress":{},"piecePriceCents":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/print-mail/credentials"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"provider\":\"lob\",\"apiKey\":\"string\",\"label\":\"string\",\"returnAddress\":{},\"piecePriceCents\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createprintmailcredential](https://crossly.net/docs/ref-createprintmailcredential). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
