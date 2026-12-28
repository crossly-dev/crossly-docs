<!-- Synced from https://crossly.net/docs/ref-getfundinginvoiceadvanceeligibility.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What your Crossly Funding line could advance against your open wholesale invoices: per invoice its balance due, the advance at the rate (80%), what the line can cover now within its headroom (earliest due first), and why not (overdue, no line, line unavailable, over headroom). Eligibility only: an advance cannot be drawn against an invoice yet. X-Storefront-Id narrows to one store.

> Read this page on crossly.net: **[crossly.net/docs/ref-getfundinginvoiceadvanceeligibility](https://crossly.net/docs/ref-getfundinginvoiceadvanceeligibility)**, the always-current version.

## What your Crossly Funding line could advance against your open wholesale invoices: per invoice its balance due, the advance at the rate (80%), what the line can cover now within its headroom (earliest due first), and why not (overdue, no line, line unavailable, over headroom). Eligibility only: an advance cannot be drawn against an invoice yet. X-Storefront-Id narrows to one store.

**`GET https://crossly.net/api/v1/funding/invoice-advance-eligibility`** — What your Crossly Funding line could advance against your open wholesale invoices: per invoice its balance due, the advance at the rate (80%), what the line can cover now within its headroom (earliest due first), and why not (overdue, no line, line unavailable, over headroom). Eligibility only: an advance cannot be drawn against an invoice yet. X-Storefront-Id narrows to one store.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.rateBps` | number | yes |  |
| `data.line` | object | no |  |
| `data.line.status` | string | yes |  |
| `data.line.availableCents` | number | yes |  |
| `data.totalAdvanceCents` | number | yes | The sum the line could advance across the open invoices now. |
| `data.totalPotentialCents` | number | yes | The sum at the rate, ignoring the line (what a line with room would cover). |
| `data.invoices` | GetFundingInvoiceAdvanceEligibilityResponseDataInvoices[] | yes |  |
| `data.invoices.invoiceId` | string | yes |  |
| `data.invoices.invoiceNumber` | string | yes |  |
| `data.invoices.buyerUserId` | string | no |  |
| `data.invoices.balanceDueCents` | number | yes |  |
| `data.invoices.dueAt` | string | no |  |
| `data.invoices.potentialCents` | number | yes | What this invoice could advance at the rate, before the line's headroom. |
| `data.invoices.advanceCents` | number | yes | What the line can advance on it now (0 when not eligible). |
| `data.invoices.reason` | string | yes | One of: `eligible` \| `overdue` \| `no_line` \| `line_unavailable` \| `over_headroom`. |
| `data.drawsAvailable` | boolean | yes | False: this is eligibility only; an advance cannot be drawn against an invoice yet. |

```json
{
  "data": {
    "rateBps": 0,
    "line": {
      "status": "string",
      "availableCents": 0
    },
    "totalAdvanceCents": 0,
    "totalPotentialCents": 0,
    "invoices": [
      {
        "invoiceId": "string",
        "invoiceNumber": "string",
        "buyerUserId": "string",
        "balanceDueCents": 0,
        "dueAt": "string",
        "potentialCents": 0,
        "advanceCents": 0,
        "reason": "eligible"
      }
    ],
    "drawsAvailable": true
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
curl -X GET "https://crossly.net/api/v1/funding/invoice-advance-eligibility" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/funding/invoice-advance-eligibility', {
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
    "https://crossly.net/api/v1/funding/invoice-advance-eligibility",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/funding/invoice-advance-eligibility", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/funding/invoice-advance-eligibility');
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

uri = URI('https://crossly.net/api/v1/funding/invoice-advance-eligibility')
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
    .uri(URI.create("https://crossly.net/api/v1/funding/invoice-advance-eligibility"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getfundinginvoiceadvanceeligibility](https://crossly.net/docs/ref-getfundinginvoiceadvanceeligibility). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
