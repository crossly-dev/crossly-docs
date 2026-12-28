<!-- Synced from https://crossly.net/docs/ref-createwholesaleinvoicecreditnote.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Issue a credit note on an on-account invoice (short shipment, damaged, pricing error, returned, goodwill, other): at most the balance due. Numbered <invoice>-CN<n>; settling the rest closes the invoice paid. Not a refund.

> Read this page on crossly.net: **[crossly.net/docs/ref-createwholesaleinvoicecreditnote](https://crossly.net/docs/ref-createwholesaleinvoicecreditnote)**, the always-current version.

## Issue a credit note on an on-account invoice (short shipment, damaged, pricing error, returned, goodwill, other): at most the balance due. Numbered <invoice>-CN<n>; settling the rest closes the invoice paid. Not a refund.

**`POST https://crossly.net/api/v1/wholesale/invoices/{id}/credit-notes`** — Issue a credit note on an on-account invoice (short shipment, damaged, pricing error, returned, goodwill, other): at most the balance due. Numbered <invoice>-CN<n>; settling the rest closes the invoice paid. Not a refund.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `amountCents` | number | yes |  |
| `reason` | string | yes | One of: `other` \| `returned` \| `damaged` \| `goodwill` \| `short_shipment` \| `pricing_error`. |
| `note` | string | no |  |

```json
{
  "amountCents": 0,
  "reason": "other",
  "note": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.creditNote` | object | yes |  |
| `data.creditNote.number` | string | no |  |
| `data.creditNote.note` | string | no |  |
| `data.creditNote.id` | string | yes |  |
| `data.creditNote.kind` | string | yes |  |
| `data.creditNote.createdAt` | string | yes |  |
| `data.creditNote.invoiceId` | string | yes |  |
| `data.creditNote.buyerUserId` | string | yes |  |
| `data.creditNote.reason` | string | no |  |
| `data.creditNote.createdByUserId` | string | no |  |
| `data.creditNote.amountCents` | number | yes |  |
| `data.creditNote.sellerUserId` | string | yes |  |
| `data.invoice` | object | yes |  |
| `data.invoice.creditNotes` | object[] | yes |  |
| `data.invoice.writeOffs` | object[] | yes |  |
| `data.invoice.lateFees` | object[] | yes |  |
| `data.invoice.payments` | object[] | yes |  |
| `data.invoice.buyerEmail` | string | no |  |
| `data.invoice.buyerName` | string | no |  |
| `data.invoice.notes` | string | no |  |
| `data.invoice.lines` | object[] | yes |  |
| `data.invoice.id` | string | yes |  |
| `data.invoice.kind` | string | yes |  |
| `data.invoice.invoiceNumber` | string | yes |  |
| `data.invoice.status` | string | yes |  |
| `data.invoice.buyerUserId` | string | yes |  |
| `data.invoice.sellerUserId` | string | yes |  |
| `data.invoice.orderId` | string | no |  |
| `data.invoice.poReference` | string | no |  |
| `data.invoice.netDays` | number | no |  |
| `data.invoice.subtotalCents` | number | yes |  |
| `data.invoice.shippingCents` | number | yes |  |
| `data.invoice.taxCents` | number | yes |  |
| `data.invoice.totalCents` | number | yes |  |
| `data.invoice.amountPaidCents` | number | yes |  |
| `data.invoice.creditedCents` | number | yes | W5: the rest of the ledger (credit notes, write-off, late fee, early-pay discount). |
| `data.invoice.writtenOffCents` | number | yes |  |
| `data.invoice.lateFeeCents` | number | yes |  |
| `data.invoice.earlyPayDiscountCents` | number | yes |  |
| `data.invoice.balanceDueCents` | number | yes |  |
| `data.invoice.platformFeeCents` | number | yes |  |
| `data.invoice.platformDueStatus` | string | no |  |
| `data.invoice.paidMethod` | string | no |  |
| `data.invoice.paidReference` | string | no |  |
| `data.invoice.dueAt` | string | no |  |
| `data.invoice.paidAt` | string | no |  |
| `data.invoice.sentAt` | string | no |  |
| `data.invoice.reminderCount` | number | yes |  |
| `data.invoice.createdAt` | string | yes |  |

```json
{
  "data": {
    "creditNote": {
      "number": "string",
      "note": "string",
      "id": "string",
      "kind": "string",
      "createdAt": "2024-01-01T00:00:00Z",
      "invoiceId": "string",
      "buyerUserId": "string",
      "reason": "string",
      "createdByUserId": "string",
      "amountCents": 0,
      "sellerUserId": "string"
    },
    "invoice": {
      "creditNotes": [
        {}
      ],
      "writeOffs": [
        {}
      ],
      "lateFees": [
        {}
      ],
      "payments": [
        {}
      ],
      "buyerEmail": "string",
      "buyerName": "string",
      "notes": "string",
      "lines": [
        {}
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
curl -X POST "https://crossly.net/api/v1/wholesale/invoices/{id}/credit-notes" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"amountCents":0,"reason":"other","note":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/wholesale/invoices/{id}/credit-notes', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"amountCents":0,"reason":"other","note":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/wholesale/invoices/{id}/credit-notes",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"amountCents": 0, "reason": "other", "note": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/wholesale/invoices/{id}/credit-notes", strings.NewReader(`{"amountCents":0,"reason":"other","note":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/wholesale/invoices/{id}/credit-notes');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"amountCents":0,"reason":"other","note":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/wholesale/invoices/{id}/credit-notes')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"amountCents":0,"reason":"other","note":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/wholesale/invoices/{id}/credit-notes"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"amountCents\":0,\"reason\":\"other\",\"note\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createwholesaleinvoicecreditnote](https://crossly.net/docs/ref-createwholesaleinvoicecreditnote). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
