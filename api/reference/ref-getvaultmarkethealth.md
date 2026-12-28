<!-- Synced from https://crossly.net/docs/ref-getvaultmarkethealth.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Portfolio health of your vault holdings at Crossly marks: concentration by single item, category, grade and grader (shares, HHI on 0 to 10000, its band and effective number of holdings), value by liquidity tier, the stress grid (each category and everything down 10, 20 and 30 percent), value by mark quality, plain observations, and the held items a what-if can run on. Information only, not advice.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarkethealth](https://crossly.net/docs/ref-getvaultmarkethealth)**, the always-current version.

## Portfolio health of your vault holdings at Crossly marks: concentration by single item, category, grade and grader (shares, HHI on 0 to 10000, its band and effective number of holdings), value by liquidity tier, the stress grid (each category and everything down 10, 20 and 30 percent), value by mark quality, plain observations, and the held items a what-if can run on. Information only, not advice.

**`GET https://crossly.net/api/v1/vault-markets/health`** — Portfolio health of your vault holdings at Crossly marks: concentration by single item, category, grade and grader (shares, HHI on 0 to 10000, its band and effective number of holdings), value by liquidity tier, the stress grid (each category and everything down 10, 20 and 30 percent), value by mark quality, plain observations, and the held items a what-if can run on. Information only, not advice.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `asOf` | string | yes |  |
| `disclosure` | string | yes |  |
| `totals` | object | yes |  |
| `totals.valueCents` | number | yes |  |
| `totals.items` | number | yes |  |
| `totals.units` | number | yes |  |
| `totals.unitsOnLoan` | number | yes |  |
| `totals.unmarkedUnits` | number | yes |  |
| `totals.unlistedUnits` | number | yes | Units in the vault that are not on any market (no catalogue variant): not valued here. |
| `concentration` | object | yes |  |
| `concentration.totalCents` | number | yes |  |
| `concentration.singleItem` | object | yes |  |
| `concentration.singleItem.hhi` | number | yes |  |
| `concentration.singleItem.band` | string | yes | One of: `moderate` \| `spread` \| `empty` \| `concentrated`. |
| `concentration.singleItem.bandText` | string | yes |  |
| `concentration.singleItem.effectiveCount` | number | no |  |
| `concentration.singleItem.largestShareBps` | number | yes |  |
| `concentration.singleItem.top` | object[] | yes |  |
| `concentration.byCategory` | object | yes |  |
| `concentration.byCategory.groups` | object[] | yes |  |
| `concentration.byCategory.hhi` | number | yes |  |
| `concentration.byCategory.band` | string | yes | One of: `moderate` \| `spread` \| `empty` \| `concentrated`. |
| `concentration.byCategory.effectiveCount` | number | no |  |
| `concentration.byCategory.largestShareBps` | number | yes |  |
| `concentration.byGrade` | object | yes |  |
| `concentration.byGrade.groups` | object[] | yes |  |
| `concentration.byGrade.hhi` | number | yes |  |
| `concentration.byGrade.band` | string | yes | One of: `moderate` \| `spread` \| `empty` \| `concentrated`. |
| `concentration.byGrade.effectiveCount` | number | no |  |
| `concentration.byGrade.largestShareBps` | number | yes |  |
| `concentration.byGrader` | object | yes |  |
| `concentration.byGrader.groups` | object[] | yes |  |
| `concentration.byGrader.hhi` | number | yes |  |
| `concentration.byGrader.band` | string | yes | One of: `moderate` \| `spread` \| `empty` \| `concentrated`. |
| `concentration.byGrader.effectiveCount` | number | no |  |
| `concentration.byGrader.largestShareBps` | number | yes |  |
| `liquidity` | object | yes |  |
| `liquidity.totalCents` | number | yes |  |
| `liquidity.tiers` | GetVaultMarketHealthResponseLiquidityTiers[] | yes |  |
| `liquidity.tiers.tier` | string | yes | One of: `C` \| `A` \| `B` \| `D` \| `unclassified`. |
| `liquidity.tiers.label` | string | yes |  |
| `liquidity.tiers.explainer` | string | yes |  |
| `liquidity.tiers.items` | number | yes |  |
| `liquidity.tiers.units` | number | yes |  |
| `liquidity.tiers.valueCents` | number | yes |  |
| `liquidity.tiers.shareBps` | number | yes |  |
| `liquidity.continuousShareBps` | number | yes |  |
| `liquidity.auctionShareBps` | number | yes |  |
| `liquidity.listingsOnlyShareBps` | number | yes |  |
| `stress` | object | yes |  |
| `stress.label` | string | yes |  |
| `stress.shocksBps` | number[] | yes |  |
| `stress.totalCents` | number | yes |  |
| `stress.rows` | GetVaultMarketHealthResponseStressRows[] | yes |  |
| `stress.rows.category` | string | yes |  |
| `stress.rows.exposureCents` | number | yes |  |
| `stress.rows.shareBps` | number | yes |  |
| `stress.rows.cells` | object[] | yes |  |
| `stress.everything` | object | yes |  |
| `stress.everything.exposureCents` | number | yes |  |
| `stress.everything.cells` | object[] | yes |  |
| `marks` | object | yes |  |
| `marks.totalCents` | number | yes |  |
| `marks.parts` | GetVaultMarketHealthResponseMarksParts[] | yes |  |
| `marks.parts.items` | number | yes |  |
| `marks.parts.units` | number | yes |  |
| `marks.parts.valueCents` | number | yes |  |
| `marks.parts.shareBps` | number | yes |  |
| `marks.parts.label` | string | yes |  |
| `marks.parts.text` | string | yes |  |
| `marks.parts.quality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `marks.reliableShareBps` | number | yes |  |
| `marks.unmarkedUnits` | number | yes |  |
| `notes` | string[] | yes |  |
| `items` | GetVaultMarketHealthResponseItems[] | yes | The items a what-if can be run on, largest first. |
| `items.bookKey` | string | yes |  |
| `items.title` | string | yes |  |
| `items.imageUrl` | string | no |  |
| `items.category` | string | yes |  |
| `items.grade` | string | yes |  |
| `items.units` | number | yes |  |
| `items.markCents` | number | no |  |
| `items.quality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `items.tier` | string | yes | One of: `C` \| `A` \| `B` \| `D` \| `unclassified`. |
| `items.valueCents` | number | yes |  |
| `hedges` | object | yes |  |
| `hedges.protectivePuts` | GetVaultMarketHealthResponseHedgesProtectivePuts[] | yes |  |
| `hedges.protectivePuts.kind` | string | yes | One of: `protective_put` \| `covered_call`. |
| `hedges.protectivePuts.bookKey` | string | yes |  |
| `hedges.protectivePuts.symbol` | string | yes |  |
| `hedges.protectivePuts.qtyMilli` | number | yes |  |
| `hedges.protectivePuts.strikeCents` | number | yes |  |
| `hedges.protectivePuts.expiryDay` | string | yes |  |
| `hedges.coveredCalls` | GetVaultMarketHealthResponseHedgesProtectivePuts[] | yes |  |
| `hedges.coveredCalls.kind` | string | yes | One of: `protective_put` \| `covered_call`. |
| `hedges.coveredCalls.bookKey` | string | yes |  |
| `hedges.coveredCalls.symbol` | string | yes |  |
| `hedges.coveredCalls.qtyMilli` | number | yes |  |
| `hedges.coveredCalls.strikeCents` | number | yes |  |
| `hedges.coveredCalls.expiryDay` | string | yes |  |
| `hedges.byKey` | GetVaultMarketHealthResponseHedgesByKey[] | yes |  |
| `hedges.byKey.bookKey` | string | yes |  |
| `hedges.byKey.flooredUnits` | number | yes |  |
| `hedges.byKey.floorCents` | number | no |  |
| `hedges.byKey.cappedUnits` | number | yes |  |
| `hedges.byKey.capCents` | number | no |  |
| `hedges.note` | string | yes |  |

