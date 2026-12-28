<!-- Synced from https://crossly.net/docs/ref-createprintmailcredentialtestbyid.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Re-check a saved Lob or PostGrid key; the result is one sanitized line.

> Read this page on crossly.net: **[crossly.net/docs/ref-createprintmailcredentialtestbyid](https://crossly.net/docs/ref-createprintmailcredentialtestbyid)**, the always-current version.

## Re-check a saved Lob or PostGrid key; the result is one sanitized line.

**`POST https://crossly.net/api/v1/print-mail/credentials/{id}/test`** — Re-check a saved Lob or PostGrid key; the result is one sanitized line.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.ok` | boolean | yes |  |
| `data.mode` | string | no | One of: `live` \| `test`. |
| `data.message` | string | yes | One sanitized line (spec SE4). |
| `data.credential` | object | yes |  |
| `data.credential.id` | string | yes |  |
| `data.credential.provider` | string | yes |  |
| `data.credential.providerLabel` | string | yes |  |
| `data.credential.mode` | string | yes |  |
| `data.credential.label` | string | yes |  |
| `data.credential.keyLast4` | string | yes |  |
| `data.credential.returnAddress` | object | no |  |
| `data.credential.piecePriceCents` | object | yes |  |
| `data.credential.storefrontId` | string | no |  |
| `data.credential.lastTestedAt` | string | no |  |
| `data.credential.lastTestOk` | boolean | no |  |
| `data.credential.createdAt` | string | yes |  |

```json
{
  "data": {
    "ok": true,
    "mode": "live",
    "message": "string",
    "credential": {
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
curl -X POST "https://crossly.net/api/v1/print-mail/credentials/{id}/test" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/print-mail/credentials/{id}/test', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/print-mail/credentials/{id}/test",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/print-mail/credentials/{id}/test", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/print-mail/credentials/{id}/test');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/print-mail/credentials/{id}/test')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/print-mail/credentials/{id}/test"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createprintmailcredentialtestbyid](https://crossly.net/docs/ref-createprintmailcredentialtestbyid). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
