<!-- Synced from https://crossly.net/docs/ref-getstorefrontconsignmentconsignorstatement.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A consignor’s statement for `month` (YYYY-MM): opening owed, the month’s sales (gross and their share), buyouts and payouts, closing owed.

> Read this page on crossly.net: **[crossly.net/docs/ref-getstorefrontconsignmentconsignorstatement](https://crossly.net/docs/ref-getstorefrontconsignmentconsignorstatement)**, the always-current version.

## A consignor’s statement for `month` (YYYY-MM): opening owed, the month’s sales (gross and their share), buyouts and payouts, closing owed.

**`GET https://crossly.net/api/v1/storefront/consignment/consignors/{id}/statement`** — A consignor’s statement for `month` (YYYY-MM): opening owed, the month’s sales (gross and their share), buyouts and payouts, closing owed.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |
| `month` | query | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.consignor` | object | yes |  |
| `data.consignor.id` | string | yes |  |
| `data.consignor.name` | string | yes |  |
| `data.consignor.email` | string | no |  |
| `data.storeName` | string | yes |  |
| `data.month` | string | yes | YYYY-MM. |
| `data.periodStart` | string | yes |  |
| `data.periodEnd` | string | yes | Exclusive. |
| `data.openingOwedCents` | number | yes |  |
| `data.lines` | GetStorefrontConsignmentConsignorStatementResponseDataLines[] | yes |  |
| `data.lines.date` | string | yes |  |
| `data.lines.kind` | string | yes | One of: `sale` \| `payout` \| `buyout`. |
| `data.lines.label` | string | yes |  |
| `data.lines.grossCents` | number | no | The sale price (sales) or floor price (buyouts); null for payouts. |
| `data.lines.amountCents` | number | yes | Signed: + earned by the consignor, − paid to them. |
| `data.salesCents` | number | yes |  |
| `data.shareCents` | number | yes |  |
| `data.buyoutCents` | number | yes |  |
| `data.paidCents` | number | yes |  |
| `data.closingOwedCents` | number | yes |  |

```json
{
  "data": {
    "consignor": {
      "id": "string",
      "name": "string",
      "email": "string"
    },
    "storeName": "string",
    "month": "string",
    "periodStart": "string",
    "periodEnd": "string",
    "openingOwedCents": 0,
    "lines": [
      {
        "date": "string",
        "kind": "sale",
        "label": "string",
        "grossCents": 0,
        "amountCents": 0
      }
    ],
    "salesCents": 0,
    "shareCents": 0,
    "buyoutCents": 0,
    "paidCents": 0,
    "closingOwedCents": 0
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
curl -X GET "https://crossly.net/api/v1/storefront/consignment/consignors/{id}/statement?month=<month>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefront/consignment/consignors/{id}/statement?month=<month>', {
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
    "https://crossly.net/api/v1/storefront/consignment/consignors/{id}/statement?month=<month>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/storefront/consignment/consignors/{id}/statement?month=<month>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefront/consignment/consignors/{id}/statement?month=<month>');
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

uri = URI('https://crossly.net/api/v1/storefront/consignment/consignors/{id}/statement?month=<month>')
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
    .uri(URI.create("https://crossly.net/api/v1/storefront/consignment/consignors/{id}/statement?month=<month>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getstorefrontconsignmentconsignorstatement](https://crossly.net/docs/ref-getstorefrontconsignmentconsignorstatement). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
