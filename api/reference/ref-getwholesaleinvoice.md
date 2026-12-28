<!-- Synced from https://crossly.net/docs/ref-getwholesaleinvoice.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One invoice with its lines, PO reference, payments and whether Crossly dues on it are collected.

> Read this page on crossly.net: **[crossly.net/docs/ref-getwholesaleinvoice](https://crossly.net/docs/ref-getwholesaleinvoice)**, the always-current version.

## One invoice with its lines, PO reference, payments and whether Crossly dues on it are collected.

**`GET https://crossly.net/api/v1/wholesale/invoices/{id}`** — One invoice with its lines, PO reference, payments and whether Crossly dues on it are collected.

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
| `data` | object | yes |  |
| `data.creditNotes` | WholesaleInvoiceResponseDataCreditNotes[] | yes |  |
| `data.creditNotes.id` | string | yes |  |
| `data.creditNotes.number` | string | no |  |
| `data.creditNotes.amountCents` | number | yes |  |
| `data.creditNotes.reason` | string | no |  |
| `data.creditNotes.note` | string | no |  |
| `data.creditNotes.createdAt` | string | yes |  |
| `data.writeOffs` | WholesaleInvoiceResponseDataWriteOffs[] | yes |  |
| `data.writeOffs.id` | string | yes |  |
| `data.writeOffs.amountCents` | number | yes |  |
| `data.writeOffs.note` | string | no |  |
| `data.writeOffs.createdAt` | string | yes |  |
| `data.lateFees` | WholesaleInvoiceResponseDataLateFees[] | yes |  |
| `data.lateFees.id` | string | yes |  |
| `data.lateFees.amountCents` | number | yes |  |
| `data.lateFees.createdAt` | string | yes |  |
| `data.payments` | WholesaleInvoiceResponseDataPayments[] | yes |  |
| `data.payments.id` | string | yes |  |
| `data.payments.amountCents` | number | yes |  |
| `data.payments.method` | string | yes |  |
| `data.payments.reference` | string | no |  |
| `data.payments.earlyPayDiscountCents` | number | yes |  |
| `data.payments.recordedBy` | string | yes |  |
| `data.payments.createdAt` | string | yes |  |
| `data.buyerEmail` | string | no |  |
| `data.buyerName` | string | no |  |
| `data.notes` | string | no |  |
| `data.lines` | WholesaleInvoiceResponseDataLines[] | yes |  |
| `data.lines.title` | string | no |  |
| `data.lines.quantity` | number | yes |  |
| `data.lines.unitPriceCents` | number | no |  |
| `data.lines.platformListingId` | string | no |  |
| `data.id` | string | yes |  |
| `data.kind` | string | yes |  |
| `data.invoiceNumber` | string | yes |  |
| `data.status` | string | yes |  |
| `data.buyerUserId` | string | yes |  |
| `data.sellerUserId` | string | yes |  |
| `data.orderId` | string | no |  |
| `data.poReference` | string | no |  |
| `data.netDays` | number | no |  |
| `data.subtotalCents` | number | yes |  |
| `data.shippingCents` | number | yes |  |
| `data.taxCents` | number | yes |  |
| `data.totalCents` | number | yes |  |
| `data.amountPaidCents` | number | yes |  |
| `data.creditedCents` | number | yes | W5: the rest of the ledger (credit notes, write-off, late fee, early-pay discount). |
| `data.writtenOffCents` | number | yes |  |
| `data.lateFeeCents` | number | yes |  |
| `data.earlyPayDiscountCents` | number | yes |  |
| `data.balanceDueCents` | number | yes |  |
| `data.platformFeeCents` | number | yes |  |
| `data.platformDueStatus` | string | no |  |
| `data.paidMethod` | string | no |  |
| `data.paidReference` | string | no |  |
| `data.dueAt` | string | no |  |
| `data.paidAt` | string | no |  |
| `data.sentAt` | string | no |  |
| `data.reminderCount` | number | yes |  |
| `data.createdAt` | string | yes |  |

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
curl -X GET "https://crossly.net/api/v1/wholesale/invoices/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/wholesale/invoices/{id}', {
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
    "https://crossly.net/api/v1/wholesale/invoices/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/wholesale/invoices/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/wholesale/invoices/{id}');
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

uri = URI('https://crossly.net/api/v1/wholesale/invoices/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/wholesale/invoices/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getwholesaleinvoice](https://crossly.net/docs/ref-getwholesaleinvoice). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
