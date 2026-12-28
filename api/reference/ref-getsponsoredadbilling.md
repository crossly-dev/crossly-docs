<!-- Synced from https://crossly.net/docs/ref-getsponsoredadbilling.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What pays for your ads: headroom across the billing rails (ad balance and/or CBX), unbilled click spend, settlement charges, daily spend, Boost fees and CBX ad-credit grants; funds is the full funds summary (same as /v1/sponsored-ads/funds). refresh=true re-reads the balance.

> Read this page on crossly.net: **[crossly.net/docs/ref-getsponsoredadbilling](https://crossly.net/docs/ref-getsponsoredadbilling)**, the always-current version.

## What pays for your ads: headroom across the billing rails (ad balance and/or CBX), unbilled click spend, settlement charges, daily spend, Boost fees and CBX ad-credit grants; funds is the full funds summary (same as /v1/sponsored-ads/funds). refresh=true re-reads the balance.

**`GET https://crossly.net/api/v1/sponsored-ads/billing`** — What pays for your ads: headroom across the billing rails (ad balance and/or CBX), unbilled click spend, settlement charges, daily spend, Boost fees and CBX ad-credit grants; funds is the full funds summary (same as /v1/sponsored-ads/funds). refresh=true re-reads the balance.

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
| `data.grants` | GetSponsoredAdBillingResponseDataGrants[] | yes |  |
| `data.grants.id` | string | yes |  |
| `data.grants.baseUnits` | string | yes |  |
| `data.grants.memo` | string | no |  |
| `data.grants.expiresAt` | string | no |  |
| `data.grants.createdAt` | string | yes |  |
| `data.funds` | object | yes |  |
| `data.funds.rails` | object | yes |  |
| `data.funds.cash` | object | no |  |
| `data.funds.cbx` | object | no |  |
| `data.funds.unbilledCents` | number | yes |  |
| `data.funds.availableCents` | number | yes |  |
| `data.funds.snapshotAt` | string | no |  |
| `data.funds.campaignsWaitingForFunds` | number | yes |  |
| `data.funds.boostFeesCents` | number | yes |  |
| `data.account` | object | yes |  |
| `data.account.snapshotAt` | string | no |  |
| `data.account.grantedCents` | number | no |  |
| `data.account.earnedCents` | number | no |  |
| `data.account.spendableCents` | number | yes | Total headroom across the effective rails. |
| `data.account.unbilledCents` | number | yes |  |
| `data.account.availableCents` | number | yes |  |
| `data.account.cbxStatus` | string | yes | One of: `live` \| `not_set_up`. |
| `data.account.cashBalanceCents` | number | yes |  |
| `data.account.cashCreditCents` | number | yes |  |
| `data.account.cbxSpendableCents` | number | yes |  |
| `data.account.rails` | object | yes |  |
| `data.charges` | GetSponsoredAdBillingResponseDataCharges[] | yes |  |
| `data.charges.id` | string | yes |  |
| `data.charges.status` | string | yes | One of: `partial` \| `pending` \| `failed` \| `paid`. |
| `data.charges.requestedCents` | number | yes |  |
| `data.charges.chargedCents` | number | yes |  |
| `data.charges.writtenOffCents` | number | yes |  |
| `data.charges.baseUnits` | string | no |  |
| `data.charges.grantedBaseUnits` | string | no |  |
| `data.charges.earnedBaseUnits` | string | no |  |
| `data.charges.centsPerToken` | number | no |  |
| `data.charges.error` | string | no |  |
| `data.charges.createdAt` | string | yes |  |
| `data.charges.settledAt` | string | no |  |
| `data.invoices` | GetSponsoredAdBillingResponseDataInvoices[] | yes |  |
| `data.invoices.day` | string | yes |  |
| `data.invoices.spendCents` | number | yes |  |
| `data.invoices.clicks` | number | yes |  |
| `data.boostFeesCents` | number | yes |  |
| `data.topUpPath` | string | yes |  |

```json
{
  "data": {
    "grants": [
      {
        "id": "string",
        "baseUnits": "string",
        "memo": "string",
        "expiresAt": "string",
        "createdAt": "string"
      }
    ],
    "funds": {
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
    },
    "account": {
      "snapshotAt": "string",
      "grantedCents": 0,
      "earnedCents": 0,
      "spendableCents": 0,
      "unbilledCents": 0,
      "availableCents": 0,
      "cbxStatus": "live",
      "cashBalanceCents": 0,
      "cashCreditCents": 0,
      "cbxSpendableCents": 0,
      "rails": {
        "setting": "both",
        "cbxLive": true,
        "preference": "cash_first",
        "effective": [
          "cash"
        ],
        "showCbxNotLive": true
      }
    },
    "charges": [
      {
        "id": "string",
        "status": "partial",
        "requestedCents": 0,
        "chargedCents": 0,
        "writtenOffCents": 0,
        "baseUnits": "string",
        "grantedBaseUnits": "string",
        "earnedBaseUnits": "string",
        "centsPerToken": 0,
        "error": "string",
        "createdAt": "string",
        "settledAt": "string"
      }
    ],
    "invoices": [
      {
        "day": "string",
        "spendCents": 0,
        "clicks": 0
      }
    ],
    "boostFeesCents": 0,
    "topUpPath": "string"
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
curl -X GET "https://crossly.net/api/v1/sponsored-ads/billing" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/sponsored-ads/billing', {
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
    "https://crossly.net/api/v1/sponsored-ads/billing",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/sponsored-ads/billing", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/sponsored-ads/billing');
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

uri = URI('https://crossly.net/api/v1/sponsored-ads/billing')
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
    .uri(URI.create("https://crossly.net/api/v1/sponsored-ads/billing"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getsponsoredadbilling](https://crossly.net/docs/ref-getsponsoredadbilling). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
