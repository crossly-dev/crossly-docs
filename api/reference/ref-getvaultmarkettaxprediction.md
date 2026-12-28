<!-- Synced from https://crossly.net/docs/ref-getvaultmarkettaxprediction.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your prediction-market results for a calendar year (`year`), as the venue reports them: each settled or voided real-money position with its venue, cost, fees, payout, refund, closing-trade gains and net in cents, and the totals. Practice never appears. Not tax advice.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarkettaxprediction](https://crossly.net/docs/ref-getvaultmarkettaxprediction)**, the always-current version.

## Your prediction-market results for a calendar year (`year`), as the venue reports them: each settled or voided real-money position with its venue, cost, fees, payout, refund, closing-trade gains and net in cents, and the totals. Practice never appears. Not tax advice.

**`GET https://crossly.net/api/v1/vault-markets/tax/predictions`** — Your prediction-market results for a calendar year (`year`), as the venue reports them: each settled or voided real-money position with its venue, cost, fees, payout, refund, closing-trade gains and net in cents, and the totals. Practice never appears. Not tax advice.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `rows` | GetVaultMarketTaxPredictionResponseRows[] | yes |  |
| `rows.positionId` | string | yes |  |
| `rows.marketId` | string | yes |  |
| `rows.ticker` | string | yes |  |
| `rows.title` | string | yes |  |
| `rows.expiryDay` | string | yes |  |
| `rows.venue` | string | yes | One of: `self` \| `partner`. |
| `rows.reportedBy` | string | yes | The venue that reports it, in words. |
| `rows.status` | string | yes | One of: `void` \| `settled`. |
| `rows.outcome` | string | no | One of: `void` \| `no` \| `yes`. |
| `rows.costCents` | number | yes |  |
| `rows.feesCents` | number | yes |  |
| `rows.payoutCents` | number | yes |  |
| `rows.refundCents` | number | yes |  |
| `rows.realizedCents` | number | yes | Gains from closing trades before settlement. |
| `rows.netCents` | number | yes | payout + refund + realized - cost - fees. |
| `rows.openedAt` | string | no |  |
| `rows.settledAt` | string | yes |  |
| `totals` | object | yes |  |
| `totals.positions` | number | yes |  |
| `totals.costCents` | number | yes |  |
| `totals.feesCents` | number | yes |  |
| `totals.payoutCents` | number | yes |  |
| `totals.refundCents` | number | yes |  |
| `totals.realizedCents` | number | yes |  |
| `totals.netCents` | number | yes |  |
| `note` | string | yes |  |
| `year` | number | yes |  |
| `product` | string | yes |  |

```json
{
  "rows": [
    {
      "positionId": "string",
      "marketId": "string",
      "ticker": "string",
      "title": "string",
      "expiryDay": "string",
      "venue": "self",
      "reportedBy": "string",
      "status": "void",
      "outcome": "void",
      "costCents": 0,
      "feesCents": 0,
      "payoutCents": 0,
      "refundCents": 0,
      "realizedCents": 0,
      "netCents": 0,
      "openedAt": "string",
      "settledAt": "string"
    }
  ],
  "totals": {
    "positions": 0,
    "costCents": 0,
    "feesCents": 0,
    "payoutCents": 0,
    "refundCents": 0,
    "realizedCents": 0,
    "netCents": 0
  },
  "note": "string",
  "year": 0,
  "product": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/tax/predictions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/tax/predictions', {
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
    "https://crossly.net/api/v1/vault-markets/tax/predictions",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/tax/predictions", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/tax/predictions');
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

uri = URI('https://crossly.net/api/v1/vault-markets/tax/predictions')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/tax/predictions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarkettaxprediction](https://crossly.net/docs/ref-getvaultmarkettaxprediction). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
