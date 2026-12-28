<!-- Synced from https://crossly.net/docs/ref-getwholesaledrop.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One trade drop with its listings and, for a pre-book, every reservation: buyer, item, quantity, deposit, balance, status and the balance invoice once released.

> Read this page on crossly.net: **[crossly.net/docs/ref-getwholesaledrop](https://crossly.net/docs/ref-getwholesaledrop)**, the always-current version.

## One trade drop with its listings and, for a pre-book, every reservation: buyer, item, quantity, deposit, balance, status and the balance invoice once released.

**`GET https://crossly.net/api/v1/wholesale/drops/{id}`** — One trade drop with its listings and, for a pre-book, every reservation: buyer, item, quantity, deposit, balance, status and the balance invoice once released.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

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
| `data.drop.config` | object | yes |  |
| `data.drop.description` | string | no |  |
| `data.drop.status` | string | yes |  |
| `data.drop.format` | string | yes |  |
| `data.drop.id` | string | yes |  |
| `data.drop.name` | string | yes |  |
| `data.drop.partnerId` | string | no |  |
| `data.drop.createdAt` | string | yes |  |
| `data.drop.updatedAt` | string | yes |  |
| `data.drop.releasedAt` | string | no |  |
| `data.drop.storefrontId` | string | no |  |
| `data.drop.published` | boolean | yes |  |
| `data.drop.endsAt` | string | no |  |
| `data.drop.sellerUserId` | string | yes |  |
| `data.drop.coverImageUrl` | string | no |  |
| `data.drop.platformListingIds` | string[] | no |  |
| `data.drop.dropAt` | string | yes |  |
| `data.drop.wholesaleUnitCostCents` | number | no |  |
| `data.drop.unitsPurchased` | number | no |  |
| `data.drop.supplierName` | string | no |  |
| `data.drop.poReference` | string | no |  |
| `data.drop.retailUnitPriceCents` | number | no |  |
| `data.drop.buyerApiEnabled` | boolean | yes |  |
| `data.drop.perCustomerLimit` | number | no |  |
| `data.drop.previewFrom` | string | no |  |
| `data.drop.publishedAt` | string | no |  |
| `data.drop.reviewNote` | string | no |  |
| `data.drop.reviewedAt` | string | no |  |
| `data.drop.placements` | string[] | yes |  |
| `data.drop.announceAt` | string | no |  |
| `data.drop.countdownAt` | string | no |  |
| `data.drop.pausedAt` | string | no |  |
| `data.drop.liveStreamId` | string | no |  |
| `data.drop.eventId` | string | no |  |
| `data.drop.spatialDropId` | string | no |  |
| `data.drop.timezone` | string | no |  |
| `data.drop.featuredStatus` | string | no |  |
| `data.drop.audience` | string | yes |  |
| `data.drop.audienceCatalogId` | string | no |  |
| `data.drop.dropKind` | string | yes |  |
| `data.drop.depositBps` | number | no |  |
| `data.drop.shipBy` | string | no |  |
| `data.drop.balanceNetDays` | number | no |  |
| `data.drop.listingCount` | number | yes |  |
| `data.drop.catalogName` | string | no |  |
| `data.drop.reservations` | object | yes |  |
| `data.listings` | ListBrandDropListingsItem[] | yes |  |
| `data.listings.platformListingId` | string | yes |  |
| `data.listings.listingId` | string | yes |  |
| `data.listings.title` | string | no |  |
| `data.listings.imageUrl` | string | no |  |
| `data.listings.priceCents` | number | no |  |
| `data.listings.status` | string | yes |  |
| `data.listings.slug` | string | no | The Crossly listing's slug (platform_listings.platform_listing_id): what the cart adds by. |
| `data.listings.quantity` | number | no | Units the listing offers (null = untracked): a pre-book's reservable quantity. |
| `data.reservations` | GetWholesaleDropResponseDataReservations[] | yes |  |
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

```json
{
  "data": {
    "drop": {
      "config": {},
      "description": "string",
      "status": "string",
      "format": "string",
      "id": "string",
      "name": "string",
      "partnerId": "string",
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z",
      "releasedAt": "2024-01-01T00:00:00Z",
      "storefrontId": "string",
      "published": true,
      "endsAt": "2024-01-01T00:00:00Z",
      "sellerUserId": "string",
      "coverImageUrl": "string",
      "platformListingIds": [
        "string"
      ],
      "dropAt": "2024-01-01T00:00:00Z",
      "wholesaleUnitCostCents": 0,
      "unitsPurchased": 0,
      "supplierName": "string",
      "poReference": "string",
      "retailUnitPriceCents": 0,
      "buyerApiEnabled": true,
      "perCustomerLimit": 0,
      "previewFrom": "2024-01-01T00:00:00Z",
      "publishedAt": "2024-01-01T00:00:00Z",
      "reviewNote": "string",
      "reviewedAt": "2024-01-01T00:00:00Z",
      "placements": [
        "string"
      ],
      "announceAt": "2024-01-01T00:00:00Z",
      "countdownAt": "2024-01-01T00:00:00Z",
      "pausedAt": "2024-01-01T00:00:00Z",
      "liveStreamId": "string",
      "eventId": "string",
      "spatialDropId": "string",
      "timezone": "string",
      "featuredStatus": "string",
      "audience": "string",
      "audienceCatalogId": "string",
      "dropKind": "string",
      "depositBps": 0,
      "shipBy": "string",
      "balanceNetDays": 0,
      "listingCount": 0,
      "catalogName": "string",
      "reservations": {
        "reservations": 0,
        "buyers": 0,
        "units": 0,
        "depositCents": 0,
        "balanceCents": 0,
        "awaitingRelease": 0
      }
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
curl -X GET "https://crossly.net/api/v1/wholesale/drops/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/wholesale/drops/{id}', {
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
    "https://crossly.net/api/v1/wholesale/drops/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/wholesale/drops/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/wholesale/drops/{id}');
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

uri = URI('https://crossly.net/api/v1/wholesale/drops/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/wholesale/drops/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getwholesaledrop](https://crossly.net/docs/ref-getwholesaledrop). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
