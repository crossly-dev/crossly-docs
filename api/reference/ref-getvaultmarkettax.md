<!-- Synced from https://crossly.net/docs/ref-getvaultmarkettax.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your tax year on the vault markets: units bought and sold with cost, proceeds, gain and term; lending fees, staking interest (estimate), market-maker rewards; closed positions. Links to the CSV and PDF.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarkettax](https://crossly.net/docs/ref-getvaultmarkettax)**, the always-current version.

## Your tax year on the vault markets: units bought and sold with cost, proceeds, gain and term; lending fees, staking interest (estimate), market-maker rewards; closed positions. Links to the CSV and PDF.

**`GET https://crossly.net/api/v1/vault-markets/tax`** — Your tax year on the vault markets: units bought and sold with cost, proceeds, gain and term; lending fees, staking interest (estimate), market-maker rewards; closed positions. Links to the CSV and PDF.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `files` | object | yes |  |
| `files.csv` | string | yes |  |
| `files.pdf` | string | yes |  |
| `year` | number | yes |  |
| `totals` | object | yes |  |
| `totals.purchases` | object | yes |  |
| `totals.purchases.count` | number | yes |  |
| `totals.purchases.costCents` | number | yes |  |
| `totals.sales` | object | yes |  |
| `totals.sales.count` | number | yes |  |
| `totals.sales.proceedsCents` | number | yes |  |
| `totals.sales.basisKnownCount` | number | yes |  |
| `totals.sales.unknownBasisCount` | number | yes |  |
| `totals.shortTermGainCents` | number | yes |  |
| `totals.longTermGainCents` | number | yes |  |
| `totals.incomeCents` | number | yes |  |
| `totals.positionsPnlCents` | number | yes |  |
| `sales` | GetVaultMarketTaxResponseSales[] | yes |  |
| `sales.vaultItemId` | string | yes |  |
| `sales.title` | string | no |  |
| `sales.bookKey` | string | no |  |
| `sales.how` | string | yes | One of: `buy` \| `sell` \| `pack` \| `donate` \| `gift_in` \| `swap_in` \| `loan_return` \| `grading_in` \| `other_in` \| `swap_out` \| `loan_cash` \| `buyback` \| `gift_out` \| `lent_out` \| `other_out`. |
| `sales.acquiredAt` | string | no |  |
| `sales.disposedAt` | string | yes |  |
| `sales.proceedsCents` | number | yes |  |
| `sales.basisCents` | number | no | Cost including grading; null = not known. |
| `sales.gainCents` | number | no |  |
| `sales.term` | string | no | One of: `short` \| `long`. |
| `purchases` | GetVaultMarketTaxResponsePurchases[] | yes |  |
| `purchases.vaultItemId` | string | yes |  |
| `purchases.title` | string | no |  |
| `purchases.at` | string | yes |  |
| `purchases.how` | string | yes | One of: `buy` \| `sell` \| `pack` \| `donate` \| `gift_in` \| `swap_in` \| `loan_return` \| `grading_in` \| `other_in` \| `swap_out` \| `loan_cash` \| `buyback` \| `gift_out` \| `lent_out` \| `other_out`. |
| `purchases.costCents` | number | no |  |
| `giftsOut` | GetVaultMarketTaxResponseGiftsOut[] | yes |  |
| `giftsOut.vaultItemId` | string | yes |  |
| `giftsOut.title` | string | no |  |
| `giftsOut.kind` | string | yes | One of: `donate` \| `gift_out`. |
| `giftsOut.at` | string | yes |  |
| `giftsOut.basisCents` | number | no |  |
| `giftsOut.acquiredAt` | string | no |  |
| `giftsOut.markCents` | number | no |  |
| `income` | object | yes |  |
| `income.lendingFeesCents` | number | yes |  |
| `income.stakingInterestEstimateCents` | number | yes | The pool's interest by the user's share of the pool when it was booked. An estimate. |
| `income.stakingLossEstimateCents` | number | yes |  |
| `income.marketMakerRewardsCents` | number | yes |  |
| `positions` | GetVaultMarketTaxResponsePositions[] | yes |  |
| `positions.id` | string | yes |  |
| `positions.kind` | string | yes |  |
| `positions.status` | string | yes |  |
| `positions.title` | string | no |  |
| `positions.bookKey` | string | yes |  |
| `positions.openedAt` | string | no |  |
| `positions.closedAt` | string | no |  |
| `positions.entryCents` | number | no |  |
| `positions.exitCents` | number | no |  |
| `positions.realizedPnlCents` | number | yes |  |
| `positions.term` | string | no | One of: `short` \| `long`. |
| `options` | object | no | Round 13 fractional options: FIFO disposals, each flagged as a possible Section 1256 contract (options-syn-tax.ts). |
| `options.disposals` | GetVaultMarketTaxOptionResponseDisposals[] | yes |  |
| `options.disposals.symbol` | string | yes |  |
| `options.disposals.position` | string | yes | One of: `short` \| `long`. |
| `options.disposals.costCents` | number | yes |  |
| `options.disposals.qtyMilli` | number | yes |  |
| `options.disposals.contractId` | string | yes |  |
| `options.disposals.proceedsCents` | number | yes |  |
| `options.disposals.how` | string | yes | One of: `closed` \| `settled`. |
| `options.disposals.term` | string | yes | One of: `short` \| `long`. |
| `options.disposals.gainCents` | number | yes |  |
| `options.disposals.section1256` | boolean | yes |  |
| `options.disposals.openedAt` | string | yes |  |
| `options.disposals.closedAt` | string | yes |  |
| `options.totals` | object | yes |  |
| `options.totals.gainCents` | number | yes |  |
| `options.totals.shortTermCents` | number | yes |  |
| `options.totals.longTermCents` | number | yes |  |
| `options.totals.section1256` | object | yes |  |
| `options.openAtYearEnd` | GetVaultMarketTaxOptionResponseOpenAtYearEnd[] | yes |  |
| `options.openAtYearEnd.symbol` | string | yes |  |
| `options.openAtYearEnd.position` | string | yes | One of: `short` \| `long`. |
| `options.openAtYearEnd.qtyMilli` | number | yes |  |
| `options.openAtYearEnd.openedAt` | string | yes |  |
| `options.openAtYearEnd.basisCents` | number | yes |  |
| `options.note` | string | yes |  |
| `notes` | string[] | yes |  |
| `shares` | object | no | Round 13: Vault Shares lots and disposals (shares-tax.ts). |
| `shares.totals` | object | yes |  |
| `shares.totals.proceedsCents` | number | yes |  |
| `shares.totals.knownGainCents` | number | yes |  |
| `shares.totals.shortGainCents` | number | yes |  |
| `shares.totals.longGainCents` | number | yes |  |
| `shares.totals.unknownBasisCount` | number | yes |  |
| `shares.sales` | GetVaultMarketTaxResponseSharesSales[] | yes |  |
| `shares.sales.acquiredAt` | string | no |  |
| `shares.sales.disposedAt` | string | yes |  |
| `shares.sales.seriesId` | string | yes |  |
| `shares.sales.code` | string | yes |  |
| `shares.sales.how` | string | yes | One of: `buy` \| `sell` \| `gift_in` \| `gift_out` \| `subscribe` \| `retained` \| `tod_in` \| `exit` \| `tod_out`. |
| `shares.sales.shares` | number | yes |  |
| `shares.sales.proceedsCents` | number | yes |  |
| `shares.sales.basisCents` | number | no |  |
| `shares.sales.gainCents` | number | no |  |
| `shares.sales.term` | string | no | One of: `short` \| `long`. |
| `shares.open` | GetVaultMarketTaxResponseSharesOpen[] | yes |  |
| `shares.open.acquiredAt` | string | no |  |
| `shares.open.seriesId` | string | yes |  |
| `shares.open.code` | string | yes |  |
| `shares.open.shares` | number | yes |  |
| `shares.open.basisCents` | number | no |  |
| `shares.open.how` | string | yes | One of: `buy` \| `sell` \| `gift_in` \| `gift_out` \| `subscribe` \| `retained` \| `tod_in` \| `exit` \| `tod_out`. |
| `shares.note` | string | yes |  |
| `predictions` | object | no | Round 13: prediction-market results as the venue reports them (prediction-markets/tax.ts). Real money only. |
| `predictions.rows` | GetVaultMarketTaxPredictionResponseRows[] | yes |  |
| `predictions.rows.positionId` | string | yes |  |
| `predictions.rows.marketId` | string | yes |  |
| `predictions.rows.ticker` | string | yes |  |
| `predictions.rows.title` | string | yes |  |
| `predictions.rows.expiryDay` | string | yes |  |
| `predictions.rows.venue` | string | yes | One of: `self` \| `partner`. |
| `predictions.rows.reportedBy` | string | yes | The venue that reports it, in words. |
| `predictions.rows.status` | string | yes | One of: `void` \| `settled`. |
| `predictions.rows.outcome` | string | no | One of: `void` \| `no` \| `yes`. |
| `predictions.rows.costCents` | number | yes |  |
| `predictions.rows.feesCents` | number | yes |  |
| `predictions.rows.payoutCents` | number | yes |  |
| `predictions.rows.refundCents` | number | yes |  |
| `predictions.rows.realizedCents` | number | yes | Gains from closing trades before settlement. |
| `predictions.rows.netCents` | number | yes | payout + refund + realized - cost - fees. |
| `predictions.rows.openedAt` | string | no |  |
| `predictions.rows.settledAt` | string | yes |  |
| `predictions.totals` | object | yes |  |
| `predictions.totals.positions` | number | yes |  |
| `predictions.totals.costCents` | number | yes |  |
| `predictions.totals.feesCents` | number | yes |  |
| `predictions.totals.payoutCents` | number | yes |  |
| `predictions.totals.refundCents` | number | yes |  |
| `predictions.totals.realizedCents` | number | yes |  |
| `predictions.totals.netCents` | number | yes |  |
| `predictions.note` | string | yes |  |

