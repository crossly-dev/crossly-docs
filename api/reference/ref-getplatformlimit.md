<!-- Synced from https://crossly.net/docs/ref-getplatformlimit.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# eBay free-tier + Etsy fees aggregate.

> Read this page on crossly.net: **[crossly.net/docs/ref-getplatformlimit](https://crossly.net/docs/ref-getplatformlimit)**, the always-current version.

## eBay free-tier + Etsy fees aggregate.

**`GET https://crossly.net/api/v1/platforms/limits`** — eBay free-tier + Etsy fees aggregate.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `ebay` | object | no |  |
| `ebay.platform` | string | yes |  |
| `ebay.used` | number | yes |  |
| `ebay.limit` | number | yes |  |
| `ebay.remaining` | number | yes |  |
| `ebay.tierConfigured` | boolean | yes | False if the user hasn't picked a tier (we default to 250 but flag it so the UI can prompt). |
| `ebay.respectQuota` | boolean | yes |  |
| `ebay.periodStart` | string | yes |  |
| `ebay.perOverageFeeUsd` | number | yes | Approximate cost if `used` overflows `limit` — informational. |
| `ebay.sellingCap` | object | no | eBay-imposed monthly selling cap (quantity + $$) fetched from Trading API GetMyeBaySelling. These are HARD blocks — past them, `publishOffer` returns an error. Distinct from the free-tier `limit` (which is just a fee threshold). Null when seller has no caps (established accounts) or the Trading call failed. |
| `ebay.sellingCap.amountLimit` | number | no | Monthly $$ ceiling — null when seller has no $$ cap set. |
| `ebay.sellingCap.amountUsed` | number | no |  |
| `ebay.sellingCap.quantityLimit` | number | no | Monthly item-count ceiling — null when seller has no qty cap. |
| `ebay.sellingCap.quantityUsed` | number | no |  |
| `ebay.sellingCap.currency` | string | yes |  |
| `ebay.sellingCap.fetchedAt` | string | yes | ISO timestamp this was fetched (used for cache freshness display). |
| `etsy` | object | no |  |
| `etsy.platform` | string | yes |  |
| `etsy.listingsThisMonth` | number | yes |  |
| `etsy.costSoFarUsd` | number | yes |  |
| `etsy.perListingFeeUsd` | number | yes |  |
| `etsy.periodStart` | string | yes |  |

```json
{
  "ebay": {
    "platform": "string",
    "used": 0,
    "limit": 0,
    "remaining": 0,
    "tierConfigured": true,
    "respectQuota": true,
    "periodStart": "string",
    "perOverageFeeUsd": 0,
    "sellingCap": {
      "amountLimit": 0,
      "amountUsed": 0,
      "quantityLimit": 0,
      "quantityUsed": 0,
      "currency": "string",
      "fetchedAt": "string"
    }
  },
  "etsy": {
    "platform": "string",
    "listingsThisMonth": 0,
    "costSoFarUsd": 0,
    "perListingFeeUsd": 0,
    "periodStart": "string"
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
curl -X GET "https://crossly.net/api/v1/platforms/limits" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/platforms/limits', {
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
    "https://crossly.net/api/v1/platforms/limits",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/platforms/limits", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/platforms/limits');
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

uri = URI('https://crossly.net/api/v1/platforms/limits')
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
    .uri(URI.create("https://crossly.net/api/v1/platforms/limits"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getplatformlimit](https://crossly.net/docs/ref-getplatformlimit). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
