<!-- Synced from https://crossly.net/docs/ref-updateproductfeed.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Edit a feed: name, format, on/paused, which listings (filters), field mapping, currency and region, images, UTM, refresh schedule.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateproductfeed](https://crossly.net/docs/ref-updateproductfeed)**, the always-current version.

## Edit a feed: name, format, on/paused, which listings (filters), field mapping, currency and region, images, UTM, refresh schedule.

**`PATCH https://crossly.net/api/v1/product-feeds/{id}`** — Edit a feed: name, format, on/paused, which listings (filters), field mapping, currency and region, images, UTM, refresh schedule.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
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

Fields: as for `200` of `POST /v1/product-feeds`.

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
curl -X PATCH "https://crossly.net/api/v1/product-feeds/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","format":"json","enabled":true,"filters":{"includeCategories":["string"],"excludeCategories":["string"],"includeBrands":["string"],"excludeBrands":["string"],"includeTags":["string"],"excludeTags":["string"],"includeListingIds":["string"],"excludeListingIds":["string"],"minPrice":0,"maxPrice":0,"includeOutOfStock":true,"minQuantity":0,"statuses":["out_of_stock"],"conditions":["new"],"onPlatforms":["string"],"notOnPlatforms":["string"],"listedWithinDays":0},"settings":{"fallbackBrand":"string","idPrefix":"string","fieldMap":{},"defaultGoogleCategory":"string","columns":["string"],"currency":"string","targetCountry":"string","language":"string","shipping":[{"country":"string","region":"string","service":"string","price":0}],"images":{"primaryIndex":0,"maxAdditional":0,"skipVideos":true},"utm":{"enabled":true,"source":"string","medium":"string","campaign":"string","content":"string","term":"string"},"refresh":{"mode":"string","everyHours":{}},"rotationGraceHours":0}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/product-feeds/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","format":"json","enabled":true,"filters":{"includeCategories":["string"],"excludeCategories":["string"],"includeBrands":["string"],"excludeBrands":["string"],"includeTags":["string"],"excludeTags":["string"],"includeListingIds":["string"],"excludeListingIds":["string"],"minPrice":0,"maxPrice":0,"includeOutOfStock":true,"minQuantity":0,"statuses":["out_of_stock"],"conditions":["new"],"onPlatforms":["string"],"notOnPlatforms":["string"],"listedWithinDays":0},"settings":{"fallbackBrand":"string","idPrefix":"string","fieldMap":{},"defaultGoogleCategory":"string","columns":["string"],"currency":"string","targetCountry":"string","language":"string","shipping":[{"country":"string","region":"string","service":"string","price":0}],"images":{"primaryIndex":0,"maxAdditional":0,"skipVideos":true},"utm":{"enabled":true,"source":"string","medium":"string","campaign":"string","content":"string","term":"string"},"refresh":{"mode":"string","everyHours":{}},"rotationGraceHours":0}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/product-feeds/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "format": "json", "enabled": True, "filters": {"includeCategories": ["string"], "excludeCategories": ["string"], "includeBrands": ["string"], "excludeBrands": ["string"], "includeTags": ["string"], "excludeTags": ["string"], "includeListingIds": ["string"], "excludeListingIds": ["string"], "minPrice": 0, "maxPrice": 0, "includeOutOfStock": True, "minQuantity": 0, "statuses": ["out_of_stock"], "conditions": ["new"], "onPlatforms": ["string"], "notOnPlatforms": ["string"], "listedWithinDays": 0}, "settings": {"fallbackBrand": "string", "idPrefix": "string", "fieldMap": {}, "defaultGoogleCategory": "string", "columns": ["string"], "currency": "string", "targetCountry": "string", "language": "string", "shipping": [{"country": "string", "region": "string", "service": "string", "price": 0}], "images": {"primaryIndex": 0, "maxAdditional": 0, "skipVideos": True}, "utm": {"enabled": True, "source": "string", "medium": "string", "campaign": "string", "content": "string", "term": "string"}, "refresh": {"mode": "string", "everyHours": {}}, "rotationGraceHours": 0}},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/product-feeds/{id}", strings.NewReader(`{"name":"string","format":"json","enabled":true,"filters":{"includeCategories":["string"],"excludeCategories":["string"],"includeBrands":["string"],"excludeBrands":["string"],"includeTags":["string"],"excludeTags":["string"],"includeListingIds":["string"],"excludeListingIds":["string"],"minPrice":0,"maxPrice":0,"includeOutOfStock":true,"minQuantity":0,"statuses":["out_of_stock"],"conditions":["new"],"onPlatforms":["string"],"notOnPlatforms":["string"],"listedWithinDays":0},"settings":{"fallbackBrand":"string","idPrefix":"string","fieldMap":{},"defaultGoogleCategory":"string","columns":["string"],"currency":"string","targetCountry":"string","language":"string","shipping":[{"country":"string","region":"string","service":"string","price":0}],"images":{"primaryIndex":0,"maxAdditional":0,"skipVideos":true},"utm":{"enabled":true,"source":"string","medium":"string","campaign":"string","content":"string","term":"string"},"refresh":{"mode":"string","everyHours":{}},"rotationGraceHours":0}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/product-feeds/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","format":"json","enabled":true,"filters":{"includeCategories":["string"],"excludeCategories":["string"],"includeBrands":["string"],"excludeBrands":["string"],"includeTags":["string"],"excludeTags":["string"],"includeListingIds":["string"],"excludeListingIds":["string"],"minPrice":0,"maxPrice":0,"includeOutOfStock":true,"minQuantity":0,"statuses":["out_of_stock"],"conditions":["new"],"onPlatforms":["string"],"notOnPlatforms":["string"],"listedWithinDays":0},"settings":{"fallbackBrand":"string","idPrefix":"string","fieldMap":{},"defaultGoogleCategory":"string","columns":["string"],"currency":"string","targetCountry":"string","language":"string","shipping":[{"country":"string","region":"string","service":"string","price":0}],"images":{"primaryIndex":0,"maxAdditional":0,"skipVideos":true},"utm":{"enabled":true,"source":"string","medium":"string","campaign":"string","content":"string","term":"string"},"refresh":{"mode":"string","everyHours":{}},"rotationGraceHours":0}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/product-feeds/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","format":"json","enabled":true,"filters":{"includeCategories":["string"],"excludeCategories":["string"],"includeBrands":["string"],"excludeBrands":["string"],"includeTags":["string"],"excludeTags":["string"],"includeListingIds":["string"],"excludeListingIds":["string"],"minPrice":0,"maxPrice":0,"includeOutOfStock":true,"minQuantity":0,"statuses":["out_of_stock"],"conditions":["new"],"onPlatforms":["string"],"notOnPlatforms":["string"],"listedWithinDays":0},"settings":{"fallbackBrand":"string","idPrefix":"string","fieldMap":{},"defaultGoogleCategory":"string","columns":["string"],"currency":"string","targetCountry":"string","language":"string","shipping":[{"country":"string","region":"string","service":"string","price":0}],"images":{"primaryIndex":0,"maxAdditional":0,"skipVideos":true},"utm":{"enabled":true,"source":"string","medium":"string","campaign":"string","content":"string","term":"string"},"refresh":{"mode":"string","everyHours":{}},"rotationGraceHours":0}}'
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
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"name\":\"string\",\"format\":\"json\",\"enabled\":true,\"filters\":{\"includeCategories\":[\"string\"],\"excludeCategories\":[\"string\"],\"includeBrands\":[\"string\"],\"excludeBrands\":[\"string\"],\"includeTags\":[\"string\"],\"excludeTags\":[\"string\"],\"includeListingIds\":[\"string\"],\"excludeListingIds\":[\"string\"],\"minPrice\":0,\"maxPrice\":0,\"includeOutOfStock\":true,\"minQuantity\":0,\"statuses\":[\"out_of_stock\"],\"conditions\":[\"new\"],\"onPlatforms\":[\"string\"],\"notOnPlatforms\":[\"string\"],\"listedWithinDays\":0},\"settings\":{\"fallbackBrand\":\"string\",\"idPrefix\":\"string\",\"fieldMap\":{},\"defaultGoogleCategory\":\"string\",\"columns\":[\"string\"],\"currency\":\"string\",\"targetCountry\":\"string\",\"language\":\"string\",\"shipping\":[{\"country\":\"string\",\"region\":\"string\",\"service\":\"string\",\"price\":0}],\"images\":{\"primaryIndex\":0,\"maxAdditional\":0,\"skipVideos\":true},\"utm\":{\"enabled\":true,\"source\":\"string\",\"medium\":\"string\",\"campaign\":\"string\",\"content\":\"string\",\"term\":\"string\"},\"refresh\":{\"mode\":\"string\",\"everyHours\":{}},\"rotationGraceHours\":0}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateproductfeed](https://crossly.net/docs/ref-updateproductfeed). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
