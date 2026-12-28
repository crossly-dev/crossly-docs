<!-- Synced from https://crossly.net/docs/ref-getbrandingbrandterm.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your partner terms (fee, drops per month, units per drop, self-publish, pre-bids, promotion tier), this month's drop usage and the terms history.

> Read this page on crossly.net: **[crossly.net/docs/ref-getbrandingbrandterm](https://crossly.net/docs/ref-getbrandingbrandterm)**, the always-current version.

## Your partner terms (fee, drops per month, units per drop, self-publish, pre-bids, promotion tier), this month's drop usage and the terms history.

**`GET https://crossly.net/api/v1/branding/brand/terms`** — Your partner terms (fee, drops per month, units per drop, self-publish, pre-bids, promotion tier), this month's drop usage and the terms history.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.current` | object | yes |  |
| `data.current.kind` | string | yes |  |
| `data.current.feeBps` | number | no |  |
| `data.current.maxDropsPerMonth` | number | yes |  |
| `data.current.maxUnitsPerDrop` | number | no |  |
| `data.current.canSelfPublish` | boolean | yes |  |
| `data.current.canPreBid` | boolean | yes |  |
| `data.current.promoTier` | string | yes |  |
| `data.usage` | object | yes | This month's drop allowance (the same count write.ts assertQuota refuses on). |
| `data.usage.usedThisMonth` | number | yes |  |
| `data.usage.maxDropsPerMonth` | number | yes |  |
| `data.history` | GetBrandingBrandTermResponseDataHistory[] | yes |  |
| `data.history.version` | number | yes |  |
| `data.history.id` | string | yes |  |
| `data.history.partnerId` | string | yes |  |
| `data.history.createdAt` | string | yes |  |
| `data.history.terms` | object | yes |  |
| `data.history.changedBy` | string | no |  |

```json
{
  "data": {
    "current": {
      "kind": "string",
      "feeBps": 0,
      "maxDropsPerMonth": 0,
      "maxUnitsPerDrop": 0,
      "canSelfPublish": true,
      "canPreBid": true,
      "promoTier": "string"
    },
    "usage": {
      "usedThisMonth": 0,
      "maxDropsPerMonth": 0
    },
    "history": [
      {
        "version": 0,
        "id": "string",
        "partnerId": "string",
        "createdAt": "2024-01-01T00:00:00Z",
        "terms": {},
        "changedBy": "string"
      }
    ]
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
curl -X GET "https://crossly.net/api/v1/branding/brand/terms" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/branding/brand/terms', {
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
    "https://crossly.net/api/v1/branding/brand/terms",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/branding/brand/terms", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/branding/brand/terms');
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

uri = URI('https://crossly.net/api/v1/branding/brand/terms')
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
    .uri(URI.create("https://crossly.net/api/v1/branding/brand/terms"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getbrandingbrandterm](https://crossly.net/docs/ref-getbrandingbrandterm). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
