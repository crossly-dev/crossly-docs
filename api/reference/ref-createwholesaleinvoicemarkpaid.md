<!-- Synced from https://crossly.net/docs/ref-createwholesaleinvoicemarkpaid.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Record a payment the buyer made to you directly: method ach | check | wire | card | other, a reference, and amountCents (omit for the whole balance). When the invoice is settled, Crossly's fee and the tax it remits are charged to your billing card.

> Read this page on crossly.net: **[crossly.net/docs/ref-createwholesaleinvoicemarkpaid](https://crossly.net/docs/ref-createwholesaleinvoicemarkpaid)**, the always-current version.

## Record a payment the buyer made to you directly: method ach | check | wire | card | other, a reference, and amountCents (omit for the whole balance). When the invoice is settled, Crossly's fee and the tax it remits are charged to your billing card.

**`POST https://crossly.net/api/v1/wholesale/invoices/{id}/mark-paid`** — Record a payment the buyer made to you directly: method ach | check | wire | card | other, a reference, and amountCents (omit for the whole balance). When the invoice is settled, Crossly's fee and the tax it remits are charged to your billing card.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `method` | string | yes | One of: `check` \| `other` \| `card` \| `ach` \| `wire`. |
| `reference` | string | no |  |
| `amountCents` | number | no | Omitted = the whole remaining balance. |

```json
{
  "method": "check",
  "reference": "string",
  "amountCents": 0
}
```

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
curl -X POST "https://crossly.net/api/v1/wholesale/invoices/{id}/mark-paid" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"method":"check","reference":"string","amountCents":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/wholesale/invoices/{id}/mark-paid', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"method":"check","reference":"string","amountCents":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/wholesale/invoices/{id}/mark-paid",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"method": "check", "reference": "string", "amountCents": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/wholesale/invoices/{id}/mark-paid", strings.NewReader(`{"method":"check","reference":"string","amountCents":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/wholesale/invoices/{id}/mark-paid');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"method":"check","reference":"string","amountCents":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/wholesale/invoices/{id}/mark-paid')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"method":"check","reference":"string","amountCents":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/wholesale/invoices/{id}/mark-paid"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"method\":\"check\",\"reference\":\"string\",\"amountCents\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createwholesaleinvoicemarkpaid](https://crossly.net/docs/ref-createwholesaleinvoicemarkpaid). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
