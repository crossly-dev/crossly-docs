<!-- Synced from https://crossly.net/docs/ref-getbooknexus.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Sales-tax economic nexus for your direct channels (Crossly storefront, wholesale, POS, live, your own web stores): taxable sales and transactions per ship-to state over the trailing 12 months and the calendar year to date, against the state threshold (as of 2026), with progress and status (below, approaching at 80%, over). Marketplace-facilitated sales, exempt (resale certificate) sales and sales outside the US are reported beside the totals, not in them. Money in cents. Not tax advice.

> Read this page on crossly.net: **[crossly.net/docs/ref-getbooknexus](https://crossly.net/docs/ref-getbooknexus)**, the always-current version.

## Sales-tax economic nexus for your direct channels (Crossly storefront, wholesale, POS, live, your own web stores): taxable sales and transactions per ship-to state over the trailing 12 months and the calendar year to date, against the state threshold (as of 2026), with progress and status (below, approaching at 80%, over). Marketplace-facilitated sales, exempt (resale certificate) sales and sales outside the US are reported beside the totals, not in them. Money in cents. Not tax advice.

**`GET https://crossly.net/api/v1/books/nexus`** — Sales-tax economic nexus for your direct channels (Crossly storefront, wholesale, POS, live, your own web stores): taxable sales and transactions per ship-to state over the trailing 12 months and the calendar year to date, against the state threshold (as of 2026), with progress and status (below, approaching at 80%, over). Marketplace-facilitated sales, exempt (resale certificate) sales and sales outside the US are reported beside the totals, not in them. Money in cents. Not tax advice.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.asOf` | string | yes | Today in the books time zone. |
| `data.thresholdsAsOf` | string | yes |  |
| `data.approachingRatio` | number | yes |  |
| `data.homeState` | string | no |  |
| `data.windows` | object | yes |  |
| `data.windows.trailing12` | object | yes |  |
| `data.windows.calendarYear` | object | yes |  |
| `data.states` | GetBookNexusResponseDataStates[] | yes | Every state with a direct sale in the trailing 12 months, closest to (or furthest past) its threshold first. |
| `data.states.state` | string | yes |  |
| `data.states.name` | string | yes |  |
| `data.states.threshold` | object | no | Null where there is no general sales tax (DE, MT, NH, OR). |
| `data.states.homeState` | boolean | yes | The seller's own state (tax profile): usually registered already. |
| `data.states.trailing12` | object | yes |  |
| `data.states.calendarYear` | object | yes |  |
| `data.states.status` | string | yes | The worse of the two windows. One of: `below` \| `approaching` \| `over`. |
| `data.states.progress` | number | yes |  |
| `data.states.byChannel` | object | yes | Trailing 12 months, taxable, per channel (cents). |
| `data.states.exemptSalesCents` | number | yes | Trailing 12 months: sales to buyers with a resale (or other) exemption, left out of the totals above. |
| `data.states.exemptTransactions` | number | yes |  |
| `data.unknownState` | object | yes | Trailing 12 months: direct sales with no US state on file (pickup without a store state, a blank address). |
| `data.unknownState.salesCents` | number | yes |  |
| `data.unknownState.transactions` | number | yes |  |
| `data.outsideUs` | object | yes | Trailing 12 months: direct sales with no US state on file (pickup without a store state, a blank address). |
| `data.outsideUs.salesCents` | number | yes |  |
| `data.outsideUs.transactions` | number | yes |  |
| `data.facilitated` | object | yes | Trailing 12 months: direct sales with no US state on file (pickup without a store state, a blank address). |
| `data.facilitated.salesCents` | number | yes |  |
| `data.facilitated.transactions` | number | yes |  |
| `data.insights` | GetAnalyticMarketplaceResponseDataInsights[] | yes |  |
| `data.insights.id` | string | yes |  |
| `data.insights.severity` | string | yes | One of: `warn` \| `info` \| `opportunity`. |
| `data.insights.title` | string | yes |  |
| `data.insights.body` | string | yes |  |
| `data.insights.metricId` | string | no | One of: `orders` \| `netSales` \| `netProfit` \| `unitsSold` \| `asp` \| `marginRate` \| `sellThroughRate` \| `medianDaysToSell` \| `activeListings` \| `takeRate` \| `favoriteRate` \| `viewToOfferRate` \| `shippingSubsidy` \| `cancelRate` \| `returnRate` \| `offerAcceptRate` \| `avgOfferPctOfAsk` \| `viewsPerListingDay` \| `grossSales` \| `refunds` \| `fees` \| `shippingCost` \| `shippingCharged` \| `cogs` \| `roi` \| `listedCount` \| `p75DaysToSell` \| `offers` \| `offersSent` \| `offerConvertRate` \| `offerGrossSales` \| `offerNetProfit` \| `offerDiscountGiven` \| `views` \| `favorites` \| `crosspostCoverage` \| `staleShare` \| `costCoverage`. |
| `data.insights.action` | object | no |  |
| `data.insights.subject` | object | no | What the rule fired about, for the "Fix it" that turns it into an automation (analytics/insight-actions.ts): the marketplace (fees.platform-high, channel.uncovered, offers.leaving-money), the category (channel.uncovered) and the listing age it counted from (stock.stale); the window a listing should go live in (timing.best-window); the listing and the price a markdown aims at (item.markdown-suggested); the listing, its age and the relist-rewarding marketplace it is live on (item.low-probability). Absent when the rule names none. |

```json
{
  "data": {
    "asOf": "string",
    "thresholdsAsOf": "string",
    "approachingRatio": 0,
    "homeState": "string",
    "windows": {
      "trailing12": {
        "from": "string",
        "to": "string"
      },
      "calendarYear": {
        "from": "string",
        "to": "string"
      }
    },
    "states": [
      {
        "state": "string",
        "name": "string",
        "threshold": {
          "salesCents": 0,
          "transactions": 0,
          "requireBoth": true,
          "localOnly": true
        },
        "homeState": true,
        "trailing12": {
          "salesCents": 0,
          "transactions": 0,
          "progress": 0,
          "status": "below"
        },
        "calendarYear": {
          "salesCents": 0,
          "transactions": 0,
          "progress": 0,
          "status": "below"
        },
        "status": "below",
        "progress": 0,
        "byChannel": {
          "storefront": 0,
          "live": 0,
          "wholesale": 0,
          "pos": 0
        },
        "exemptSalesCents": 0,
        "exemptTransactions": 0
      }
    ],
    "unknownState": {
      "salesCents": 0,
      "transactions": 0
    },
    "outsideUs": {
      "salesCents": 0,
      "transactions": 0
    },
    "facilitated": {
      "salesCents": 0,
      "transactions": 0
    },
    "insights": [
      {
        "id": "string",
        "severity": "warn",
        "title": "string",
        "body": "string",
        "metricId": "orders",
        "action": {
          "label": "string",
          "href": "string"
        },
        "subject": {
          "platform": "string",
          "category": "string",
          "ageDays": 0,
          "listingId": "string",
          "title": "string",
          "weekday": 0,
          "hour": 0,
          "priceCents": 0,
          "pctOff": 0
        }
      }
    ]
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
curl -X GET "https://crossly.net/api/v1/books/nexus" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/books/nexus', {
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
    "https://crossly.net/api/v1/books/nexus",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/books/nexus", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/books/nexus');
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

uri = URI('https://crossly.net/api/v1/books/nexus')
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
    .uri(URI.create("https://crossly.net/api/v1/books/nexus"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getbooknexus](https://crossly.net/docs/ref-getbooknexus). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
