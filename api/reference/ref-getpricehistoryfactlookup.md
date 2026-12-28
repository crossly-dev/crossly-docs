<!-- Synced from https://crossly.net/docs/ref-getpricehistoryfactlookup.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A listing-ready draft for a barcode, brand + MPN or store product link.

> Read this page on crossly.net: **[crossly.net/docs/ref-getpricehistoryfactlookup](https://crossly.net/docs/ref-getpricehistoryfactlookup)**, the always-current version.

## A listing-ready draft for a barcode, brand + MPN or store product link.

**`GET https://crossly.net/api/v1/price-history/facts/lookup`** — A listing-ready draft for a barcode, brand + MPN or store product link.

Returns title (<= 80 chars), brand, description (bullets then description), https images, category path, weightGrams, dimensionsMm (mm), a condition suggestion, attributes, identifiers and `provenance` (the store each field came from). Pass exactly one of `gtin`, `mpn` (with `brand`) or `url`. 404 when Crossly has no product data for the item yet; nothing is fetched on the spot.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `gtin` | query | string | no | UPC / EAN / GTIN barcode (8, 12, 13 or 14 digits). |
| `mpn` | query | string | no | Manufacturer part number. Needs `brand`. |
| `brand` | query | string | no | Brand name, only together with `mpn`. |
| `url` | query | string | no | An https product page link of a supported store. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `productId` | string | yes |  |
| `matchedBy` | string | yes | How the product was found. One of: `url` \| `gtin` \| `mpn`. |
| `title` | string | yes |  |
| `brand` | string | no |  |
| `description` | string | yes | Bullets as "- " lines, a blank line, then the description. |
| `images` | string[] | yes | https image urls, best first. |
| `categoryPath` | string[] | yes |  |
| `weightGrams` | number | no |  |
| `dimensionsMm` | object | no |  |
| `dimensionsMm.l` | number | yes |  |
| `dimensionsMm.w` | number | yes |  |
| `dimensionsMm.h` | number | yes |  |
| `condition` | object | yes |  |
| `condition.suggested` | string | yes | One of: `new` \| `open_box` \| `refurb` \| `used` \| `graded` \| `unknown`. |
| `condition.basis` | string | yes |  |
| `attributes` | object | yes |  |
| `attributes.color` | string | no |  |
| `attributes.size` | string | no |  |
| `attributes.material` | string | no |  |
| `attributes.countryOfOrigin` | string | no |  |
| `identifiers` | object | yes |  |
| `identifiers.gtins` | string[] | yes |  |
| `identifiers.mpn` | string | no |  |
| `identifiers.sku` | string | no |  |
| `identifiers.model` | string | no |  |
| `provenance` | object | yes | Which store each draft field came from (field name to source id(s)). |
| `sources` | string[] | yes |  |
| `updatedAt` | string | no |  |

```json
{
  "productId": "string",
  "matchedBy": "url",
  "title": "string",
  "brand": "string",
  "description": "string",
  "images": [
    "string"
  ],
  "categoryPath": [
    "string"
  ],
  "weightGrams": 0,
  "dimensionsMm": {
    "l": 0,
    "w": 0,
    "h": 0
  },
  "condition": {
    "suggested": "new",
    "basis": "string"
  },
  "attributes": {
    "color": "string",
    "size": "string",
    "material": "string",
    "countryOfOrigin": "string"
  },
  "identifiers": {
    "gtins": [
      "string"
    ],
    "mpn": "string",
    "sku": "string",
    "model": "string"
  },
  "provenance": {},
  "sources": [
    "string"
  ],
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
curl -X GET "https://crossly.net/api/v1/price-history/facts/lookup" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/price-history/facts/lookup', {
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
    "https://crossly.net/api/v1/price-history/facts/lookup",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/price-history/facts/lookup", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/price-history/facts/lookup');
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

uri = URI('https://crossly.net/api/v1/price-history/facts/lookup')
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
    .uri(URI.create("https://crossly.net/api/v1/price-history/facts/lookup"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getpricehistoryfactlookup](https://crossly.net/docs/ref-getpricehistoryfactlookup). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
