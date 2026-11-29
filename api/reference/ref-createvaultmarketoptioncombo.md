<!-- Synced from https://crossly.net/docs/ref-createvaultmarketoptioncombo.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Place a strategy: 2 to 4 legs on one underlying with ratios, a quantity (units, three decimals) and ONE signed net limit per unit (+ the most you pay, - the least credit you take). Margined on the combined scenario loss of all its legs; matched against the combo book, then the legs' own books; every leg fills at once or none does. Crossly venue only (409 combos_self_venue_only on the partner venue).

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketoptioncombo](https://crossly.net/docs/ref-createvaultmarketoptioncombo)**, the always-current version.

## Place a strategy: 2 to 4 legs on one underlying with ratios, a quantity (units, three decimals) and ONE signed net limit per unit (+ the most you pay, - the least credit you take). Margined on the combined scenario loss of all its legs; matched against the combo book, then the legs' own books; every leg fills at once or none does. Crossly venue only (409 combos_self_venue_only on the partner venue).

**`POST https://crossly.net/api/v1/vault-markets/options/combos`** — Place a strategy: 2 to 4 legs on one underlying with ratios, a quantity (units, three decimals) and ONE signed net limit per unit (+ the most you pay, - the least credit you take). Margined on the combined scenario loss of all its legs; matched against the combo book, then the legs' own books; every leg fills at once or none does. Crossly venue only (409 combos_self_venue_only on the partner venue).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `combo` | object | yes |  |
| `combo.id` | string | yes |  |
| `combo.venue` | string | yes |  |
| `combo.strategy` | string | yes |  |
| `combo.comboKey` | string | yes |  |
| `combo.side` | string | yes |  |
| `combo.legs` | ListVaultMarketOptionCombosItemLegs[] | yes | The legs as you hold them. |
| `combo.legs.contractId` | string | yes |  |
| `combo.legs.side` | string | yes |  |
| `combo.legs.ratio` | number | yes |  |
| `combo.netCents` | number | yes | Per combo unit, in your terms: + you pay (a debit), - you receive (a credit). |
| `combo.canonicalPriceCents` | number | yes |  |
| `combo.qtyMilli` | number | yes |  |
| `combo.filledMilli` | number | yes |  |
| `combo.tif` | string | yes |  |
| `combo.expiresAt` | string | no |  |
| `combo.status` | string | yes |  |
| `combo.cancelReason` | string | no |  |
| `combo.rollOfPositionId` | string | no |  |
| `combo.clientOrderId` | string | no |  |
| `combo.holderAccountId` | string | no |  |
| `combo.createdAt` | string | yes |  |
| `combo.updatedAt` | string | yes |  |
| `fills` | CreateVaultMarketOptionCoveredCallResponseOneOf1Fills[] | yes |  |
| `fills.fillId` | string | yes |  |
| `fills.contractId` | string | yes |  |
| `fills.venue` | string | yes |  |
| `fills.priceCents` | number | yes |  |
| `fills.qtyMilli` | number | yes |  |
| `fills.premiumCents` | number | yes |  |
| `fills.forcedSide` | string | no | The side a liquidation or ADL forced (its instruction is opt_liquidate). |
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
| `duplicate` | boolean | yes |  |

```json
{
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X POST "https://crossly.net/api/v1/vault-markets/options/combos" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/options/combos', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/vault-markets/options/combos",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/options/combos", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/options/combos');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/vault-markets/options/combos')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/options/combos"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketoptioncombo](https://crossly.net/docs/ref-createvaultmarketoptioncombo). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
