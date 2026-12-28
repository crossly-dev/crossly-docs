<!-- Synced from https://crossly.net/docs/ref-listwholesaledrops.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your trade drops and pre-books: audience (trade = your approved trade buyers, catalog = whoever can open audienceCatalogId), kind (release | prebook), deposit, ship date, status, and for a pre-book its reservation totals (buyers, units, deposits taken, balances still to invoice).

> Read this page on crossly.net: **[crossly.net/docs/ref-listwholesaledrops](https://crossly.net/docs/ref-listwholesaledrops)**, the always-current version.

## Your trade drops and pre-books: audience (trade = your approved trade buyers, catalog = whoever can open audienceCatalogId), kind (release | prebook), deposit, ship date, status, and for a pre-book its reservation totals (buyers, units, deposits taken, balances still to invoice).

**`GET https://crossly.net/api/v1/wholesale/drops`** — Your trade drops and pre-books: audience (trade = your approved trade buyers, catalog = whoever can open audienceCatalogId), kind (release | prebook), deposit, ship date, status, and for a pre-book its reservation totals (buyers, units, deposits taken, balances still to invoice).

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
| `data` | ListWholesaleDropsItem[] | yes | The rows. |
| `data.config` | object | yes |  |
| `data.description` | string | no |  |
| `data.status` | string | yes |  |
| `data.format` | string | yes |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.partnerId` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.releasedAt` | string | no |  |
| `data.storefrontId` | string | no |  |
| `data.published` | boolean | yes |  |
| `data.endsAt` | string | no |  |
| `data.sellerUserId` | string | yes |  |
| `data.coverImageUrl` | string | no |  |
| `data.platformListingIds` | string[] | no |  |
| `data.dropAt` | string | yes |  |
| `data.wholesaleUnitCostCents` | number | no |  |
| `data.unitsPurchased` | number | no |  |
| `data.supplierName` | string | no |  |
| `data.poReference` | string | no |  |
| `data.retailUnitPriceCents` | number | no |  |
| `data.buyerApiEnabled` | boolean | yes |  |
| `data.perCustomerLimit` | number | no |  |
| `data.previewFrom` | string | no |  |
| `data.publishedAt` | string | no |  |
| `data.reviewNote` | string | no |  |
| `data.reviewedAt` | string | no |  |
| `data.placements` | string[] | yes |  |
| `data.announceAt` | string | no |  |
| `data.countdownAt` | string | no |  |
| `data.pausedAt` | string | no |  |
| `data.liveStreamId` | string | no |  |
| `data.eventId` | string | no |  |
| `data.spatialDropId` | string | no |  |
| `data.timezone` | string | no |  |
| `data.featuredStatus` | string | no |  |
| `data.audience` | string | yes |  |
| `data.audienceCatalogId` | string | no |  |
| `data.dropKind` | string | yes |  |
| `data.depositBps` | number | no |  |
| `data.shipBy` | string | no |  |
| `data.balanceNetDays` | number | no |  |
| `data.listingCount` | number | yes |  |
| `data.catalogName` | string | no |  |
| `data.reservations` | object | yes |  |
| `data.reservations.reservations` | number | yes |  |
| `data.reservations.buyers` | number | yes |  |
| `data.reservations.units` | number | yes |  |
| `data.reservations.depositCents` | number | yes |  |
| `data.reservations.balanceCents` | number | yes |  |
| `data.reservations.awaitingRelease` | number | yes |  |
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
curl -X GET "https://crossly.net/api/v1/wholesale/drops" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/wholesale/drops', {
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
    "https://crossly.net/api/v1/wholesale/drops",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/wholesale/drops", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/wholesale/drops');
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

uri = URI('https://crossly.net/api/v1/wholesale/drops')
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
    .uri(URI.create("https://crossly.net/api/v1/wholesale/drops"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listwholesaledrops](https://crossly.net/docs/ref-listwholesaledrops). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
