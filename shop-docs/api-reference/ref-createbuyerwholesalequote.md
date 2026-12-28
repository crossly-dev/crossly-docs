<!-- Synced from https://crossly.net/shop/docs/ref-createbuyerwholesalequote.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Ask one seller for a quote: items [{ platformListingId, listingVariantId?, quantity, targetUnitPriceCents? }] (one seller per quote), optional catalogId, note, poReference.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-createbuyerwholesalequote](https://crossly.net/shop/docs/ref-createbuyerwholesalequote)**, the always-current version.

## Ask one seller for a quote: items [{ platformListingId, listingVariantId?, quantity, targetUnitPriceCents? }] (one seller per quote), optional catalogId, note, poReference.

**`POST https://crossly.net/api/v1/buyer/wholesale/quotes`** — Ask one seller for a quote: items [{ platformListingId, listingVariantId?, quantity, targetUnitPriceCents? }] (one seller per quote), optional catalogId, note, poReference.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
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
| `data.items` | BuyerWholesaleQuoteResponseDataItems[] | yes |  |
| `data.items.id` | string | yes |  |
| `data.items.platformListingId` | string | yes |  |
| `data.items.listingVariantId` | string | no |  |
| `data.items.slug` | string | no |  |
| `data.items.title` | string | no |  |
| `data.items.imageUrl` | string | no |  |
| `data.items.quantity` | number | yes |  |
| `data.items.targetUnitPriceCents` | number | no |  |
| `data.items.quotedUnitPriceCents` | number | no |  |

```json
{
  "data": {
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
}
```

**400** — Error

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X POST "https://crossly.net/api/v1/buyer/wholesale/quotes" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/wholesale/quotes', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/buyer/wholesale/quotes",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/wholesale/quotes", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/wholesale/quotes');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/buyer/wholesale/quotes')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/wholesale/quotes"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-createbuyerwholesalequote](https://crossly.net/shop/docs/ref-createbuyerwholesalequote). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
