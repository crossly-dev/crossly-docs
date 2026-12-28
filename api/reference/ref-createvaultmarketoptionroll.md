<!-- Synced from https://crossly.net/docs/ref-createvaultmarketoptionroll.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Roll a position to another contract as one strategy order at one net price (+ you pay, - you receive): the close and the open fill together or not at all. `practice` rolls a practice position.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketoptionroll](https://crossly.net/docs/ref-createvaultmarketoptionroll)**, the always-current version.

## Roll a position to another contract as one strategy order at one net price (+ you pay, - you receive): the close and the open fill together or not at all. `practice` rolls a practice position.

**`POST https://crossly.net/api/v1/vault-markets/options/roll`** — Roll a position to another contract as one strategy order at one net price (+ you pay, - you receive): the close and the open fill together or not at all. `practice` rolls a practice position.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fromContractId` | string | yes |  |
| `toContractId` | string | yes |  |
| `limitNetCents` | number | yes |  |
| `quantity` | number | no |  |
| `tif` | string | no | One of: `gtc` \| `gtd` \| `ioc`. |
| `expiresAt` | string | no |  |
| `subaccountId` | string | no |  |
| `practice` | boolean | no |  |

```json
{
  "fromContractId": "string",
  "toContractId": "string",
  "limitNetCents": 0,
  "quantity": 0,
  "tif": "gtc",
  "expiresAt": "string",
  "subaccountId": "string",
  "practice": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `rolled` | boolean | yes |  |
| `combo` | object | yes |  |
| `combo.id` | string | yes |  |
| `combo.venue` | string | yes | One of: `self` \| `partner` \| `paper`. |
| `combo.strategy` | string | yes |  |
| `combo.comboKey` | string | yes |  |
| `combo.side` | string | yes | One of: `buy` \| `sell`. |
| `combo.legs` | ListVaultMarketOptionCombosItemLegs[] | yes | The legs as you hold them. |
| `combo.legs.contractId` | string | yes |  |
| `combo.legs.side` | string | yes | One of: `buy` \| `sell`. |
| `combo.legs.ratio` | number | yes |  |
| `combo.netCents` | number | yes | Per combo unit, in your terms: + you pay (a debit), - you receive (a credit). |
| `combo.canonicalPriceCents` | number | yes |  |
| `combo.qtyMilli` | number | yes |  |
| `combo.filledMilli` | number | yes |  |
| `combo.tif` | string | yes | One of: `gtc` \| `gtd` \| `ioc`. |
| `combo.expiresAt` | string | no |  |
| `combo.status` | string | yes | One of: `cancelled` \| `rejected` \| `filled` \| `working` \| `partially_filled`. |
| `combo.cancelReason` | string | no |  |
| `combo.rollOfPositionId` | string | no |  |
| `combo.clientOrderId` | string | no |  |
| `combo.holderAccountId` | string | no |  |
| `combo.createdAt` | string | yes |  |
| `combo.updatedAt` | string | yes |  |
| `practice` | boolean | no |  |
| `makerNetCents` | number | no |  |
| `legPricesCents` | number[] | no |  |
| `fills` | CreateVaultMarketOptionCoveredCallResponseOneOf1Fills[] | no |  |
| `fills.fillId` | string | yes |  |
| `fills.contractId` | string | yes |  |
| `fills.venue` | string | yes | One of: `self` \| `partner`. |
| `fills.priceCents` | number | yes |  |
| `fills.qtyMilli` | number | yes |  |
| `fills.premiumCents` | number | yes |  |
| `fills.forcedSide` | string | no | The side a liquidation or ADL forced (its instruction is opt_liquidate). One of: `buy` \| `sell`. |
| `fills.buyer` | object | yes |  |
| `fills.buyer.userId` | string | yes |  |
| `fills.buyer.holderAccountId` | string | no |  |
| `fills.buyer.orderId` | string | no |  |
| `fills.buyer.positionId` | string | yes |  |
| `fills.buyer.feeCents` | number | yes |  |
| `fills.buyer.variationCents` | number | yes |  |
| `fills.seller` | object | yes |  |
| `fills.seller.userId` | string | yes |  |
| `fills.seller.holderAccountId` | string | no |  |
| `fills.seller.orderId` | string | no |  |
| `fills.seller.positionId` | string | yes |  |
| `fills.seller.feeCents` | number | yes |  |
| `fills.seller.variationCents` | number | yes |  |
| `duplicate` | boolean | no |  |

```json
{
  "rolled": true,
  "combo": {
    "id": "string",
    "venue": "self",
    "strategy": "string",
    "comboKey": "string",
    "side": "buy",
    "legs": [
      {
        "contractId": "string",
        "side": "buy",
        "ratio": 0
      }
    ],
    "netCents": 0,
    "canonicalPriceCents": 0,
    "qtyMilli": 0,
    "filledMilli": 0,
    "tif": "gtc",
    "expiresAt": "string",
    "status": "cancelled",
    "cancelReason": "string",
    "rollOfPositionId": "string",
    "clientOrderId": "string",
    "holderAccountId": "string",
    "createdAt": "string",
    "updatedAt": "string"
  },
  "practice": true,
  "makerNetCents": 0,
  "legPricesCents": [
    0
  ],
  "fills": [
    {
      "fillId": "string",
      "contractId": "string",
      "venue": "self",
      "priceCents": 0,
      "qtyMilli": 0,
      "premiumCents": 0,
      "forcedSide": "buy",
      "buyer": {
        "userId": "string",
        "holderAccountId": "string",
        "orderId": "string",
        "positionId": "string",
        "feeCents": 0,
        "variationCents": 0
      },
      "seller": {
        "userId": "string",
        "holderAccountId": "string",
        "orderId": "string",
        "positionId": "string",
        "feeCents": 0,
        "variationCents": 0
      }
    }
  ],
  "duplicate": true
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
curl -X POST "https://crossly.net/api/v1/vault-markets/options/roll" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"fromContractId":"string","toContractId":"string","limitNetCents":0,"quantity":0,"tif":"gtc","expiresAt":"string","subaccountId":"string","practice":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/options/roll', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"fromContractId":"string","toContractId":"string","limitNetCents":0,"quantity":0,"tif":"gtc","expiresAt":"string","subaccountId":"string","practice":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/vault-markets/options/roll",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"fromContractId": "string", "toContractId": "string", "limitNetCents": 0, "quantity": 0, "tif": "gtc", "expiresAt": "string", "subaccountId": "string", "practice": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/options/roll", strings.NewReader(`{"fromContractId":"string","toContractId":"string","limitNetCents":0,"quantity":0,"tif":"gtc","expiresAt":"string","subaccountId":"string","practice":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/options/roll');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"fromContractId":"string","toContractId":"string","limitNetCents":0,"quantity":0,"tif":"gtc","expiresAt":"string","subaccountId":"string","practice":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/options/roll')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"fromContractId":"string","toContractId":"string","limitNetCents":0,"quantity":0,"tif":"gtc","expiresAt":"string","subaccountId":"string","practice":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/options/roll"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"fromContractId\":\"string\",\"toContractId\":\"string\",\"limitNetCents\":0,\"quantity\":0,\"tif\":\"gtc\",\"expiresAt\":\"string\",\"subaccountId\":\"string\",\"practice\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketoptionroll](https://crossly.net/docs/ref-createvaultmarketoptionroll). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
