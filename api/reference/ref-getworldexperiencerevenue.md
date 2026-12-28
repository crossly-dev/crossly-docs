<!-- Synced from https://crossly.net/docs/ref-getworldexperiencerevenue.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Gross, tax, refunds, chargebacks, net and your share per product, plus pending / available / paid.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldexperiencerevenue](https://crossly.net/docs/ref-getworldexperiencerevenue)**, the always-current version.

## Gross, tax, refunds, chargebacks, net and your share per product, plus pending / available / paid.

**`GET https://crossly.net/api/v1/worlds/experiences/{experienceId}/revenue`** — Gross, tax, refunds, chargebacks, net and your share per product, plus pending / available / paid.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.currency` | string | yes |  |
| `data.totals` | object | yes |  |
| `data.totals.sales` | number | yes |  |
| `data.totals.taxCents` | number | yes |  |
| `data.totals.netCents` | number | yes |  |
| `data.totals.refundedCents` | number | yes |  |
| `data.totals.grossCents` | number | yes |  |
| `data.totals.chargebackCents` | number | yes |  |
| `data.totals.creatorShareCents` | number | yes |  |
| `data.products` | GetWorldExperienceAnalyticResponseDataOneOf3Products[] | yes |  |
| `data.products.productId` | string | yes |  |
| `data.products.name` | string | yes |  |
| `data.products.kind` | string | yes |  |
| `data.products.sales` | number | yes |  |
| `data.products.grossCents` | number | yes |  |
| `data.products.taxCents` | number | yes |  |
| `data.products.refundedCents` | number | yes |  |
| `data.products.chargebackCents` | number | yes |  |
| `data.products.netCents` | number | yes |  |
| `data.products.creatorShareCents` | number | yes |  |
| `data.ledger` | object | yes | The payout estimate: exactly the creator ledger the payout runs from. |
| `data.ledger.pendingCents` | number | yes |  |
| `data.ledger.availableCents` | number | yes |  |
| `data.ledger.paidCents` | number | yes |  |
| `data.ledger.commerceAffiliateCents` | number | yes |  |

```json
{
  "data": {
    "currency": "string",
    "totals": {
      "sales": 0,
      "taxCents": 0,
      "netCents": 0,
      "refundedCents": 0,
      "grossCents": 0,
      "chargebackCents": 0,
      "creatorShareCents": 0
    },
    "products": [
      {
        "productId": "string",
        "name": "string",
        "kind": "string",
        "sales": 0,
        "grossCents": 0,
        "taxCents": 0,
        "refundedCents": 0,
        "chargebackCents": 0,
        "netCents": 0,
        "creatorShareCents": 0
      }
    ],
    "ledger": {
      "pendingCents": 0,
      "availableCents": 0,
      "paidCents": 0,
      "commerceAffiliateCents": 0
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
curl -X GET "https://crossly.net/api/v1/worlds/experiences/{experienceId}/revenue" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/revenue', {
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
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/revenue",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/revenue", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/revenue');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/revenue')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/revenue"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldexperiencerevenue](https://crossly.net/docs/ref-getworldexperiencerevenue). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
