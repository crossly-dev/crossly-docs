<!-- Synced from https://crossly.net/docs/ref-gettaxsalestax.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Crossly marketplace sales Crossly did not collect sales tax on, by jurisdiction.

> Read this page on crossly.net: **[crossly.net/docs/ref-gettaxsalestax](https://crossly.net/docs/ref-gettaxsalestax)**, the always-current version.

## Crossly marketplace sales Crossly did not collect sales tax on, by jurisdiction.

**`GET https://crossly.net/api/v1/tax/sales-tax`** — Crossly marketplace sales Crossly did not collect sales tax on, by jurisdiction.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `from` | query | string | no | YYYY-MM-DD, inclusive. Default 1 January this year. |
| `to` | query | string | no | YYYY-MM-DD, inclusive. Default now. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `from` | string | yes |  |
| `to` | string | yes |  |
| `notCollected` | GetTaxSalesTaxResponseNotCollected[] | yes |  |
| `notCollected.country` | string | no |  |
| `notCollected.state` | string | no |  |
| `notCollected.jurisdiction` | string | no |  |
| `notCollected.reason` | string | no | One of: `unavailable` \| `not_registered` \| `exempt` \| `not_taxable` \| `cross_border`. |
| `notCollected.mayOwe` | boolean | yes |  |
| `notCollected.saleCount` | number | yes |  |
| `notCollected.grossCents` | number | yes |  |
| `notCollected.shippingCents` | number | yes |  |
| `notCollected.firstSaleAt` | string | yes |  |
| `notCollected.lastSaleAt` | string | yes |  |
| `totals` | object | yes |  |
| `totals.saleCount` | number | yes |  |
| `totals.notCollectedSaleCount` | number | yes |  |
| `totals.mayOweSaleCount` | number | yes |  |
| `totals.mayOweGrossCents` | number | yes |  |
| `totals.collectedSaleCount` | number | yes |  |
| `totals.collectedTaxCents` | number | yes |  |
| `crosslyCollectsIn` | object | yes |  |
| `crosslyCollectsIn.jurisdictions` | string[] | yes |  |
| `crosslyCollectsIn.registrations` | ListTaxCrosslyCollectsItem[] | yes |  |
| `crosslyCollectsIn.registrations.country` | string | yes | ISO 3166-1 alpha-2, upper case. |
| `crosslyCollectsIn.registrations.state` | string | no | US state (upper case) for a US registration; null elsewhere. |
| `crosslyCollectsIn.registrations.type` | string | no | Stripe's registration type (`state_sales_tax`, `oss_union`, `standard`, ...). |
| `crosslyCollectsIn.registrations.activeFrom` | string | yes | ISO timestamps. |
| `crosslyCollectsIn.registrations.expiresAt` | string | no |  |
| `crosslyCollectsIn.refreshedAt` | string | no |  |
| `helpPath` | string | yes |  |

```json
{
  "from": "string",
  "to": "string",
  "notCollected": [
    {
      "country": "string",
      "state": "string",
      "jurisdiction": "string",
      "reason": "unavailable",
      "mayOwe": true,
      "saleCount": 0,
      "grossCents": 0,
      "shippingCents": 0,
      "firstSaleAt": "string",
      "lastSaleAt": "string"
    }
  ],
  "totals": {
    "saleCount": 0,
    "notCollectedSaleCount": 0,
    "mayOweSaleCount": 0,
    "mayOweGrossCents": 0,
    "collectedSaleCount": 0,
    "collectedTaxCents": 0
  },
  "crosslyCollectsIn": {
    "jurisdictions": [
      "string"
    ],
    "registrations": [
      {
        "country": "string",
        "state": "string",
        "type": "string",
        "activeFrom": "string",
        "expiresAt": "string"
      }
    ],
    "refreshedAt": "string"
  },
  "helpPath": "string"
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
curl -X GET "https://crossly.net/api/v1/tax/sales-tax" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/tax/sales-tax', {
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
    "https://crossly.net/api/v1/tax/sales-tax",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/tax/sales-tax", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/tax/sales-tax');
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

uri = URI('https://crossly.net/api/v1/tax/sales-tax')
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
    .uri(URI.create("https://crossly.net/api/v1/tax/sales-tax"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-gettaxsalestax](https://crossly.net/docs/ref-gettaxsalestax). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
