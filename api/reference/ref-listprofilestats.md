<!-- Synced from https://crossly.net/docs/ref-listprofilestats.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Profile stats in the OWNER view: exact values and coverage, whatever display mode the public page uses. keys is a comma list (gmv, items_sold, orders, avg_sale_price, best_sale, sell_through_rate, median_days_to_sale, rating, vault_value, …); timeframe is a rolling token (7d 30d 90d 6mo 12mo ytd all) or a custom range cYYYYMMDD-YYYYMMDD in your time zone. Money is USD cents, rates bps, durations days. verified is true only for numbers backed by marketplace-reported or Crossly-checkout sales.

> Read this page on crossly.net: **[crossly.net/docs/ref-listprofilestats](https://crossly.net/docs/ref-listprofilestats)**, the always-current version.

## Profile stats in the OWNER view: exact values and coverage, whatever display mode the public page uses. keys is a comma list (gmv, items_sold, orders, avg_sale_price, best_sale, sell_through_rate, median_days_to_sale, rating, vault_value, …); timeframe is a rolling token (7d 30d 90d 6mo 12mo ytd all) or a custom range cYYYYMMDD-YYYYMMDD in your time zone. Money is USD cents, rates bps, durations days. verified is true only for numbers backed by marketplace-reported or Crossly-checkout sales.

**`GET https://crossly.net/api/v1/profile/stats`** — Profile stats in the OWNER view: exact values and coverage, whatever display mode the public page uses. keys is a comma list (gmv, items_sold, orders, avg_sale_price, best_sale, sell_through_rate, median_days_to_sale, rating, vault_value, …); timeframe is a rolling token (7d 30d 90d 6mo 12mo ytd all) or a custom range cYYYYMMDD-YYYYMMDD in your time zone. Money is USD cents, rates bps, durations days. verified is true only for numbers backed by marketplace-reported or Crossly-checkout sales.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `keys` | query | string | yes | Comma-separated stat keys, at most 30. |
| `timeframe` | query | string | no |  |
| `display` | query | string | no |  |
| `basis` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListProfileStatsItem[] | yes | The rows. |
| `data.key` | string | yes | One of: `orders` \| `net_profit` \| `rating` \| `gmv` \| `items_sold` \| `avg_sale_price` \| `best_sale` \| `best_month` \| `sell_through_rate` \| `median_days_to_sale` \| `repeat_buyers` \| `repeat_buyer_rate` \| `feedback_count` \| `top_categories` \| `top_brands` \| `platform_split` \| `marketplaces` \| `sales_streak_current` \| `sales_streak_longest` \| `active_listings` \| `vault_value` \| `vault_items` \| `graded_items` \| `wholesale_gmv` \| `countries_shipped` \| `followers` \| `response_time` \| `member_since` \| `years_selling`. |
| `data.range` | object | yes |  |
| `data.range.from` | string | yes |  |
| `data.range.to` | string | yes |  |
| `data.range.tz` | string | yes |  |
| `data.display` | object | yes |  |
| `data.display.mode` | string | yes | One of: `tier` \| `exact` \| `rounded`. |
| `data.display.text` | string | yes |  |
| `data.display.band` | object | no |  |
| `data.value` | number | no | Public: present only when display.mode === 'exact'. Owner: always. |
| `data.items` | ListProfileStatsItemItems[] | no | list / split stats. `value` only in exact owner views. |
| `data.items.label` | string | yes |  |
| `data.items.share` | number | yes |  |
| `data.items.value` | number | no |  |
| `data.series` | ListProfileStatsItemSeries[] | no | Trend points. Public non-exact: normalised 0..1. |
| `data.series.t` | string | yes |  |
| `data.series.v` | number | yes |  |
| `data.detail` | object | no | best_sale, member_since, best_month. |
| `data.detail.title` | string | no |  |
| `data.detail.imageUrl` | string | no |  |
| `data.detail.platform` | string | no |  |
| `data.detail.date` | string | no |  |
| `data.perPlatform` | ListProfileStatsItemPerPlatform[] | no | Additive to the C0 contract (stats track): the same stat per shown marketplace, for gmv / items_sold / orders / avg_sale_price (the platforms block). `text` is in this value's display mode; `value` follows the same public rule as the top-level `value`. |
| `data.perPlatform.platform` | string | yes |  |
| `data.perPlatform.text` | string | yes |  |
| `data.perPlatform.value` | number | no |  |
| `data.perPlatform.share` | number | yes |  |
| `data.compare` | object | no | Additive to the C0 contract: the equally long period before `range` (a spotlight's "vs previous period"), for timeframed sales scalars on a range other than `all`. Public: `value` only in exact mode. |
| `data.compare.range` | object | yes |  |
| `data.compare.text` | string | yes |  |
| `data.compare.value` | number | no |  |
| `data.compare.deltaBps` | number | no |  |
| `data.verified` | boolean | yes |  |
| `data.basis` | string | yes | One of: `all` \| `verified`. |
| `data.coverage` | object | yes | Owner: exact row count. Public: rows is a bucket (0, 1 or 10 meaning '0' \| '1+' \| '10+'), verifiedShare 0. |
| `data.coverage.rows` | number | yes |  |
| `data.coverage.verifiedShare` | number | yes |  |
| `data.asOf` | string | yes | Snapshot computed_at, ISO. |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "key": "orders",
      "range": {
        "from": "string",
        "to": "string",
        "tz": "string"
      },
      "display": {
        "mode": "tier",
        "text": "string",
        "band": {
          "min": 0,
          "max": 0
        }
      },
      "value": 0,
      "items": [
        {
          "label": "string",
          "share": 0,
          "value": 0
        }
      ],
      "series": [
        {
          "t": "string",
          "v": 0
        }
      ],
      "detail": {
        "title": "string",
        "imageUrl": "string",
        "platform": "string",
        "date": "string"
      },
      "perPlatform": [
        {
          "platform": "string",
          "text": "string",
          "value": 0,
          "share": 0
        }
      ],
      "compare": {
        "range": {
          "from": "string",
          "to": "string"
        },
        "text": "string",
        "value": 0,
        "deltaBps": 0
      },
      "verified": true,
      "basis": "all",
      "coverage": {
        "rows": 0,
        "verifiedShare": 0
      },
      "asOf": "string"
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/profile/stats?keys=<keys>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/profile/stats?keys=<keys>', {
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
    "https://crossly.net/api/v1/profile/stats?keys=<keys>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/profile/stats?keys=<keys>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/profile/stats?keys=<keys>');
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

uri = URI('https://crossly.net/api/v1/profile/stats?keys=<keys>')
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
    .uri(URI.create("https://crossly.net/api/v1/profile/stats?keys=<keys>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listprofilestats](https://crossly.net/docs/ref-listprofilestats). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
