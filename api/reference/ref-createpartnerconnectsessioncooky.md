<!-- Synced from https://crossly.net/docs/ref-createpartnerconnectsessioncooky.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Upload the signed-in session (from the app, with the upload token)

> Read this page on crossly.net: **[crossly.net/docs/ref-createpartnerconnectsessioncooky](https://crossly.net/docs/ref-createpartnerconnectsessioncooky)**, the always-current version.

## Upload the signed-in session (from the app, with the upload token)

**`POST https://crossly.net/api/v1/partner/connect-sessions/{id}/cookies`** — Upload the signed-in session (from the app, with the upload token)

Authorization: Bearer <uploadToken>. Single use. Answers `uploaded`; the connection is verified with one server-side read and the partner hears connection.active or connection.failed.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cookies` | CreatePartnerConnectSessionCookyRequestCookies[] | yes |  |
| `cookies.name` | string | yes |  |
| `cookies.value` | string | yes |  |
| `cookies.domain` | string | yes |  |
| `cookies.path` | string | no |  |
| `cookies.expires` | number | no | Epoch milliseconds; absent for a session cookie. |
| `cookies.httpOnly` | boolean | no |  |
| `cookies.secure` | boolean | no |  |
| `cookies.sameSite` | string | no | One of: `Strict` \| `Lax` \| `None`. |
| `userAgent` | string | yes | The WebView's User-Agent. |
| `platformUser` | string | no | The marketplace username, when the app knows it. |

```json
{
  "cookies": [
    {
      "name": "string",
      "value": "string",
      "domain": "string",
      "path": "string",
      "expires": 0,
      "httpOnly": true,
      "secure": true,
      "sameSite": "Strict"
    }
  ],
  "userAgent": "string",
  "platformUser": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.status` | string | yes | One of: `active` \| `expired` \| `open` \| `failed` \| `uploaded`. |

```json
{
  "data": {
    "id": "string",
    "status": "active"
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
curl -X POST "https://crossly.net/api/v1/partner/connect-sessions/{id}/cookies" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"cookies":[{"name":"string","value":"string","domain":"string","path":"string","expires":0,"httpOnly":true,"secure":true,"sameSite":"Strict"}],"userAgent":"string","platformUser":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/partner/connect-sessions/{id}/cookies', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"cookies":[{"name":"string","value":"string","domain":"string","path":"string","expires":0,"httpOnly":true,"secure":true,"sameSite":"Strict"}],"userAgent":"string","platformUser":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/partner/connect-sessions/{id}/cookies",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"cookies": [{"name": "string", "value": "string", "domain": "string", "path": "string", "expires": 0, "httpOnly": True, "secure": True, "sameSite": "Strict"}], "userAgent": "string", "platformUser": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/partner/connect-sessions/{id}/cookies", strings.NewReader(`{"cookies":[{"name":"string","value":"string","domain":"string","path":"string","expires":0,"httpOnly":true,"secure":true,"sameSite":"Strict"}],"userAgent":"string","platformUser":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/partner/connect-sessions/{id}/cookies');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"cookies":[{"name":"string","value":"string","domain":"string","path":"string","expires":0,"httpOnly":true,"secure":true,"sameSite":"Strict"}],"userAgent":"string","platformUser":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/partner/connect-sessions/{id}/cookies')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"cookies":[{"name":"string","value":"string","domain":"string","path":"string","expires":0,"httpOnly":true,"secure":true,"sameSite":"Strict"}],"userAgent":"string","platformUser":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/partner/connect-sessions/{id}/cookies"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"cookies\":[{\"name\":\"string\",\"value\":\"string\",\"domain\":\"string\",\"path\":\"string\",\"expires\":0,\"httpOnly\":true,\"secure\":true,\"sameSite\":\"Strict\"}],\"userAgent\":\"string\",\"platformUser\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createpartnerconnectsessioncooky](https://crossly.net/docs/ref-createpartnerconnectsessioncooky). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
