<!-- Synced from https://crossly.net/docs/ref-getvaultmarketriskreport.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Historical VaR 95/99 1d/10d and Bangia LVaR (model figures: labelled, with n and a band, null below the data threshold), stress scenarios (category −30%, CBX −50%, books thin to 25%, index drawdowns), concentration and counterparty exposure.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketriskreport](https://crossly.net/docs/ref-getvaultmarketriskreport)**, the always-current version.

## Historical VaR 95/99 1d/10d and Bangia LVaR (model figures: labelled, with n and a band, null below the data threshold), stress scenarios (category −30%, CBX −50%, books thin to 25%, index drawdowns), concentration and counterparty exposure.

**`GET https://crossly.net/api/v1/vault-markets/risk-report`** — Historical VaR 95/99 1d/10d and Bangia LVaR (model figures: labelled, with n and a band, null below the data threshold), stress scenarios (category −30%, CBX −50%, books thin to 25%, index drawdowns), concentration and counterparty exposure.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `account` | object | yes |  |
| `account.accountId` | string | yes |  |
| `account.kind` | string | yes | One of: `individual` \| `subaccount`. |
| `account.label` | string | yes |  |
| `account.subaccountId` | string | no |  |
| `account.entityId` | string | no |  |
| `asOf` | string | yes |  |
| `nav` | object | yes |  |
| `nav.administratorNav` | object | no |  |
| `nav.administratorNav.cents` | number | yes |  |
| `nav.administratorNav.keysPriced` | number | yes |  |
| `nav.administratorNav.keys` | number | yes |  |
| `nav.administratorNav.label` | string | yes |  |
| `nav.level2Cents` | number | yes |  |
| `nav.level3Cents` | number | yes |  |
| `nav.markNavCents` | number | yes |  |
| `nav.bidNavCents` | number | yes |  |
| `nav.liquidationNavCents` | number | yes |  |
| `nav.onLoanAtMarkCents` | number | yes |  |
| `nav.unmarkedUnits` | number | yes |  |
| `nav.units` | number | yes |  |
| `var` | object | yes |  |
| `var.label` | string | yes |  |
| `var.method` | string | yes |  |
| `var.days` | number | yes |  |
| `var.coverageBps` | number | yes |  |
| `var.oneDay` | object | yes |  |
| `var.oneDay.p95` | object | yes |  |
| `var.oneDay.p99` | object | yes |  |
| `var.tenDay` | object | yes |  |
| `var.tenDay.p95` | object | yes |  |
| `var.tenDay.p99` | object | yes |  |
| `var.proxied` | GetVaultMarketRiskReportResponseVarProxied[] | yes |  |
| `var.proxied.bookKey` | string | yes |  |
| `var.proxied.title` | string | yes |  |
| `var.proxied.ownDays` | number | yes |  |
| `var.proxied.index` | string | no |  |
| `var.uncovered` | GetVaultMarketRiskReportResponseVarUncovered[] | yes |  |
| `var.uncovered.bookKey` | string | yes |  |
| `var.uncovered.title` | string | yes |  |
| `var.uncovered.ownDays` | number | yes |  |
| `var.proxyNote` | string | no |  |
| `lvar` | object | yes |  |
| `lvar.label` | string | yes |  |
| `lvar.method` | string | yes |  |
| `lvar.oneDay` | object | yes |  |
| `lvar.oneDay.p95` | object | yes |  |
| `lvar.oneDay.p99` | object | yes |  |
| `stress` | object | yes |  |
| `stress.label` | string | yes |  |
| `stress.categoryDown30` | object | yes |  |
| `stress.categoryDown30.byCategory` | object[] | yes |  |
| `stress.categoryDown30.worst` | string | yes |  |
| `stress.categoryDown30.marginCalls` | object[] | yes |  |
| `stress.cbxDown50` | object | yes |  |
| `stress.cbxDown50.cbxCollateralCents` | number | yes |  |
| `stress.cbxDown50.afterCents` | number | yes |  |
| `stress.cbxDown50.marginCalls` | object[] | yes |  |
| `stress.booksThinTo25` | object | yes |  |
| `stress.booksThinTo25.liquidationNavCents` | number | yes |  |
| `stress.booksThinTo25.afterCents` | number | yes |  |
| `stress.historicalDrawdown` | GetVaultMarketRiskReportResponseStressHistoricalDrawdown[] | yes |  |
| `stress.historicalDrawdown.category` | string | yes |  |
| `stress.historicalDrawdown.index` | string | no |  |
| `stress.historicalDrawdown.drawdownBps` | number | yes |  |
| `stress.historicalDrawdown.peakDay` | string | no |  |
| `stress.historicalDrawdown.troughDay` | string | no |  |
| `stress.historicalDrawdown.days` | number | yes |  |
| `stress.historicalDrawdown.pnlCents` | number | no |  |
| `concentration` | object | yes |  |
| `concentration.top10` | GetVaultMarketRiskReportResponseConcentrationTop10[] | yes |  |
| `concentration.top10.title` | string | yes |  |
| `concentration.top10.bookKey` | string | yes |  |
| `concentration.top10.valueCents` | number | yes |  |
| `concentration.top10.shareBps` | number | yes |  |
| `concentration.top10.units` | number | yes |  |
| `concentration.top10.shareOfVaultStockBps` | number | no |  |
| `concentration.top10.shareOfAdvBps` | number | no | Units held over the key's average daily volume, in bps (10,000 = a full day of volume). |
| `concentration.top10.daysToLiquidate` | number | no |  |
| `concentration.byShelf` | GetVaultMarketRiskReportResponseConcentrationByShelf[] | yes |  |
| `concentration.byShelf.site` | string | yes |  |
| `concentration.byShelf.valueCents` | number | yes |  |
| `concentration.byShelf.shareBps` | number | yes |  |
| `concentration.totalCents` | number | yes |  |
| `concentration.top10ShareBps` | number | yes |  |
| `concentration.byGrader` | GetVaultMarketRiskReportResponseConcentrationByGrader[] | yes |  |
| `concentration.byGrader.key` | string | yes |  |
| `concentration.byGrader.valueCents` | number | yes |  |
| `concentration.byGrader.shareBps` | number | yes |  |
| `concentration.byCategory` | GetVaultMarketRiskReportResponseConcentrationByGrader[] | yes |  |
| `concentration.byCategory.key` | string | yes |  |
| `concentration.byCategory.valueCents` | number | yes |  |
| `concentration.byCategory.shareBps` | number | yes |  |
| `concentration.hhi` | number | yes |  |
| `concentration.perKey` | GetVaultMarketRiskReportResponseConcentrationPerKey[] | yes |  |
| `concentration.perKey.bookKey` | string | yes |  |
| `concentration.perKey.valueCents` | number | yes |  |
| `concentration.perKey.shareBps` | number | yes |  |
| `concentration.perKey.units` | number | yes |  |
| `concentration.perKey.shareOfVaultStockBps` | number | no |  |
| `concentration.perKey.shareOfAdvBps` | number | no | Units held over the key's average daily volume, in bps (10,000 = a full day of volume). |
| `concentration.perKey.daysToLiquidate` | number | no |  |
| `counterparty` | object | yes |  |
| `counterparty.note` | string | yes |  |
| `counterparty.loans` |  | yes |  |
| `counterparty.byState` |  | yes |  |
| `counterparty.collateralCoverageBps` |  | no |  |
| `counterparty.insurance` |  | yes |  |
| `counterparty.lentValueCents` | number | no |  |
| `counterparty.collateralCents` | number | no |  |
| `partnerDcm` | object | yes |  |
| `partnerDcm.positions` | GetVaultMarketRiskReportResponsePartnerDcmPositions[] | yes |  |
| `partnerDcm.positions.symbol` | string | yes |  |
| `partnerDcm.positions.kind` | string | no |  |
| `partnerDcm.positions.indexSlug` | string | no |  |
| `partnerDcm.positions.categorySlug` | string | no |  |
| `partnerDcm.positions.side` | string | yes | One of: `short` \| `long`. |
| `partnerDcm.positions.contracts` | number | yes |  |
| `partnerDcm.positions.markPrice` | number | no |  |
| `partnerDcm.positions.signedNotionalCents` | number | no | Long +, short -, at the partner's mark; null for options or without a spec. |
| `partnerDcm.positions.marginCents` | number | no |  |
| `partnerDcm.positions.unrealizedPnlCents` | number | no |  |
| `partnerDcm.positions.liquidationPrice` | number | no |  |
| `partnerDcm.positions.toLiquidationBps` | number | no | How far the mark is from liquidation, in bps of the mark; null when the partner gives no price. |
| `partnerDcm.positions.scenarioPnlCents` | number | no | P&L if its index moved by the category scenario; null when not in the scenario. |
| `partnerDcm.byCategory` | GetVaultMarketRiskReportResponsePartnerDcmByCategory[] | yes |  |
| `partnerDcm.byCategory.categorySlug` | string | yes |  |
| `partnerDcm.byCategory.category` | string | yes |  |
| `partnerDcm.byCategory.vaultExposureCents` | number | yes |  |
| `partnerDcm.byCategory.partnerNotionalCents` | number | yes |  |
| `partnerDcm.byCategory.netCents` | number | yes |  |
| `partnerDcm.byCategory.offsetBps` | number | no | Share of the vault exposure the partner side offsets (opposite signs only). |
| `partnerDcm.byCategory.scenario` | object | yes | P&L of the category scenario: vault, partner and both together. |
| `partnerDcm.totals` | object | yes |  |
| `partnerDcm.totals.grossNotionalCents` | number | yes |  |
| `partnerDcm.totals.netNotionalCents` | number | yes |  |
| `partnerDcm.totals.marginCents` | number | yes |  |
| `partnerDcm.totals.unrealizedPnlCents` | number | yes |  |
| `partnerDcm.notInScenario` | GetVaultMarketRiskReportResponsePartnerDcmNotInScenario[] | yes |  |
| `partnerDcm.notInScenario.symbol` | string | yes |  |
| `partnerDcm.notInScenario.kind` | string | no |  |
| `partnerDcm.notInScenario.why` | string | yes |  |
| `partnerDcm.scenarioBps` | number | yes |  |
| `partnerDcm.note` | string | yes |  |
| `partnerDcm.dcm` | string | no |  |
| `partnerDcm.open` | boolean | yes |  |
| `partnerDcm.linked` | boolean | yes |  |
| `partnerDcm.accountRef` | string | no |  |
| `partnerDcm.readAt` | string | no |  |
| `partnerDcm.error` | string | no |  |

