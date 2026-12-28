<!-- Synced from https://crossly.net/shop/docs/ref-getbuyervaultmarketsharesery.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One Vault Shares series: the offering, the share book, the latest fills, holders as percentages (nobody named) and buyouts.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyervaultmarketsharesery](https://crossly.net/shop/docs/ref-getbuyervaultmarketsharesery)**, the always-current version.

## One Vault Shares series: the offering, the share book, the latest fills, holders as percentages (nobody named) and buyouts.

**`GET https://crossly.net/api/v1/buyer/vault-markets/shares/series/{id}`** — One Vault Shares series: the offering, the share book, the latest fills, holders as percentages (nobody named) and buyouts.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `series` | object | yes |  |
| `series.id` | string | yes |  |
| `series.code` | string | yes |  |
| `series.status` | string | yes | One of: `trading` \| `failed` \| `proposed` \| `qualifying` \| `offering` \| `closing` \| `lockup` \| `exit_pending` \| `wound_up`. |
| `series.statusText` | string | yes |  |
| `series.venue` | string | yes |  |
| `series.practice` | boolean | yes |  |
| `series.bookKey` | string | yes |  |
| `series.vaultItemId` | string | no |  |
| `series.title` | string | no |  |
| `series.label` | string | no |  |
| `series.imageUrl` | string | no |  |
| `series.issuer` | string | no |  |
| `series.offeringRef` | string | no |  |
| `series.totalShares` | number | yes |  |
| `series.priceCents` | number | yes |  |
| `series.retainedShares` | number | yes |  |
| `series.offeredShares` | number | yes |  |
| `series.minRaiseShares` | number | yes |  |
| `series.soldShares` | number | yes |  |
| `series.reserveCents` | number | yes |  |
| `series.markAtOfferingCents` | number | yes |  |
| `series.markQuality` | string | no |  |
| `series.tier` | string | no |  |
| `series.valuationStatementId` | string | no |  |
| `series.valuationHash` | string | no |  |
| `series.offeringOpensAt` | string | no |  |
| `series.offeringDeadline` | string | no |  |
| `series.closedAt` | string | no |  |
| `series.lockupEndsAt` | string | no |  |
| `series.tradingSince` | string | no |  |
| `series.lastPriceCents` | number | no |  |
| `series.lastTradeAt` | string | no |  |
| `series.impliedItemValueCents` | number | no |  |
| `series.quality` | string | yes |  |
| `series.usableForRisk` | boolean | yes |  |
| `series.impliedLabel` | string | yes |  |
| `series.halted` | boolean | yes |  |
| `series.storageAccruedCents` | number | yes |  |
| `series.insuranceAccruedCents` | number | yes |  |
| `series.exitKind` | string | no |  |
| `series.exitCents` | number | no |  |
| `series.woundUpAt` | string | no |  |
| `series.failedReason` | string | no |  |
| `series.mine` | object | no |  |
| `series.mine.shares` | number | yes |  |
| `series.mine.bps` | number | yes |  |
| `series.mine.pctText` | string | yes |  |
| `series.rights` | object | yes |  |
| `series.rights.collateral` | boolean | yes |  |
| `series.rights.lendable` | boolean | yes |  |
| `series.rights.shortable` | boolean | yes |  |
| `series.href` | string | yes |  |
| `series.dropAt` | string | no |  |
| `series.allocationMode` | string | yes | One of: `fcfs` \| `pro_rata` \| `lottery`. |
| `series.perPersonCapShares` | number | no |  |
| `series.allocationWindowEndsAt` | string | no |  |
| `series.allocatedAt` | string | no |  |
| `series.tradingMode` | string | yes | One of: `continuous` \| `windows`. |
| `series.holderCount` | number | no |  |
| `series.isOriginator` | boolean | yes |  |
| `series.canPostUpdates` | boolean | yes |  |
| `depth` | object | yes |  |
| `depth.bids` | GetBuyerVaultMarketShareSeryResponseDepthBids[] | yes |  |
| `depth.bids.priceCents` | number | yes |  |
| `depth.bids.shares` | number | yes |  |
| `depth.bids.orders` | number | yes |  |
| `depth.asks` | GetBuyerVaultMarketShareSeryResponseDepthBids[] | yes |  |
| `depth.asks.priceCents` | number | yes |  |
| `depth.asks.shares` | number | yes |  |
| `depth.asks.orders` | number | yes |  |
| `depth.bestBidCents` | number | yes |  |
| `depth.bestAskCents` | number | yes |  |
| `tape` | GetBuyerVaultMarketShareSeryResponseTape[] | yes |  |
| `tape.id` | string | yes |  |
| `tape.shares` | number | yes |  |
| `tape.priceCents` | number | yes |  |
| `tape.makerSide` | string | yes | One of: `buy` \| `sell`. |
| `tape.takerSide` | string | yes |  |
| `tape.at` | string | yes |  |
| `tape.settled` | boolean | yes |  |
| `holders` | object | yes |  |
| `holders.holders` | number | yes |  |
| `holders.distribution` | GetBuyerVaultMarketShareSeryResponseHoldersDistribution[] | yes |  |
| `holders.distribution.rank` | number | yes |  |
| `holders.distribution.shares` | number | yes |  |
| `holders.distribution.bps` | number | yes |  |
| `holders.distribution.pctText` | string | yes |  |
| `holders.distribution.you` | boolean | yes |  |
| `buyouts` | GetBuyerVaultMarketShareSeryResponseBuyouts[] | yes |  |
| `buyouts.myVote` | object | no |  |
| `buyouts.myVote.shares` | number | yes |  |
| `buyouts.myVote.choice` | string | no |  |
| `buyouts.id` | string | yes |  |
| `buyouts.seriesId` | string | yes |  |
| `buyouts.kind` | string | yes | One of: `offer` \| `reserve`. |
| `buyouts.offerCents` | number | yes |  |
| `buyouts.markCents` | number | no |  |
| `buyouts.status` | string | yes |  |
| `buyouts.mine` | boolean | yes |  |
| `buyouts.totalShares` | number | yes |  |
| `buyouts.yesShares` | number | yes |  |
| `buyouts.noShares` | number | yes |  |
| `buyouts.opensAt` | string | no |  |
| `buyouts.closesAt` | string | no |  |
| `buyouts.fundBy` | string | no |  |
| `buyouts.decidedAt` | string | no |  |
| `buyouts.decision` | string | no |  |
| `buyouts.createdAt` | string | yes |  |
| `my` | object | no |  |
| `my.orders` | GetBuyerVaultMarketShareSeryResponseMyOrders[] | yes |  |
| `my.orders.id` | string | yes |  |
| `my.orders.seriesId` | string | yes |  |
| `my.orders.side` | string | yes | One of: `buy` \| `sell`. |
| `my.orders.type` | string | yes | One of: `limit` \| `market`. |
| `my.orders.tif` | string | yes | One of: `gtc` \| `gtd` \| `ioc`. |
| `my.orders.postOnly` | boolean | yes |  |
| `my.orders.shares` | number | yes |  |
| `my.orders.filledShares` | number | yes |  |
| `my.orders.remainingShares` | number | yes |  |
| `my.orders.limitCents` | number | yes |  |
| `my.orders.amountCents` | number | no |  |
| `my.orders.avgFillCents` | number | no |  |
| `my.orders.status` | string | yes |  |
| `my.orders.rejectReason` | string | no |  |
| `my.orders.expiresAt` | string | no |  |
| `my.orders.jointVaultId` | string | no |  |
| `my.orders.createdAt` | string | yes |  |
| `my.subscriptions` | GetBuyerVaultMarketShareSeryResponseMySubscriptions[] | yes |  |
| `my.subscriptions.id` | string | yes |  |
| `my.subscriptions.shares` | number | yes |  |
| `my.subscriptions.amountCents` | number | yes |  |
| `my.subscriptions.status` | string | yes |  |
| `my.subscriptions.createdAt` | string | yes |  |
| `drop` | object | yes |  |
| `drop.dropAt` | string | no |  |
| `drop.earlyOpensAt` | string | no |  |
| `drop.myEarlyOpensAt` | string | no |  |
| `drop.earlyAccessMinutes` | number | yes |  |
| `drop.allocationMode` | string | yes | One of: `fcfs` \| `pro_rata` \| `lottery`. |
| `drop.allocationText` | string | yes |  |
| `drop.perPersonCapShares` | number | no |  |
| `drop.windowEndsAt` | string | no |  |
| `drop.allocatedAt` | string | no |  |
| `drop.lotterySeed` | string | no |  |
| `drop.phase` | string | yes | One of: `open` \| `closed` \| `requests` \| `early_access` \| `announced`. |
| `drop.countdownTo` | string | no |  |
| `drop.countdownLabel` | string | no |  |
| `drop.watchers` | number | yes |  |
| `drop.requestedShares` | number | no |  |
| `drop.oversubscribedBps` | number | no |  |
| `drop.notifyMe` | boolean | yes |  |
| `drop.onWaitlist` | boolean | yes |  |
| `drop.priceNote` | string | yes |  |
| `market` | object | yes |  |
| `market.trading` | object | yes |  |
| `market.trading.mode` | string | yes | One of: `continuous` \| `windows`. |
| `market.trading.windows` | object[] | yes |  |
| `market.trading.tz` | string | no |  |
| `market.trading.open` | boolean | yes |  |
| `market.trading.opensAt` | string | no |  |
| `market.trading.closesAt` | string | no |  |
| `market.trading.text` | string | yes |  |
| `market.indicative` | object | yes |  |
| `market.indicative.perShareCents` | number | yes |  |
| `market.indicative.source` | string | yes | One of: `mid` \| `last` \| `offering`. |
| `market.indicative.spreadBps` | number | no |  |
| `market.indicative.impliedItemValueCents` | number | yes |  |
| `market.indicative.quality` | string | yes |  |
| `market.indicative.usableForRisk` | boolean | yes |  |
| `market.indicative.label` | string | yes |  |
| `market.holderCount` | number | yes |  |
| `market.appraisals` | GetBuyerVaultMarketShareSeryHistoryResponseAppraisals[] | yes |  |
| `market.appraisals.id` | string | yes |  |
| `market.appraisals.cents` | number | yes |  |
| `market.appraisals.source` | string | yes |  |
| `market.appraisals.appraiser` | string | no |  |
| `market.appraisals.statementId` | string | no |  |
| `market.appraisals.hash` | string | no |  |
| `market.appraisals.note` | string | no |  |
| `market.appraisals.appraisedAt` | string | yes |  |
| `perks` | object | yes |  |
| `perks.holder` | boolean | yes |  |
| `perks.shares` | number | yes |  |
| `perks.since` | string | no |  |
| `perks.pctText` | string | no |  |
| `perks.badge` | object | no |  |
| `perks.badge.pin` | string | yes |  |
| `perks.badge.alias` | string | yes |  |
| `perks.badge.text` | string | yes |  |
| `perks.visit` | object | no |  |
| `perks.visit.arPath` | string | yes |  |
| `perks.visit.worldPath` | string | yes |  |
| `perks.visit.text` | string | yes |  |
| `perks.viewingDays` | GetBuyerVaultMarketShareSeryResponsePerksViewingDays[] | yes |  |
| `perks.viewingDays.id` | string | yes |  |
| `perks.viewingDays.startsAt` | string | yes |  |
| `perks.viewingDays.endsAt` | string | yes |  |
| `perks.viewingDays.location` | string | yes |  |
| `perks.viewingDays.capacity` | number | yes |  |

