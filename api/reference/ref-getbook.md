<!-- Synced from https://crossly.net/docs/ref-getbook.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Profit and loss for a year and period on the Schedule C lines: income, COGS, gross profit, expenses (marketplace fees, postage, mileage, your categories), net profit, monthly table, per-marketplace table with 1099-K expectations, Part III COGS, estimated tax and sales tax collected by marketplaces. Money in cents.

> Read this page on crossly.net: **[crossly.net/docs/ref-getbook](https://crossly.net/docs/ref-getbook)**, the always-current version.

## Profit and loss for a year and period on the Schedule C lines: income, COGS, gross profit, expenses (marketplace fees, postage, mileage, your categories), net profit, monthly table, per-marketplace table with 1099-K expectations, Part III COGS, estimated tax and sales tax collected by marketplaces. Money in cents.

**`GET https://crossly.net/api/v1/books`** — Profit and loss for a year and period on the Schedule C lines: income, COGS, gross profit, expenses (marketplace fees, postage, mileage, your categories), net profit, monthly table, per-marketplace table with 1099-K expectations, Part III COGS, estimated tax and sales tax collected by marketplaces. Money in cents.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `year` | query | integer | no | Tax year. Default the current year. |
| `period` | query | string | no | fy = full year (default), ytd, q1-q4, m01-m12. Boundaries are in your tax-profile time zone. |
| `tz` | query | string | no | IANA zone; default your tax profile zone. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.year` | number | yes |  |
| `data.firstSaleYear` | number | no | The year of the seller's earliest visible sale (archived included), so the year picker spans first sale to now; null with no sales (readers then offer the current year and four back). |
| `data.period` | string | yes | One of: `fy` \| `ytd` \| `q1` \| `q2` \| `q3` \| `q4` \| `m01` \| `m02` \| `m03` \| `m04` \| `m05` \| `m06` \| `m07` \| `m08` \| `m09` \| `m10` \| `m11` \| `m12`. |
| `data.method` | string | yes | The method every number below is on (the tax profile's; BOOKS_METHOD_NOTES has its one-line note). One of: `cash` \| `accrual`. |
| `data.range` | object | yes |  |
| `data.range.from` | string | yes |  |
| `data.range.to` | string | yes |  |
| `data.range.tz` | string | yes |  |
| `data.prevRange` | object | yes |  |
| `data.prevRange.from` | string | yes |  |
| `data.prevRange.to` | string | yes |  |
| `data.kpis` | object | yes |  |
| `data.kpis.netSales` | object | yes |  |
| `data.kpis.netProfit` | object | yes |  |
| `data.kpis.marginRate` | object | yes |  |
| `data.kpis.grossSales` | object | yes |  |
| `data.kpis.refunds` | object | yes |  |
| `data.kpis.grossProfit` | object | yes |  |
| `data.kpis.setAside` | object | yes |  |
| `data.pnl` | object | yes |  |
| `data.pnl.income` | GetBookResponseDataPnlIncome[] | yes |  |
| `data.pnl.cogs` | GetBookResponseDataPnlIncome[] | yes |  |
| `data.pnl.grossProfit` | number | yes |  |
| `data.pnl.expenses` | GetBookResponseDataPnlIncome[] | yes |  |
| `data.pnl.totalExpenses` | number | yes |  |
| `data.pnl.netProfit` | number | yes |  |
| `data.programs` | object | no | Rentals, tips and the deposits held (BooksPrograms). Absent from payloads written before it existed. |
| `data.programs.rentals` | object | yes |  |
| `data.programs.tips` | object | yes |  |
| `data.programs.giftCardLiabilityCents` | number | no |  |
| `data.monthly` | GetBookResponseDataMonthly[] | yes |  |
| `data.monthly.month` | string | yes |  |
| `data.monthly.netSalesCents` | number | yes |  |
| `data.monthly.cogsCents` | number | yes |  |
| `data.monthly.feesCents` | number | yes |  |
| `data.monthly.shippingCents` | number | yes |  |
| `data.monthly.otherExpensesCents` | number | yes |  |
| `data.monthly.netProfitCents` | number | yes |  |
| `data.byMarketplace` | GetBookResponseDataByMarketplace[] | yes |  |
| `data.byMarketplace.platform` | string | yes |  |
| `data.byMarketplace.sales` | number | yes |  |
| `data.byMarketplace.grossCents` | number | yes |  |
| `data.byMarketplace.refundsCents` | number | yes |  |
| `data.byMarketplace.feesCents` | number | yes |  |
| `data.byMarketplace.effectiveFeeRate` | number | no |  |
| `data.byMarketplace.shippingCents` | number | yes |  |
| `data.byMarketplace.cogsCents` | number | yes |  |
| `data.byMarketplace.netCents` | number | yes |  |
| `data.byMarketplace.marginRate` | number | no |  |
| `data.byMarketplace.taxCollectedCents` | number | yes |  |
| `data.byMarketplace.form1099k` | object | yes |  |
| `data.byStore` | GetBookResponseDataByStore[] | no | Per store (BooksStoreRow), default first; null with fewer than two stores. Absent from older payloads. |
| `data.byStore.storeId` | string | yes |  |
| `data.byStore.name` | string | yes |  |
| `data.byStore.isDefault` | boolean | yes |  |
| `data.byStore.sales` | number | yes |  |
| `data.byStore.grossCents` | number | yes |  |
| `data.byStore.refundsCents` | number | yes |  |
| `data.byStore.feesCents` | number | yes | Marketplace fees plus app shares, as byMarketplace counts them. |
| `data.byStore.shippingCents` | number | yes |  |
| `data.byStore.cogsCents` | number | yes |  |
| `data.byStore.netCents` | number | yes |  |
| `data.cogsDetail` | object | yes |  |
| `data.cogsDetail.beginningInventoryCents` | number | no |  |
| `data.cogsDetail.purchasesCents` | number | yes | Line 36: items that entered inventory in the window at their cost, plus Inventory purchases expenses. |
| `data.cogsDetail.endingInventoryCents` | number | no |  |
| `data.cogsDetail.derivedCogsCents` | number | no |  |
| `data.cogsDetail.soldCogsCents` | number | yes |  |
| `data.cogsDetail.writeOffCents` | number | no | Lost / written-off stock at its cost (the "Inventory written off" line 4 cost); 0 with none. |
| `data.cogsDetail.writeOffs` | number | no | How many write-off adjustments make it up. |
| `data.cogsDetail.soldWithoutCost` | number | yes |  |
| `data.cogsDetail.snapshotCoverage` | object | yes |  |
| `data.mileage` | object | yes |  |
| `data.mileage.miles` | number | yes |  |
| `data.mileage.ratePerMile` | number | yes |  |
| `data.mileage.deductionCents` | number | yes |  |
| `data.mileage.trips` | number | yes |  |
| `data.expensesTotals` | GetBookResponseDataExpensesTotals[] | yes |  |
| `data.expensesTotals.category` | string | yes |  |
| `data.expensesTotals.label` | string | yes |  |
| `data.expensesTotals.scheduleCLine` | string | yes |  |
| `data.expensesTotals.cents` | number | yes |  |
| `data.expensesTotals.count` | number | yes |  |
| `data.estimatedTax` | object | yes |  |
| `data.estimatedTax.seTaxCents` | number | yes |  |
| `data.estimatedTax.incomeTaxCents` | number | no |  |
| `data.estimatedTax.setAsideCents` | number | yes |  |
| `data.estimatedTax.quarters` | GetBookResponseDataEstimatedTaxQuarters[] | yes |  |
| `data.estimatedTax.disclaimer` | string | yes |  |
| `data.salesTax` | object | yes |  |
| `data.salesTax.marketplaceCollected` | GetBookResponseDataSalesTaxMarketplaceCollected[] | yes |  |
| `data.salesTax.crosslyNotCollected` | object | yes |  |
| `data.liabilities` | object | no | What the seller's stores owe at the end of the period (store gift cards, 1739): unredeemed store gift cards plus unspent gift-card store credit. A liability, never revenue. Optional: payloads built before it read as none. |
| `data.liabilities.giftCardsOutstandingCents` | number | yes |  |
| `data.liabilities.giftCardsUnredeemedCents` | number | yes |  |
| `data.liabilities.giftCardsUnredeemedCount` | number | yes |  |
| `data.liabilities.giftCardCreditCents` | number | yes |  |
| `data.health` | object | yes |  |
| `data.health.detailsPendingSales` | number | yes |  |
| `data.health.costMissingSoldUnits` | number | yes |  |
| `data.health.estimatedFeeSales` | number | yes |  |
| `data.health.nonUsdSales` | number | yes |  |
| `data.health.statsCoverage` | GetAnalyticInventoryResponseDataHealthStatsCoverage[] | yes |  |
| `data.health.businessInfoMissing` | boolean | yes |  |
| `data.health.taxProfileMissing` | boolean | yes |  |

```json
{
  "data": {
    "year": 0,
    "firstSaleYear": 0,
    "period": "fy",
    "method": "cash",
    "range": {
      "from": "string",
      "to": "string",
      "tz": "string"
    },
    "prevRange": {
      "from": "string",
      "to": "string"
    },
    "kpis": {
      "netSales": {
        "value": 0,
        "n": 0,
        "delta": {
          "state": "new",
          "pct": 0,
          "pp": 0,
          "prev": 0,
          "good": true
        }
      },
      "netProfit": {
        "value": 0,
        "n": 0,
        "delta": {
          "state": "new",
          "pct": 0,
          "pp": 0,
          "prev": 0,
          "good": true
        }
      },
      "marginRate": {
        "value": 0,
        "n": 0,
        "delta": {
          "state": "new",
          "pct": 0,
          "pp": 0,
          "prev": 0,
          "good": true
        }
      },
      "grossSales": {
        "value": 0,
        "n": 0,
        "delta": {
          "state": "new",
          "pct": 0,
          "pp": 0,
          "prev": 0,
          "good": true
        }
      },
      "refunds": {
        "value": 0,
        "n": 0,
        "delta": {
          "state": "new",
          "pct": 0,
          "pp": 0,
          "prev": 0,
          "good": true
        }
      },
      "grossProfit": {
        "value": 0,
        "n": 0,
        "delta": {
          "state": "new",
          "pct": 0,
          "pp": 0,
          "prev": 0,
          "good": true
        }
      },
      "setAside": {
        "value": 0,
        "n": 0,
        "delta": {
          "state": "new",
          "pct": 0,
          "pp": 0,
          "prev": 0,
          "good": true
        }
      }
    },
    "pnl": {
      "income": [
        {
          "key": "string",
          "label": "string",
          "scheduleCLine": "string",
          "cents": 0,
          "drill": {}
        }
      ],
      "cogs": [
        {
          "key": "string",
          "label": "string",
          "scheduleCLine": "string",
          "cents": 0,
          "drill": {}
        }
      ],
      "grossProfit": 0,
      "expenses": [
        {
          "key": "string",
          "label": "string",
          "scheduleCLine": "string",
          "cents": 0,
          "drill": {}
        }
      ],
      "totalExpenses": 0,
      "netProfit": 0
    },
    "programs": {
      "rentals": {
        "bookings": 0,
        "incomeCents": 0,
        "feesCents": 0,
        "postageCents": 0,
        "damageRecoveredCents": 0,
        "depositsForfeitedCents": 0,
        "depositsHeldCents": 0
      },
      "tips": {
        "count": 0,
        "cents": 0,
        "feesCents": 0
      },
      "giftCardLiabilityCents": 0
    },
    "monthly": [
      {
        "month": "string",
        "netSalesCents": 0,
        "cogsCents": 0,
        "feesCents": 0,
        "shippingCents": 0,
        "otherExpensesCents": 0,
        "netProfitCents": 0
      }
    ],
    "byMarketplace": [
      {
        "platform": "string",
        "sales": 0,
        "grossCents": 0,
        "refundsCents": 0,
        "feesCents": 0,
        "effectiveFeeRate": 0,
        "shippingCents": 0,
        "cogsCents": 0,
        "netCents": 0,
        "marginRate": 0,
        "taxCollectedCents": 0,
        "form1099k": {
          "expected": true,
          "reportedGrossCents": 0,
          "differenceCents": 0,
          "transactions": 0
        }
      }
    ],
    "byStore": [
      {
        "storeId": "string",
        "name": "string",
        "isDefault": true,
        "sales": 0,
        "grossCents": 0,
        "refundsCents": 0,
        "feesCents": 0,
        "shippingCents": 0,
        "cogsCents": 0,
        "netCents": 0
      }
    ],
    "cogsDetail": {
      "beginningInventoryCents": 0,
      "purchasesCents": 0,
      "endingInventoryCents": 0,
      "derivedCogsCents": 0,
      "soldCogsCents": 0,
      "writeOffCents": 0,
      "writeOffs": 0,
      "soldWithoutCost": 0,
      "snapshotCoverage": {
        "beginning": "string",
        "ending": "string"
      }
    },
    "mileage": {
      "miles": 0,
      "ratePerMile": 0,
      "deductionCents": 0,
      "trips": 0
    },
    "expensesTotals": [
      {
        "category": "string",
        "label": "string",
        "scheduleCLine": "string",
        "cents": 0,
        "count": 0
      }
    ],
    "estimatedTax": {
      "seTaxCents": 0,
      "incomeTaxCents": 0,
      "setAsideCents": 0,
      "quarters": [
        {
          "due": "string",
          "profitCents": 0,
          "suggestedPaymentCents": 0
        }
      ],
      "disclaimer": "string"
    },
    "salesTax": {
      "marketplaceCollected": [
        {
          "platform": "string",
          "cents": 0
        }
      ],
      "crosslyNotCollected": {
        "href": "string"
      }
    },
    "liabilities": {
      "giftCardsOutstandingCents": 0,
      "giftCardsUnredeemedCents": 0,
      "giftCardsUnredeemedCount": 0,
      "giftCardCreditCents": 0
    },
    "health": {
      "detailsPendingSales": 0,
      "costMissingSoldUnits": 0,
      "estimatedFeeSales": 0,
      "nonUsdSales": 0,
      "statsCoverage": [
        {
          "platform": "string",
          "semantics": "none",
          "listings": 0
        }
      ],
      "businessInfoMissing": true,
      "taxProfileMissing": true
    }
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
curl -X GET "https://crossly.net/api/v1/books" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/books', {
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
    "https://crossly.net/api/v1/books",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/books", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/books');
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

uri = URI('https://crossly.net/api/v1/books')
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
    .uri(URI.create("https://crossly.net/api/v1/books"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getbook](https://crossly.net/docs/ref-getbook). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