```json
{
  "asOf": "string",
  "disclosure": "string",
  "totals": {
    "valueCents": 0,
    "items": 0,
    "units": 0,
    "unitsOnLoan": 0,
    "unmarkedUnits": 0,
    "unlistedUnits": 0
  },
  "concentration": {
    "totalCents": 0,
    "singleItem": {
      "hhi": 0,
      "band": "moderate",
      "bandText": "string",
      "effectiveCount": 0,
      "largestShareBps": 0,
      "top": [
        {}
      ]
    },
    "byCategory": {
      "groups": [
        {}
      ],
      "hhi": 0,
      "band": "moderate",
      "effectiveCount": 0,
      "largestShareBps": 0
    },
    "byGrade": {
      "groups": [
        {}
      ],
      "hhi": 0,
      "band": "moderate",
      "effectiveCount": 0,
      "largestShareBps": 0
    },
    "byGrader": {
      "groups": [
        {}
      ],
      "hhi": 0,
      "band": "moderate",
      "effectiveCount": 0,
      "largestShareBps": 0
    }
  },
  "liquidity": {
    "totalCents": 0,
    "tiers": [
      {
        "tier": "C",
        "label": "string",
        "explainer": "string",
        "items": 0,
        "units": 0,
        "valueCents": 0,
        "shareBps": 0
      }
    ],
    "continuousShareBps": 0,
    "auctionShareBps": 0,
    "listingsOnlyShareBps": 0
  },
  "stress": {
    "label": "string",
    "shocksBps": [
      0
    ],
    "totalCents": 0,
    "rows": [
      {
        "category": "string",
        "exposureCents": 0,
        "shareBps": 0,
        "cells": [
          {}
        ]
      }
    ],
    "everything": {
      "exposureCents": 0,
      "cells": [
        {}
      ]
    }
  },
  "marks": {
    "totalCents": 0,
    "parts": [
      {
        "items": 0,
        "units": 0,
        "valueCents": 0,
        "shareBps": 0,
        "label": "string",
        "text": "string",
        "quality": "none"
      }
    ],
    "reliableShareBps": 0,
    "unmarkedUnits": 0
  },
  "notes": [
    "string"
  ],
  "items": [
    {
      "bookKey": "string",
      "title": "string",
      "imageUrl": "string",
      "category": "string",
      "grade": "string",
      "units": 0,
      "markCents": 0,
      "quality": "none",
      "tier": "C",
      "valueCents": 0
    }
  ],
  "hedges": {
    "protectivePuts": [
      {
        "kind": "protective_put",
        "bookKey": "string",
        "symbol": "string",
        "qtyMilli": 0,
        "strikeCents": 0,
        "expiryDay": "string"
      }
    ],
    "coveredCalls": [
      {
        "kind": "protective_put",
        "bookKey": "string",
        "symbol": "string",
        "qtyMilli": 0,
        "strikeCents": 0,
        "expiryDay": "string"
      }
    ],
    "byKey": [
      {
        "bookKey": "string",
        "flooredUnits": 0,
        "floorCents": 0,
        "cappedUnits": 0,
        "capCents": 0
      }
    ],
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
curl -X GET "https://crossly.net/api/v1/vault-markets/health" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/health', {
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
    "https://crossly.net/api/v1/vault-markets/health",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/health", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/health');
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

uri = URI('https://crossly.net/api/v1/vault-markets/health')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/health"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarkethealth](https://crossly.net/docs/ref-getvaultmarkethealth). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
