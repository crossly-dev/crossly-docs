<!-- Synced from https://crossly.net/docs/ref-getcataloglookup.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Live Crossly offers for a product identifier (barcode, style code, LEGO set…).

> Read this page on crossly.net: **[crossly.net/docs/ref-getcataloglookup](https://crossly.net/docs/ref-getcataloglookup)**, the always-current version.

## Live Crossly offers for a product identifier (barcode, style code, LEGO set…).

**`GET https://crossly.net/api/v1/catalog/lookup`** — Live Crossly offers for a product identifier (barcode, style code, LEGO set…).

Identifier-first: a GTIN is validated against its GS1 check digit and every length is normalised to 14 digits before lookup, so a UPC-A and its EAN-13 twin resolve to the same product. There is no fuzzy fallback — an identifier we cannot validate returns nothing rather than a guess.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `namespace` | query | string | yes |  |
| `value` | query | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.identifier` | object | yes |  |
| `data.identifier.namespace` | string | yes | One of: `gtin` \| `style_code` \| `lego_set` \| `tcgplayer` \| `discogs` \| `asin`. |
| `data.identifier.value` | string | yes |  |
| `data.offers` | GetCatalogLookupResponseDataOffers[] | yes |  |
| `data.offers.kind` | string | yes | One of: `listing` \| `ask`. |
| `data.offers.priceCents` | number | yes |  |
| `data.offers.currency` | string | yes |  |
| `data.offers.condition` | string | no |  |
| `data.offers.title` | string | no |  |
| `data.offers.imageUrl` | string | no |  |
| `data.offers.url` | string | yes |  |
| `data.offers.listingSlug` | string | no | Null on an order-book ask, which is a price rather than a purchasable listing. |
| `data.offers.available` | number | no |  |
| `data.offers.catalog` | object | no |  |
| `meta` | object | yes |  |
| `meta.count` | number | yes |  |
| `meta.truncatedAt` | number | yes | Cheapest first, and capped — say so rather than let a caller infer this is everything Crossly holds. |
| `meta.identifiersAccepted` | number | yes |  |

```json
{
  "data": {
    "identifier": {
      "namespace": "gtin",
      "value": "string"
    },
    "offers": [
      {
        "kind": "listing",
        "priceCents": 0,
        "currency": "string",
        "condition": "string",
        "title": "string",
        "imageUrl": "string",
        "url": "string",
        "listingSlug": "string",
        "available": 0,
        "catalog": {
          "skuId": "string",
          "name": "string",
          "brand": "string"
        }
      }
    ]
  },
  "meta": {
    "count": 0,
    "truncatedAt": 0,
    "identifiersAccepted": 0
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
curl -X GET "https://crossly.net/api/v1/catalog/lookup?namespace=gtin&value=<value>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/catalog/lookup?namespace=gtin&value=<value>', {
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
    "https://crossly.net/api/v1/catalog/lookup?namespace=gtin&value=<value>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/catalog/lookup?namespace=gtin&value=<value>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/catalog/lookup?namespace=gtin&value=<value>');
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

uri = URI('https://crossly.net/api/v1/catalog/lookup?namespace=gtin&value=<value>')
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
    .uri(URI.create("https://crossly.net/api/v1/catalog/lookup?namespace=gtin&value=<value>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getcataloglookup](https://crossly.net/docs/ref-getcataloglookup). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
