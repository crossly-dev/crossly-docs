<!-- Synced from https://crossly.net/docs/ref-createpartnersellerconnectsession.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Start connecting a managed seller to a marketplace

> Read this page on crossly.net: **[crossly.net/docs/ref-createpartnersellerconnectsession](https://crossly.net/docs/ref-createpartnersellerconnectsession)**, the always-current version.

## Start connecting a managed seller to a marketplace

**`POST https://crossly.net/api/v1/partner/sellers/{id}/connect-sessions`** — Start connecting a managed seller to a marketplace

Cookie marketplaces: a login page, logged-in matchers and a 15-minute relay route (the app must route the login through it; there is no direct path). OAuth marketplaces: an authorizeUrl. Hand the session to the app; its uploadToken is shown once.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `platform` | string | yes | A Crossly platform id, e.g. poshmark, mercari, ebay. |
| `accountId` | string | no | Reconnect this account; default: the seller's account on it. |
| `newAccount` | boolean | no | Add another account on the platform (a new slot, within caps). |

```json
{
  "platform": "string",
  "accountId": "string",
  "newAccount": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.sellerId` | string | yes |  |
| `data.platform` | string | yes |  |
| `data.accountId` | string | no |  |
| `data.status` | string | yes | One of: `active` \| `expired` \| `open` \| `failed` \| `uploaded`. |
| `data.failure` | string | no |  |
| `data.expiresAt` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.completedAt` | string | no |  |
| `data.login` | object | no |  |
| `data.login.url` | string | yes |  |
| `data.login.cookieDomains` | string[] | yes |  |
| `data.login.loggedInMatchers` | string[] | yes |  |
| `data.relay` | object | no |  |
| `data.relay.host` | string | yes |  |
| `data.relay.port` | number | yes |  |
| `data.relay.scheme` | string | yes |  |
| `data.relay.username` | string | yes |  |
| `data.relay.password` | string | yes |  |
| `data.relay.hosts` | string[] | yes |  |
| `data.relay.expiresAt` | string | yes |  |
| `data.oauth` | object | no |  |
| `data.oauth.authorizeUrl` | string | yes |  |
| `data.uploadToken` | string | no | Only on create: shown once, never stored (its sha256 is). |

```json
{
  "data": {
    "id": "string",
    "sellerId": "string",
    "platform": "string",
    "accountId": "string",
    "status": "active",
    "failure": "string",
    "expiresAt": "string",
    "createdAt": "string",
    "completedAt": "string",
    "login": {
      "url": "string",
      "cookieDomains": [
        "string"
      ],
      "loggedInMatchers": [
        "string"
      ]
    },
    "relay": {
      "host": "string",
      "port": 0,
      "scheme": "string",
      "username": "string",
      "password": "string",
      "hosts": [
        "string"
      ],
      "expiresAt": "string"
    },
    "oauth": {
      "authorizeUrl": "string"
    },
    "uploadToken": "string"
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
curl -X POST "https://crossly.net/api/v1/partner/sellers/{id}/connect-sessions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"platform":"string","accountId":"string","newAccount":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/partner/sellers/{id}/connect-sessions', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"platform":"string","accountId":"string","newAccount":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/partner/sellers/{id}/connect-sessions",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"platform": "string", "accountId": "string", "newAccount": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/partner/sellers/{id}/connect-sessions", strings.NewReader(`{"platform":"string","accountId":"string","newAccount":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/partner/sellers/{id}/connect-sessions');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"platform":"string","accountId":"string","newAccount":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/partner/sellers/{id}/connect-sessions')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"platform":"string","accountId":"string","newAccount":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/partner/sellers/{id}/connect-sessions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"platform\":\"string\",\"accountId\":\"string\",\"newAccount\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createpartnersellerconnectsession](https://crossly.net/docs/ref-createpartnersellerconnectsession). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
