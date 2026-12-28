<!-- Synced from https://crossly.net/shop/docs/ref-getbuyerwholesaleinvoicepayquote.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What paying an on-account invoice costs now: balance due, the early-pay discount if still open, the minimum part payment and the methods (card, ach).

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyerwholesaleinvoicepayquote](https://crossly.net/shop/docs/ref-getbuyerwholesaleinvoicepayquote)**, the always-current version.

## What paying an on-account invoice costs now: balance due, the early-pay discount if still open, the minimum part payment and the methods (card, ach).

**`GET https://crossly.net/api/v1/buyer/wholesale/invoices/{id}/pay-quote`** — What paying an on-account invoice costs now: balance due, the early-pay discount if still open, the minimum part payment and the methods (card, ach).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.invoiceId` | string | yes |  |
| `data.balanceDueCents` | number | yes |  |
| `data.earlyPayDiscountCents` | number | yes |  |
| `data.payInFullCents` | number | yes |  |
| `data.earlyPayUntil` | string | no |  |
| `data.minPartialCents` | number | yes |  |
| `data.methods` | GetBuyerWholesaleInvoicePayQuoteResponseDataMethodsItem[] | yes |  |

```json
{
  "data": {
    "invoiceId": "string",
    "balanceDueCents": 0,
    "earlyPayDiscountCents": 0,
    "payInFullCents": 0,
    "earlyPayUntil": "2024-01-01T00:00:00Z",
    "minPartialCents": 0,
    "methods": [
      "card"
    ]
  }
}
```

**400** — Error

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X GET "https://crossly.net/api/v1/buyer/wholesale/invoices/{id}/pay-quote" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/wholesale/invoices/{id}/pay-quote', {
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
    "https://crossly.net/api/v1/buyer/wholesale/invoices/{id}/pay-quote",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/wholesale/invoices/{id}/pay-quote", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/wholesale/invoices/{id}/pay-quote');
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

uri = URI('https://crossly.net/api/v1/buyer/wholesale/invoices/{id}/pay-quote')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/wholesale/invoices/{id}/pay-quote"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyerwholesaleinvoicepayquote](https://crossly.net/shop/docs/ref-getbuyerwholesaleinvoicepayquote). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
