<!-- Synced from https://crossly.net/docs/ref-getsponsoredadreport.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Sponsored report for a range: totals (spend, impressions, clicks, CTR, average CPC, attributed orders and revenue, ROAS), a zero-filled daily series, per-campaign rows (targetType listings | wholesale_catalog) and `catalogs`, one row per boosted catalog. Listing orders are Crossly purchases of the advertised listing within 7 days of a click by the same buyer; catalog orders are trade orders with that seller within 7 days of a catalog click by the same buyer. Catalog impressions count once per viewer per day.

> Read this page on crossly.net: **[crossly.net/docs/ref-getsponsoredadreport](https://crossly.net/docs/ref-getsponsoredadreport)**, the always-current version.

## Sponsored report for a range: totals (spend, impressions, clicks, CTR, average CPC, attributed orders and revenue, ROAS), a zero-filled daily series, per-campaign rows (targetType listings | wholesale_catalog) and `catalogs`, one row per boosted catalog. Listing orders are Crossly purchases of the advertised listing within 7 days of a click by the same buyer; catalog orders are trade orders with that seller within 7 days of a catalog click by the same buyer. Catalog impressions count once per viewer per day.

**`GET https://crossly.net/api/v1/sponsored-ads/report`** — Sponsored report for a range: totals (spend, impressions, clicks, CTR, average CPC, attributed orders and revenue, ROAS), a zero-filled daily series, per-campaign rows (targetType listings | wholesale_catalog) and `catalogs`, one row per boosted catalog. Listing orders are Crossly purchases of the advertised listing within 7 days of a click by the same buyer; catalog orders are trade orders with that seller within 7 days of a catalog click by the same buyer. Catalog impressions count once per viewer per day.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `from` | query | string | no |  |
| `to` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.range` | object | yes |  |
| `data.range.from` | string | yes |  |
| `data.range.to` | string | yes |  |
| `data.totals` | object | yes |  |
| `data.totals.spendCents` | number | yes |  |
| `data.totals.impressions` | number | yes |  |
| `data.totals.clicks` | number | yes |  |
| `data.totals.ctr` | number | yes | clicks / impressions, 0..1 |
| `data.totals.avgCpcCents` | number | yes | spend / clicks, cents |
| `data.totals.orders` | number | yes |  |
| `data.totals.revenueCents` | number | yes |  |
| `data.totals.roas` | number | no | revenue / spend; null with no spend |
| `data.daily` | GetSponsoredAdReportResponseDataDaily[] | yes |  |
| `data.daily.spendCents` | number | yes |  |
| `data.daily.impressions` | number | yes |  |
| `data.daily.clicks` | number | yes |  |
| `data.daily.ctr` | number | yes | clicks / impressions, 0..1 |
| `data.daily.avgCpcCents` | number | yes | spend / clicks, cents |
| `data.daily.orders` | number | yes |  |
| `data.daily.revenueCents` | number | yes |  |
| `data.daily.roas` | number | no | revenue / spend; null with no spend |
| `data.daily.day` | string | yes |  |
| `data.campaigns` | GetSponsoredAdReportResponseDataCampaignsItem[] | yes |  |
| `data.campaigns.spendCents` | number | yes |  |
| `data.campaigns.impressions` | number | yes |  |
| `data.campaigns.clicks` | number | yes |  |
| `data.campaigns.ctr` | number | yes | clicks / impressions, 0..1 |
| `data.campaigns.avgCpcCents` | number | yes | spend / clicks, cents |
| `data.campaigns.orders` | number | yes |  |
| `data.campaigns.revenueCents` | number | yes |  |
| `data.campaigns.roas` | number | no | revenue / spend; null with no spend |
| `data.campaigns.campaignId` | string | yes |  |
| `data.campaigns.name` | string | yes |  |
| `data.campaigns.status` | string | yes |  |
| `data.campaigns.targetType` | string | yes |  |
| `data.catalogs` | GetSponsoredAdReportResponseDataCatalogs[] | yes | Per boosted catalog: impressions, clicks, spend, attributed trade orders and revenue, CTR and ROAS. |
| `data.catalogs.spendCents` | number | yes |  |
| `data.catalogs.impressions` | number | yes |  |
| `data.catalogs.clicks` | number | yes |  |
| `data.catalogs.ctr` | number | yes | clicks / impressions, 0..1 |
| `data.catalogs.avgCpcCents` | number | yes | spend / clicks, cents |
| `data.catalogs.orders` | number | yes |  |
| `data.catalogs.revenueCents` | number | yes |  |
| `data.catalogs.roas` | number | no | revenue / spend; null with no spend |
| `data.catalogs.campaignId` | string | yes |  |
| `data.catalogs.campaignName` | string | yes |  |
| `data.catalogs.catalogId` | string | yes |  |
| `data.catalogs.catalogName` | string | yes |  |
| `data.catalogs.catalogSlug` | string | no |  |

```json
{
  "data": {
    "range": {
      "from": "string",
      "to": "string"
    },
    "totals": {
      "spendCents": 0,
      "impressions": 0,
      "clicks": 0,
      "ctr": 0,
      "avgCpcCents": 0,
      "orders": 0,
      "revenueCents": 0,
      "roas": 0
    },
    "daily": [
      {
        "spendCents": 0,
        "impressions": 0,
        "clicks": 0,
        "ctr": 0,
        "avgCpcCents": 0,
        "orders": 0,
        "revenueCents": 0,
        "roas": 0,
        "day": "string"
      }
    ],
    "campaigns": [
      {
        "spendCents": 0,
        "impressions": 0,
        "clicks": 0,
        "ctr": 0,
        "avgCpcCents": 0,
        "orders": 0,
        "revenueCents": 0,
        "roas": 0,
        "campaignId": "string",
        "name": "string",
        "status": "string",
        "targetType": "string"
      }
    ],
    "catalogs": [
      {
        "spendCents": 0,
        "impressions": 0,
        "clicks": 0,
        "ctr": 0,
        "avgCpcCents": 0,
        "orders": 0,
        "revenueCents": 0,
        "roas": 0,
        "campaignId": "string",
        "campaignName": "string",
        "catalogId": "string",
        "catalogName": "string",
        "catalogSlug": "string"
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
curl -X GET "https://crossly.net/api/v1/sponsored-ads/report" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/sponsored-ads/report', {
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
    "https://crossly.net/api/v1/sponsored-ads/report",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/sponsored-ads/report", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/sponsored-ads/report');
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

uri = URI('https://crossly.net/api/v1/sponsored-ads/report')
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
    .uri(URI.create("https://crossly.net/api/v1/sponsored-ads/report"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getsponsoredadreport](https://crossly.net/docs/ref-getsponsoredadreport). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
