<!-- Synced from https://crossly.net/docs/ref-getvaultmarketstatementbymonth.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A monthly statement (`month` like 2026-10): units held at month end, loans, pledges, positions, fills, fees, storage, and cash quoted from the custodian and labelled as its record. Issued (frozen) once the month ends.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketstatementbymonth](https://crossly.net/docs/ref-getvaultmarketstatementbymonth)**, the always-current version.

## A monthly statement (`month` like 2026-10): units held at month end, loans, pledges, positions, fills, fees, storage, and cash quoted from the custodian and labelled as its record. Issued (frozen) once the month ends.

**`GET https://crossly.net/api/v1/vault-markets/statements/{month}`** — A monthly statement (`month` like 2026-10): units held at month end, loans, pledges, positions, fills, fees, storage, and cash quoted from the custodian and labelled as its record. Issued (frozen) once the month ends.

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
| `frozen` | boolean | yes |  |
| `hash` |  | yes |  |
| `generatedAt` | string | yes |  |
| `account` | object | no |  |
| `account.accountId` | string | yes |  |
| `account.kind` | string | yes | One of: `individual` \| `subaccount`. |
| `account.label` | string | yes |  |
| `account.subaccountId` | string | no |  |
| `account.entityId` | string | no |  |
| `month` | string | no |  |
| `from` | string | no |  |
| `to` | string | no |  |
| `holdingsAsOf` | string | no |  |
| `provisional` | boolean | no |  |
| `summary` | object | no |  |
| `summary.units` | number | yes |  |
| `summary.markValueCents` | number | yes |  |
| `summary.unmarkedUnits` | number | yes |  |
| `summary.bought` | object | yes |  |
| `summary.bought.count` | number | yes |  |
| `summary.bought.cents` | number | yes |  |
| `summary.sold` | object | yes |  |
| `summary.sold.count` | number | yes |  |
| `summary.sold.cents` | number | yes |  |
| `holdings` | GetVaultMarketStatementByMonthResponseOneOf1Holdings[] | no |  |
| `holdings.vaultItemId` | string | yes |  |
| `holdings.receiptNo` | string | no |  |
| `holdings.bookKey` | string | yes |  |
| `holdings.title` | string | yes |  |
| `holdings.markCents` | number | no |  |
| `holdings.markQuality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `holdings.markDay` | string | no |  |
| `holdings.pledged` | boolean | yes |  |
| `holdings.insuredValueCents` | number | no |  |
| `holdings.storageAccruedCents` | number | yes |  |
| `loansOut` | object[] | no |  |
| `positions` | object[] | no |  |
| `pledges` | object[] | no |  |
| `activity` | ListVaultMarketConfirmationsItem[] | no |  |
| `activity.tradeId` | string | yes |  |
| `activity.at` | string | yes |  |
| `activity.bookKey` | string | yes |  |
| `activity.title` | string | yes |  |
| `activity.side` | string | yes | One of: `buy` \| `sell`. |
| `activity.priceCents` | number | yes |  |
| `activity.feeCents` | number | yes |  |
| `activity.netCents` | number | yes |  |
| `activity.liquidity` | string | no |  |
| `activity.orderId` | string | no |  |
| `activity.vaultItemId` | string | no |  |
| `activity.receiptNo` | string | no |  |
| `activity.status` | string | yes |  |
| `activity.venue` | string | yes |  |
| `fees` | object | no |  |
| `fees.saleFeesCents` | number | yes |  |
| `fees.positionFeesPaidCents` | number | yes |  |
| `fees.lendingFeesEarnedCents` | number | yes |  |
| `fees.storageAccruedOnHeldCents` | number | yes |  |
| `fees.notes` | string[] | yes |  |
| `cash` |  | no |  |
| `notes` | string[] | no |  |

```json
{
  "frozen": true,
  "hash": {},
  "generatedAt": "string",
  "account": {
    "accountId": "string",
    "kind": "individual",
    "label": "string",
    "subaccountId": "string",
    "entityId": "string"
  },
  "month": "string",
  "from": "string",
  "to": "string",
  "holdingsAsOf": "string",
  "provisional": true,
  "summary": {
    "units": 0,
    "markValueCents": 0,
    "unmarkedUnits": 0,
    "bought": {
      "count": 0,
      "cents": 0
    },
    "sold": {
      "count": 0,
      "cents": 0
    }
  },
  "holdings": [
    {
      "vaultItemId": "string",
      "receiptNo": "string",
      "bookKey": "string",
      "title": "string",
      "markCents": 0,
      "markQuality": "none",
      "markDay": "string",
      "pledged": true,
      "insuredValueCents": 0,
      "storageAccruedCents": 0
    }
  ],
  "loansOut": [
    {}
  ],
  "positions": [
    {}
  ],
  "pledges": [
    {}
  ],
  "activity": [
    {
      "tradeId": "string",
      "at": "string",
      "bookKey": "string",
      "title": "string",
      "side": "buy",
      "priceCents": 0,
      "feeCents": 0,
      "netCents": 0,
      "liquidity": "string",
      "orderId": "string",
      "vaultItemId": "string",
      "receiptNo": "string",
      "status": "string",
      "venue": "string"
    }
  ],
  "fees": {
    "saleFeesCents": 0,
    "positionFeesPaidCents": 0,
    "lendingFeesEarnedCents": 0,
    "storageAccruedOnHeldCents": 0,
    "notes": [
      "string"
    ]
  },
  "cash": {},
  "notes": [
    "string"
  ]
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
curl -X GET "https://crossly.net/api/v1/vault-markets/statements/{month}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/statements/{month}', {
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
    "https://crossly.net/api/v1/vault-markets/statements/{month}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/statements/{month}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/statements/{month}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/statements/{month}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/statements/{month}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketstatementbymonth](https://crossly.net/docs/ref-getvaultmarketstatementbymonth). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
