<!-- Synced from https://crossly.net/docs/ref-getsponsoredadbillingstatement.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One month's ads statement: opening and closing ad balance, top-ups, click spend by campaign, how clicks were paid, credits, refunds and Boost fees.

> Read this page on crossly.net: **[crossly.net/docs/ref-getsponsoredadbillingstatement](https://crossly.net/docs/ref-getsponsoredadbillingstatement)**, the always-current version.

## One month's ads statement: opening and closing ad balance, top-ups, click spend by campaign, how clicks were paid, credits, refunds and Boost fees.

**`GET https://crossly.net/api/v1/sponsored-ads/billing/statements/{month}`** — One month's ads statement: opening and closing ad balance, top-ups, click spend by campaign, how clicks were paid, credits, refunds and Boost fees.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `month` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.number` | string | yes |  |
| `data.month` | string | yes |  |
| `data.openingCents` | number | yes |  |
| `data.closingCents` | number | yes |  |
| `data.topups` | GetSponsoredAdBillingStatementResponseDataTopups[] | yes |  |
| `data.topups.at` | string | yes |  |
| `data.topups.amountCents` | number | yes |  |
| `data.topups.receiptNumber` | string | no |  |
| `data.topups.trigger` | string | yes |  |
| `data.spendByCampaign` | GetSponsoredAdBillingStatementResponseDataSpendByCampaign[] | yes |  |
| `data.spendByCampaign.campaign` | string | yes |  |
| `data.spendByCampaign.clicks` | number | yes |  |
| `data.spendByCampaign.spendCents` | number | yes |  |
| `data.charges` | object | yes |  |
| `data.charges.cashCents` | number | yes |  |
| `data.charges.creditCents` | number | yes |  |
| `data.charges.cbxCents` | number | yes |  |
| `data.charges.writtenOffCents` | number | yes |  |
| `data.creditsCents` | number | yes |  |
| `data.refundsCents` | number | yes |  |
| `data.boostFeesCents` | number | yes |  |

```json
{
  "data": {
    "number": "string",
    "month": "string",
    "openingCents": 0,
    "closingCents": 0,
    "topups": [
      {
        "at": "string",
        "amountCents": 0,
        "receiptNumber": "string",
        "trigger": "string"
      }
    ],
    "spendByCampaign": [
      {
        "campaign": "string",
        "clicks": 0,
        "spendCents": 0
      }
    ],
    "charges": {
      "cashCents": 0,
      "creditCents": 0,
      "cbxCents": 0,
      "writtenOffCents": 0
    },
    "creditsCents": 0,
    "refundsCents": 0,
    "boostFeesCents": 0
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
curl -X GET "https://crossly.net/api/v1/sponsored-ads/billing/statements/{month}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/sponsored-ads/billing/statements/{month}', {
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
    "https://crossly.net/api/v1/sponsored-ads/billing/statements/{month}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/sponsored-ads/billing/statements/{month}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/sponsored-ads/billing/statements/{month}');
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

uri = URI('https://crossly.net/api/v1/sponsored-ads/billing/statements/{month}')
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
    .uri(URI.create("https://crossly.net/api/v1/sponsored-ads/billing/statements/{month}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getsponsoredadbillingstatement](https://crossly.net/docs/ref-getsponsoredadbillingstatement). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