```json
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
    "mine": {
      "shares": 0,
      "bps": 0,
      "pctText": "string"
    },
    "rights": {
      "collateral": true,
      "lendable": true,
      "shortable": true
    },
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
  "depth": {
    "bids": [
      {
        "priceCents": 0,
        "shares": 0,
        "orders": 0
      }
    ],
    "asks": [
      {
        "priceCents": 0,
        "shares": 0,
        "orders": 0
      }
    ],
    "bestBidCents": 0,
    "bestAskCents": 0
  },
  "tape": [
    {
      "id": "string",
      "shares": 0,
      "priceCents": 0,
      "makerSide": "buy",
      "takerSide": "string",
      "at": "string",
      "settled": true
    }
  ],
  "holders": {
    "holders": 0,
    "distribution": [
      {
        "rank": 0,
        "shares": 0,
        "bps": 0,
        "pctText": "string",
        "you": true
      }
    ]
  },
  "buyouts": [
    {
      "myVote": {
        "shares": 0,
        "choice": "string"
      },
      "id": "string",
      "seriesId": "string",
      "kind": "offer",
      "offerCents": 0,
      "markCents": 0,
      "status": "string",
      "mine": true,
      "totalShares": 0,
      "yesShares": 0,
      "noShares": 0,
      "opensAt": "string",
      "closesAt": "string",
      "fundBy": "string",
      "decidedAt": "string",
      "decision": "string",
      "createdAt": "string"
    }
  ],
  "my": {
    "orders": [
      {
        "id": "string",
        "seriesId": "string",
        "side": "buy",
        "type": "limit",
        "tif": "gtc",
        "postOnly": true,
        "shares": 0,
        "filledShares": 0,
        "remainingShares": 0,
        "limitCents": 0,
        "amountCents": 0,
        "avgFillCents": 0,
        "status": "string",
        "rejectReason": "string",
        "expiresAt": "string",
        "jointVaultId": "string",
        "createdAt": "string"
      }
    ],
    "subscriptions": [
      {
        "id": "string",
        "shares": 0,
        "amountCents": 0,
        "status": "string",
        "createdAt": "string"
      }
    ]
  },
  "drop": {
    "dropAt": "string",
    "earlyOpensAt": "string",
    "myEarlyOpensAt": "string",
    "earlyAccessMinutes": 0,
    "allocationMode": "fcfs",
    "allocationText": "string",
    "perPersonCapShares": 0,
    "windowEndsAt": "string",
    "allocatedAt": "string",
    "lotterySeed": "string",
    "phase": "open",
    "countdownTo": "string",
    "countdownLabel": "string",
    "watchers": 0,
    "requestedShares": 0,
    "oversubscribedBps": 0,
    "notifyMe": true,
    "onWaitlist": true,
    "priceNote": "string"
  },
  "market": {
    "trading": {
      "mode": "continuous",
      "windows": [
        {}
      ],
      "tz": "string",
      "open": true,
      "opensAt": "string",
      "closesAt": "string",
      "text": "string"
    },
    "indicative": {
      "perShareCents": 0,
      "source": "mid",
      "spreadBps": 0,
      "impliedItemValueCents": 0,
      "quality": "string",
      "usableForRisk": true,
      "label": "string"
    },
    "holderCount": 0,
    "appraisals": [
      {
        "id": "string",
        "cents": 0,
        "source": "string",
        "appraiser": "string",
        "statementId": "string",
        "hash": "string",
        "note": "string",
        "appraisedAt": "string"
      }
    ]
  },
  "perks": {
    "holder": true,
    "shares": 0,
    "since": "string",
    "pctText": "string",
    "badge": {
      "pin": "string",
      "alias": "string",
      "text": "string"
    },
    "visit": {
      "arPath": "string",
      "worldPath": "string",
      "text": "string"
    },
    "viewingDays": [
      {
        "id": "string",
        "startsAt": "string",
        "endsAt": "string",
        "location": "string",
        "capacity": 0,
        "guestsAllowed": 0,
        "placesLeft": 0,
        "status": "cancelled",
        "note": "string",
        "myBooking": {}
      }
    ],
    "roomOpen": true,
    "perks": [
      "string"
    ]
  },
  "updates": [
    {
      "id": "string",
      "kind": "string",
      "kindText": "string",
      "title": "string",
      "body": "string",
      "mediaUrl": "string",
      "holdersOnly": true,
      "publishedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/buyer/vault-markets/shares/series/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/vault-markets/shares/series/{id}', {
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
    "https://crossly.net/api/v1/buyer/vault-markets/shares/series/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/vault-markets/shares/series/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/vault-markets/shares/series/{id}');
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

uri = URI('https://crossly.net/api/v1/buyer/vault-markets/shares/series/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/vault-markets/shares/series/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyervaultmarketsharesery](https://crossly.net/shop/docs/ref-getbuyervaultmarketsharesery). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
