<!-- Synced from https://crossly.net/docs/ref-getproductfeedreport.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Validate a feed: counts per issue, items with errors (held back) and warnings (sent, limited reach), sample items, store domain and currency.

> Read this page on crossly.net: **[crossly.net/docs/ref-getproductfeedreport](https://crossly.net/docs/ref-getproductfeedreport)**, the always-current version.

## Validate a feed: counts per issue, items with errors (held back) and warnings (sent, limited reach), sample items, store domain and currency.

**`GET https://crossly.net/api/v1/product-feeds/{id}/report`** — Validate a feed: counts per issue, items with errors (held back) and warnings (sent, limited reach), sample items, store domain and currency.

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
| `stats` | object | yes |  |
| `stats.items` | number | yes |  |
| `stats.itemsWithErrors` | number | yes | Items written with at least one error-severity issue (the channel will reject them). |
| `stats.issues` | object | yes |  |
| `stats.issues.invalid_link` | number | no |  |
| `stats.issues.missing_image` | number | no |  |
| `stats.issues.missing_title` | number | no |  |
| `stats.issues.missing_price` | number | no |  |
| `stats.issues.missing_description` | number | no |  |
| `stats.issues.missing_brand` | number | no |  |
| `stats.issues.missing_gtin` | number | no |  |
| `stats.issues.missing_category` | number | no |  |
| `stats.issues.invalid_gtin` | number | no |  |
| `stats.issues.missing_link` | number | no |  |
| `stats.issues.title_too_long` | number | no |  |
| `stats.issues.description_too_long` | number | no |  |
| `stats.generatedAt` | string | yes |  |
| `scanned` | number | yes | Rows scanned; equals stats.items + stats.itemsWithErrors. |
| `truncated` | boolean | yes | True when the catalogue is bigger than the scan cap and the counts cover only the first part. |
| `items` | GetProductFeedIssueResponseItems[] | yes | Items with at least one issue (errors first), capped. |
| `items.listingId` | string | yes |  |
| `items.itemId` | string | yes |  |
| `items.title` | string | yes |  |
| `items.link` | string | yes |  |
| `items.included` | boolean | yes |  |
| `items.issues` | object[] | yes |  |
| `items.overridden` | boolean | yes | True when the seller set an override for this listing in this feed. |
| `sample` | GetProductFeedReportResponseSample[] | yes | The first few items exactly as the channel will receive them. |
| `sample.id` | string | yes |  |
| `sample.title` | string | yes |  |
| `sample.description` | string | yes |  |
| `sample.link` | string | yes |  |
| `sample.imageLink` | string | no |  |
| `sample.additionalImageLinks` | string[] | yes |  |
| `sample.price` | string | no | "12.50 USD" (or the feed's currency). |
| `sample.salePrice` | string | no |  |
| `sample.salePriceEffectiveDate` | string | no | ISO 8601 interval "start/end" when a sale runs. |
| `sample.availability` | string | yes | One of: `out_of_stock` \| `in_stock`. |
| `sample.quantity` | number | yes |  |
| `sample.condition` | string | yes | One of: `new` \| `used` \| `refurbished`. |
| `sample.brand` | string | no |  |
| `sample.gtin` | string | no |  |
| `sample.mpn` | string | no |  |
| `sample.googleProductCategory` | string | no | Google's taxonomy id when our category maps to one. |
| `sample.productType` | string | no | Our own category path, "Main > Sub > Leaf". |
| `sample.itemGroupId` | string | no |  |
| `sample.sku` | string | no |  |
| `sample.color` | string | no |  |
| `sample.size` | string | no |  |
| `sample.material` | string | no |  |
| `sample.gender` | string | no | One of: `male` \| `female` \| `unisex`. |
| `sample.shippingWeight` | string | no | "1.5 lb". |
| `sample.identifierExists` | boolean | yes |  |
| `sample.customLabels` | string[] | yes | custom_label_0..4 (mapping or per-item override). |
| `sample.shipping` | object[] | yes | Per-item shipping rates, already in the feed's currency ("4.95 USD"). |
| `sample.tags` | string[] | yes | The listing's tags and dates, for generic feeds. |
| `sample.publishedAt` | string | no |  |
| `sample.updatedAt` | string | no |  |
| `sample.extra` | object | yes | Values a field mapping produced for columns that have no typed field (generic feeds). |
| `sample.issues` | object[] | yes |  |
| `store` | object | yes | The store the feed is built for and its domain. |
| `store.id` | string | no |  |
| `store.name` | string | no |  |
| `store.domain` | string | no |  |
| `store.url` | string | yes |  |
| `currency` | object | yes | The currency prices go out in, and when it had to fall back to USD, the one asked for. |
| `currency.code` | string | yes |  |
| `currency.rate` | number | yes |  |
| `currency.asOf` | string | no |  |
| `currency.fallbackFrom` | string | no |  |

```json
{
  "stats": {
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
      ],
      "overridden": true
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
      "availability": "out_of_stock",
      "quantity": 0,
      "condition": "new",
      "brand": "string",
      "gtin": "string",
      "mpn": "string",
      "googleProductCategory": "string",
      "productType": "string",
      "itemGroupId": "string",
      "sku": "string",
      "color": "string",
      "size": "string",
      "material": "string",
      "gender": "male",
      "shippingWeight": "string",
      "identifierExists": true,
      "customLabels": [
        "string"
      ],
      "shipping": [
        {}
      ],
      "tags": [
        "string"
      ],
      "publishedAt": "string",
      "updatedAt": "string",
      "extra": {},
      "issues": [
        {}
      ]
    }
  ],
  "store": {
    "id": "string",
    "name": "string",
    "domain": "string",
    "url": "string"
  },
  "currency": {
    "code": "string",
    "rate": 0,
    "asOf": "string",
    "fallbackFrom": "string"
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

---

<sub>Source: [https://crossly.net/docs/ref-getproductfeedreport](https://crossly.net/docs/ref-getproductfeedreport). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
