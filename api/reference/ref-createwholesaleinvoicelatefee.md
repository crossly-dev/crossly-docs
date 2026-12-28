<!-- Synced from https://crossly.net/docs/ref-createwholesaleinvoicelatefee.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Add your late fee (invoice settings lateFeeBps) to an invoice by hand, once. The hourly sweep adds it automatically when an invoice goes overdue.

> Read this page on crossly.net: **[crossly.net/docs/ref-createwholesaleinvoicelatefee](https://crossly.net/docs/ref-createwholesaleinvoicelatefee)**, the always-current version.

## Add your late fee (invoice settings lateFeeBps) to an invoice by hand, once. The hourly sweep adds it automatically when an invoice goes overdue.

**`POST https://crossly.net/api/v1/wholesale/invoices/{id}/late-fee`** — Add your late fee (invoice settings lateFeeBps) to an invoice by hand, once. The hourly sweep adds it automatically when an invoice goes overdue.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/wholesale/invoices/{id}`.

```json
{
  "data": {
    "creditNotes": [
      {
        "id": "string",
        "number": "string",
        "amountCents": 0,
        "reason": "string",
        "note": "string",
        "createdAt": "2024-01-01T00:00:00Z"
      }
    ],
    "writeOffs": [
      {
        "id": "string",
        "amountCents": 0,
        "note": "string",
        "createdAt": "2024-01-01T00:00:00Z"
      }
    ],
    "lateFees": [
      {
        "id": "string",
        "amountCents": 0,
        "createdAt": "2024-01-01T00:00:00Z"
      }
    ],
    "payments": [
      {
        "id": "string",
        "amountCents": 0,
        "method": "string",
        "reference": "string",
        "earlyPayDiscountCents": 0,
        "recordedBy": "string",
        "createdAt": "2024-01-01T00:00:00Z"
      }
    ],
    "buyerEmail": "string",
    "buyerName": "string",
    "notes": "string",
    "lines": [
      {
        "title": "string",
        "quantity": 0,
        "unitPriceCents": 0,
        "platformListingId": "string"
      }
    ],
    "id": "string",
    "kind": "string",
    "invoiceNumber": "string",
    "status": "string",
    "buyerUserId": "string",
    "sellerUserId": "string",
    "orderId": "string",
    "poReference": "string",
    "netDays": 0,
    "subtotalCents": 0,
    "shippingCents": 0,
    "taxCents": 0,
    "totalCents": 0,
    "amountPaidCents": 0,
    "creditedCents": 0,
    "writtenOffCents": 0,
    "lateFeeCents": 0,
    "earlyPayDiscountCents": 0,
    "balanceDueCents": 0,
    "platformFeeCents": 0,
    "platformDueStatus": "string",
    "paidMethod": "string",
    "paidReference": "string",
    "dueAt": "2024-01-01T00:00:00Z",
    "paidAt": "2024-01-01T00:00:00Z",
    "sentAt": "2024-01-01T00:00:00Z",
    "reminderCount": 0,
    "createdAt": "2024-01-01T00:00:00Z"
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
curl -X POST "https://crossly.net/api/v1/wholesale/invoices/{id}/late-fee" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/wholesale/invoices/{id}/late-fee', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/wholesale/invoices/{id}/late-fee",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/wholesale/invoices/{id}/late-fee", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/wholesale/invoices/{id}/late-fee');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/wholesale/invoices/{id}/late-fee')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/wholesale/invoices/{id}/late-fee"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createwholesaleinvoicelatefee](https://crossly.net/docs/ref-createwholesaleinvoicelatefee). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
