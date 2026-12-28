<!-- Synced from https://crossly.net/shop/docs/ref-getbuyerwholesaledrop.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One trade drop open to you: its listings once live (add one to your cart to reserve or buy it), and your reservations in it. 404 for a drop not open to you.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyerwholesaledrop](https://crossly.net/shop/docs/ref-getbuyerwholesaledrop)**, the always-current version.

## One trade drop open to you: its listings once live (add one to your cart to reserve or buy it), and your reservations in it. 404 for a drop not open to you.

**`GET https://crossly.net/api/v1/buyer/wholesale/drops/{id}`** — One trade drop open to you: its listings once live (add one to your cart to reserve or buy it), and your reservations in it. 404 for a drop not open to you.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.drop` | object | yes |  |
| `data.drop.id` | string | yes |  |
| `data.drop.name` | string | yes |  |
| `data.drop.description` | string | no |  |
| `data.drop.coverImageUrl` | string | no |  |
| `data.drop.status` | string | yes |  |
| `data.drop.audience` | string | yes |  |
| `data.drop.kind` | string | yes |  |
| `data.drop.depositBps` | number | no |  |
| `data.drop.shipBy` | string | no |  |
| `data.drop.balanceNetDays` | number | no |  |
| `data.drop.perCustomerLimit` | number | no |  |
| `data.drop.dropAt` | string | yes |  |
| `data.drop.endsAt` | string | no |  |
| `data.drop.sellerUserId` | string | yes |  |
| `data.drop.sellerName` | string | no |  |
| `data.drop.sellerUsername` | string | no |  |
| `data.drop.listingCount` | number | yes |  |
| `data.listings` | GetBuyerWholesaleDropResponseDataListings[] | yes |  |
| `data.listings.platformListingId` | string | yes |  |
| `data.listings.listingId` | string | yes |  |
| `data.listings.title` | string | no |  |
| `data.listings.imageUrl` | string | no |  |
| `data.listings.priceCents` | number | no |  |
| `data.listings.status` | string | yes |  |
| `data.listings.slug` | string | no | The Crossly listing's slug (platform_listings.platform_listing_id): what the cart adds by. |
| `data.listings.quantity` | number | no | Units the listing offers (null = untracked): a pre-book's reservable quantity. |
| `data.reservations` | GetBuyerWholesaleDropResponseDataReservations[] | yes |  |
| `data.reservations.id` | string | yes |  |
| `data.reservations.dropId` | string | yes |  |
| `data.reservations.buyerUserId` | string | yes |  |
| `data.reservations.buyerName` | string | no |  |
| `data.reservations.buyerEmail` | string | no |  |
| `data.reservations.platformListingId` | string | no |  |
| `data.reservations.title` | string | no |  |
| `data.reservations.quantity` | number | yes |  |
| `data.reservations.depositCents` | number | yes |  |
| `data.reservations.balanceCents` | number | yes |  |
| `data.reservations.status` | string | yes | One of: `cancelled` \| `failed` \| `paid` \| `awaiting_release` \| `invoiced`. |
| `data.reservations.invoiceId` | string | no |  |
| `data.reservations.invoiceNumber` | string | no |  |
| `data.reservations.balanceDueAt` | string | no |  |
| `data.reservations.createdAt` | string | yes |  |
| `data.reservedUnits` | number | yes |  |

```json
{
  "data": {
    "drop": {
      "id": "string",
      "name": "string",
      "description": "string",
      "coverImageUrl": "string",
      "status": "string",
      "audience": "string",
      "kind": "string",
      "depositBps": 0,
      "shipBy": "string",
      "balanceNetDays": 0,
      "perCustomerLimit": 0,
      "dropAt": "2024-01-01T00:00:00Z",
      "endsAt": "2024-01-01T00:00:00Z",
      "sellerUserId": "string",
      "sellerName": "string",
      "sellerUsername": "string",
      "listingCount": 0
    },
    "listings": [
      {
        "platformListingId": "string",
        "listingId": "string",
        "title": "string",
        "imageUrl": "string",
        "priceCents": 0,
        "status": "string",
        "slug": "string",
        "quantity": 0
      }
    ],
    "reservations": [
      {
        "id": "string",
        "dropId": "string",
        "buyerUserId": "string",
        "buyerName": "string",
        "buyerEmail": "string",
        "platformListingId": "string",
        "title": "string",
        "quantity": 0,
        "depositCents": 0,
        "balanceCents": 0,
        "status": "cancelled",
        "invoiceId": "string",
        "invoiceNumber": "string",
        "balanceDueAt": "2024-01-01T00:00:00Z",
        "createdAt": "2024-01-01T00:00:00Z"
      }
    ],
    "reservedUnits": 0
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
curl -X GET "https://crossly.net/api/v1/buyer/wholesale/drops/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/wholesale/drops/{id}', {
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
    "https://crossly.net/api/v1/buyer/wholesale/drops/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/wholesale/drops/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/wholesale/drops/{id}');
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

uri = URI('https://crossly.net/api/v1/buyer/wholesale/drops/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/wholesale/drops/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyerwholesaledrop](https://crossly.net/shop/docs/ref-getbuyerwholesaledrop). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
