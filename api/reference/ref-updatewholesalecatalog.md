<!-- Synced from https://crossly.net/docs/ref-updatewholesalecatalog.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Edit a catalog: name, slug, description, cover image, visibility, opening-order minimum, trade gate, directory listing, active.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatewholesalecatalog](https://crossly.net/docs/ref-updatewholesalecatalog)**, the always-current version.

## Edit a catalog: name, slug, description, cover image, visibility, opening-order minimum, trade gate, directory listing, active.

**`PATCH https://crossly.net/api/v1/wholesale/catalogs/{id}`** — Edit a catalog: name, slug, description, cover image, visibility, opening-order minimum, trade gate, directory listing, active.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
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
| `name` | string | no |  |
| `slug` | string | no |  |
| `description` | string | no |  |
| `autoApprove` | string | no | One of: `all` \| `never` \| `verified`. |
| `requiresBusinessVerification` | boolean | no |  |
| `coverImageUrl` | string | no |  |
| `listed` | boolean | no |  |
| `directoryCategories` | string[] | no |  |
| `shipsFromRegion` | string | no |  |
| `directoryBlurb` | string | no |  |
| `active` | boolean | no |  |
| `minOrderCents` | number | no |  |
| `visibility` | string | no | One of: `link` \| `private` \| `public` \| `invite` \| `public_prices_private` \| `private_discoverable`. |

```json
{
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
  "name": "string",
  "slug": "string",
  "description": "string",
  "autoApprove": "all",
  "requiresBusinessVerification": true,
  "coverImageUrl": "string",
  "listed": true,
  "directoryCategories": [
    "string"
  ],
  "shipsFromRegion": "string",
  "directoryBlurb": "string",
  "active": true,
  "minOrderCents": 0,
  "visibility": "link"
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/wholesale/catalogs`.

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
curl -X PATCH "https://crossly.net/api/v1/wholesale/catalogs/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"minOrderQuantity":0,"casePack":0,"restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","name":"string","slug":"string","description":"string","autoApprove":"all","requiresBusinessVerification":true,"coverImageUrl":"string","listed":true,"directoryCategories":["string"],"shipsFromRegion":"string","directoryBlurb":"string","active":true,"minOrderCents":0,"visibility":"link"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/wholesale/catalogs/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"minOrderQuantity":0,"casePack":0,"restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","name":"string","slug":"string","description":"string","autoApprove":"all","requiresBusinessVerification":true,"coverImageUrl":"string","listed":true,"directoryCategories":["string"],"shipsFromRegion":"string","directoryBlurb":"string","active":true,"minOrderCents":0,"visibility":"link"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/wholesale/catalogs/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"minOrderQuantity": 0, "casePack": 0, "restockEta": "string", "leadTimeDays": 0, "verifiedOnly": True, "priceVisibility": "approved", "returnPresetId": "string", "paymentPresetId": "string", "shippingPresetId": "string", "maxPerOrder": 0, "backorder": "allow", "name": "string", "slug": "string", "description": "string", "autoApprove": "all", "requiresBusinessVerification": True, "coverImageUrl": "string", "listed": True, "directoryCategories": ["string"], "shipsFromRegion": "string", "directoryBlurb": "string", "active": True, "minOrderCents": 0, "visibility": "link"},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/wholesale/catalogs/{id}", strings.NewReader(`{"minOrderQuantity":0,"casePack":0,"restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","name":"string","slug":"string","description":"string","autoApprove":"all","requiresBusinessVerification":true,"coverImageUrl":"string","listed":true,"directoryCategories":["string"],"shipsFromRegion":"string","directoryBlurb":"string","active":true,"minOrderCents":0,"visibility":"link"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/wholesale/catalogs/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"minOrderQuantity":0,"casePack":0,"restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","name":"string","slug":"string","description":"string","autoApprove":"all","requiresBusinessVerification":true,"coverImageUrl":"string","listed":true,"directoryCategories":["string"],"shipsFromRegion":"string","directoryBlurb":"string","active":true,"minOrderCents":0,"visibility":"link"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/wholesale/catalogs/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"minOrderQuantity":0,"casePack":0,"restockEta":"string","leadTimeDays":0,"verifiedOnly":true,"priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","maxPerOrder":0,"backorder":"allow","name":"string","slug":"string","description":"string","autoApprove":"all","requiresBusinessVerification":true,"coverImageUrl":"string","listed":true,"directoryCategories":["string"],"shipsFromRegion":"string","directoryBlurb":"string","active":true,"minOrderCents":0,"visibility":"link"}'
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
    .uri(URI.create("https://crossly.net/api/v1/wholesale/catalogs/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"minOrderQuantity\":0,\"casePack\":0,\"restockEta\":\"string\",\"leadTimeDays\":0,\"verifiedOnly\":true,\"priceVisibility\":\"approved\",\"returnPresetId\":\"string\",\"paymentPresetId\":\"string\",\"shippingPresetId\":\"string\",\"maxPerOrder\":0,\"backorder\":\"allow\",\"name\":\"string\",\"slug\":\"string\",\"description\":\"string\",\"autoApprove\":\"all\",\"requiresBusinessVerification\":true,\"coverImageUrl\":\"string\",\"listed\":true,\"directoryCategories\":[\"string\"],\"shipsFromRegion\":\"string\",\"directoryBlurb\":\"string\",\"active\":true,\"minOrderCents\":0,\"visibility\":\"link\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatewholesalecatalog](https://crossly.net/docs/ref-updatewholesalecatalog). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
