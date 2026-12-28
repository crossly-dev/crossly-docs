<!-- Synced from https://crossly.net/docs/ref-listwholesalequotes.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Quote requests (RFQ) from trade buyers: items with quantity and target price, your quoted prices and expiry. ?status=open lists the ones waiting on you or the buyer.

> Read this page on crossly.net: **[crossly.net/docs/ref-listwholesalequotes](https://crossly.net/docs/ref-listwholesalequotes)**, the always-current version.

## Quote requests (RFQ) from trade buyers: items with quantity and target price, your quoted prices and expiry. ?status=open lists the ones waiting on you or the buyer.

**`GET https://crossly.net/api/v1/wholesale/quotes`** — Quote requests (RFQ) from trade buyers: items with quantity and target price, your quoted prices and expiry. ?status=open lists the ones waiting on you or the buyer.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `status` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListWholesaleQuotesItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.status` | string | yes | One of: `expired` \| `accepted` \| `declined` \| `requested` \| `withdrawn` \| `answered`. |
| `data.buyerUserId` | string | yes |  |
| `data.buyerName` | string | no |  |
| `data.sellerUserId` | string | yes |  |
| `data.sellerName` | string | no |  |
| `data.storefrontId` | string | no |  |
| `data.catalogId` | string | no |  |
| `data.buyerNote` | string | no |  |
| `data.sellerNote` | string | no |  |
| `data.declineReason` | string | no |  |
| `data.poReference` | string | no |  |
| `data.answeredAt` | string | no |  |
| `data.expiresAt` | string | no |  |
| `data.acceptedAt` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.quotedTotalCents` | number | no | Sum of quoted price × quantity over quoted items; null before an answer. |
| `data.items` | ListWholesaleQuotesItemItems[] | yes |  |
| `data.items.id` | string | yes |  |
| `data.items.platformListingId` | string | yes |  |
| `data.items.listingVariantId` | string | no |  |
| `data.items.slug` | string | no |  |
| `data.items.title` | string | no |  |
| `data.items.imageUrl` | string | no |  |
| `data.items.quantity` | number | yes |  |
| `data.items.targetUnitPriceCents` | number | no |  |
| `data.items.quotedUnitPriceCents` | number | no |  |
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
      "status": "expired",
      "buyerUserId": "string",
      "buyerName": "string",
      "sellerUserId": "string",
      "sellerName": "string",
      "storefrontId": "string",
      "catalogId": "string",
      "buyerNote": "string",
      "sellerNote": "string",
      "declineReason": "string",
      "poReference": "string",
      "answeredAt": "string",
      "expiresAt": "string",
      "acceptedAt": "string",
      "createdAt": "string",
      "quotedTotalCents": 0,
      "items": [
        {
          "id": "string",
          "platformListingId": "string",
          "listingVariantId": "string",
          "slug": "string",
          "title": "string",
          "imageUrl": "string",
          "quantity": 0,
          "targetUnitPriceCents": 0,
          "quotedUnitPriceCents": 0
        }
      ]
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
curl -X GET "https://crossly.net/api/v1/wholesale/quotes" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/wholesale/quotes', {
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
    "https://crossly.net/api/v1/wholesale/quotes",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/wholesale/quotes", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/wholesale/quotes');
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

uri = URI('https://crossly.net/api/v1/wholesale/quotes')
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
    .uri(URI.create("https://crossly.net/api/v1/wholesale/quotes"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listwholesalequotes](https://crossly.net/docs/ref-listwholesalequotes). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
