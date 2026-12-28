<!-- Synced from https://crossly.net/docs/ref-createproductfeedcopy.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Copy the feed’s settings to other stores as new feeds, each with its own URL.

> Read this page on crossly.net: **[crossly.net/docs/ref-createproductfeedcopy](https://crossly.net/docs/ref-createproductfeedcopy)**, the always-current version.

## Copy the feed’s settings to other stores as new feeds, each with its own URL.

**`POST https://crossly.net/api/v1/product-feeds/{id}/copy`** — Copy the feed’s settings to other stores as new feeds, each with its own URL.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `storefrontIds` | string[] | yes |  |

```json
{
  "storefrontIds": [
    "string"
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `created` | CreateProductFeedCopyResponseCreated[] | yes |  |
| `created.id` | string | yes |  |
| `created.storefrontId` | string | no |  |
| `created.channel` | string | yes | One of: `json` \| `google` \| `csv` \| `tiktok` \| `meta` \| `pinterest` \| `bing` \| `snapchat` \| `rss`. |
| `created.channelLabel` | string | yes |  |
| `created.kind` | string | yes | One of: `marketplace` \| `generic`. |
| `created.name` | string | yes |  |
| `created.format` | string | yes | One of: `json` \| `csv` \| `xml` \| `tsv` \| `atom`. |
| `created.formats` | CreateProductFeedCopyResponseCreatedFormatsItem[] | yes |  |
| `created.formatLabels` | object | yes |  |
| `created.formatLabels.json` | string | no |  |
| `created.formatLabels.csv` | string | no |  |
| `created.formatLabels.xml` | string | no |  |
| `created.formatLabels.tsv` | string | no |  |
| `created.formatLabels.atom` | string | no |  |
| `created.enabled` | boolean | yes |  |
| `created.url` | string | yes |  |
| `created.urls` | object | yes |  |
| `created.urls.json` | string | no |  |
| `created.urls.csv` | string | no |  |
| `created.urls.xml` | string | no |  |
| `created.urls.tsv` | string | no |  |
| `created.urls.atom` | string | no |  |
| `created.destination` | string | yes |  |
| `created.recommendedSchedule` | string | yes |  |
| `created.filters` | object | yes |  |
| `created.filters.includeCategories` | string[] | no | Only listings in one of these categories, at ANY level (main, sub or leaf name). |
| `created.filters.excludeCategories` | string[] | no | Never listings in one of these categories, at any level. |
| `created.filters.includeBrands` | string[] | no | Only these brands. |
| `created.filters.excludeBrands` | string[] | no | Never these brands. |
| `created.filters.includeTags` | string[] | no | Only listings carrying at least one of these tags. |
| `created.filters.excludeTags` | string[] | no | Never listings carrying any of these tags. |
| `created.filters.includeListingIds` | string[] | no | Only these listings (listing ids). |
| `created.filters.excludeListingIds` | string[] | no | Never these listings (listing ids) — the per-item "leave out" switch. |
| `created.filters.minPrice` | number | no | Price floor in the FEED's currency (settings.currency, USD when unset), on the shop price. |
| `created.filters.maxPrice` | number | no | Price ceiling in the feed's currency. |
| `created.filters.includeOutOfStock` | boolean | no | Keep listings with no stock as availability=out_of_stock (default true). Off drops them. |
| `created.filters.minQuantity` | number | no | Only listings with at least this many in stock (0/absent = no floor). |
| `created.filters.statuses` | ListProductFeedsItemFiltersStatusesItem[] | no | Stock / sale status: empty = all. `on_sale` = a storefront sale is running on it. |
| `created.filters.conditions` | ListProductFeedsItemFiltersConditionsItem[] | no | Item condition as the channels read it: empty = all. |
| `created.filters.onPlatforms` | string[] | no | Only listings ALSO live on one of these marketplaces (platform ids, e.g. 'ebay'). |
| `created.filters.notOnPlatforms` | string[] | no | Never listings live on any of these marketplaces. |
| `created.filters.listedWithinDays` | number | no | Only listings put on the storefront in the last N days (new arrivals). |
| `created.settings` | object | yes |  |
| `created.settings.fallbackBrand` | string | no | Brand to send when a listing has none. Google and Meta both want a brand; a shop's own goods are legitimately branded with the shop name. |
| `created.settings.idPrefix` | string | no | Prefix added to every item id, so two feeds into one catalogue cannot collide. |
| `created.settings.fieldMap` | object | no | Per output column: where its value comes from (absent column = Crossly's own mapping). |
| `created.settings.defaultGoogleCategory` | string | no | Google product category id sent when none can be derived from the listing's category. |
| `created.settings.columns` | string[] | no | Generic CSV / JSON / RSS feeds: which columns, in order (absent = all). |
| `created.settings.currency` | string | no | ISO 4217 currency the prices are sent in (converted at the daily rate). Absent = USD, no conversion. |
| `created.settings.targetCountry` | string | no | ISO 3166-1 alpha-2 country the feed targets (shipping rows default to it). |
| `created.settings.language` | string | no | BCP 47 language of the content ("en", "en-GB"); generic RSS/Atom/JSON carry it. |
| `created.settings.shipping` | object[] | no | Flat shipping rates to state per item. |
| `created.settings.images` | object | no | Image choice. |
| `created.settings.utm` | object | no | UTM / tracking parameters added to every item link. Values may use {id}, {sku}, {channel}. |
| `created.settings.rotationGraceHours` | number | no | Rotation grace: how long the old URL keeps answering after a rotation, in hours (0 = dead at once). |
| `created.tokenRotatedAt` | string | no |  |
| `created.previousUrlExpiresAt` | string | no | While the previous URL still answers (a rotation's grace window), its end. |
| `created.lastFetchedAt` | string | no |  |
| `created.lastFetchedBy` | string | no |  |
| `created.fetchCount` | number | yes |  |
| `created.lastItemCount` | number | no |  |
| `created.lastStats` | object | no |  |
| `created.lastStats.items` | number | yes |  |
| `created.lastStats.itemsWithErrors` | number | yes | Items written with at least one error-severity issue (the channel will reject them). |
| `created.lastStats.issues` | object | yes |  |
| `created.lastStats.generatedAt` | string | yes |  |
| `created.createdAt` | string | yes |  |
| `created.updatedAt` | string | yes |  |
| `skipped` | CreateDetectedEventRuleCopyResponseDataSkipped[] | yes |  |
| `skipped.storefrontId` | string | yes |  |
| `skipped.reason` | string | yes |  |

```json
{
  "created": [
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
          {}
        ],
        "images": {},
        "utm": {},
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
        "issues": {},
        "generatedAt": "string"
      },
      "createdAt": "string",
      "updatedAt": "string"
    }
  ],
  "skipped": [
    {
      "storefrontId": "string",
      "reason": "string"
    }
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
curl -X POST "https://crossly.net/api/v1/product-feeds/{id}/copy" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"storefrontIds":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/product-feeds/{id}/copy', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"storefrontIds":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/product-feeds/{id}/copy",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"storefrontIds": ["string"]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/product-feeds/{id}/copy", strings.NewReader(`{"storefrontIds":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/product-feeds/{id}/copy');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"storefrontIds":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/product-feeds/{id}/copy')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"storefrontIds":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/product-feeds/{id}/copy"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"storefrontIds\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createproductfeedcopy](https://crossly.net/docs/ref-createproductfeedcopy). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
