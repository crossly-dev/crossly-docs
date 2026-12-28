<!-- Synced from https://crossly.net/docs/ref-updatewholesalecatalogitem.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change many catalog items at once: items[] sets each row (trade price, MOQ, case pack, lead time, max per order, backorder, restock date, verified-only, price visibility, preset ids); or platformListingIds + set applies the same values to each, set.pctOffRetailBps pricing each from its retail price.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatewholesalecatalogitem](https://crossly.net/docs/ref-updatewholesalecatalogitem)**, the always-current version.

## Change many catalog items at once: items[] sets each row (trade price, MOQ, case pack, lead time, max per order, backorder, restock date, verified-only, price visibility, preset ids); or platformListingIds + set applies the same values to each, set.pctOffRetailBps pricing each from its retail price.

**`PATCH https://crossly.net/api/v1/wholesale/catalogs/{id}/items`** — Change many catalog items at once: items[] sets each row (trade price, MOQ, case pack, lead time, max per order, backorder, restock date, verified-only, price visibility, preset ids); or platformListingIds + set applies the same values to each, set.pctOffRetailBps pricing each from its retail price.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `items` | UpdateWholesaleCatalogItemRequestItems[] | no |  |
| `items.platformListingId` | string | yes |  |
| `items.restockEta` | string | no |  |
| `items.leadTimeDays` | number | no |  |
| `items.verifiedOnly` | boolean | no |  |
| `items.priceVisibility` | string | no | One of: `approved` \| `everyone`. |
| `items.returnPresetId` | string | no |  |
| `items.paymentPresetId` | string | no |  |
| `items.shippingPresetId` | string | no |  |
| `items.maxPerOrder` | number | no |  |
| `items.backorder` | string | no | One of: `allow` \| `no` \| `preorder`. |
| `items.wholesalePriceCents` | number | no |  |
| `items.minOrderQuantity` | number | no |  |
| `items.casePack` | number | no |  |
| `platformListingIds` | string[] | no |  |
| `set` | object | no |  |
| `set.pctOffRetailBps` | number | no |  |
| `set.restockEta` | string | no |  |
| `set.leadTimeDays` | number | no |  |
| `set.verifiedOnly` | boolean | no |  |
| `set.priceVisibility` | string | no | One of: `approved` \| `everyone`. |
| `set.returnPresetId` | string | no |  |
| `set.paymentPresetId` | string | no |  |
| `set.shippingPresetId` | string | no |  |
| `set.maxPerOrder` | number | no |  |
| `set.backorder` | string | no | One of: `allow` \| `no` \| `preorder`. |
| `set.wholesalePriceCents` | number | no |  |
| `set.minOrderQuantity` | number | no |  |
| `set.casePack` | number | no |  |

```json
{
  "items": [
    {
      "platformListingId": "string",
      "restockEta": "string",
      "leadTimeDays": 0,
      "verifiedOnly": true,
      "priceVisibility": "approved",
      "returnPresetId": "string",
      "paymentPresetId": "string",
      "shippingPresetId": "string",
      "maxPerOrder": 0,
      "backorder": "allow",
      "wholesalePriceCents": 0,
      "minOrderQuantity": 0,
      "casePack": 0
    }
  ],
  "platformListingIds": [
    "string"
  ],
  "set": {
    "pctOffRetailBps": 0,
    "restockEta": "string",
    "leadTimeDays": 0,
    "verifiedOnly": true,
    "priceVisibility": "approved",
    "returnPresetId": "string",
    "paymentPresetId": "string",
    "shippingPresetId": "string",
    "maxPerOrder": 0,
    "backorder": "allow",
    "wholesalePriceCents": 0,
    "minOrderQuantity": 0,
    "casePack": 0
  }
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.updated` | number | yes |  |
| `data.missing` | string[] | yes |  |

```json
{
  "data": {
    "updated": 0,
    "missing": [
      "string"
    ]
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
curl -X PATCH "https://crossly.net/api/v1/wholesale/catalogs/{id}/items" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"items":[{"platformListingId":"string","restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","wholesalePriceCents":0,"minOrderQuantity":0,"casePack":0}],"platformListingIds":["string"],"set":{"pctOffRetailBps":0,"restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","wholesalePriceCents":0,"minOrderQuantity":0,"casePack":0}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/wholesale/catalogs/{id}/items', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"items":[{"platformListingId":"string","restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","wholesalePriceCents":0,"minOrderQuantity":0,"casePack":0}],"platformListingIds":["string"],"set":{"pctOffRetailBps":0,"restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","wholesalePriceCents":0,"minOrderQuantity":0,"casePack":0}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/wholesale/catalogs/{id}/items",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"items": [{"platformListingId": "string", "restockEta": "string", "leadTimeDays": 0, "verifiedOnly": True, "priceVisibility": "approved", "returnPresetId": "string", "paymentPresetId": "string", "shippingPresetId": "string", "maxPerOrder": 0, "backorder": "allow", "wholesalePriceCents": 0, "minOrderQuantity": 0, "casePack": 0}], "platformListingIds": ["string"], "set": {"pctOffRetailBps": 0, "restockEta": "string", "leadTimeDays": 0, "verifiedOnly": True, "priceVisibility": "approved", "returnPresetId": "string", "paymentPresetId": "string", "shippingPresetId": "string", "maxPerOrder": 0, "backorder": "allow", "wholesalePriceCents": 0, "minOrderQuantity": 0, "casePack": 0}},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/wholesale/catalogs/{id}/items", strings.NewReader(`{"items":[{"platformListingId":"string","restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","wholesalePriceCents":0,"minOrderQuantity":0,"casePack":0}],"platformListingIds":["string"],"set":{"pctOffRetailBps":0,"restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","wholesalePriceCents":0,"minOrderQuantity":0,"casePack":0}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/wholesale/catalogs/{id}/items');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"items":[{"platformListingId":"string","restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","wholesalePriceCents":0,"minOrderQuantity":0,"casePack":0}],"platformListingIds":["string"],"set":{"pctOffRetailBps":0,"restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","wholesalePriceCents":0,"minOrderQuantity":0,"casePack":0}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/wholesale/catalogs/{id}/items')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"items":[{"platformListingId":"string","restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","wholesalePriceCents":0,"minOrderQuantity":0,"casePack":0}],"platformListingIds":["string"],"set":{"pctOffRetailBps":0,"restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","wholesalePriceCents":0,"minOrderQuantity":0,"casePack":0}}'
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
    .uri(URI.create("https://crossly.net/api/v1/wholesale/catalogs/{id}/items"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"items\":[{\"platformListingId\":\"string\",\"restockEta\":\"string\",\"leadTimeDays\":0,\"verifiedOnly\":true,\"priceVisibility\":\"approved\",\"returnPresetId\":\"string\",\"paymentPresetId\":\"string\",\"shippingPresetId\":\"string\",\"maxPerOrder\":0,\"backorder\":\"allow\",\"wholesalePriceCents\":0,\"minOrderQuantity\":0,\"casePack\":0}],\"platformListingIds\":[\"string\"],\"set\":{\"pctOffRetailBps\":0,\"restockEta\":\"string\",\"leadTimeDays\":0,\"verifiedOnly\":true,\"priceVisibility\":\"approved\",\"returnPresetId\":\"string\",\"paymentPresetId\":\"string\",\"shippingPresetId\":\"string\",\"maxPerOrder\":0,\"backorder\":\"allow\",\"wholesalePriceCents\":0,\"minOrderQuantity\":0,\"casePack\":0}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatewholesalecatalogitem](https://crossly.net/docs/ref-updatewholesalecatalogitem). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
