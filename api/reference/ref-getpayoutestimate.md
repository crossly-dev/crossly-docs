<!-- Synced from https://crossly.net/docs/ref-getpayoutestimate.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What one platform nets at a given price, after fees and shipping.

> Read this page on crossly.net: **[crossly.net/docs/ref-getpayoutestimate](https://crossly.net/docs/ref-getpayoutestimate)**, the always-current version.

## What one platform nets at a given price, after fees and shipping.

**`GET https://crossly.net/api/v1/payout/estimate`** — What one platform nets at a given price, after fees and shipping.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `platform` | query | string | yes | The platform id (e.g. ebay, poshmark). |
| `priceCents` | query | number | yes | The sale price, in cents. |
| `shippingCents` | query | number | no | Shipping charged or paid, in cents. |
| `shippingPaidBy` | query | string | no |  |
| `weightOz` | query | number | no | Package weight in ounces, for platforms whose label cost depends on it. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.platform` | string | yes |  |
| `data.grossCents` | number | yes |  |
| `data.feeCents` | number | yes |  |
| `data.feeSource` | string | yes | One of: `exact` \| `estimated`. |
| `data.shippingCents` | number | yes |  |
| `data.shippingSource` | string | yes | One of: `unknown` \| `none` \| `quoted` \| `platform_label` \| `buyer_paid`. |
| `data.netCents` | number | yes |  |
| `data.takeHomePct` | number | yes | Net as a percentage of gross, for comparing across price points. |
| `data.assumptions` | string[] | yes | What we assumed, in the seller's words. Never empty when we guessed. |

```json
{
  "data": {
    "platform": "string",
    "grossCents": 0,
    "feeCents": 0,
    "feeSource": "exact",
    "shippingCents": 0,
    "shippingSource": "unknown",
    "netCents": 0,
    "takeHomePct": 0,
    "assumptions": [
      "string"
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
curl -X GET "https://crossly.net/api/v1/payout/estimate?platform=<platform>&priceCents=<priceCents>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/payout/estimate?platform=<platform>&priceCents=<priceCents>', {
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
    "https://crossly.net/api/v1/payout/estimate?platform=<platform>&priceCents=<priceCents>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/payout/estimate?platform=<platform>&priceCents=<priceCents>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/payout/estimate?platform=<platform>&priceCents=<priceCents>');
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

uri = URI('https://crossly.net/api/v1/payout/estimate?platform=<platform>&priceCents=<priceCents>')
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
    .uri(URI.create("https://crossly.net/api/v1/payout/estimate?platform=<platform>&priceCents=<priceCents>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getpayoutestimate](https://crossly.net/docs/ref-getpayoutestimate). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
