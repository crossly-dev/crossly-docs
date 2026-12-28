<!-- Synced from https://crossly.net/docs/ref-getvaultmarketpredictionmarket.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One prediction market: its terms, the Yes ladder of the live venue and of the practice book, recent trades, settlement history (outcome, value, hash, review), the series rules text and hash, and your positions in it.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketpredictionmarket](https://crossly.net/docs/ref-getvaultmarketpredictionmarket)**, the always-current version.

## One prediction market: its terms, the Yes ladder of the live venue and of the practice book, recent trades, settlement history (outcome, value, hash, review), the series rules text and hash, and your positions in it.

**`GET https://crossly.net/api/v1/vault-markets/predictions/markets/{id}`** — One prediction market: its terms, the Yes ladder of the live venue and of the practice book, recent trades, settlement history (outcome, value, hash, review), the series rules text and hash, and your positions in it.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market` | object | yes |  |
| `market.id` | string | yes |  |
| `market.ticker` | string | yes |  |
| `market.title` | string | yes |  |
| `market.shape` | string | yes |  |
| `market.underlyingKind` | string | yes | One of: `index` \| `book_key` \| `category_pair`. |
| `market.bookKey` | string | no |  |
| `market.indexId` | string | no |  |
| `market.indexBId` | string | no |  |
| `market.underlyingName` | string | yes |  |
| `market.underlyingNameB` | string | no |  |
| `market.strike` | number | no |  |
| `market.strikeLow` | number | no |  |
| `market.strikeHigh` | number | no |  |
| `market.unit` | string | yes | One of: `points` \| `cents`. |
| `market.strikeLabel` | string | no |  |
| `market.eventId` | string | yes |  |
| `market.seriesId` | string | yes |  |
| `market.proposed` | boolean | yes |  |
| `market.expiryDay` | string | yes |  |
| `market.closesAt` | string | yes |  |
| `market.status` | string | yes |  |
| `market.haltedReason` | string | no |  |
| `market.yesBidCents` | number | no |  |
| `market.yesAskCents` | number | no |  |
| `market.lastYesCents` | number | no |  |
| `market.volumeContracts` | number | yes |  |
| `market.openInterest` | number | yes |  |
| `market.seriesCode` | string | yes |  |
| `market.probability` | object | yes |  |
| `market.probability.label` | string | yes |  |
| `market.probability.practice` | boolean | yes |  |
| `market.probability.bps` | number | no |  |
| `market.probability.basis` | string | yes | One of: `none` \| `mid` \| `last`. |
| `market.probability.quality` | string | yes |  |
| `venue` | object | yes |  |
| `venue.mode` | string | yes | One of: `self` \| `partner` \| `paper`. |
| `venue.live` | boolean | yes |  |
| `venue.venueName` | string | yes |  |
| `venue.bookRunBy` | string | yes |  |
| `venue.moneyAt` | string | yes |  |
| `venue.missing` | object | yes |  |
| `venue.missing.self` | string[] | yes |  |
| `venue.missing.partner` | string[] | yes |  |
| `venue.missing.live` | string[] | yes |  |
| `venue.termsVersion` | string | no |  |
| `venue.practice` | boolean | yes |  |
| `book` | object | no |  |
| `book.mirror` | boolean | yes |  |
| `book.bids` | GetVaultMarketPredictionMarketResponseBookBids[] | yes |  |
| `book.bids.priceCents` | number | yes |  |
| `book.bids.contracts` | number | yes |  |
| `book.bids.orders` | number | yes |  |
| `book.asks` | GetVaultMarketPredictionMarketResponseBookBids[] | yes |  |
| `book.asks.priceCents` | number | yes |  |
| `book.asks.contracts` | number | yes |  |
| `book.asks.orders` | number | yes |  |
| `book.bestYesBid` | number | yes |  |
| `book.bestYesAsk` | number | yes |  |
| `book.bestNoBid` | number | yes |  |
| `practiceBook` | object | yes |  |
| `practiceBook.mirror` | boolean | yes |  |
| `practiceBook.bids` | GetVaultMarketPredictionMarketResponseBookBids[] | yes |  |
| `practiceBook.bids.priceCents` | number | yes |  |
| `practiceBook.bids.contracts` | number | yes |  |
| `practiceBook.bids.orders` | number | yes |  |
| `practiceBook.asks` | GetVaultMarketPredictionMarketResponseBookBids[] | yes |  |
| `practiceBook.asks.priceCents` | number | yes |  |
| `practiceBook.asks.contracts` | number | yes |  |
| `practiceBook.asks.orders` | number | yes |  |
| `practiceBook.bestYesBid` | number | yes |  |
| `practiceBook.bestYesAsk` | number | yes |  |
| `practiceBook.bestNoBid` | number | yes |  |
| `trades` | GetVaultMarketPredictionMarketResponseTrades[] | yes |  |
| `trades.yesPriceCents` | number | yes |  |
| `trades.contracts` | number | yes |  |
| `trades.venue` | string | yes |  |
| `trades.takerSide` | string | yes |  |
| `trades.at` | string | yes |  |
| `settlements` | GetVaultMarketPredictionMarketResponseSettlements[] | yes |  |
| `settlements.id` | string | yes |  |
| `settlements.marketId` | string | yes |  |
| `settlements.outcome` | string | yes | One of: `void` \| `no` \| `yes`. |
| `settlements.value` | number | no |  |
| `settlements.reason` | string | yes |  |
| `settlements.source` | object | yes |  |
| `settlements.rulesHash` | string | yes |  |
| `settlements.supersedes` | string | no |  |
| `settlements.computedBy` | string | yes |  |
| `settlements.prevHash` | string | yes |  |
| `settlements.hash` | string | yes |  |
| `settlements.at` | string | yes |  |
| `settlements.review` | string | no |  |
| `settlements.disputeUntil` | string | no |  |
| `settlements.disputeReason` | string | no |  |
| `settlements.decisionNote` | string | no |  |
| `rules` | object | no |  |
| `rules.seriesCode` | string | yes |  |
| `rules.text` | string | yes |  |
| `rules.hash` | string | yes |  |
| `rules.version` | number | yes |  |
| `mine` | ListVaultMarketPredictionPositionsItem[] | yes |  |
| `mine.id` | string | yes |  |
| `mine.marketId` | string | yes |  |
| `mine.ticker` | string | yes |  |
| `mine.title` | string | yes |  |
| `mine.expiryDay` | string | yes |  |
| `mine.marketStatus` | string | yes |  |
| `mine.venue` | string | yes | One of: `self` \| `partner` \| `paper`. |
| `mine.playMoney` | boolean | yes |  |
| `mine.side` | string | no |  |
| `mine.contracts` | number | yes |  |
| `mine.costCents` | number | yes |  |
| `mine.realizedCents` | number | yes |  |
| `mine.feesCents` | number | yes |  |
| `mine.valueCents` | number | no |  |
| `mine.maxPayoutCents` | number | yes |  |
| `mine.status` | string | yes |  |
| `mine.payoutCents` | number | no |  |
| `mine.refundCents` | number | no |  |
| `mine.settledAt` | string | no |  |
| `mine.shareCardId` | string | no |  |
| `riskLine` | string | yes |  |
| `practiceLabel` | string | yes |  |
| `derivedPriceNote` | string | yes |  |

```json
{
  "market": {
    "id": "string",
    "ticker": "string",
    "title": "string",
    "shape": "string",
    "underlyingKind": "index",
    "bookKey": "string",
    "indexId": "string",
    "indexBId": "string",
    "underlyingName": "string",
    "underlyingNameB": "string",
    "strike": 0,
    "strikeLow": 0,
    "strikeHigh": 0,
    "unit": "points",
    "strikeLabel": "string",
    "eventId": "string",
    "seriesId": "string",
    "proposed": true,
    "expiryDay": "string",
    "closesAt": "string",
    "status": "string",
    "haltedReason": "string",
    "yesBidCents": 0,
    "yesAskCents": 0,
    "lastYesCents": 0,
    "volumeContracts": 0,
    "openInterest": 0,
    "seriesCode": "string",
    "probability": {
      "label": "string",
      "practice": true,
      "bps": 0,
      "basis": "none",
      "quality": "string"
    }
  },
  "venue": {
    "mode": "self",
    "live": true,
    "venueName": "string",
    "bookRunBy": "string",
    "moneyAt": "string",
    "missing": {
      "self": [
        "string"
      ],
      "partner": [
        "string"
      ],
      "live": [
        "string"
      ]
    },
    "termsVersion": "string",
    "practice": true
  },
  "book": {
    "mirror": true,
    "bids": [
      {
        "priceCents": 0,
        "contracts": 0,
        "orders": 0
      }
    ],
    "asks": [
      {
        "priceCents": 0,
        "contracts": 0,
        "orders": 0
      }
    ],
    "bestYesBid": 0,
    "bestYesAsk": 0,
    "bestNoBid": 0
  },
  "practiceBook": {
    "mirror": true,
    "bids": [
      {
        "priceCents": 0,
        "contracts": 0,
        "orders": 0
      }
    ],
    "asks": [
      {
        "priceCents": 0,
        "contracts": 0,
        "orders": 0
      }
    ],
    "bestYesBid": 0,
    "bestYesAsk": 0,
    "bestNoBid": 0
  },
  "trades": [
    {
      "yesPriceCents": 0,
      "contracts": 0,
      "venue": "string",
      "takerSide": "string",
      "at": "string"
    }
  ],
  "settlements": [
    {
      "id": "string",
      "marketId": "string",
      "outcome": "void",
      "value": 0,
      "reason": "string",
      "source": {},
      "rulesHash": "string",
      "supersedes": "string",
      "computedBy": "string",
      "prevHash": "string",
      "hash": "string",
      "at": "string",
      "review": "string",
      "disputeUntil": "string",
      "disputeReason": "string",
      "decisionNote": "string"
    }
  ],
  "rules": {
    "seriesCode": "string",
    "text": "string",
    "hash": "string",
    "version": 0
  },
  "mine": [
    {
      "id": "string",
      "marketId": "string",
      "ticker": "string",
      "title": "string",
      "expiryDay": "string",
      "marketStatus": "string",
      "venue": "self",
      "playMoney": true,
      "side": "string",
      "contracts": 0,
      "costCents": 0,
      "realizedCents": 0,
      "feesCents": 0,
      "valueCents": 0,
      "maxPayoutCents": 0,
      "status": "string",
      "payoutCents": 0,
      "refundCents": 0,
      "settledAt": "string",
      "shareCardId": "string"
    }
  ],
  "riskLine": "string",
  "practiceLabel": "string",
  "derivedPriceNote": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/predictions/markets/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/predictions/markets/{id}', {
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
    "https://crossly.net/api/v1/vault-markets/predictions/markets/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/predictions/markets/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/predictions/markets/{id}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/predictions/markets/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/predictions/markets/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketpredictionmarket](https://crossly.net/docs/ref-getvaultmarketpredictionmarket). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
