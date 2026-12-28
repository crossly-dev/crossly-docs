<!-- Synced from https://crossly.net/docs/ref-getproductfeed.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One feed: its settings, URLs, store and domain, and when it was last fetched and by whom.

> Read this page on crossly.net: **[crossly.net/docs/ref-getproductfeed](https://crossly.net/docs/ref-getproductfeed)**, the always-current version.

## One feed: its settings, URLs, store and domain, and when it was last fetched and by whom.

**`GET https://crossly.net/api/v1/product-feeds/{id}`** — One feed: its settings, URLs, store and domain, and when it was last fetched and by whom.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `store` | object | yes |  |
| `store.id` | string | no |  |
| `store.name` | string | no |  |
| `store.isDefault` | boolean | yes |  |
| `store.domain` | string | no |  |
| `store.url` | string | yes |  |
| `snapshots` | GetProductFeedResponseSnapshots[] | yes |  |
| `snapshots.format` | string | yes |  |
| `snapshots.generatedAt` | string | yes |  |
| `snapshots.itemCount` | number | yes |  |
| `snapshots.bytes` | number | yes |  |
| `lastFetchedByLabel` | string | no |  |
| `id` | string | yes |  |
| `storefrontId` | string | no |  |
| `channel` | string | yes | One of: `json` \| `google` \| `csv` \| `tiktok` \| `meta` \| `pinterest` \| `bing` \| `snapchat` \| `rss`. |
| `channelLabel` | string | yes |  |
| `kind` | string | yes | One of: `marketplace` \| `generic`. |
| `name` | string | yes |  |
| `format` | string | yes | One of: `json` \| `csv` \| `xml` \| `tsv` \| `atom`. |
| `formats` | GetProductFeedResponseFormatsItem[] | yes |  |
| `formatLabels` | object | yes |  |
| `formatLabels.json` | string | no |  |
| `formatLabels.csv` | string | no |  |
| `formatLabels.xml` | string | no |  |
| `formatLabels.tsv` | string | no |  |
| `formatLabels.atom` | string | no |  |
| `enabled` | boolean | yes |  |
| `url` | string | yes |  |
| `urls` | object | yes |  |
| `urls.json` | string | no |  |
| `urls.csv` | string | no |  |
| `urls.xml` | string | no |  |
| `urls.tsv` | string | no |  |
| `urls.atom` | string | no |  |
| `destination` | string | yes |  |
| `recommendedSchedule` | string | yes |  |
| `filters` | object | yes |  |
| `filters.includeCategories` | string[] | no | Only listings in one of these categories, at ANY level (main, sub or leaf name). |
| `filters.excludeCategories` | string[] | no | Never listings in one of these categories, at any level. |
| `filters.includeBrands` | string[] | no | Only these brands. |
| `filters.excludeBrands` | string[] | no | Never these brands. |
| `filters.includeTags` | string[] | no | Only listings carrying at least one of these tags. |
| `filters.excludeTags` | string[] | no | Never listings carrying any of these tags. |
| `filters.includeListingIds` | string[] | no | Only these listings (listing ids). |
| `filters.excludeListingIds` | string[] | no | Never these listings (listing ids) — the per-item "leave out" switch. |
| `filters.minPrice` | number | no | Price floor in the FEED's currency (settings.currency, USD when unset), on the shop price. |
| `filters.maxPrice` | number | no | Price ceiling in the feed's currency. |
| `filters.includeOutOfStock` | boolean | no | Keep listings with no stock as availability=out_of_stock (default true). Off drops them. |
| `filters.minQuantity` | number | no | Only listings with at least this many in stock (0/absent = no floor). |
| `filters.statuses` | ListProductFeedsItemFiltersStatusesItem[] | no | Stock / sale status: empty = all. `on_sale` = a storefront sale is running on it. |
| `filters.conditions` | ListProductFeedsItemFiltersConditionsItem[] | no | Item condition as the channels read it: empty = all. |
| `filters.onPlatforms` | string[] | no | Only listings ALSO live on one of these marketplaces (platform ids, e.g. 'ebay'). |
| `filters.notOnPlatforms` | string[] | no | Never listings live on any of these marketplaces. |
| `filters.listedWithinDays` | number | no | Only listings put on the storefront in the last N days (new arrivals). |
| `settings` | object | yes |  |
| `settings.fallbackBrand` | string | no | Brand to send when a listing has none. Google and Meta both want a brand; a shop's own goods are legitimately branded with the shop name. |
| `settings.idPrefix` | string | no | Prefix added to every item id, so two feeds into one catalogue cannot collide. |
| `settings.fieldMap` | object | no | Per output column: where its value comes from (absent column = Crossly's own mapping). |
| `settings.defaultGoogleCategory` | string | no | Google product category id sent when none can be derived from the listing's category. |
| `settings.columns` | string[] | no | Generic CSV / JSON / RSS feeds: which columns, in order (absent = all). |
| `settings.currency` | string | no | ISO 4217 currency the prices are sent in (converted at the daily rate). Absent = USD, no conversion. |
| `settings.targetCountry` | string | no | ISO 3166-1 alpha-2 country the feed targets (shipping rows default to it). |
| `settings.language` | string | no | BCP 47 language of the content ("en", "en-GB"); generic RSS/Atom/JSON carry it. |
| `settings.shipping` | ListProductFeedsItemSettingsShipping[] | no | Flat shipping rates to state per item. |
| `settings.shipping.country` | string | yes | ISO 3166-1 alpha-2. |
| `settings.shipping.region` | string | no |  |
| `settings.shipping.service` | string | no |  |
| `settings.shipping.price` | number | yes | In the feed's currency. |
| `settings.images` | object | no | Image choice. |
| `settings.images.primaryIndex` | number | no | Which photo (0-based) is the main image; falls back to the first when the listing has fewer. |
| `settings.images.maxAdditional` | number | no | How many more photos to send (the channel's own maximum caps it). |
| `settings.images.skipVideos` | boolean | no | Leave video files out of the image links. |
| `settings.utm` | object | no | UTM / tracking parameters added to every item link. Values may use {id}, {sku}, {channel}. |
| `settings.utm.enabled` | boolean | no |  |
| `settings.utm.source` | string | no |  |
| `settings.utm.medium` | string | no |  |
| `settings.utm.campaign` | string | no |  |
| `settings.utm.content` | string | no |  |
| `settings.utm.term` | string | no |  |
| `settings.refresh` | object | no | How fresh the document is: built on every fetch, or rebuilt at most every N hours and served from a copy. |
| `settings.refresh.mode` | string | yes |  |
| `settings.rotationGraceHours` | number | no | Rotation grace: how long the old URL keeps answering after a rotation, in hours (0 = dead at once). |
| `tokenRotatedAt` | string | no |  |
| `previousUrlExpiresAt` | string | no | While the previous URL still answers (a rotation's grace window), its end. |
| `lastFetchedAt` | string | no |  |
| `lastFetchedBy` | string | no |  |
| `fetchCount` | number | yes |  |
| `lastItemCount` | number | no |  |
| `lastStats` | object | no |  |
| `lastStats.items` | number | yes |  |
| `lastStats.itemsWithErrors` | number | yes | Items written with at least one error-severity issue (the channel will reject them). |
| `lastStats.issues` | object | yes |  |
| `lastStats.issues.invalid_link` | number | no |  |
| `lastStats.issues.missing_image` | number | no |  |
| `lastStats.issues.missing_title` | number | no |  |
| `lastStats.issues.missing_price` | number | no |  |
| `lastStats.issues.missing_description` | number | no |  |
| `lastStats.issues.missing_brand` | number | no |  |
| `lastStats.issues.missing_gtin` | number | no |  |
| `lastStats.issues.missing_category` | number | no |  |
| `lastStats.issues.invalid_gtin` | number | no |  |
| `lastStats.issues.missing_link` | number | no |  |
| `lastStats.issues.title_too_long` | number | no |  |
| `lastStats.issues.description_too_long` | number | no |  |
| `lastStats.generatedAt` | string | yes |  |
| `createdAt` | string | yes |  |
| `updatedAt` | string | yes |  |

```json
{
  "store": {
    "id": "string",
    "name": "string",
    "isDefault": true,
    "domain": "string",
    "url": "string"
  },
  "snapshots": [
    {
      "format": "string",
      "generatedAt": "string",
      "itemCount": 0,
      "bytes": 0
    }
  ],
  "lastFetchedByLabel": "string",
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
curl -X GET "https://crossly.net/api/v1/product-feeds/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/product-feeds/{id}', {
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
    "https://crossly.net/api/v1/product-feeds/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/product-feeds/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/product-feeds/{id}');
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

uri = URI('https://crossly.net/api/v1/product-feeds/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/product-feeds/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getproductfeed](https://crossly.net/docs/ref-getproductfeed). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
