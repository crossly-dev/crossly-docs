<!-- Synced from https://crossly.net/docs/ref-productfeeds.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# ProductFeeds

> Read this page on crossly.net: **[crossly.net/docs/ref-productfeeds](https://crossly.net/docs/ref-productfeeds)**, the always-current version.

## List your hosted product feeds (Google Merchant Center, Meta catalogue, TikTok catalog) with their URLs and last-fetch stats.

**`GET https://crossly.net/api/v1/product-feeds`** — List your hosted product feeds (Google Merchant Center, Meta catalogue, TikTok catalog) with their URLs and last-fetch stats.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListProductFeedsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.channel` | string | yes |  |
| `data.channelLabel` | string | yes |  |
| `data.name` | string | yes |  |
| `data.format` | string | yes |  |
| `data.formats` | ListProductFeedsItemFormatsItem[] | yes |  |
| `data.enabled` | boolean | yes |  |
| `data.url` | string | yes |  |
| `data.urls` | object | yes | The same feed in every format the channel accepts. |
| `data.urls.xml` | string | no |  |
| `data.urls.tsv` | string | no |  |
| `data.urls.csv` | string | no |  |
| `data.destination` | string | yes |  |
| `data.filters` | object | yes |  |
| `data.filters.includeCategories` | string[] | no | Only these top-level categories (listing category `main`). |
| `data.filters.excludeCategories` | string[] | no | Never these top-level categories. |
| `data.filters.includeBrands` | string[] | no | Only these brands. |
| `data.filters.excludeBrands` | string[] | no | Never these brands. |
| `data.filters.includeListingIds` | string[] | no | Only these listings (listing ids). |
| `data.filters.excludeListingIds` | string[] | no | Never these listings (listing ids) — the per-item "block" switch. |
| `data.filters.minPrice` | number | no | Price floor in DOLLARS of the shop price (USD). |
| `data.filters.maxPrice` | number | no | Price ceiling in DOLLARS of the shop price (USD). |
| `data.filters.includeOutOfStock` | boolean | no | Keep listings with no stock as availability=out_of_stock (default true). Off drops them. |
| `data.settings` | object | yes |  |
| `data.settings.fallbackBrand` | string | no | Brand to send when a listing has none. Google and Meta both want a brand; a shop's own goods are legitimately branded with the shop name. |
| `data.settings.idPrefix` | string | no | Prefix added to every item id, so two feeds into one catalogue cannot collide. |
| `data.tokenRotatedAt` | string | no |  |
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
      "channel": "google",
      "channelLabel": "string",
      "name": "string",
      "format": "xml",
      "formats": [
        "xml"
      ],
      "enabled": true,
      "url": "string",
      "urls": {
        "xml": "string",
        "tsv": "string",
        "csv": "string"
      },
      "destination": "string",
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
        "includeListingIds": [
          "string"
        ],
        "excludeListingIds": [
          "string"
        ],
        "minPrice": 0,
        "maxPrice": 0,
        "includeOutOfStock": true
      },
      "settings": {
        "fallbackBrand": "string",
        "idPrefix": "string"
      },
      "tokenRotatedAt": "string",
      "lastFetchedAt": "string",
      "lastFetchedBy": "string",
      "fetchCount": 0,
      "lastItemCount": 0,
      "lastStats": {
        "items": 0,
        "itemsWithErrors": 0,
        "issues": {
          "missing_image": 0,
          "missing_title": 0,
          "missing_price": 0,
          "missing_description": 0,
          "missing_brand": 0,
          "missing_gtin": 0,
          "missing_category": 0,
          "invalid_gtin": 0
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

## Create a hosted product feed for a channel. Returns its secret URL.

**`POST https://crossly.net/api/v1/product-feeds`** — Create a hosted product feed for a channel. Returns its secret URL.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `channel` | string | yes |  |
| `channelLabel` | string | yes |  |
| `name` | string | yes |  |
| `format` | string | yes |  |
| `formats` | ListProductFeedsItemFormatsItem[] | yes |  |
| `enabled` | boolean | yes |  |
| `url` | string | yes |  |
| `urls` | object | yes | The same feed in every format the channel accepts. |
| `urls.xml` | string | no |  |
| `urls.tsv` | string | no |  |
| `urls.csv` | string | no |  |
| `destination` | string | yes |  |
| `filters` | object | yes |  |
| `filters.includeCategories` | string[] | no | Only these top-level categories (listing category `main`). |
| `filters.excludeCategories` | string[] | no | Never these top-level categories. |
| `filters.includeBrands` | string[] | no | Only these brands. |
| `filters.excludeBrands` | string[] | no | Never these brands. |
| `filters.includeListingIds` | string[] | no | Only these listings (listing ids). |
| `filters.excludeListingIds` | string[] | no | Never these listings (listing ids) — the per-item "block" switch. |
| `filters.minPrice` | number | no | Price floor in DOLLARS of the shop price (USD). |
| `filters.maxPrice` | number | no | Price ceiling in DOLLARS of the shop price (USD). |
| `filters.includeOutOfStock` | boolean | no | Keep listings with no stock as availability=out_of_stock (default true). Off drops them. |
| `settings` | object | yes |  |
| `settings.fallbackBrand` | string | no | Brand to send when a listing has none. Google and Meta both want a brand; a shop's own goods are legitimately branded with the shop name. |
| `settings.idPrefix` | string | no | Prefix added to every item id, so two feeds into one catalogue cannot collide. |
| `tokenRotatedAt` | string | no |  |
| `lastFetchedAt` | string | no |  |
| `lastFetchedBy` | string | no |  |
| `fetchCount` | number | yes |  |
| `lastItemCount` | number | no |  |
| `lastStats` | object | no |  |
| `lastStats.items` | number | yes |  |
| `lastStats.itemsWithErrors` | number | yes | Items written with at least one error-severity issue (the channel will reject them). |
| `lastStats.issues` | object | yes |  |
| `lastStats.issues.missing_image` | number | no |  |
| `lastStats.issues.missing_title` | number | no |  |
| `lastStats.issues.missing_price` | number | no |  |
| `lastStats.issues.missing_description` | number | no |  |
| `lastStats.issues.missing_brand` | number | no |  |
| `lastStats.issues.missing_gtin` | number | no |  |
| `lastStats.issues.missing_category` | number | no |  |
| `lastStats.issues.invalid_gtin` | number | no |  |
| `lastStats.generatedAt` | string | yes |  |
| `createdAt` | string | yes |  |
| `updatedAt` | string | yes |  |

```json
{
  "id": "string",
  "channel": "google",
  "channelLabel": "string",
  "name": "string",
  "format": "xml",
  "formats": [
    "xml"
  ],
  "enabled": true,
  "url": "string",
  "urls": {
    "xml": "string",
    "tsv": "string",
    "csv": "string"
  },
  "destination": "string",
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
    "includeListingIds": [
      "string"
    ],
    "excludeListingIds": [
      "string"
    ],
    "minPrice": 0,
    "maxPrice": 0,
    "includeOutOfStock": true
  },
  "settings": {
    "fallbackBrand": "string",
    "idPrefix": "string"
  },
  "tokenRotatedAt": "string",
  "lastFetchedAt": "string",
  "lastFetchedBy": "string",
  "fetchCount": 0,
  "lastItemCount": 0,
  "lastStats": {
    "items": 0,
    "itemsWithErrors": 0,
    "issues": {
      "missing_image": 0,
      "missing_title": 0,
      "missing_price": 0,
      "missing_description": 0,
      "missing_brand": 0,
      "missing_gtin": 0,
      "missing_category": 0,
      "invalid_gtin": 0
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X POST "https://crossly.net/api/v1/product-feeds" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/product-feeds', {
  method: 'POST',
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
    "POST",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/product-feeds", nil)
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
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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
req = Net::HTTP::Post.new(uri)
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
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Validate a feed: per-item errors (held back) and warnings (sent, limited reach), plus sample rendered items.

**`GET https://crossly.net/api/v1/product-feeds/{id}/report`** — Validate a feed: per-item errors (held back) and warnings (sent, limited reach), plus sample rendered items.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `stats` | object | yes |  |
| `stats.items` | number | yes |  |
| `stats.itemsWithErrors` | number | yes | Items written with at least one error-severity issue (the channel will reject them). |
| `stats.issues` | object | yes |  |
| `stats.issues.missing_image` | number | no |  |
| `stats.issues.missing_title` | number | no |  |
| `stats.issues.missing_price` | number | no |  |
| `stats.issues.missing_description` | number | no |  |
| `stats.issues.missing_brand` | number | no |  |
| `stats.issues.missing_gtin` | number | no |  |
| `stats.issues.missing_category` | number | no |  |
| `stats.issues.invalid_gtin` | number | no |  |
| `stats.generatedAt` | string | yes |  |
| `scanned` | number | yes | Rows scanned; equals stats.items + stats.itemsWithErrors. |
| `truncated` | boolean | yes | True when the catalogue is bigger than the scan cap and the counts cover only the first part. |
| `items` | GetProductFeedReportResponseItems[] | yes | Items with at least one issue (errors first), capped. |
| `items.listingId` | string | yes |  |
| `items.itemId` | string | yes |  |
| `items.title` | string | yes |  |
| `items.link` | string | yes |  |
| `items.included` | boolean | yes |  |
| `items.issues` | object[] | yes |  |
| `sample` | GetProductFeedReportResponseSample[] | yes | The first few items exactly as the channel will receive them. |
| `sample.id` | string | yes |  |
| `sample.title` | string | yes |  |
| `sample.description` | string | yes |  |
| `sample.link` | string | yes |  |
| `sample.imageLink` | string | no |  |
| `sample.additionalImageLinks` | string[] | yes |  |
| `sample.price` | string | no | "12.50 USD". |
| `sample.salePrice` | string | no |  |
| `sample.salePriceEffectiveDate` | string | no | ISO 8601 interval "start/end" when a sale runs. |
| `sample.availability` | string | yes |  |
| `sample.quantity` | number | yes |  |
| `sample.condition` | string | yes |  |
| `sample.brand` | string | no |  |
| `sample.gtin` | string | no |  |
| `sample.mpn` | string | no |  |
| `sample.googleProductCategory` | string | no | Google's taxonomy id when our category maps to one. |
| `sample.productType` | string | no | Our own category path, "Main > Sub > Leaf". |
| `sample.itemGroupId` | string | no |  |
| `sample.color` | string | no |  |
| `sample.size` | string | no |  |
| `sample.material` | string | no |  |
| `sample.gender` | string | no |  |
| `sample.shippingWeight` | string | no | "1.5 lb". |
| `sample.identifierExists` | boolean | yes |  |
| `sample.issues` | object[] | yes |  |

```json
{
  "stats": {
    "items": 0,
    "itemsWithErrors": 0,
    "issues": {
      "missing_image": 0,
      "missing_title": 0,
      "missing_price": 0,
      "missing_description": 0,
      "missing_brand": 0,
      "missing_gtin": 0,
      "missing_category": 0,
      "invalid_gtin": 0
    },
    "generatedAt": "string"
  },
  "scanned": 0,
  "truncated": true,
  "items": [
    {
      "listingId": "string",
      "itemId": "string",
      "title": "string",
      "link": "string",
      "included": true,
      "issues": [
        {}
      ]
    }
  ],
  "sample": [
    {
      "id": "string",
      "title": "string",
      "description": "string",
      "link": "string",
      "imageLink": "string",
      "additionalImageLinks": [
        "string"
      ],
      "price": "string",
      "salePrice": "string",
      "salePriceEffectiveDate": "string",
      "availability": "in_stock",
      "quantity": 0,
      "condition": "new",
      "brand": "string",
      "gtin": "string",
      "mpn": "string",
      "googleProductCategory": "string",
      "productType": "string",
      "itemGroupId": "string",
      "color": "string",
      "size": "string",
      "material": "string",
      "gender": "male",
      "shippingWeight": "string",
      "identifierExists": true,
      "issues": [
        {}
      ]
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/product-feeds/{id}/report" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/product-feeds/{id}/report', {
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
    "https://crossly.net/api/v1/product-feeds/{id}/report",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/product-feeds/{id}/report", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/product-feeds/{id}/report');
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

uri = URI('https://crossly.net/api/v1/product-feeds/{id}/report')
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
    .uri(URI.create("https://crossly.net/api/v1/product-feeds/{id}/report"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Delete a feed. Its URL stops answering immediately.

**`DELETE https://crossly.net/api/v1/product-feeds/{id}`** — Delete a feed. Its URL stops answering immediately.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `DELETE /v1/me/templates/{id}`.

```json
{
  "ok": true
}
```

**400** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X DELETE "https://crossly.net/api/v1/product-feeds/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/product-feeds/{id}', {
  method: 'DELETE',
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
    "DELETE",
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
	req, _ := http.NewRequest("DELETE", "https://crossly.net/api/v1/product-feeds/{id}", nil)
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
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'DELETE');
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
req = Net::HTTP::Delete.new(uri)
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
    .method("DELETE", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Edit a feed: name, default format, enabled, listing filters, output settings.

**`PATCH https://crossly.net/api/v1/product-feeds/{id}`** — Edit a feed: name, default format, enabled, listing filters, output settings.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/product-feeds`.

```json
{
  "id": "string",
  "channel": "google",
  "channelLabel": "string",
  "name": "string",
  "format": "xml",
  "formats": [
    "xml"
  ],
  "enabled": true,
  "url": "string",
  "urls": {
    "xml": "string",
    "tsv": "string",
    "csv": "string"
  },
  "destination": "string",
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
    "includeListingIds": [
      "string"
    ],
    "excludeListingIds": [
      "string"
    ],
    "minPrice": 0,
    "maxPrice": 0,
    "includeOutOfStock": true
  },
  "settings": {
    "fallbackBrand": "string",
    "idPrefix": "string"
  },
  "tokenRotatedAt": "string",
  "lastFetchedAt": "string",
  "lastFetchedBy": "string",
  "fetchCount": 0,
  "lastItemCount": 0,
  "lastStats": {
    "items": 0,
    "itemsWithErrors": 0,
    "issues": {
      "missing_image": 0,
      "missing_title": 0,
      "missing_price": 0,
      "missing_description": 0,
      "missing_brand": 0,
      "missing_gtin": 0,
      "missing_category": 0,
      "invalid_gtin": 0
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X PATCH "https://crossly.net/api/v1/product-feeds/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/product-feeds/{id}', {
  method: 'PATCH',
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
    "PATCH",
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/product-feeds/{id}", nil)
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
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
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
req = Net::HTTP::Patch.new(uri)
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
    .method("PATCH", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Rotate the feed token. The old URL stops answering immediately; paste the new one into the channel.

**`POST https://crossly.net/api/v1/product-feeds/{id}/rotate`** — Rotate the feed token. The old URL stops answering immediately; paste the new one into the channel.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/product-feeds`.

```json
{
  "id": "string",
  "channel": "google",
  "channelLabel": "string",
  "name": "string",
  "format": "xml",
  "formats": [
    "xml"
  ],
  "enabled": true,
  "url": "string",
  "urls": {
    "xml": "string",
    "tsv": "string",
    "csv": "string"
  },
  "destination": "string",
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
    "includeListingIds": [
      "string"
    ],
    "excludeListingIds": [
      "string"
    ],
    "minPrice": 0,
    "maxPrice": 0,
    "includeOutOfStock": true
  },
  "settings": {
    "fallbackBrand": "string",
    "idPrefix": "string"
  },
  "tokenRotatedAt": "string",
  "lastFetchedAt": "string",
  "lastFetchedBy": "string",
  "fetchCount": 0,
  "lastItemCount": 0,
  "lastStats": {
    "items": 0,
    "itemsWithErrors": 0,
    "issues": {
      "missing_image": 0,
      "missing_title": 0,
      "missing_price": 0,
      "missing_description": 0,
      "missing_brand": 0,
      "missing_gtin": 0,
      "missing_category": 0,
      "invalid_gtin": 0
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X POST "https://crossly.net/api/v1/product-feeds/{id}/rotate" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/product-feeds/{id}/rotate', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/product-feeds/{id}/rotate",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/product-feeds/{id}/rotate", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/product-feeds/{id}/rotate');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/product-feeds/{id}/rotate')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/product-feeds/{id}/rotate"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-productfeeds](https://crossly.net/docs/ref-productfeeds). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
