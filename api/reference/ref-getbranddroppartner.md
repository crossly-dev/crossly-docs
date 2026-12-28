<!-- Synced from https://crossly.net/docs/ref-getbranddroppartner.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your drop-partner terms (fee, promotion tier, monthly allowance, whether you may schedule without review) and how many drops you have created this month. partner is null when you are not an approved partner — apply at crossly.net/drops/apply.

> Read this page on crossly.net: **[crossly.net/docs/ref-getbranddroppartner](https://crossly.net/docs/ref-getbranddroppartner)**, the always-current version.

## Your drop-partner terms (fee, promotion tier, monthly allowance, whether you may schedule without review) and how many drops you have created this month. partner is null when you are not an approved partner — apply at crossly.net/drops/apply.

**`GET https://crossly.net/api/v1/brand-drops/partner`** — Your drop-partner terms (fee, promotion tier, monthly allowance, whether you may schedule without review) and how many drops you have created this month. partner is null when you are not an approved partner — apply at crossly.net/drops/apply.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.partner` | object | no |  |
| `data.partner.id` | string | yes |  |
| `data.partner.sellerUserId` | string | yes |  |
| `data.partner.brandName` | string | yes |  |
| `data.partner.kind` | string | yes |  |
| `data.partner.status` | string | yes |  |
| `data.partner.feeBps` | number | no | NULL means "use the standard market fee" — NOT zero. See below. |
| `data.partner.promoFeeBps` | number | yes |  |
| `data.partner.feeWindowDays` | number | yes |  |
| `data.partner.feeUnitCap` | number | no |  |
| `data.partner.promoTier` | string | yes |  |
| `data.partner.maxDropsPerMonth` | number | yes |  |
| `data.partner.maxUnitsPerDrop` | number | no |  |
| `data.partner.canSelfPublish` | boolean | yes |  |
| `data.partner.canPreBid` | boolean | yes |  |
| `data.partner.canGateBuyerApi` | boolean | yes |  |
| `data.usage` | object | no |  |
| `data.usage.usedThisMonth` | number | yes |  |
| `data.usage.maxDropsPerMonth` | number | yes |  |

```json
{
  "data": {
    "partner": {
      "id": "string",
      "sellerUserId": "string",
      "brandName": "string",
      "kind": "string",
      "status": "string",
      "feeBps": 0,
      "promoFeeBps": 0,
      "feeWindowDays": 0,
      "feeUnitCap": 0,
      "promoTier": "string",
      "maxDropsPerMonth": 0,
      "maxUnitsPerDrop": 0,
      "canSelfPublish": true,
      "canPreBid": true,
      "canGateBuyerApi": true
    },
    "usage": {
      "usedThisMonth": 0,
      "maxDropsPerMonth": 0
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
curl -X GET "https://crossly.net/api/v1/brand-drops/partner" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/brand-drops/partner', {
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
    "https://crossly.net/api/v1/brand-drops/partner",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/brand-drops/partner", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/brand-drops/partner');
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

uri = URI('https://crossly.net/api/v1/brand-drops/partner')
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
    .uri(URI.create("https://crossly.net/api/v1/brand-drops/partner"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getbranddroppartner](https://crossly.net/docs/ref-getbranddroppartner). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
