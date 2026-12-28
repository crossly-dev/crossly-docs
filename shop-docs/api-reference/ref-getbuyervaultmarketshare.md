<!-- Synced from https://crossly.net/shop/docs/ref-getbuyervaultmarketshare.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your Vault Shares: shares and percent of each item, cost, implied value at the last share price (display only, never a mark), subscriptions and payouts.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyervaultmarketshare](https://crossly.net/shop/docs/ref-getbuyervaultmarketshare)**, the always-current version.

## Your Vault Shares: shares and percent of each item, cost, implied value at the last share price (display only, never a mark), subscriptions and payouts.

**`GET https://crossly.net/api/v1/buyer/vault-markets/shares`** — Your Vault Shares: shares and percent of each item, cost, implied value at the last share price (display only, never a mark), subscriptions and payouts.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `holdings` | GetBuyerVaultMarketShareResponseHoldings[] | yes |  |
| `holdings.series` | object | yes |  |
| `holdings.series.id` | string | yes |  |
| `holdings.series.code` | string | yes |  |
| `holdings.series.status` | string | yes | One of: `trading` \| `failed` \| `proposed` \| `qualifying` \| `offering` \| `closing` \| `lockup` \| `exit_pending` \| `wound_up`. |
| `holdings.series.statusText` | string | yes |  |
| `holdings.series.venue` | string | yes |  |
| `holdings.series.practice` | boolean | yes |  |
| `holdings.series.bookKey` | string | yes |  |
| `holdings.series.vaultItemId` | string | no |  |
| `holdings.series.title` | string | no |  |
| `holdings.series.label` | string | no |  |
| `holdings.series.imageUrl` | string | no |  |
| `holdings.series.issuer` | string | no |  |
| `holdings.series.offeringRef` | string | no |  |
| `holdings.series.totalShares` | number | yes |  |
| `holdings.series.priceCents` | number | yes |  |
| `holdings.series.retainedShares` | number | yes |  |
| `holdings.series.offeredShares` | number | yes |  |
| `holdings.series.minRaiseShares` | number | yes |  |
| `holdings.series.soldShares` | number | yes |  |
| `holdings.series.reserveCents` | number | yes |  |
| `holdings.series.markAtOfferingCents` | number | yes |  |
| `holdings.series.markQuality` | string | no |  |
| `holdings.series.tier` | string | no |  |
| `holdings.series.valuationStatementId` | string | no |  |
| `holdings.series.valuationHash` | string | no |  |
| `holdings.series.offeringOpensAt` | string | no |  |
| `holdings.series.offeringDeadline` | string | no |  |
| `holdings.series.closedAt` | string | no |  |
| `holdings.series.lockupEndsAt` | string | no |  |
| `holdings.series.tradingSince` | string | no |  |
| `holdings.series.lastPriceCents` | number | no |  |
| `holdings.series.lastTradeAt` | string | no |  |
| `holdings.series.impliedItemValueCents` | number | no |  |
| `holdings.series.quality` | string | yes |  |
| `holdings.series.usableForRisk` | boolean | yes |  |
| `holdings.series.impliedLabel` | string | yes |  |
| `holdings.series.halted` | boolean | yes |  |
| `holdings.series.storageAccruedCents` | number | yes |  |
| `holdings.series.insuranceAccruedCents` | number | yes |  |
| `holdings.series.exitKind` | string | no |  |
| `holdings.series.exitCents` | number | no |  |
| `holdings.series.woundUpAt` | string | no |  |
| `holdings.series.failedReason` | string | no |  |
| `holdings.series.mine` | object | no |  |
| `holdings.series.rights` | object | yes |  |
| `holdings.series.href` | string | yes |  |
| `holdings.series.dropAt` | string | no |  |
| `holdings.series.allocationMode` | string | yes | One of: `fcfs` \| `pro_rata` \| `lottery`. |
| `holdings.series.perPersonCapShares` | number | no |  |
| `holdings.series.allocationWindowEndsAt` | string | no |  |
| `holdings.series.allocatedAt` | string | no |  |
| `holdings.series.tradingMode` | string | yes | One of: `continuous` \| `windows`. |
| `holdings.series.holderCount` | number | no |  |
| `holdings.series.isOriginator` | boolean | yes |  |
| `holdings.series.canPostUpdates` | boolean | yes |  |
| `holdings.shares` | number | yes |  |
| `holdings.costCents` | number | yes |  |
| `holdings.priceCents` | number | yes |  |
| `holdings.impliedValueCents` | number | yes |  |
| `holdings.unrealizedCents` | number | yes |  |
| `holdings.firstAcquiredAt` | string | no |  |
| `holdings.jointVaultId` | string | no |  |
| `totals` | object | yes |  |
| `totals.costCents` | number | yes |  |
| `totals.impliedValueCents` | number | yes |  |
| `subscriptions` | GetBuyerVaultMarketShareResponseSubscriptions[] | yes |  |
| `subscriptions.id` | string | yes |  |
| `subscriptions.seriesId` | string | yes |  |
| `subscriptions.shares` | number | yes |  |
| `subscriptions.priceCents` | number | yes |  |
| `subscriptions.amountCents` | number | yes |  |
| `subscriptions.status` | string | yes |  |
| `subscriptions.venue` | string | yes |  |
| `subscriptions.allocatedShares` | number | no |  |
| `subscriptions.earlyAccess` | boolean | yes |  |
| `subscriptions.drawRank` | number | no |  |
| `subscriptions.jointVaultId` | string | no |  |
| `subscriptions.note` | string | no |  |
| `subscriptions.createdAt` | string | yes |  |
| `subscriptions.allocatedAt` | string | no |  |
| `subscriptions.refundedAt` | string | no |  |
| `distributions` | GetBuyerVaultMarketShareResponseDistributions[] | yes |  |
| `distributions.id` | string | yes |  |
| `distributions.seriesId` | string | yes |  |
| `distributions.kind` | string | yes |  |
| `distributions.shares` | number | yes |  |
| `distributions.cents` | number | yes |  |
| `distributions.status` | string | yes |  |
| `distributions.createdAt` | string | yes |  |
| `gifts` | ListBuyerVaultMarketShareGiftsItem[] | yes |  |
| `gifts.id` | string | yes |  |
| `gifts.seriesId` | string | yes |  |
| `gifts.shares` | number | yes |  |
| `gifts.status` | string | yes |  |
| `gifts.message` | string | no |  |
| `gifts.venue` | string | yes |  |
| `gifts.direction` | string | no | One of: `sent` \| `received`. |
| `gifts.costBasisCents` | number | no |  |
| `gifts.expiresAt` | string | yes |  |
| `gifts.acceptedAt` | string | no |  |
| `gifts.settledAt` | string | no |  |
| `gifts.note` | string | no |  |
| `gifts.createdAt` | string | yes |  |
| `autoInvest` | GetBuyerVaultMarketShareResponseAutoInvest[] | yes |  |
| `autoInvest.id` | string | yes |  |
| `autoInvest.venue` | string | yes |  |
| `autoInvest.practice` | boolean | yes |  |
| `autoInvest.targetKind` | string | yes | One of: `series` \| `basket`. |
| `autoInvest.basketId` | string | no |  |
| `autoInvest.targets` | object[] | yes |  |
| `autoInvest.amountCents` | number | yes |  |
| `autoInvest.every` | string | yes | One of: `weekly` \| `monthly`. |
| `autoInvest.carryCents` | number | yes |  |
| `autoInvest.maxPremiumBps` | number | yes |  |
| `autoInvest.rebalance` | boolean | yes |  |
| `autoInvest.status` | string | yes | One of: `active` \| `paused` \| `cancelled`. |
| `autoInvest.nextRunAt` | string | no |  |
| `autoInvest.lastRunAt` | string | no |  |
| `autoInvest.createdAt` | string | yes |  |
| `autoInvest.note` | string | yes |  |
| `venue` | object | yes |  |
| `venue.mode` | string | yes | One of: `self` \| `partner` \| `paper`. |
| `venue.live` | boolean | yes |  |
| `venue.missing` | string[] | yes |  |
| `venue.issuer` | string | no |  |
| `venue.termsVersion` | string | no |  |
| `venue.operator` | string | yes |  |
| `venue.moneyHeldBy` | string | yes |  |
| `note` | string | yes |  |