```json
{
  "files": {
    "csv": "string",
    "pdf": "string"
  },
  "year": 0,
  "totals": {
    "purchases": {
      "count": 0,
      "costCents": 0
    },
    "sales": {
      "count": 0,
      "proceedsCents": 0,
      "basisKnownCount": 0,
      "unknownBasisCount": 0
    },
    "shortTermGainCents": 0,
    "longTermGainCents": 0,
    "incomeCents": 0,
    "positionsPnlCents": 0
  },
  "sales": [
    {
      "vaultItemId": "string",
      "title": "string",
      "bookKey": "string",
      "how": "buy",
      "acquiredAt": "2024-01-01T00:00:00Z",
      "disposedAt": "2024-01-01T00:00:00Z",
      "proceedsCents": 0,
      "basisCents": 0,
      "gainCents": 0,
      "term": "short"
    }
  ],
  "purchases": [
    {
      "vaultItemId": "string",
      "title": "string",
      "at": "2024-01-01T00:00:00Z",
      "how": "buy",
      "costCents": 0
    }
  ],
  "giftsOut": [
    {
      "vaultItemId": "string",
      "title": "string",
      "kind": "donate",
      "at": "2024-01-01T00:00:00Z",
      "basisCents": 0,
      "acquiredAt": "2024-01-01T00:00:00Z",
      "markCents": 0
    }
  ],
  "income": {
    "lendingFeesCents": 0,
    "stakingInterestEstimateCents": 0,
    "stakingLossEstimateCents": 0,
    "marketMakerRewardsCents": 0
  },
  "positions": [
    {
      "id": "string",
      "kind": "string",
      "status": "string",
      "title": "string",
      "bookKey": "string",
      "openedAt": "string",
      "closedAt": "string",
      "entryCents": 0,
      "exitCents": 0,
      "realizedPnlCents": 0,
      "term": "short"
    }
  ],
  "options": {
    "disposals": [
      {
        "symbol": "string",
        "position": "short",
        "costCents": 0,
        "qtyMilli": 0,
        "contractId": "string",
        "proceedsCents": 0,
        "how": "closed",
        "term": "short",
        "gainCents": 0,
        "section1256": true,
        "openedAt": "string",
        "closedAt": "string"
      }
    ],
    "totals": {
      "gainCents": 0,
      "shortTermCents": 0,
      "longTermCents": 0,
      "section1256": {
        "longTermCents": 0,
        "shortTermCents": 0
      }
    },
    "openAtYearEnd": [
      {
        "symbol": "string",
        "position": "short",
        "qtyMilli": 0,
        "openedAt": "string",
        "basisCents": 0
      }
    ],
    "note": "string"
  },
  "notes": [
    "string"
  ],
  "shares": {
    "totals": {
      "proceedsCents": 0,
      "knownGainCents": 0,
      "shortGainCents": 0,
      "longGainCents": 0,
      "unknownBasisCount": 0
    },
    "sales": [
      {
        "acquiredAt": "string",
        "disposedAt": "string",
        "seriesId": "string",
        "code": "string",
        "how": "buy",
        "shares": 0,
        "proceedsCents": 0,
        "basisCents": 0,
        "gainCents": 0,
        "term": "short"
      }
    ],
    "open": [
      {
        "acquiredAt": "string",
        "seriesId": "string",
        "code": "string",
        "shares": 0,
        "basisCents": 0,
        "how": "buy"
      }
    ],
    "note": "string"
  },
  "predictions": {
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
    "note": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/tax" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/tax', {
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
    "https://crossly.net/api/v1/vault-markets/tax",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/tax", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/tax');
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

uri = URI('https://crossly.net/api/v1/vault-markets/tax')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/tax"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarkettax](https://crossly.net/docs/ref-getvaultmarkettax). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
