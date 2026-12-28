<!-- Synced from https://crossly.net/docs/ref-updatebrandingsetting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change the store’s Branding defaults (any subset of the fields).

> Read this page on crossly.net: **[crossly.net/docs/ref-updatebrandingsetting](https://crossly.net/docs/ref-updatebrandingsetting)**, the always-current version.

## Change the store’s Branding defaults (any subset of the fields).

**`PATCH https://crossly.net/api/v1/branding/settings`** — Change the store’s Branding defaults (any subset of the fields).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `timezone` | string | no | IANA zone drops and events are scheduled in; null = the seller's browser zone. |
| `notifyFollowers` | boolean | no |  |
| `botQueue` | boolean | no |  |
| `botCaptcha` | boolean | no |  |
| `cartHoldMinutes` | number | no |  |
| `leftovers` | string | no | One of: `close` \| `relist` \| `waitlist_next`. |

```json
{
  "timezone": "string",
  "notifyFollowers": true,
  "botQueue": true,
  "botCaptcha": true,
  "cartHoldMinutes": 0,
  "leftovers": "close"
}
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/branding/settings`.

```json
{
  "data": {
    "timezone": "string",
    "notifyFollowers": true,
    "botQueue": true,
    "botCaptcha": true,
    "cartHoldMinutes": 0,
    "leftovers": "close"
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
curl -X PATCH "https://crossly.net/api/v1/branding/settings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"timezone":"string","notifyFollowers":true,"botQueue":true,"botCaptcha":true,"cartHoldMinutes":0,"leftovers":"close"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/branding/settings', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"timezone":"string","notifyFollowers":true,"botQueue":true,"botCaptcha":true,"cartHoldMinutes":0,"leftovers":"close"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/branding/settings",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"timezone": "string", "notifyFollowers": True, "botQueue": True, "botCaptcha": True, "cartHoldMinutes": 0, "leftovers": "close"},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/branding/settings", strings.NewReader(`{"timezone":"string","notifyFollowers":true,"botQueue":true,"botCaptcha":true,"cartHoldMinutes":0,"leftovers":"close"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/branding/settings');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"timezone":"string","notifyFollowers":true,"botQueue":true,"botCaptcha":true,"cartHoldMinutes":0,"leftovers":"close"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/branding/settings')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"timezone":"string","notifyFollowers":true,"botQueue":true,"botCaptcha":true,"cartHoldMinutes":0,"leftovers":"close"}'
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
    .uri(URI.create("https://crossly.net/api/v1/branding/settings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"timezone\":\"string\",\"notifyFollowers\":true,\"botQueue\":true,\"botCaptcha\":true,\"cartHoldMinutes\":0,\"leftovers\":\"close\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatebrandingsetting](https://crossly.net/docs/ref-updatebrandingsetting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
