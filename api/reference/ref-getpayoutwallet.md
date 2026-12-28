<!-- Synced from https://crossly.net/docs/ref-getpayoutwallet.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your payout wallet: balances, schedule, next payout, instant-payout quote, methods, payouts, transactions.

> Read this page on crossly.net: **[crossly.net/docs/ref-getpayoutwallet](https://crossly.net/docs/ref-getpayoutwallet)**, the always-current version.

## Your payout wallet: balances, schedule, next payout, instant-payout quote, methods, payouts, transactions.

**`GET https://crossly.net/api/v1/payout/wallet`** — Your payout wallet: balances, schedule, next payout, instant-payout quote, methods, payouts, transactions.

connected:false (with defaultCountry) before onboarding. balance has availableCents, pendingCents and instantAvailableCents in the account currency. instant.available says whether an instant payout can be made now, with feeCents/netCents for the full instant-available amount and reason when not.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.connected` | boolean | yes |  |
| `data.defaultCountry` | string | no |  |
| `data.accountSource` | string | yes | One of: `store` \| `owner`. |
| `data.accountId` | string | no |  |
| `data.status` | object | no |  |
| `data.status.status` | string | yes | One of: `active` \| `pending` \| `restricted` \| `payouts_unavailable`. |
| `data.status.payoutsEnabled` | boolean | yes |  |
| `data.status.chargesEnabled` | boolean | yes |  |
| `data.status.transfersActive` | boolean | yes | `capabilities.transfers === 'active'` — the capability every Crossly payout uses. |
| `data.status.detailsSubmitted` | boolean | yes |  |
| `data.status.taxReporting1099kReady` | boolean | yes |  |
| `data.status.country` | string | no | ISO 3166-1 alpha-2, upper case. |
| `data.status.agreement` | string | yes | One of: `full` \| `recipient`. |
| `data.status.defaultCurrency` | string | no | Settlement currency, upper case (USD, GBP, EUR…). |
| `data.message` | string | no |  |
| `data.balance` | object | no |  |
| `data.balance.availableCents` | number | yes |  |
| `data.balance.pendingCents` | number | yes |  |
| `data.balance.instantAvailableCents` | number | yes |  |
| `data.balance.currency` | string | yes |  |
| `data.schedule` | object | no |  |
| `data.schedule.interval` | string | yes | One of: `daily` \| `weekly` \| `manual` \| `monthly`. |
| `data.schedule.delayDays` | number | no | Days a charge waits before it becomes available (Stripe's rolling delay). |
| `data.schedule.weeklyAnchor` | string | no | One of: `monday` \| `tuesday` \| `wednesday` \| `thursday` \| `friday` \| `saturday` \| `sunday`. |
| `data.schedule.monthlyAnchor` | number | no |  |
| `data.nextPayout` | object | no |  |
| `data.nextPayout.date` | string | yes |  |
| `data.nextPayout.source` | string | yes | `scheduled` = a payout Stripe already created; `estimated` = from the schedule. One of: `scheduled` \| `estimated`. |
| `data.nextPayout.amountCents` | number | no |  |
| `data.instant` | object | no |  |
| `data.instant.available` | boolean | yes | Instant payouts possible right now: account active, USD, an eligible destination, money to move. |
| `data.instant.reason` | string | no | Why not, in words; null when available. |
| `data.instant.maxCents` | number | yes |  |
| `data.instant.feeCents` | number | yes |  |
| `data.instant.feeLabel` | string | yes | The rate in words, e.g. "1.5% (min $0.50)". |
| `data.instant.netCents` | number | yes |  |
| `data.methods` | GetPayoutWalletResponseDataOneOf1Methods[] | no |  |
| `data.methods.id` | string | yes |  |
| `data.methods.kind` | string | yes | One of: `card` \| `bank_account`. |
| `data.methods.label` | string | yes | "Chase •••• 6789" / "Visa debit •••• 4242". |
| `data.methods.last4` | string | no |  |
| `data.methods.currency` | string | no |  |
| `data.methods.isDefault` | boolean | yes |  |
| `data.methods.instantEligible` | boolean | yes | Stripe says this destination accepts `method: instant`. |
| `data.payouts` | CreatePayoutPayoutResponseDataPayout[] | no |  |
| `data.payouts.id` | string | yes |  |
| `data.payouts.amountCents` | number | yes |  |
| `data.payouts.currency` | string | yes |  |
| `data.payouts.status` | string | yes | paid \| pending \| in_transit \| canceled \| failed |
| `data.payouts.method` | string | yes | standard \| instant |
| `data.payouts.arrivalDate` | string | yes |  |
| `data.payouts.createdAt` | string | yes |  |
| `data.payouts.failureMessage` | string | no |  |
| `data.transactions` | GetPayoutWalletResponseDataOneOf1Transactions[] | no |  |
| `data.transactions.id` | string | yes |  |
| `data.transactions.type` | string | yes | Stripe balance-transaction type: charge, payment, transfer, payout, refund, adjustment, stripe_fee… |
| `data.transactions.description` | string | no |  |
| `data.transactions.amountCents` | number | yes |  |
| `data.transactions.feeCents` | number | yes |  |
| `data.transactions.netCents` | number | yes |  |
| `data.transactions.currency` | string | yes |  |
| `data.transactions.status` | string | yes | `available` or `pending`. |
| `data.transactions.createdAt` | string | yes |  |
| `data.transactions.availableOn` | string | yes |  |

```json
{
  "data": {
    "connected": true,
    "defaultCountry": "string",
    "accountSource": "store",
    "accountId": "string",
    "status": {
      "status": "active",
      "payoutsEnabled": true,
      "chargesEnabled": true,
      "transfersActive": true,
      "detailsSubmitted": true,
      "taxReporting1099kReady": true,
      "country": "string",
      "agreement": "full",
      "defaultCurrency": "string"
    },
    "message": "string",
    "balance": {
      "availableCents": 0,
      "pendingCents": 0,
      "instantAvailableCents": 0,
      "currency": "string"
    },
    "schedule": {
      "interval": "daily",
      "delayDays": 0,
      "weeklyAnchor": "monday",
      "monthlyAnchor": 0
    },
    "nextPayout": {
      "date": "string",
      "source": "scheduled",
      "amountCents": 0
    },
    "instant": {
      "available": true,
      "reason": "string",
      "maxCents": 0,
      "feeCents": 0,
      "feeLabel": "string",
      "netCents": 0
    },
    "methods": [
      {
        "id": "string",
        "kind": "card",
        "label": "string",
        "last4": "string",
        "currency": "string",
        "isDefault": true,
        "instantEligible": true
      }
    ],
    "payouts": [
      {
        "id": "string",
        "amountCents": 0,
        "currency": "string",
        "status": "string",
        "method": "string",
        "arrivalDate": "string",
        "createdAt": "string",
        "failureMessage": "string"
      }
    ],
    "transactions": [
      {
        "id": "string",
        "type": "string",
        "description": "string",
        "amountCents": 0,
        "feeCents": 0,
        "netCents": 0,
        "currency": "string",
        "status": "string",
        "createdAt": "string",
        "availableOn": "string"
      }
    ]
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
curl -X GET "https://crossly.net/api/v1/payout/wallet" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/payout/wallet', {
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
    "https://crossly.net/api/v1/payout/wallet",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/payout/wallet", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/payout/wallet');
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

uri = URI('https://crossly.net/api/v1/payout/wallet')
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
    .uri(URI.create("https://crossly.net/api/v1/payout/wallet"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getpayoutwallet](https://crossly.net/docs/ref-getpayoutwallet). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
