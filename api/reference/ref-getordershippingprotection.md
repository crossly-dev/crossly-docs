<!-- Synced from https://crossly.net/docs/ref-getordershippingprotection.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Insurance, signature and customs starting values for a Crossly Shipping label.

> Read this page on crossly.net: **[crossly.net/docs/ref-getordershippingprotection](https://crossly.net/docs/ref-getordershippingprotection)**, the always-current version.

## Insurance, signature and customs starting values for a Crossly Shipping label.

**`GET https://crossly.net/api/v1/orders/{id}/shipping-protection`** — Insurance, signature and customs starting values for a Crossly Shipping label.

The store’s protection rules (insure orders over an amount, require a signature over an amount) applied to this order’s total, whether the label crosses a border and, when it does, the order’s lines as customs items. Send any of insurance / signature / customs on POST /v1/orders/{id}/rates to change them; the quoted rates include the add-on cost and the label bought from one carries them.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `orderTotalCents` | number | yes |  |
| `defaults` | object | yes | The store's rules (Settings › Shipping › Protection). |
| `defaults.insureOverCents` | number | no | Insure every order whose total is at least this (cents); null = never insure by default. |
| `defaults.signatureOverCents` | number | no | Ask for a signature on every order whose total is at least this (cents); null = never by default. |
| `defaults.signatureType` | string | yes | The signature that rule asks for. One of: `standard` \| `adult`. |
| `insuranceAmountCents` | number | no | Those rules applied to this order: the Ship flow's starting values. |
| `signature` | string | yes | One of: `none` \| `standard` \| `adult`. |
| `fromCountry` | string | yes |  |
| `toCountry` | string | yes |  |
| `international` | boolean | yes |  |
| `customs` | object | no | The order's lines as customs items, when the label crosses a border; else null. |
| `customs.contentsType` | string | yes | One of: `MERCHANDISE` \| `GIFT` \| `DOCUMENTS` \| `SAMPLE` \| `RETURN_MERCHANDISE` \| `HUMANITARIAN_DONATION` \| `OTHER`. |
| `customs.items` | GetOrderShippingProtectionResponseCustomsItems[] | yes |  |
| `customs.items.description` | string | yes |  |
| `customs.items.quantity` | number | yes |  |
| `customs.items.valueCents` | number | yes | Per unit, in the declaration's currency (USD). |
| `customs.items.originCountry` | string | yes |  |
| `customs.items.weightOz` | number | no | Per unit; omitted = the parcel weight split across the lines. |
| `customs.items.hsCode` | string | no |  |

```json
{
  "orderTotalCents": 0,
  "defaults": {
    "insureOverCents": 0,
    "signatureOverCents": 0,
    "signatureType": "standard"
  },
  "insuranceAmountCents": 0,
  "signature": "none",
  "fromCountry": "string",
  "toCountry": "string",
  "international": true,
  "customs": {
    "contentsType": "MERCHANDISE",
    "items": [
      {
        "description": "string",
        "quantity": 0,
        "valueCents": 0,
        "originCountry": "string",
        "weightOz": 0,
        "hsCode": "string"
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
curl -X GET "https://crossly.net/api/v1/orders/{id}/shipping-protection" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/orders/{id}/shipping-protection', {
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
    "https://crossly.net/api/v1/orders/{id}/shipping-protection",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/orders/{id}/shipping-protection", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/orders/{id}/shipping-protection');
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

uri = URI('https://crossly.net/api/v1/orders/{id}/shipping-protection')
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
    .uri(URI.create("https://crossly.net/api/v1/orders/{id}/shipping-protection"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getordershippingprotection](https://crossly.net/docs/ref-getordershippingprotection). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
