<!-- Synced from https://crossly.net/docs/ref-gethubcapability.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What is usable in the Hub right now, from real state: funding (the pool can lend, you have a line, your notify-me entry), staking (pool deposits open, you hold a position), invoiceAdvance (an advance can be drawn against a wholesale invoice) and decor (showroom decor is provisioned). A surface that is off is hidden in the apps, never shown as unavailable.

> Read this page on crossly.net: **[crossly.net/docs/ref-gethubcapability](https://crossly.net/docs/ref-gethubcapability)**, the always-current version.

## What is usable in the Hub right now, from real state: funding (the pool can lend, you have a line, your notify-me entry), staking (pool deposits open, you hold a position), invoiceAdvance (an advance can be drawn against a wholesale invoice) and decor (showroom decor is provisioned). A surface that is off is hidden in the apps, never shown as unavailable.

**`GET https://crossly.net/api/v1/hub/capabilities`** — What is usable in the Hub right now, from real state: funding (the pool can lend, you have a line, your notify-me entry), staking (pool deposits open, you hold a position), invoiceAdvance (an advance can be drawn against a wholesale invoice) and decor (showroom decor is provisioned). A surface that is off is hidden in the apps, never shown as unavailable.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.funding` | object | yes |  |
| `data.funding.live` | boolean | yes | The pool can lend now. |
| `data.funding.hasLine` | boolean | yes | The seller has a credit line (any status). |
| `data.funding.message` | string | no | The pool's sentence while it cannot lend; null when live. |
| `data.funding.waitlist` | object | no | The seller asked to be told when Funding opens (funding_waitlist), or null. |
| `data.staking` | object | yes |  |
| `data.staking.live` | boolean | yes | Staker deposits are open (the pool is live and an operator opened staker shares). |
| `data.staking.hasPosition` | boolean | yes | The person holds a pool position (shown even while deposits are closed). |
| `data.staking.message` | string | no | Why staking is closed; null when open. |
| `data.invoiceAdvance` | object | yes |  |
| `data.invoiceAdvance.live` | boolean | yes |  |
| `data.decor` | object | yes |  |
| `data.decor.live` | boolean | yes |  |
| `data.decor.message` | string | no |  |

```json
{
  "data": {
    "funding": {
      "live": true,
      "hasLine": true,
      "message": "string",
      "waitlist": {
        "joinedAt": "string",
        "requestedAmountCents": 0
      }
    },
    "staking": {
      "live": true,
      "hasPosition": true,
      "message": "string"
    },
    "invoiceAdvance": {
      "live": true
    },
    "decor": {
      "live": true,
      "message": "string"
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
curl -X GET "https://crossly.net/api/v1/hub/capabilities" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/hub/capabilities', {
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
    "https://crossly.net/api/v1/hub/capabilities",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/hub/capabilities", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/hub/capabilities');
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

uri = URI('https://crossly.net/api/v1/hub/capabilities')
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
    .uri(URI.create("https://crossly.net/api/v1/hub/capabilities"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-gethubcapability](https://crossly.net/docs/ref-gethubcapability). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
