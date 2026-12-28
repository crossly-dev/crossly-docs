<!-- Synced from https://crossly.net/docs/ref-createwholesalecatalog.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a catalog. visibility public | public_prices_private (prices for approved buyers) | private_discoverable (listed, opened on approval) | link (anyone with the URL) | invite (named buyers only; "private" is accepted as invite); autoApprove never | verified | all; the cascade terms (minOrderQuantity, casePack, leadTimeDays, verifiedOnly, priceVisibility, maxPerOrder, backorder, restockEta, preset ids) default every item; listed advertises a public catalog in the wholesale directory (never its prices).

> Read this page on crossly.net: **[crossly.net/docs/ref-createwholesalecatalog](https://crossly.net/docs/ref-createwholesalecatalog)**, the always-current version.

## Create a catalog. visibility public | public_prices_private (prices for approved buyers) | private_discoverable (listed, opened on approval) | link (anyone with the URL) | invite (named buyers only; "private" is accepted as invite); autoApprove never | verified | all; the cascade terms (minOrderQuantity, casePack, leadTimeDays, verifiedOnly, priceVisibility, maxPerOrder, backorder, restockEta, preset ids) default every item; listed advertises a public catalog in the wholesale directory (never its prices).

**`POST https://crossly.net/api/v1/wholesale/catalogs`** — Create a catalog. visibility public | public_prices_private (prices for approved buyers) | private_discoverable (listed, opened on approval) | link (anyone with the URL) | invite (named buyers only; "private" is accepted as invite); autoApprove never | verified | all; the cascade terms (minOrderQuantity, casePack, leadTimeDays, verifiedOnly, priceVisibility, maxPerOrder, backorder, restockEta, preset ids) default every item; listed advertises a public catalog in the wholesale directory (never its prices).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `minOrderQuantity` | number | no |  |
| `casePack` | number | no |  |
| `restockEta` | string | no |  |
| `leadTimeDays` | number | no |  |
| `verifiedOnly` | boolean | no |  |
| `priceVisibility` | string | no | One of: `approved` \| `everyone`. |
| `returnPresetId` | string | no |  |
| `paymentPresetId` | string | no |  |
| `shippingPresetId` | string | no |  |
| `maxPerOrder` | number | no |  |
| `backorder` | string | no | One of: `allow` \| `no` \| `preorder`. |
| `slug` | string | no |  |
| `description` | string | no |  |
| `visibility` | string | no | `private` is the pre-1120 name for `invite` (old clients). One of: `link` \| `private` \| `public` \| `invite` \| `public_prices_private` \| `private_discoverable`. |
| `autoApprove` | string | no | One of: `all` \| `never` \| `verified`. |
| `minOrderCents` | number | no |  |
| `requiresBusinessVerification` | boolean | no |  |
| `coverImageUrl` | string | no |  |
| `listed` | boolean | no |  |
| `directoryCategories` | string[] | no |  |
| `shipsFromRegion` | string | no |  |
| `directoryBlurb` | string | no |  |

```json
{
  "name": "string",
  "minOrderQuantity": 0,
  "casePack": 0,
  "restockEta": "string",
  "leadTimeDays": 0,
  "verifiedOnly": true,
  "priceVisibility": "approved",
  "returnPresetId": "string",
  "paymentPresetId": "string",
  "shippingPresetId": "string",
  "maxPerOrder": 0,
  "backorder": "allow",
  "slug": "string",
  "description": "string",
  "visibility": "link",
  "autoApprove": "all",
  "minOrderCents": 0,
  "requiresBusinessVerification": true,
  "coverImageUrl": "string",
  "listed": true,
  "directoryCategories": [
    "string"
  ],
  "shipsFromRegion": "string",
  "directoryBlurb": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.description` | string | no |  |
| `data.id` | string | yes |  |
| `data.active` | boolean | yes |  |
| `data.name` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.slug` | string | yes |  |
| `data.storefrontId` | string | no |  |
| `data.listedAt` | string | no |  |
| `data.minOrderQuantity` | number | no |  |
| `data.visibility` | string | yes |  |
| `data.sellerUserId` | string | yes |  |
| `data.coverImageUrl` | string | no |  |
| `data.minOrderCents` | number | no |  |
| `data.listed` | boolean | yes |  |
| `data.shippingPresetId` | string | no |  |
| `data.returnPresetId` | string | no |  |
| `data.paymentPresetId` | string | no |  |
| `data.autoApprove` | string | yes |  |
| `data.requiresBusinessVerification` | boolean | yes |  |
| `data.directoryCategories` | string[] | yes |  |
| `data.shipsFromRegion` | string | no |  |
| `data.directoryBlurb` | string | no |  |
| `data.boostedUntil` | string | no |  |
| `data.casePack` | number | no |  |
| `data.leadTimeDays` | number | no |  |
| `data.verifiedOnly` | boolean | no |  |
| `data.priceVisibility` | string | no |  |
| `data.maxPerOrder` | number | no |  |
| `data.backorder` | string | no |  |
| `data.restockEta` | string | no |  |

```json
{
  "data": {
    "description": "string",
    "id": "string",
    "active": true,
    "name": "string",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z",
    "slug": "string",
    "storefrontId": "string",
    "listedAt": "2024-01-01T00:00:00Z",
    "minOrderQuantity": 0,
    "visibility": "string",
    "sellerUserId": "string",
    "coverImageUrl": "string",
    "minOrderCents": 0,
    "listed": true,
    "shippingPresetId": "string",
    "returnPresetId": "string",
    "paymentPresetId": "string",
    "autoApprove": "string",
    "requiresBusinessVerification": true,
    "directoryCategories": [
      "string"
    ],
    "shipsFromRegion": "string",
    "directoryBlurb": "string",
    "boostedUntil": "2024-01-01T00:00:00Z",
    "casePack": 0,
    "leadTimeDays": 0,
    "verifiedOnly": true,
    "priceVisibility": "string",
    "maxPerOrder": 0,
    "backorder": "string",
    "restockEta": "string"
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
curl -X POST "https://crossly.net/api/v1/wholesale/catalogs" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","minOrderQuantity":0,"casePack":0,"restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","slug":"string","description":"string","visibility":"link","autoApprove":"all","minOrderCents":0,"requiresBusinessVerification":true,"coverImageUrl":"string","listed":true,"directoryCategories":["string"],"shipsFromRegion":"string","directoryBlurb":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/wholesale/catalogs', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","minOrderQuantity":0,"casePack":0,"restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","slug":"string","description":"string","visibility":"link","autoApprove":"all","minOrderCents":0,"requiresBusinessVerification":true,"coverImageUrl":"string","listed":true,"directoryCategories":["string"],"shipsFromRegion":"string","directoryBlurb":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/wholesale/catalogs",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "minOrderQuantity": 0, "casePack": 0, "restockEta": "string", "leadTimeDays": 0, "verifiedOnly": True, "priceVisibility": "approved", "returnPresetId": "string", "paymentPresetId": "string", "shippingPresetId": "string", "maxPerOrder": 0, "backorder": "allow", "slug": "string", "description": "string", "visibility": "link", "autoApprove": "all", "minOrderCents": 0, "requiresBusinessVerification": True, "coverImageUrl": "string", "listed": True, "directoryCategories": ["string"], "shipsFromRegion": "string", "directoryBlurb": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/wholesale/catalogs", strings.NewReader(`{"name":"string","minOrderQuantity":0,"casePack":0,"restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","slug":"string","description":"string","visibility":"link","autoApprove":"all","minOrderCents":0,"requiresBusinessVerification":true,"coverImageUrl":"string","listed":true,"directoryCategories":["string"],"shipsFromRegion":"string","directoryBlurb":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/wholesale/catalogs');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","minOrderQuantity":0,"casePack":0,"restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","slug":"string","description":"string","visibility":"link","autoApprove":"all","minOrderCents":0,"requiresBusinessVerification":true,"coverImageUrl":"string","listed":true,"directoryCategories":["string"],"shipsFromRegion":"string","directoryBlurb":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/wholesale/catalogs')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","minOrderQuantity":0,"casePack":0,"restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","slug":"string","description":"string","visibility":"link","autoApprove":"all","minOrderCents":0,"requiresBusinessVerification":true,"coverImageUrl":"string","listed":true,"directoryCategories":["string"],"shipsFromRegion":"string","directoryBlurb":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/wholesale/catalogs"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"minOrderQuantity\":0,\"casePack\":0,\"restockEta\":\"string\",\"leadTimeDays\":0,\"verifiedOnly\":true,\"priceVisibility\":\"approved\",\"returnPresetId\":\"string\",\"paymentPresetId\":\"string\",\"shippingPresetId\":\"string\",\"maxPerOrder\":0,\"backorder\":\"allow\",\"slug\":\"string\",\"description\":\"string\",\"visibility\":\"link\",\"autoApprove\":\"all\",\"minOrderCents\":0,\"requiresBusinessVerification\":true,\"coverImageUrl\":\"string\",\"listed\":true,\"directoryCategories\":[\"string\"],\"shipsFromRegion\":\"string\",\"directoryBlurb\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createwholesalecatalog](https://crossly.net/docs/ref-createwholesalecatalog). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
