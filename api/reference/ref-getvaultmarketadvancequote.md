<!-- Synced from https://crossly.net/docs/ref-getvaultmarketadvancequote.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What an advance on a vault unit for sale could be: up to half of the lower of its mark and asking price, free for 60 days.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketadvancequote](https://crossly.net/docs/ref-getvaultmarketadvancequote)**, the always-current version.

## What an advance on a vault unit for sale could be: up to half of the lower of its mark and asking price, free for 60 days.

**`GET https://crossly.net/api/v1/vault-markets/advances/quote`** — What an advance on a vault unit for sale could be: up to half of the lower of its mark and asking price, free for 60 days.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `poolAprBps` | number | no |  |
| `member` | boolean | yes |  |
| `memberDiscountBps` | number | yes |  |
| `aprBps` | number | no |  |
| `poolRoomCents` | number | yes |  |
| `minCents` | number | yes |  |
| `gate` | object | yes |  |
| `gate.open` | boolean | yes |  |
| `gate.missing` | string[] | yes |  |
| `unit` | object | yes |  |
| `unit.maxCents` | number | yes |  |
| `unit.eligible` | boolean | yes |  |
| `unit.reason` | string | no |  |
| `unit.vaultItemId` | string | yes |  |
| `unit.skuName` | string | no |  |
| `unit.bookKey` | string | no |  |
| `unit.tier` | string | no | One of: `thin` \| `closed` \| `standard` \| `deep`. |
| `unit.markCents` | number | no |  |
| `unit.markQuality` | string | no | The mark's quality (A/B/C/none, services/vault-markets/marks.ts readMark): only A and B carry a loan. |
| `unit.maxLtvBps` | number | yes |  |
| `unit.liqLtvBps` | number | yes |  |
| `sale` | object | no |  |
| `sale.ref` | string | yes |  |
| `sale.askId` | string | no |  |
| `sale.priceCents` | number | no |  |
| `maxCents` | number | yes |  |
| `availableCents` | number | yes |  |
| `freeDays` | number | yes |  |

```json
{
  "poolAprBps": 0,
  "member": true,
  "memberDiscountBps": 0,
  "aprBps": 0,
  "poolRoomCents": 0,
  "minCents": 0,
  "gate": {
    "open": true,
    "missing": [
      "string"
    ]
  },
  "unit": {
    "maxCents": 0,
    "eligible": true,
    "reason": "string",
    "vaultItemId": "string",
    "skuName": "string",
    "bookKey": "string",
    "tier": "thin",
    "markCents": 0,
    "markQuality": "string",
    "maxLtvBps": 0,
    "liqLtvBps": 0
  },
  "sale": {
    "ref": "string",
    "askId": "string",
    "priceCents": 0
  },
  "maxCents": 0,
  "availableCents": 0,
  "freeDays": 0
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
curl -X GET "https://crossly.net/api/v1/vault-markets/advances/quote" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/advances/quote', {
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
    "https://crossly.net/api/v1/vault-markets/advances/quote",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/advances/quote", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/advances/quote');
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

uri = URI('https://crossly.net/api/v1/vault-markets/advances/quote')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/advances/quote"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketadvancequote](https://crossly.net/docs/ref-getvaultmarketadvancequote). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
