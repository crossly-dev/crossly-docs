<!-- Synced from https://crossly.net/docs/ref-listwholesalecatalogs.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your wholesale catalogs with item, buyer-grant and pending-request counts.

> Read this page on crossly.net: **[crossly.net/docs/ref-listwholesalecatalogs](https://crossly.net/docs/ref-listwholesalecatalogs)**, the always-current version.

## Your wholesale catalogs with item, buyer-grant and pending-request counts.

**`GET https://crossly.net/api/v1/wholesale/catalogs`** — Your wholesale catalogs with item, buyer-grant and pending-request counts.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListWholesaleCatalogsItem[] | yes | The rows. |
| `data.itemCount` | number | yes |  |
| `data.grantCount` | number | yes |  |
| `data.pendingRequests` | number | yes |  |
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
      "itemCount": 0,
      "grantCount": 0,
      "pendingRequests": 0,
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
curl -X GET "https://crossly.net/api/v1/wholesale/catalogs" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/wholesale/catalogs', {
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
    "https://crossly.net/api/v1/wholesale/catalogs",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/wholesale/catalogs", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/wholesale/catalogs');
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

uri = URI('https://crossly.net/api/v1/wholesale/catalogs')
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
    .uri(URI.create("https://crossly.net/api/v1/wholesale/catalogs"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listwholesalecatalogs](https://crossly.net/docs/ref-listwholesalecatalogs). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