```json
{
  "holdings": [
    {
      "series": {
        "id": "string",
        "code": "string",
        "status": "trading",
        "statusText": "string",
        "venue": "string",
        "practice": true,
        "bookKey": "string",
        "vaultItemId": "string",
        "title": "string",
        "label": "string",
        "imageUrl": "string",
        "issuer": "string",
        "offeringRef": "string",
        "totalShares": 0,
        "priceCents": 0,
        "retainedShares": 0,
        "offeredShares": 0,
        "minRaiseShares": 0,
        "soldShares": 0,
        "reserveCents": 0,
        "markAtOfferingCents": 0,
        "markQuality": "string",
        "tier": "string",
        "valuationStatementId": "string",
        "valuationHash": "string",
        "offeringOpensAt": "string",
        "offeringDeadline": "string",
        "closedAt": "string",
        "lockupEndsAt": "string",
        "tradingSince": "string",
        "lastPriceCents": 0,
        "lastTradeAt": "string",
        "impliedItemValueCents": 0,
        "quality": "string",
        "usableForRisk": true,
        "impliedLabel": "string",
        "halted": true,
        "storageAccruedCents": 0,
        "insuranceAccruedCents": 0,
        "exitKind": "string",
        "exitCents": 0,
        "woundUpAt": "string",
        "failedReason": "string",
        "mine": {},
        "rights": {},
        "href": "string",
        "dropAt": "string",
        "allocationMode": "fcfs",
        "perPersonCapShares": 0,
        "allocationWindowEndsAt": "string",
        "allocatedAt": "string",
        "tradingMode": "continuous",
        "holderCount": 0,
        "isOriginator": true,
        "canPostUpdates": true
      },
      "shares": 0,
      "costCents": 0,
      "priceCents": 0,
      "impliedValueCents": 0,
      "unrealizedCents": 0,
      "firstAcquiredAt": "string",
      "jointVaultId": "string"
    }
  ],
  "totals": {
    "costCents": 0,
    "impliedValueCents": 0
  },
  "subscriptions": [
    {
      "id": "string",
      "seriesId": "string",
      "shares": 0,
      "priceCents": 0,
      "amountCents": 0,
      "status": "string",
      "venue": "string",
      "allocatedShares": 0,
      "earlyAccess": true,
      "drawRank": 0,
      "jointVaultId": "string",
      "note": "string",
      "createdAt": "string",
      "allocatedAt": "string",
      "refundedAt": "string"
    }
  ],
  "distributions": [
    {
      "id": "string",
      "seriesId": "string",
      "kind": "string",
      "shares": 0,
      "cents": 0,
      "status": "string",
      "createdAt": "string"
    }
  ],
  "gifts": [
    {
      "id": "string",
      "seriesId": "string",
      "shares": 0,
      "status": "string",
      "message": "string",
      "venue": "string",
      "direction": "sent",
      "costBasisCents": 0,
      "expiresAt": "string",
      "acceptedAt": "string",
      "settledAt": "string",
      "note": "string",
      "createdAt": "string"
    }
  ],
  "autoInvest": [
    {
      "id": "string",
      "venue": "string",
      "practice": true,
      "targetKind": "series",
      "basketId": "string",
      "targets": [
        {}
      ],
      "amountCents": 0,
      "every": "weekly",
      "carryCents": 0,
      "maxPremiumBps": 0,
      "rebalance": true,
      "status": "active",
      "nextRunAt": "string",
      "lastRunAt": "string",
      "createdAt": "string",
      "note": "string"
    }
  ],
  "venue": {
    "mode": "self",
    "live": true,
    "missing": [
      "string"
    ],
    "issuer": "string",
    "termsVersion": "string",
    "operator": "string",
    "moneyHeldBy": "string"
  },
  "note": "string"
}
```

**400** — Error

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X GET "https://crossly.net/api/v1/buyer/vault-markets/shares" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/vault-markets/shares', {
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
    "https://crossly.net/api/v1/buyer/vault-markets/shares",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/vault-markets/shares", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/vault-markets/shares');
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

uri = URI('https://crossly.net/api/v1/buyer/vault-markets/shares')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/vault-markets/shares"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyervaultmarketshare](https://crossly.net/shop/docs/ref-getbuyervaultmarketshare). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
