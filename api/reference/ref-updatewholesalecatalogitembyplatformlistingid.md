<!-- Synced from https://crossly.net/docs/ref-updatewholesalecatalogitembyplatformlistingid.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change one item's trade price and its own trade terms in this catalog (MOQ, case pack, lead time, max per order, backorder, restock date, verified-only, price visibility, preset ids). null clears = inherit from the catalog.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatewholesalecatalogitembyplatformlistingid](https://crossly.net/docs/ref-updatewholesalecatalogitembyplatformlistingid)**, the always-current version.

## Change one item's trade price and its own trade terms in this catalog (MOQ, case pack, lead time, max per order, backorder, restock date, verified-only, price visibility, preset ids). null clears = inherit from the catalog.

**`PATCH https://crossly.net/api/v1/wholesale/catalogs/{id}/items/{platformListingId}`** — Change one item's trade price and its own trade terms in this catalog (MOQ, case pack, lead time, max per order, backorder, restock date, verified-only, price visibility, preset ids). null clears = inherit from the catalog.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |
| `platformListingId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `restockEta` | string | no |  |
| `leadTimeDays` | number | no |  |
| `verifiedOnly` | boolean | no |  |
| `priceVisibility` | string | no | One of: `approved` \| `everyone`. |
| `returnPresetId` | string | no |  |
| `paymentPresetId` | string | no |  |
| `shippingPresetId` | string | no |  |
| `maxPerOrder` | number | no |  |
| `backorder` | string | no | One of: `allow` \| `no` \| `preorder`. |
| `wholesalePriceCents` | number | no |  |
| `minOrderQuantity` | number | no |  |
| `casePack` | number | no |  |

```json
{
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
```

### Responses

**200** — OK

Fields: as for `200` of `DELETE /v1/variation-groups/{id}`.

```json
{
  "data": {
    "ok": true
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
curl -X PATCH "https://crossly.net/api/v1/wholesale/catalogs/{id}/items/{platformListingId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","wholesalePriceCents":0,"minOrderQuantity":0,"casePack":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/wholesale/catalogs/{id}/items/{platformListingId}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","wholesalePriceCents":0,"minOrderQuantity":0,"casePack":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/wholesale/catalogs/{id}/items/{platformListingId}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"restockEta": "string", "leadTimeDays": 0, "verifiedOnly": True, "priceVisibility": "approved", "returnPresetId": "string", "paymentPresetId": "string", "shippingPresetId": "string", "maxPerOrder": 0, "backorder": "allow", "wholesalePriceCents": 0, "minOrderQuantity": 0, "casePack": 0},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/wholesale/catalogs/{id}/items/{platformListingId}", strings.NewReader(`{"restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","wholesalePriceCents":0,"minOrderQuantity":0,"casePack":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/wholesale/catalogs/{id}/items/{platformListingId}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","wholesalePriceCents":0,"minOrderQuantity":0,"casePack":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/wholesale/catalogs/{id}/items/{platformListingId}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","wholesalePriceCents":0,"minOrderQuantity":0,"casePack":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/wholesale/catalogs/{id}/items/{platformListingId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"restockEta\":\"string\",\"leadTimeDays\":0,\"verifiedOnly\":true,\"priceVisibility\":\"approved\",\"returnPresetId\":\"string\",\"paymentPresetId\":\"string\",\"shippingPresetId\":\"string\",\"maxPerOrder\":0,\"backorder\":\"allow\",\"wholesalePriceCents\":0,\"minOrderQuantity\":0,\"casePack\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatewholesalecatalogitembyplatformlistingid](https://crossly.net/docs/ref-updatewholesalecatalogitembyplatformlistingid). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
