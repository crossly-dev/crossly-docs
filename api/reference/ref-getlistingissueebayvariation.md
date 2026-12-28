<!-- Synced from https://crossly.net/docs/ref-getlistingissueebayvariation.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# An ebay_multi_variation issue's eBay variations, read live from eBay.

> Read this page on crossly.net: **[crossly.net/docs/ref-getlistingissueebayvariation](https://crossly.net/docs/ref-getlistingissueebayvariation)**, the always-current version.

## An ebay_multi_variation issue's eBay variations, read live from eBay.

**`GET https://crossly.net/api/v1/listings/issues/{key}/ebay-variations`** — An ebay_multi_variation issue's eBay variations, read live from eBay.

For an `ebay_multi_variation` issue (an eBay listing with variations that Crossly holds as one listing, so eBay refuses its price and stock updates). Returns { data: { key, itemId, title, url, axes, variations: [{ sku, specifics, label, price, currency, available, pictureUrl }], splitBlockedReason } }. Resolve it with POST /api/v1/listings/issues/:key/ebay-variations.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `key` | path | string | yes | The issue key (from GET /api/v1/listings/issues). |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.key` | string | yes |  |
| `data.itemId` | string | yes |  |
| `data.title` | string | no |  |
| `data.url` | string | no |  |
| `data.axes` | CreateVariationGroupGenerateMatrixRequestAxes[] | yes |  |
| `data.axes.name` | string | yes |  |
| `data.axes.values` | string[] | yes |  |
| `data.variations` | GetListingIssueEbayVariationResponseDataVariations[] | yes |  |
| `data.variations.sku` | string | no |  |
| `data.variations.specifics` | object | yes | { Size: 'M', Color: 'Red' } |
| `data.variations.label` | string | yes | "M / Red" |
| `data.variations.price` | number | no |  |
| `data.variations.currency` | string | no |  |
| `data.variations.available` | number | yes |  |
| `data.variations.pictureUrl` | string | no |  |
| `data.splitBlockedReason` | string | no | Why "Split into variations" cannot run (a variation without a SKU, …); null when it can. |

```json
{
  "data": {
    "key": "string",
    "itemId": "string",
    "title": "string",
    "url": "string",
    "axes": [
      {
        "name": "string",
        "values": [
          "string"
        ]
      }
    ],
    "variations": [
      {
        "sku": "string",
        "specifics": {},
        "label": "string",
        "price": 0,
        "currency": "string",
        "available": 0,
        "pictureUrl": "string"
      }
    ],
    "splitBlockedReason": "string"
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
curl -X GET "https://crossly.net/api/v1/listings/issues/{key}/ebay-variations" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/issues/{key}/ebay-variations', {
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
    "https://crossly.net/api/v1/listings/issues/{key}/ebay-variations",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/listings/issues/{key}/ebay-variations", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/issues/{key}/ebay-variations');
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

uri = URI('https://crossly.net/api/v1/listings/issues/{key}/ebay-variations')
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
    .uri(URI.create("https://crossly.net/api/v1/listings/issues/{key}/ebay-variations"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getlistingissueebayvariation](https://crossly.net/docs/ref-getlistingissueebayvariation). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
