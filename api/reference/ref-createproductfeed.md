<!-- Synced from https://crossly.net/docs/ref-createproductfeed.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a hosted product feed in the store for a channel. Returns its secret URL.

> Read this page on crossly.net: **[crossly.net/docs/ref-createproductfeed](https://crossly.net/docs/ref-createproductfeed)**, the always-current version.

## Create a hosted product feed in the store for a channel. Returns its secret URL.

**`POST https://crossly.net/api/v1/product-feeds`** — Create a hosted product feed in the store for a channel. Returns its secret URL.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `channel` | string | yes | One of: `json` \| `google` \| `csv` \| `tiktok` \| `meta` \| `pinterest` \| `bing` \| `snapchat` \| `rss`. |
| `name` | string | no |  |
| `format` | string | no | One of: `json` \| `csv` \| `xml` \| `tsv` \| `atom`. |
| `enabled` | boolean | no |  |
| `filters` | object | no |  |
| `filters.includeCategories` | string[] | no |  |
| `filters.excludeCategories` | string[] | no |  |
| `filters.includeBrands` | string[] | no |  |
| `filters.excludeBrands` | string[] | no |  |
| `filters.includeTags` | string[] | no |  |
| `filters.excludeTags` | string[] | no |  |
| `filters.includeListingIds` | string[] | no |  |
| `filters.excludeListingIds` | string[] | no |  |
| `filters.minPrice` | number | no |  |
| `filters.maxPrice` | number | no |  |
| `filters.includeOutOfStock` | boolean | no |  |
| `filters.minQuantity` | number | no |  |
| `filters.statuses` | CreateProductFeedRequestFiltersStatusesItem[] | no |  |
| `filters.conditions` | CreateProductFeedRequestFiltersConditionsItem[] | no |  |
| `filters.onPlatforms` | string[] | no |  |
| `filters.notOnPlatforms` | string[] | no |  |
| `filters.listedWithinDays` | number | no |  |
| `settings` | object | no |  |
| `settings.fallbackBrand` | string | no |  |
| `settings.idPrefix` | string | no |  |
| `settings.fieldMap` | object | no |  |
| `settings.defaultGoogleCategory` | string | no |  |
| `settings.columns` | string[] | no |  |
| `settings.currency` | string | no |  |
| `settings.targetCountry` | string | no |  |
| `settings.language` | string | no |  |
| `settings.shipping` | ListProductFeedsItemSettingsShipping[] | no |  |
| `settings.shipping.country` | string | yes | ISO 3166-1 alpha-2. |
| `settings.shipping.region` | string | no |  |
| `settings.shipping.service` | string | no |  |
| `settings.shipping.price` | number | yes | In the feed's currency. |
| `settings.images` | object | no |  |
| `settings.images.primaryIndex` | number | no |  |
| `settings.images.maxAdditional` | number | no |  |
| `settings.images.skipVideos` | boolean | no |  |
| `settings.utm` | object | no |  |
| `settings.utm.enabled` | boolean | no |  |
| `settings.utm.source` | string | no |  |
| `settings.utm.medium` | string | no |  |
| `settings.utm.campaign` | string | no |  |
| `settings.utm.content` | string | no |  |
| `settings.utm.term` | string | no |  |
| `settings.refresh` | object | no |  |
| `settings.refresh.mode` | string | yes |  |
| `settings.refresh.everyHours` |  | no |  |
| `settings.rotationGraceHours` | number | no |  |

```json
{
  "channel": "json",
  "name": "string",
  "format": "json",
  "enabled": true,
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
      "mode": "string",
      "everyHours": {}
    },
    "rotationGraceHours": 0
  }
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `storefrontId` | string | no |  |
| `channel` | string | yes | One of: `json` \| `google` \| `csv` \| `tiktok` \| `meta` \| `pinterest` \| `bing` \| `snapchat` \| `rss`. |
| `channelLabel` | string | yes |  |
| `kind` | string | yes | One of: `marketplace` \| `generic`. |
| `name` | string | yes |  |
| `format` | string | yes | One of: `json` \| `csv` \| `xml` \| `tsv` \| `atom`. |
| `formats` | ListProductFeedsItemFormatsItem[] | yes |  |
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
curl -X POST "https://crossly.net/api/v1/product-feeds" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"channel":"json","name":"string","format":"json","enabled":true,"filters":{"includeCategories":["string"],"excludeCategories":["string"],"includeBrands":["string"],"excludeBrands":["string"],"includeTags":["string"],"excludeTags":["string"],"includeListingIds":["string"],"excludeListingIds":["string"],"minPrice":0,"maxPrice":0,"includeOutOfStock":true,"minQuantity":0,"statuses":["out_of_stock"],"conditions":["new"],"onPlatforms":["string"],"notOnPlatforms":["string"],"listedWithinDays":0},"settings":{"fallbackBrand":"string","idPrefix":"string","fieldMap":{},"defaultGoogleCategory":"string","columns":["string"],"currency":"string","targetCountry":"string","language":"string","shipping":[{"country":"string","region":"string","service":"string","price":0}],"images":{"primaryIndex":0,"maxAdditional":0,"skipVideos":true},"utm":{"enabled":true,"source":"string","medium":"string","campaign":"string","content":"string","term":"string"},"refresh":{"mode":"string","everyHours":{}},"rotationGraceHours":0}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/product-feeds', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"channel":"json","name":"string","format":"json","enabled":true,"filters":{"includeCategories":["string"],"excludeCategories":["string"],"includeBrands":["string"],"excludeBrands":["string"],"includeTags":["string"],"excludeTags":["string"],"includeListingIds":["string"],"excludeListingIds":["string"],"minPrice":0,"maxPrice":0,"includeOutOfStock":true,"minQuantity":0,"statuses":["out_of_stock"],"conditions":["new"],"onPlatforms":["string"],"notOnPlatforms":["string"],"listedWithinDays":0},"settings":{"fallbackBrand":"string","idPrefix":"string","fieldMap":{},"defaultGoogleCategory":"string","columns":["string"],"currency":"string","targetCountry":"string","language":"string","shipping":[{"country":"string","region":"string","service":"string","price":0}],"images":{"primaryIndex":0,"maxAdditional":0,"skipVideos":true},"utm":{"enabled":true,"source":"string","medium":"string","campaign":"string","content":"string","term":"string"},"refresh":{"mode":"string","everyHours":{}},"rotationGraceHours":0}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/product-feeds",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"channel": "json", "name": "string", "format": "json", "enabled": True, "filters": {"includeCategories": ["string"], "excludeCategories": ["string"], "includeBrands": ["string"], "excludeBrands": ["string"], "includeTags": ["string"], "excludeTags": ["string"], "includeListingIds": ["string"], "excludeListingIds": ["string"], "minPrice": 0, "maxPrice": 0, "includeOutOfStock": True, "minQuantity": 0, "statuses": ["out_of_stock"], "conditions": ["new"], "onPlatforms": ["string"], "notOnPlatforms": ["string"], "listedWithinDays": 0}, "settings": {"fallbackBrand": "string", "idPrefix": "string", "fieldMap": {}, "defaultGoogleCategory": "string", "columns": ["string"], "currency": "string", "targetCountry": "string", "language": "string", "shipping": [{"country": "string", "region": "string", "service": "string", "price": 0}], "images": {"primaryIndex": 0, "maxAdditional": 0, "skipVideos": True}, "utm": {"enabled": True, "source": "string", "medium": "string", "campaign": "string", "content": "string", "term": "string"}, "refresh": {"mode": "string", "everyHours": {}}, "rotationGraceHours": 0}},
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
	"strings"
)

func main() {
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/product-feeds", strings.NewReader(`{"channel":"json","name":"string","format":"json","enabled":true,"filters":{"includeCategories":["string"],"excludeCategories":["string"],"includeBrands":["string"],"excludeBrands":["string"],"includeTags":["string"],"excludeTags":["string"],"includeListingIds":["string"],"excludeListingIds":["string"],"minPrice":0,"maxPrice":0,"includeOutOfStock":true,"minQuantity":0,"statuses":["out_of_stock"],"conditions":["new"],"onPlatforms":["string"],"notOnPlatforms":["string"],"listedWithinDays":0},"settings":{"fallbackBrand":"string","idPrefix":"string","fieldMap":{},"defaultGoogleCategory":"string","columns":["string"],"currency":"string","targetCountry":"string","language":"string","shipping":[{"country":"string","region":"string","service":"string","price":0}],"images":{"primaryIndex":0,"maxAdditional":0,"skipVideos":true},"utm":{"enabled":true,"source":"string","medium":"string","campaign":"string","content":"string","term":"string"},"refresh":{"mode":"string","everyHours":{}},"rotationGraceHours":0}}`))
	req.Header.Set("Authorization", "Bearer $CROSSLY_API_KEY")
	req.Header.Set("Content-Type", "application/json")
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
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"channel":"json","name":"string","format":"json","enabled":true,"filters":{"includeCategories":["string"],"excludeCategories":["string"],"includeBrands":["string"],"excludeBrands":["string"],"includeTags":["string"],"excludeTags":["string"],"includeListingIds":["string"],"excludeListingIds":["string"],"minPrice":0,"maxPrice":0,"includeOutOfStock":true,"minQuantity":0,"statuses":["out_of_stock"],"conditions":["new"],"onPlatforms":["string"],"notOnPlatforms":["string"],"listedWithinDays":0},"settings":{"fallbackBrand":"string","idPrefix":"string","fieldMap":{},"defaultGoogleCategory":"string","columns":["string"],"currency":"string","targetCountry":"string","language":"string","shipping":[{"country":"string","region":"string","service":"string","price":0}],"images":{"primaryIndex":0,"maxAdditional":0,"skipVideos":true},"utm":{"enabled":true,"source":"string","medium":"string","campaign":"string","content":"string","term":"string"},"refresh":{"mode":"string","everyHours":{}},"rotationGraceHours":0}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/product-feeds')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"channel":"json","name":"string","format":"json","enabled":true,"filters":{"includeCategories":["string"],"excludeCategories":["string"],"includeBrands":["string"],"excludeBrands":["string"],"includeTags":["string"],"excludeTags":["string"],"includeListingIds":["string"],"excludeListingIds":["string"],"minPrice":0,"maxPrice":0,"includeOutOfStock":true,"minQuantity":0,"statuses":["out_of_stock"],"conditions":["new"],"onPlatforms":["string"],"notOnPlatforms":["string"],"listedWithinDays":0},"settings":{"fallbackBrand":"string","idPrefix":"string","fieldMap":{},"defaultGoogleCategory":"string","columns":["string"],"currency":"string","targetCountry":"string","language":"string","shipping":[{"country":"string","region":"string","service":"string","price":0}],"images":{"primaryIndex":0,"maxAdditional":0,"skipVideos":true},"utm":{"enabled":true,"source":"string","medium":"string","campaign":"string","content":"string","term":"string"},"refresh":{"mode":"string","everyHours":{}},"rotationGraceHours":0}}'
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
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"channel\":\"json\",\"name\":\"string\",\"format\":\"json\",\"enabled\":true,\"filters\":{\"includeCategories\":[\"string\"],\"excludeCategories\":[\"string\"],\"includeBrands\":[\"string\"],\"excludeBrands\":[\"string\"],\"includeTags\":[\"string\"],\"excludeTags\":[\"string\"],\"includeListingIds\":[\"string\"],\"excludeListingIds\":[\"string\"],\"minPrice\":0,\"maxPrice\":0,\"includeOutOfStock\":true,\"minQuantity\":0,\"statuses\":[\"out_of_stock\"],\"conditions\":[\"new\"],\"onPlatforms\":[\"string\"],\"notOnPlatforms\":[\"string\"],\"listedWithinDays\":0},\"settings\":{\"fallbackBrand\":\"string\",\"idPrefix\":\"string\",\"fieldMap\":{},\"defaultGoogleCategory\":\"string\",\"columns\":[\"string\"],\"currency\":\"string\",\"targetCountry\":\"string\",\"language\":\"string\",\"shipping\":[{\"country\":\"string\",\"region\":\"string\",\"service\":\"string\",\"price\":0}],\"images\":{\"primaryIndex\":0,\"maxAdditional\":0,\"skipVideos\":true},\"utm\":{\"enabled\":true,\"source\":\"string\",\"medium\":\"string\",\"campaign\":\"string\",\"content\":\"string\",\"term\":\"string\"},\"refresh\":{\"mode\":\"string\",\"everyHours\":{}},\"rotationGraceHours\":0}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createproductfeed](https://crossly.net/docs/ref-createproductfeed). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
