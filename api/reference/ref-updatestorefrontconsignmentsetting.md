<!-- Synced from https://crossly.net/docs/ref-updatestorefrontconsignmentsetting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change the consignment settings: `accepting`, `showOnProfile`, `intro`, `terms` { splitBps, minPriceCents, durationDays, unsoldAction }.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatestorefrontconsignmentsetting](https://crossly.net/docs/ref-updatestorefrontconsignmentsetting)**, the always-current version.

## Change the consignment settings: `accepting`, `showOnProfile`, `intro`, `terms` { splitBps, minPriceCents, durationDays, unsoldAction }.

**`PATCH https://crossly.net/api/v1/storefront/consignment/settings`** — Change the consignment settings: `accepting`, `showOnProfile`, `intro`, `terms` { splitBps, minPriceCents, durationDays, unsoldAction }.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `accepting` | boolean | no |  |
| `showOnProfile` | boolean | no |  |
| `intro` | string | no |  |
| `terms` | object | no |  |
| `terms.splitBps` | number | yes |  |
| `terms.minPriceCents` | number | yes |  |
| `terms.durationDays` | number | yes |  |
| `terms.unsoldAction` | string | yes | One of: `reduce` \| `return` \| `buyout` \| `donate`. |

```json
{
  "accepting": true,
  "showOnProfile": true,
  "intro": "string",
  "terms": {
    "splitBps": 0,
    "minPriceCents": 0,
    "durationDays": 0,
    "unsoldAction": "reduce"
  }
}
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/storefront/consignment/settings`.

```json
{
  "data": {
    "accepting": true,
    "showOnProfile": true,
    "intro": "string",
    "terms": {
      "splitBps": 0,
      "minPriceCents": 0,
      "durationDays": 0,
      "unsoldAction": "reduce"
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
curl -X PATCH "https://crossly.net/api/v1/storefront/consignment/settings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"accepting":true,"showOnProfile":true,"intro":"string","terms":{"splitBps":0,"minPriceCents":0,"durationDays":0,"unsoldAction":"reduce"}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefront/consignment/settings', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"accepting":true,"showOnProfile":true,"intro":"string","terms":{"splitBps":0,"minPriceCents":0,"durationDays":0,"unsoldAction":"reduce"}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/storefront/consignment/settings",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"accepting": True, "showOnProfile": True, "intro": "string", "terms": {"splitBps": 0, "minPriceCents": 0, "durationDays": 0, "unsoldAction": "reduce"}},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/storefront/consignment/settings", strings.NewReader(`{"accepting":true,"showOnProfile":true,"intro":"string","terms":{"splitBps":0,"minPriceCents":0,"durationDays":0,"unsoldAction":"reduce"}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefront/consignment/settings');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"accepting":true,"showOnProfile":true,"intro":"string","terms":{"splitBps":0,"minPriceCents":0,"durationDays":0,"unsoldAction":"reduce"}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/storefront/consignment/settings')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"accepting":true,"showOnProfile":true,"intro":"string","terms":{"splitBps":0,"minPriceCents":0,"durationDays":0,"unsoldAction":"reduce"}}'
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
    .uri(URI.create("https://crossly.net/api/v1/storefront/consignment/settings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"accepting\":true,\"showOnProfile\":true,\"intro\":\"string\",\"terms\":{\"splitBps\":0,\"minPriceCents\":0,\"durationDays\":0,\"unsoldAction\":\"reduce\"}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatestorefrontconsignmentsetting](https://crossly.net/docs/ref-updatestorefrontconsignmentsetting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
