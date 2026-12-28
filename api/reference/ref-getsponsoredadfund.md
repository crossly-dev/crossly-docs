<!-- Synced from https://crossly.net/docs/ref-getsponsoredadfund.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What can pay for clicks now: the billing rails in effect (ad balance and/or CBX), the ad balance and ad credit, CBX headroom, unbilled clicks, available cents, auto top-up, the saved payment method and the refundable balance. refresh=true re-reads CBX.

> Read this page on crossly.net: **[crossly.net/docs/ref-getsponsoredadfund](https://crossly.net/docs/ref-getsponsoredadfund)**, the always-current version.

## What can pay for clicks now: the billing rails in effect (ad balance and/or CBX), the ad balance and ad credit, CBX headroom, unbilled clicks, available cents, auto top-up, the saved payment method and the refundable balance. refresh=true re-reads CBX.

**`GET https://crossly.net/api/v1/sponsored-ads/funds`** — What can pay for clicks now: the billing rails in effect (ad balance and/or CBX), the ad balance and ad credit, CBX headroom, unbilled clicks, available cents, auto top-up, the saved payment method and the refundable balance. refresh=true re-reads CBX.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `refresh` | query | boolean | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.rails` | object | yes |  |
| `data.rails.setting` | string | yes | One of: `both` \| `cbx_only` \| `cash_only`. |
| `data.rails.effective` | GetSponsoredAdBillingResponseDataFundsRailsEffectiveItem[] | yes |  |
| `data.rails.cbxLive` | boolean | yes |  |
| `data.rails.showCbxNotLive` | boolean | yes |  |
| `data.rails.preference` | string | yes | One of: `cash_first` \| `cbx_first`. |
| `data.rails.canChooseRailOrder` | boolean | yes |  |
| `data.cash` | object | no |  |
| `data.cash.balanceCents` | number | yes |  |
| `data.cash.creditCents` | number | yes |  |
| `data.cash.autoTopup` | object | yes |  |
| `data.cash.paymentMethod` | object | no |  |
| `data.cash.refundableCents` | number | yes |  |
| `data.cash.refundPolicy` | string | yes |  |
| `data.cbx` | object | no |  |
| `data.cbx.live` | boolean | yes |  |
| `data.cbx.spendableCents` | number | yes |  |
| `data.unbilledCents` | number | yes |  |
| `data.availableCents` | number | yes |  |
| `data.snapshotAt` | string | no |  |
| `data.campaignsWaitingForFunds` | number | yes |  |
| `data.boostFeesCents` | number | yes |  |

```json
{
  "data": {
    "rails": {
      "setting": "both",
      "effective": [
        "cash"
      ],
      "cbxLive": true,
      "showCbxNotLive": true,
      "preference": "cash_first",
      "canChooseRailOrder": true
    },
    "cash": {
      "balanceCents": 0,
      "creditCents": 0,
      "autoTopup": {
        "enabled": true,
        "thresholdCents": 0,
        "amountCents": 0,
        "lastError": "string",
        "failedAt": "string"
      },
      "paymentMethod": {
        "id": "string",
        "kind": "other",
        "label": "string",
        "last4": "string",
        "expires": "string"
      },
      "refundableCents": 0,
      "refundPolicy": "string"
    },
    "cbx": {
      "live": true,
      "spendableCents": 0
    },
    "unbilledCents": 0,
    "availableCents": 0,
    "snapshotAt": "string",
    "campaignsWaitingForFunds": 0,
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
curl -X GET "https://crossly.net/api/v1/sponsored-ads/funds" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/sponsored-ads/funds', {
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
    "https://crossly.net/api/v1/sponsored-ads/funds",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/sponsored-ads/funds", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/sponsored-ads/funds');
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

uri = URI('https://crossly.net/api/v1/sponsored-ads/funds')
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
    .uri(URI.create("https://crossly.net/api/v1/sponsored-ads/funds"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getsponsoredadfund](https://crossly.net/docs/ref-getsponsoredadfund). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
