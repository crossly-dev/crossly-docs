<!-- Synced from https://crossly.net/docs/ref-listwholesaleinvoices.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# On-account invoices, newest first, with balance due. ?status=unpaid for open, partial and overdue together.

> Read this page on crossly.net: **[crossly.net/docs/ref-listwholesaleinvoices](https://crossly.net/docs/ref-listwholesaleinvoices)**, the always-current version.

## On-account invoices, newest first, with balance due. ?status=unpaid for open, partial and overdue together.

**`GET https://crossly.net/api/v1/wholesale/invoices`** — On-account invoices, newest first, with balance due. ?status=unpaid for open, partial and overdue together.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `status` | query | string | no |  |
| `buyerUserId` | query | string | no |  |
| `limit` | query | number | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListWholesaleInvoicesItem[] | yes | The rows. |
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
| `data.buyerName` | string | no |  |
| `data.buyerEmail` | string | no |  |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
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
      "createdAt": "2024-01-01T00:00:00Z",
      "buyerName": "string",
      "buyerEmail": "string"
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/wholesale/invoices" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/wholesale/invoices', {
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
    "https://crossly.net/api/v1/wholesale/invoices",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/wholesale/invoices", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/wholesale/invoices');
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

uri = URI('https://crossly.net/api/v1/wholesale/invoices')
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
    .uri(URI.create("https://crossly.net/api/v1/wholesale/invoices"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listwholesaleinvoices](https://crossly.net/docs/ref-listwholesaleinvoices). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