```json
{
  "account": {
    "accountId": "string",
    "kind": "individual",
    "label": "string",
    "subaccountId": "string",
    "entityId": "string"
  },
  "asOf": "string",
  "nav": {
    "administratorNav": {
      "cents": 0,
      "keysPriced": 0,
      "keys": 0,
      "label": "string"
    },
    "level2Cents": 0,
    "level3Cents": 0,
    "markNavCents": 0,
    "bidNavCents": 0,
    "liquidationNavCents": 0,
    "onLoanAtMarkCents": 0,
    "unmarkedUnits": 0,
    "units": 0
  },
  "var": {
    "label": "string",
    "method": "string",
    "days": 0,
    "coverageBps": 0,
    "oneDay": {
      "p95": {
        "cents": 0,
        "band": [
          0
        ],
        "n": 0,
        "label": "string",
        "notes": [
          "string"
        ]
      },
      "p99": {
        "cents": 0,
        "band": [
          0
        ],
        "n": 0,
        "label": "string",
        "notes": [
          "string"
        ]
      }
    },
    "tenDay": {
      "p95": {
        "cents": 0,
        "band": [
          0
        ],
        "n": 0,
        "label": "string",
        "notes": [
          "string"
        ]
      },
      "p99": {
        "cents": 0,
        "band": [
          0
        ],
        "n": 0,
        "label": "string",
        "notes": [
          "string"
        ]
      }
    },
    "proxied": [
      {
        "bookKey": "string",
        "title": "string",
        "ownDays": 0,
        "index": "string"
      }
    ],
    "uncovered": [
      {
        "bookKey": "string",
        "title": "string",
        "ownDays": 0
      }
    ],
    "proxyNote": "string"
  },
  "lvar": {
    "label": "string",
    "method": "string",
    "oneDay": {
      "p95": {
        "cents": 0,
        "band": [
          0
        ],
        "n": 0,
        "label": "string",
        "notes": [
          "string"
        ],
        "addOnCents": 0
      },
      "p99": {
        "cents": 0,
        "band": [
          0
        ],
        "n": 0,
        "label": "string",
        "notes": [
          "string"
        ],
        "addOnCents": 0
      }
    }
  },
  "stress": {
    "label": "string",
    "categoryDown30": {
      "byCategory": [
        {}
      ],
      "worst": "string",
      "marginCalls": [
        {}
      ]
    },
    "cbxDown50": {
      "cbxCollateralCents": 0,
      "afterCents": 0,
      "marginCalls": [
        {}
      ]
    },
    "booksThinTo25": {
      "liquidationNavCents": 0,
      "afterCents": 0
    },
    "historicalDrawdown": [
      {
        "category": "string",
        "index": "string",
        "drawdownBps": 0,
        "peakDay": "string",
        "troughDay": "string",
        "days": 0,
        "pnlCents": 0
      }
    ]
  },
  "concentration": {
    "top10": [
      {
        "title": "string",
        "bookKey": "string",
        "valueCents": 0,
        "shareBps": 0,
        "units": 0,
        "shareOfVaultStockBps": 0,
        "shareOfAdvBps": 0,
        "daysToLiquidate": 0
      }
    ],
    "byShelf": [
      {
        "site": "string",
        "valueCents": 0,
        "shareBps": 0
      }
    ],
    "totalCents": 0,
    "top10ShareBps": 0,
    "byGrader": [
      {
        "key": "string",
        "valueCents": 0,
        "shareBps": 0
      }
    ],
    "byCategory": [
      {
        "key": "string",
        "valueCents": 0,
        "shareBps": 0
      }
    ],
    "hhi": 0,
    "perKey": [
      {
        "bookKey": "string",
        "valueCents": 0,
        "shareBps": 0,
        "units": 0,
        "shareOfVaultStockBps": 0,
        "shareOfAdvBps": 0,
        "daysToLiquidate": 0
      }
    ]
  },
  "counterparty": {
    "note": "string",
    "loans": {},
    "byState": {},
    "collateralCoverageBps": {},
    "insurance": {},
    "lentValueCents": 0,
    "collateralCents": 0
  },
  "partnerDcm": {
    "positions": [
      {
        "symbol": "string",
        "kind": "string",
        "indexSlug": "string",
        "categorySlug": "string",
        "side": "short",
        "contracts": 0,
        "markPrice": 0,
        "signedNotionalCents": 0,
        "marginCents": 0,
        "unrealizedPnlCents": 0,
        "liquidationPrice": 0,
        "toLiquidationBps": 0,
        "scenarioPnlCents": 0
      }
    ],
    "byCategory": [
      {
        "categorySlug": "string",
        "category": "string",
        "vaultExposureCents": 0,
        "partnerNotionalCents": 0,
        "netCents": 0,
        "offsetBps": 0,
        "scenario": {}
      }
    ],
    "totals": {
      "grossNotionalCents": 0,
      "netNotionalCents": 0,
      "marginCents": 0,
      "unrealizedPnlCents": 0
    },
    "notInScenario": [
      {
        "symbol": "string",
        "kind": "string",
        "why": "string"
      }
    ],
    "scenarioBps": 0,
    "note": "string",
    "dcm": "string",
    "open": true,
    "linked": true,
    "accountRef": "string",
    "readAt": "string",
    "error": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/risk-report" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/risk-report', {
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
    "https://crossly.net/api/v1/vault-markets/risk-report",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/risk-report", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/risk-report');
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

uri = URI('https://crossly.net/api/v1/vault-markets/risk-report')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/risk-report"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketriskreport](https://crossly.net/docs/ref-getvaultmarketriskreport). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
