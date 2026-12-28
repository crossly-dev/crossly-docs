<!-- Synced from https://crossly.net/docs/ref-listproductfeeds.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# List the store’s hosted product feeds (Google, Meta, TikTok, Pinterest, Bing, Snapchat, RSS/Atom, JSON, CSV) with their URLs and last-fetch stats.

> Read this page on crossly.net: **[crossly.net/docs/ref-listproductfeeds](https://crossly.net/docs/ref-listproductfeeds)**, the always-current version.

## List the store’s hosted product feeds (Google, Meta, TikTok, Pinterest, Bing, Snapchat, RSS/Atom, JSON, CSV) with their URLs and last-fetch stats.

**`GET https://crossly.net/api/v1/product-feeds`** — List the store’s hosted product feeds (Google, Meta, TikTok, Pinterest, Bing, Snapchat, RSS/Atom, JSON, CSV) with their URLs and last-fetch stats.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListProductFeedsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.storefrontId` | string | no |  |
| `data.channel` | string | yes | One of: `json` \| `google` \| `csv` \| `tiktok` \| `meta` \| `pinterest` \| `bing` \| `snapchat` \| `rss`. |
| `data.channelLabel` | string | yes |  |
| `data.kind` | string | yes | One of: `marketplace` \| `generic`. |
| `data.name` | string | yes |  |
| `data.format` | string | yes | One of: `json` \| `csv` \| `xml` \| `tsv` \| `atom`. |
| `data.formats` | ListProductFeedsItemFormatsItem[] | yes |  |
| `data.formatLabels` | object | yes |  |
| `data.formatLabels.json` | string | no |  |
| `data.formatLabels.csv` | string | no |  |
| `data.formatLabels.xml` | string | no |  |
| `data.formatLabels.tsv` | string | no |  |
| `data.formatLabels.atom` | string | no |  |
| `data.enabled` | boolean | yes |  |
| `data.url` | string | yes |  |
| `data.urls` | object | yes |  |
| `data.urls.json` | string | no |  |
| `data.urls.csv` | string | no |  |
| `data.urls.xml` | string | no |  |
| `data.urls.tsv` | string | no |  |
| `data.urls.atom` | string | no |  |
| `data.destination` | string | yes |  |
| `data.recommendedSchedule` | string | yes |  |
| `data.filters` | object | yes |  |
| `data.filters.includeCategories` | string[] | no | Only listings in one of these categories, at ANY level (main, sub or leaf name). |
| `data.filters.excludeCategories` | string[] | no | Never listings in one of these categories, at any level. |
| `data.filters.includeBrands` | string[] | no | Only these brands. |
| `data.filters.excludeBrands` | string[] | no | Never these brands. |
| `data.filters.includeTags` | string[] | no | Only listings carrying at least one of these tags. |
| `data.filters.excludeTags` | string[] | no | Never listings carrying any of these tags. |
| `data.filters.includeListingIds` | string[] | no | Only these listings (listing ids). |
| `data.filters.excludeListingIds` | string[] | no | Never these listings (listing ids) — the per-item "leave out" switch. |
| `data.filters.minPrice` | number | no | Price floor in the FEED's currency (settings.currency, USD when unset), on the shop price. |
| `data.filters.maxPrice` | number | no | Price ceiling in the feed's currency. |
| `data.filters.includeOutOfStock` | boolean | no | Keep listings with no stock as availability=out_of_stock (default true). Off drops them. |
| `data.filters.minQuantity` | number | no | Only listings with at least this many in stock (0/absent = no floor). |
| `data.filters.statuses` | ListProductFeedsItemFiltersStatusesItem[] | no | Stock / sale status: empty = all. `on_sale` = a storefront sale is running on it. |
| `data.filters.conditions` | ListProductFeedsItemFiltersConditionsItem[] | no | Item condition as the channels read it: empty = all. |
| `data.filters.onPlatforms` | string[] | no | Only listings ALSO live on one of these marketplaces (platform ids, e.g. 'ebay'). |
| `data.filters.notOnPlatforms` | string[] | no | Never listings live on any of these marketplaces. |
| `data.filters.listedWithinDays` | number | no | Only listings put on the storefront in the last N days (new arrivals). |
| `data.settings` | object | yes |  |
| `data.settings.fallbackBrand` | string | no | Brand to send when a listing has none. Google and Meta both want a brand; a shop's own goods are legitimately branded with the shop name. |
| `data.settings.idPrefix` | string | no | Prefix added to every item id, so two feeds into one catalogue cannot collide. |
| `data.settings.fieldMap` | object | no | Per output column: where its value comes from (absent column = Crossly's own mapping). |
| `data.settings.defaultGoogleCategory` | string | no | Google product category id sent when none can be derived from the listing's category. |
| `data.settings.columns` | string[] | no | Generic CSV / JSON / RSS feeds: which columns, in order (absent = all). |
| `data.settings.currency` | string | no | ISO 4217 currency the prices are sent in (converted at the daily rate). Absent = USD, no conversion. |
| `data.settings.targetCountry` | string | no | ISO 3166-1 alpha-2 country the feed targets (shipping rows default to it). |
| `data.settings.language` | string | no | BCP 47 language of the content ("en", "en-GB"); generic RSS/Atom/JSON carry it. |
| `data.settings.shipping` | ListProductFeedsItemSettingsShipping[] | no | Flat shipping rates to state per item. |
| `data.settings.images` | object | no | Image choice. |
| `data.settings.utm` | object | no | UTM / tracking parameters added to every item link. Values may use {id}, {sku}, {channel}. |
| `data.settings.refresh` | object | no | How fresh the document is: built on every fetch, or rebuilt at most every N hours and served from a copy. |
| `data.settings.rotationGraceHours` | number | no | Rotation grace: how long the old URL keeps answering after a rotation, in hours (0 = dead at once). |
| `data.tokenRotatedAt` | string | no |  |
| `data.previousUrlExpiresAt` | string | no | While the previous URL still answers (a rotation's grace window), its end. |
| `data.lastFetchedAt` | string | no |  |
| `data.lastFetchedBy` | string | no |  |
| `data.fetchCount` | number | yes |  |
| `data.lastItemCount` | number | no |  |
| `data.lastStats` | object | no |  |
| `data.lastStats.items` | number | yes |  |
| `data.lastStats.itemsWithErrors` | number | yes | Items written with at least one error-severity issue (the channel will reject them). |
| `data.lastStats.issues` | object | yes |  |
| `data.lastStats.generatedAt` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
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
      "id": "string",
      "storefrontId": "string",
      "channel": "json",
      "channelLabel": "string",
      "kind": "marketplace",
      "name": "string",
      "format": "json",
      "formats": [
        "json"
      ],
      "formatLabels": {
        "json": "string",
        "csv": "string",
        "xml": "string",
        "tsv": "string",
        "atom": "string"
      },
      "enabled": true,
      "url": "string",
      "urls": {
        "json": "string",
        "csv": "string",
        "xml": "string",
        "tsv": "string",
        "atom": "string"
      },
      "destination": "string",
      "recommendedSchedule": "string",
      "filters": {
        "includeCategories": [
          "string"
        ],
        "excludeCategories": [
          "string"
        ],
        "includeBrands": [
          "string"
        ],
        "excludeBrands": [
          "string"
        ],
        "includeTags": [
          "string"
        ],
        "excludeTags": [
          "string"
        ],
        "includeListingIds": [
          "string"
        ],
        "excludeListingIds": [
          "string"
        ],
        "minPrice": 0,
        "maxPrice": 0,
        "includeOutOfStock": true,
        "minQuantity": 0,
        "statuses": [
          "out_of_stock"
        ],
        "conditions": [
          "new"
        ],
        "onPlatforms": [
          "string"
        ],
        "notOnPlatforms": [
          "string"
        ],
        "listedWithinDays": 0
      },
      "settings": {
        "fallbackBrand": "string",
        "idPrefix": "string",
        "fieldMap": {},
        "defaultGoogleCategory": "string",
        "columns": [
          "string"
        ],
        "currency": "string",
        "targetCountry": "string",
        "language": "string",
        "shipping": [
          {
            "country": "string",
            "region": "string",
            "service": "string",
            "price": 0
          }
        ],
        "images": {
          "primaryIndex": 0,
          "maxAdditional": 0,
          "skipVideos": true
        },
        "utm": {
          "enabled": true,
          "source": "string",
          "medium": "string",
          "campaign": "string",
          "content": "string",
          "term": "string"
        },
        "refresh": {
          "mode": "string"
        },
        "rotationGraceHours": 0
      },
      "tokenRotatedAt": "string",
      "previousUrlExpiresAt": "string",
      "lastFetchedAt": "string",
      "lastFetchedBy": "string",
      "fetchCount": 0,
      "lastItemCount": 0,
      "lastStats": {
        "items": 0,
        "itemsWithErrors": 0,
        "issues": {
          "invalid_link": 0,
          "missing_image": 0,
          "missing_title": 0,
          "missing_price": 0,
          "missing_description": 0,
          "missing_brand": 0,
          "missing_gtin": 0,
          "missing_category": 0,
          "invalid_gtin": 0,
          "missing_link": 0,
          "title_too_long": 0,
          "description_too_long": 0
        },
        "generatedAt": "string"
      },
      "createdAt": "string",
      "updatedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/product-feeds" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/product-feeds', {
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
    "https://crossly.net/api/v1/product-feeds",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/product-feeds", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/product-feeds');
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

uri = URI('https://crossly.net/api/v1/product-feeds')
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
    .uri(URI.create("https://crossly.net/api/v1/product-feeds"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listproductfeeds](https://crossly.net/docs/ref-listproductfeeds). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
