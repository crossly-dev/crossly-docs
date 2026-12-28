<!-- Synced from https://crossly.net/docs/ref-getanalyticprogram.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One program's report over a date range (default the last 30 days, at most 366): KPIs, a daily trend and a breakdown table. Money in integer cents.

> Read this page on crossly.net: **[crossly.net/docs/ref-getanalyticprogram](https://crossly.net/docs/ref-getanalyticprogram)**, the always-current version.

## One program's report over a date range (default the last 30 days, at most 366): KPIs, a daily trend and a breakdown table. Money in integer cents.

**`GET https://crossly.net/api/v1/analytics/programs/{program}`** — One program's report over a date range (default the last 30 days, at most 366): KPIs, a daily trend and a breakdown table. Money in integer cents.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `from` | query | string | no | First UTC day (YYYY-MM-DD), inclusive. |
| `to` | query | string | no | Last UTC day (YYYY-MM-DD), inclusive. Default today. |
| `by` | query | string | no | Breakdown dimension, when the program offers one (worlds: showroom, property, event). |
| `program` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.program` | string | yes | One of: `vault` \| `rentals` \| `live` \| `worlds` \| `marketing` \| `ads` \| `wholesale` \| `events` \| `funding` \| `branding` \| `team` \| `discounts` \| `drops` \| `market` \| `referrals` \| `developer-apps`. |
| `data.label` | string | yes |  |
| `data.range` | object | yes |  |
| `data.range.from` | string | yes |  |
| `data.range.to` | string | yes |  |
| `data.kpis` | GetAnalyticProgramResponseDataKpis[] | yes |  |
| `data.kpis.id` | string | yes |  |
| `data.kpis.label` | string | yes |  |
| `data.kpis.value` | number | no | null = not known (never 0 standing in for "no data"). |
| `data.kpis.unit` | string | yes | One of: `days` \| `count` \| `rate` \| `cents` \| `ratio`. |
| `data.kpis.note` | string | no | One short line under the number. |
| `data.trend` | object | yes |  |
| `data.trend.unit` | string | yes | One unit per chart: two measures of different scale are two charts, so a trend carries one. One of: `days` \| `count` \| `rate` \| `cents` \| `ratio`. |
| `data.trend.series` | GetAnalyticProgramResponseDataTrendSeries[] | yes |  |
| `data.trend.points` | GetAnalyticProgramResponseDataTrendPoints[] | yes | One point per UTC day in the range, zero-filled where zero is the truth. |
| `data.breakdown` | object | yes |  |
| `data.breakdown.title` | string | yes |  |
| `data.breakdown.columns` | GetAnalyticProgramResponseDataBreakdownColumns[] | yes |  |
| `data.breakdown.rows` | object[] | yes |  |
| `data.breakdown.rowLinks` | string[] | no | Optional, one per row: the web page the row's first cell links to (Live: each show's recap). |
| `data.moreBreakdowns` | GetAnalyticProgramResponseDataMoreBreakdowns[] | no | Further tables after the main one (Wholesale: aging, top catalogs, top items). Absent = none. |
| `data.moreBreakdowns.title` | string | yes |  |
| `data.moreBreakdowns.columns` | object[] | yes |  |
| `data.moreBreakdowns.rows` | object[] | yes |  |
| `data.moreBreakdowns.rowLinks` | string[] | no | Optional, one per row: the web page the row's first cell links to (Live: each show's recap). |
| `data.notes` | string[] | yes | Caveats a reader needs (a point-in-time figure, a window the source caps). |
| `data.dimension` | object | no |  |
| `data.dimension.param` | string | yes |  |
| `data.dimension.current` | string | yes |  |
| `data.dimension.options` | GetAnalyticProgramResponseDataDimensionOptions[] | yes |  |

```json
{
  "data": {
    "program": "vault",
    "label": "string",
    "range": {
      "from": "string",
      "to": "string"
    },
    "kpis": [
      {
        "id": "string",
        "label": "string",
        "value": 0,
        "unit": "days",
        "note": "string"
      }
    ],
    "trend": {
      "unit": "days",
      "series": [
        {
          "key": "string",
          "label": "string"
        }
      ],
      "points": [
        {
          "day": "string",
          "values": {}
        }
      ]
    },
    "breakdown": {
      "title": "string",
      "columns": [
        {
          "key": "string",
          "label": "string",
          "kind": "date"
        }
      ],
      "rows": [
        {}
      ],
      "rowLinks": [
        "string"
      ]
    },
    "moreBreakdowns": [
      {
        "title": "string",
        "columns": [
          {}
        ],
        "rows": [
          {}
        ],
        "rowLinks": [
          "string"
        ]
      }
    ],
    "notes": [
      "string"
    ],
    "dimension": {
      "param": "string",
      "current": "string",
      "options": [
        {
          "id": "string",
          "label": "string"
        }
      ]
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
curl -X GET "https://crossly.net/api/v1/analytics/programs/{program}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/programs/{program}', {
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
    "https://crossly.net/api/v1/analytics/programs/{program}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/programs/{program}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/programs/{program}');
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

uri = URI('https://crossly.net/api/v1/analytics/programs/{program}')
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/programs/{program}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getanalyticprogram](https://crossly.net/docs/ref-getanalyticprogram). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
