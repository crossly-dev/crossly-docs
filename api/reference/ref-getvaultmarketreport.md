<!-- Synced from https://crossly.net/docs/ref-getvaultmarketreport.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The quarterly Crossly Vault Report (`quarter` like 2026-q3; default the latest): index levels, top movers, most-lent markets, grade premiums. Book data only.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketreport](https://crossly.net/docs/ref-getvaultmarketreport)**, the always-current version.

## The quarterly Crossly Vault Report (`quarter` like 2026-q3; default the latest): index levels, top movers, most-lent markets, grade premiums. Book data only.

**`GET https://crossly.net/api/v1/vault-markets/report`** — The quarterly Crossly Vault Report (`quarter` like 2026-q3; default the latest): index levels, top movers, most-lent markets, grade premiums. Book data only.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `quarter` | string | yes |  |
| `label` | string | yes |  |
| `range` | object | yes |  |
| `range.start` | string | yes |  |
| `range.end` | string | yes |  |
| `inProgress` | boolean | yes |  |
| `generatedAt` | string | yes |  |
| `totals` | object | yes |  |
| `totals.tradedMarkets` | number | yes |  |
| `totals.reliableMarkets` | number | yes |  |
| `totals.trades` | number | yes |  |
| `totals.loansOpened` | number | yes |  |
| `indexes` | GetVaultMarketReportResponseIndexes[] | yes |  |
| `indexes.slug` | string | yes |  |
| `indexes.name` | string | yes |  |
| `indexes.kind` | string | yes |  |
| `indexes.startLevel` | number | no |  |
| `indexes.endLevel` | number | yes |  |
| `indexes.endDay` | string | no |  |
| `indexes.constituents` | number | yes |  |
| `indexes.changeBps` | number | no |  |
| `risers` | GetVaultMarketReportResponseRisers[] | yes |  |
| `risers.bookKey` | string | yes |  |
| `risers.fromCents` | number | no |  |
| `risers.toCents` | number | no |  |
| `risers.trades` | number | yes |  |
| `risers.quality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `risers.moveBps` | number | yes |  |
| `risers.name` | string | no |  |
| `risers.label` | string | no |  |
| `risers.imageUrl` | string | no |  |
| `fallers` | GetVaultMarketReportResponseRisers[] | yes |  |
| `fallers.bookKey` | string | yes |  |
| `fallers.fromCents` | number | no |  |
| `fallers.toCents` | number | no |  |
| `fallers.trades` | number | yes |  |
| `fallers.quality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `fallers.moveBps` | number | yes |  |
| `fallers.name` | string | no |  |
| `fallers.label` | string | no |  |
| `fallers.imageUrl` | string | no |  |
| `mostLent` | GetVaultMarketReportResponseMostLent[] | yes |  |
| `mostLent.bookKey` | string | yes |  |
| `mostLent.loans` | number | yes |  |
| `mostLent.name` | string | no |  |
| `mostLent.label` | string | no |  |
| `mostLent.imageUrl` | string | no |  |
| `gradePremiums` | GetVaultMarketReportResponseGradePremiums[] | yes |  |
| `gradePremiums.bookKey` | string | yes |  |
| `gradePremiums.rawBookKey` | string | yes |  |
| `gradePremiums.gradeKey` | string | yes |  |
| `gradePremiums.gradedCents` | number | yes |  |
| `gradePremiums.rawCents` | number | yes |  |
| `gradePremiums.premiumBps` | number | yes |  |
| `gradePremiums.trades` | number | yes |  |
| `gradePremiums.name` | string | no |  |
| `gradePremiums.label` | string | no |  |
| `gradePremiums.imageUrl` | string | no |  |
| `method` | string[] | yes |  |
| `printable` | object | yes |  |
| `printable.title` | string | yes |  |
| `printable.meta` | string[] | yes | Small grey lines under the title (order id, date, seller…). |
| `printable.sections` | GetVaultMarketOrderHandlingResponseSections[] | yes | Labelled blocks: "Shipped to" + its lines. |
| `printable.sections.heading` | string | yes |  |
| `printable.sections.lines` | string[] | yes |  |
| `printable.notes` | string[] | yes | Closing paragraphs, small and grey. |
| `printable.paper` | string | yes | One of: `letter` \| `a4`. |
| `printable.table` | object | no |  |
| `printable.table.columns` | string[] | yes |  |
| `printable.table.rows` | string[][] | yes |  |
| `printable.table.alignRight` | number[] | yes | Index of columns to right-align (amounts). |
| `printable.table.boldRows` | number[] | yes | Rows (by index) to set in bold — totals. |
| `printable.qr` | object | no | A QR code at the end (a verify link). The link itself should also be printed in a line, for anyone without a camera. |
| `printable.qr.url` | string | yes |  |
| `printable.qr.caption` | string | yes |  |
| `quarters` | string[] | yes |  |

```json
{
  "quarter": "string",
  "label": "string",
  "range": {
    "start": "string",
    "end": "string"
  },
  "inProgress": true,
  "generatedAt": "string",
  "totals": {
    "tradedMarkets": 0,
    "reliableMarkets": 0,
    "trades": 0,
    "loansOpened": 0
  },
  "indexes": [
    {
      "slug": "string",
      "name": "string",
      "kind": "string",
      "startLevel": 0,
      "endLevel": 0,
      "endDay": "string",
      "constituents": 0,
      "changeBps": 0
    }
  ],
  "risers": [
    {
      "bookKey": "string",
      "fromCents": 0,
      "toCents": 0,
      "trades": 0,
      "quality": "none",
      "moveBps": 0,
      "name": "string",
      "label": "string",
      "imageUrl": "string"
    }
  ],
  "fallers": [
    {
      "bookKey": "string",
      "fromCents": 0,
      "toCents": 0,
      "trades": 0,
      "quality": "none",
      "moveBps": 0,
      "name": "string",
      "label": "string",
      "imageUrl": "string"
    }
  ],
  "mostLent": [
    {
      "bookKey": "string",
      "loans": 0,
      "name": "string",
      "label": "string",
      "imageUrl": "string"
    }
  ],
  "gradePremiums": [
    {
      "bookKey": "string",
      "rawBookKey": "string",
      "gradeKey": "string",
      "gradedCents": 0,
      "rawCents": 0,
      "premiumBps": 0,
      "trades": 0,
      "name": "string",
      "label": "string",
      "imageUrl": "string"
    }
  ],
  "method": [
    "string"
  ],
  "printable": {
    "title": "string",
    "meta": [
      "string"
    ],
    "sections": [
      {
        "heading": "string",
        "lines": [
          "string"
        ]
      }
    ],
    "notes": [
      "string"
    ],
    "paper": "letter",
    "table": {
      "columns": [
        "string"
      ],
      "rows": [
        [
          "string"
        ]
      ],
      "alignRight": [
        0
      ],
      "boldRows": [
        0
      ]
    },
    "qr": {
      "url": "string",
      "caption": "string"
    }
  },
  "quarters": [
    "string"
  ]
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
curl -X GET "https://crossly.net/api/v1/vault-markets/report" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/report', {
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
    "https://crossly.net/api/v1/vault-markets/report",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/report", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/report');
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

uri = URI('https://crossly.net/api/v1/vault-markets/report')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/report"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketreport](https://crossly.net/docs/ref-getvaultmarketreport). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
