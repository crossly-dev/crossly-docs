<!-- Synced from https://crossly.net/docs/ref-getanalyticoffer.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Offers analytics: offers received and sent, accept rate, average offer vs ask, conversion to a sale, sales and net profit from offers and the discount given, with a series, a split by marketplace, by who answered (you, a workflow, a rule, a detected-event policy, the marketplace) and by discount band, and the band that earns the most per offer.

> Read this page on crossly.net: **[crossly.net/docs/ref-getanalyticoffer](https://crossly.net/docs/ref-getanalyticoffer)**, the always-current version.

## Offers analytics: offers received and sent, accept rate, average offer vs ask, conversion to a sale, sales and net profit from offers and the discount given, with a series, a split by marketplace, by who answered (you, a workflow, a rule, a detected-event policy, the marketplace) and by discount band, and the band that earns the most per offer.

**`GET https://crossly.net/api/v1/analytics/offers`** — Offers analytics: offers received and sent, accept rate, average offer vs ask, conversion to a sale, sales and net profit from offers and the discount given, with a series, a split by marketplace, by who answered (you, a workflow, a rule, a detected-event policy, the marketplace) and by discount band, and the band that earns the most per offer.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `range` | query | string | no | Reporting window. Default 30d. custom needs from and to. |
| `from` | query | string | no | YYYY-MM-DD, inclusive, in tz. Only with range=custom. |
| `to` | query | string | no | YYYY-MM-DD, inclusive, in tz. Only with range=custom. |
| `compare` | query | string | no | Comparison window for deltas: prev (same length just before), yoy, none, custom (cmpFrom/cmpTo). |
| `cmpFrom` | query | string | no | YYYY-MM-DD. Only with compare=custom. |
| `cmpTo` | query | string | no | YYYY-MM-DD. Only with compare=custom. |
| `labels` | query | string | no | Comma-separated inventory labels (any of them). |
| `platforms` | query | string | no | Comma-separated platform ids. |
| `category` | query | string | no | Canonical main-category key. |
| `brand` | query | string | no | Brand name. |
| `tz` | query | string | no | IANA time zone for day boundaries. Default UTC. An invalid name is a 400. |
| `platform` | query | string | no | Only this marketplace (a platform id, e.g. ebay, poshmark). |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.period` | object | yes | The resolved window (its granularity buckets `velocity`). |
| `data.period.from` | string | yes |  |
| `data.period.to` | string | yes |  |
| `data.period.tz` | string | yes |  |
| `data.period.granularity` | string | yes | One of: `day` \| `week` \| `month`. |
| `data.period.compare` | object | no |  |
| `data.platform` | string | no |  |
| `data.kpis` | object | yes |  |
| `data.kpis.offerAcceptRate` | object | yes |  |
| `data.kpis.avgOfferPctOfAsk` | object | yes |  |
| `data.kpis.offers` | object | yes |  |
| `data.kpis.offersSent` | object | yes |  |
| `data.kpis.offerConvertRate` | object | yes |  |
| `data.kpis.offerGrossSales` | object | yes |  |
| `data.kpis.offerNetProfit` | object | yes |  |
| `data.kpis.offerDiscountGiven` | object | yes |  |
| `data.totals` | object | yes |  |
| `data.totals.received` | number | yes |  |
| `data.totals.accepted` | number | yes |  |
| `data.totals.declined` | number | yes |  |
| `data.totals.countered` | number | yes |  |
| `data.totals.expired` | number | yes |  |
| `data.totals.open` | number | yes |  |
| `data.totals.decided` | number | yes | accepted + declined + countered + expired. |
| `data.totals.converted` | number | yes |  |
| `data.totals.acceptRate` | number | no |  |
| `data.totals.convertRate` | number | no |  |
| `data.totals.avgPctOfAsk` | number | no |  |
| `data.totals.grossCents` | number | yes |  |
| `data.totals.netProfitCents` | number | yes |  |
| `data.totals.discountGivenCents` | number | yes |  |
| `data.totals.sent` | number | yes |  |
| `data.series` | GetAnalyticOfferResponseDataSeries[] | yes |  |
| `data.series.date` | string | yes |  |
| `data.series.received` | number | yes |  |
| `data.series.sent` | number | yes |  |
| `data.series.accepted` | number | yes |  |
| `data.series.converted` | number | yes |  |
| `data.series.grossCents` | number | yes |  |
| `data.series.netProfitCents` | number | yes |  |
| `data.byPlatform` | GetAnalyticOfferResponseDataByPlatform[] | yes |  |
| `data.byPlatform.platform` | string | yes |  |
| `data.byPlatform.sent` | number | yes |  |
| `data.byPlatform.medianResponseMinutes` | number | no | Median minutes from received to the first answer, over offers that carry both. |
| `data.byPlatform.received` | number | yes |  |
| `data.byPlatform.accepted` | number | yes |  |
| `data.byPlatform.declined` | number | yes |  |
| `data.byPlatform.countered` | number | yes |  |
| `data.byPlatform.expired` | number | yes |  |
| `data.byPlatform.open` | number | yes |  |
| `data.byPlatform.decided` | number | yes | accepted + declined + countered + expired. |
| `data.byPlatform.converted` | number | yes |  |
| `data.byPlatform.acceptRate` | number | no |  |
| `data.byPlatform.convertRate` | number | no |  |
| `data.byPlatform.avgPctOfAsk` | number | no |  |
| `data.byPlatform.grossCents` | number | yes |  |
| `data.byPlatform.netProfitCents` | number | yes |  |
| `data.byPlatform.discountGivenCents` | number | yes |  |
| `data.bySource` | GetAnalyticOfferResponseDataBySource[] | yes |  |
| `data.bySource.key` | string | yes | `source`, or `workflow:<id>` / `rule:<id>` for one workflow or rule. |
| `data.bySource.source` | string | yes | One of: `marketplace` \| `expired` \| `rule` \| `manual` \| `workflow` \| `detected_event` \| `open`. |
| `data.bySource.workflowId` | string | no |  |
| `data.bySource.label` | string | no | The workflow's name when it still exists; else null (the UI says "A deleted workflow"). |
| `data.bySource.sent` | number | yes |  |
| `data.bySource.received` | number | yes |  |
| `data.bySource.accepted` | number | yes |  |
| `data.bySource.declined` | number | yes |  |
| `data.bySource.countered` | number | yes |  |
| `data.bySource.expired` | number | yes |  |
| `data.bySource.open` | number | yes |  |
| `data.bySource.decided` | number | yes | accepted + declined + countered + expired. |
| `data.bySource.converted` | number | yes |  |
| `data.bySource.acceptRate` | number | no |  |
| `data.bySource.convertRate` | number | no |  |
| `data.bySource.avgPctOfAsk` | number | no |  |
| `data.bySource.grossCents` | number | yes |  |
| `data.bySource.netProfitCents` | number | yes |  |
| `data.bySource.discountGivenCents` | number | yes |  |
| `data.discountBands` | GetAnalyticOfferResponseDataDiscountBands[] | yes |  |
| `data.discountBands.band` | string | yes | One of: `0-5%` \| `5-10%` \| `10-15%` \| `15-20%` \| `20-30%` \| `30%+`. |
| `data.discountBands.netPerOfferCents` | number | no | Net profit per offer received in the band. |
| `data.discountBands.received` | number | yes |  |
| `data.discountBands.accepted` | number | yes |  |
| `data.discountBands.declined` | number | yes |  |
| `data.discountBands.countered` | number | yes |  |
| `data.discountBands.expired` | number | yes |  |
| `data.discountBands.open` | number | yes |  |
| `data.discountBands.decided` | number | yes | accepted + declined + countered + expired. |
| `data.discountBands.converted` | number | yes |  |
| `data.discountBands.acceptRate` | number | no |  |
| `data.discountBands.convertRate` | number | no |  |
| `data.discountBands.avgPctOfAsk` | number | no |  |
| `data.discountBands.grossCents` | number | yes |  |
| `data.discountBands.netProfitCents` | number | yes |  |
| `data.discountBands.discountGivenCents` | number | yes |  |
| `data.bestBand` | string | no | The band with the most net profit per offer among bands with at least OFFER_BAND_MIN_DECIDED decided offers. One of: `0-5%` \| `5-10%` \| `10-15%` \| `15-20%` \| `20-30%` \| `30%+`. |

```json
{
  "data": {
    "period": {
      "from": "string",
      "to": "string",
      "tz": "string",
      "granularity": "day",
      "compare": {
        "from": "string",
        "to": "string"
      }
    },
    "platform": "string",
    "kpis": {
      "offerAcceptRate": {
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
      "avgOfferPctOfAsk": {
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
      "offers": {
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
      "offersSent": {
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
      "offerConvertRate": {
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
      "offerGrossSales": {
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
      "offerNetProfit": {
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
      "offerDiscountGiven": {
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
    "totals": {
      "received": 0,
      "accepted": 0,
      "declined": 0,
      "countered": 0,
      "expired": 0,
      "open": 0,
      "decided": 0,
      "converted": 0,
      "acceptRate": 0,
      "convertRate": 0,
      "avgPctOfAsk": 0,
      "grossCents": 0,
      "netProfitCents": 0,
      "discountGivenCents": 0,
      "sent": 0
    },
    "series": [
      {
        "date": "string",
        "received": 0,
        "sent": 0,
        "accepted": 0,
        "converted": 0,
        "grossCents": 0,
        "netProfitCents": 0
      }
    ],
    "byPlatform": [
      {
        "platform": "string",
        "sent": 0,
        "medianResponseMinutes": 0,
        "received": 0,
        "accepted": 0,
        "declined": 0,
        "countered": 0,
        "expired": 0,
        "open": 0,
        "decided": 0,
        "converted": 0,
        "acceptRate": 0,
        "convertRate": 0,
        "avgPctOfAsk": 0,
        "grossCents": 0,
        "netProfitCents": 0,
        "discountGivenCents": 0
      }
    ],
    "bySource": [
      {
        "key": "string",
        "source": "marketplace",
        "workflowId": "string",
        "label": "string",
        "sent": 0,
        "received": 0,
        "accepted": 0,
        "declined": 0,
        "countered": 0,
        "expired": 0,
        "open": 0,
        "decided": 0,
        "converted": 0,
        "acceptRate": 0,
        "convertRate": 0,
        "avgPctOfAsk": 0,
        "grossCents": 0,
        "netProfitCents": 0,
        "discountGivenCents": 0
      }
    ],
    "discountBands": [
      {
        "band": "0-5%",
        "netPerOfferCents": 0,
        "received": 0,
        "accepted": 0,
        "declined": 0,
        "countered": 0,
        "expired": 0,
        "open": 0,
        "decided": 0,
        "converted": 0,
        "acceptRate": 0,
        "convertRate": 0,
        "avgPctOfAsk": 0,
        "grossCents": 0,
        "netProfitCents": 0,
        "discountGivenCents": 0
      }
    ],
    "bestBand": "0-5%"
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
curl -X GET "https://crossly.net/api/v1/analytics/offers" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/offers', {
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
    "https://crossly.net/api/v1/analytics/offers",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/offers", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/offers');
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

uri = URI('https://crossly.net/api/v1/analytics/offers')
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/offers"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getanalyticoffer](https://crossly.net/docs/ref-getanalyticoffer). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
