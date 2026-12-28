<!-- Synced from https://crossly.net/docs/ref-createwholesaledrop.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a draft trade drop: name, dropAt (ISO; when it opens), audience trade|catalog (+ audienceCatalogId), kind release|prebook. A pre-book needs depositBps (100-9900) and shipBy (YYYY-MM-DD), and takes balanceNetDays (0-90) for the balance invoice. listingIds are your listing ids, each on Crossly. A pre-book makes its listings pre-orders, so buyers pay the deposit at checkout. Schedule it with PATCH status "scheduled".

> Read this page on crossly.net: **[crossly.net/docs/ref-createwholesaledrop](https://crossly.net/docs/ref-createwholesaledrop)**, the always-current version.

## Create a draft trade drop: name, dropAt (ISO; when it opens), audience trade|catalog (+ audienceCatalogId), kind release|prebook. A pre-book needs depositBps (100-9900) and shipBy (YYYY-MM-DD), and takes balanceNetDays (0-90) for the balance invoice. listingIds are your listing ids, each on Crossly. A pre-book makes its listings pre-orders, so buyers pay the deposit at checkout. Schedule it with PATCH status "scheduled".

**`POST https://crossly.net/api/v1/wholesale/drops`** — Create a draft trade drop: name, dropAt (ISO; when it opens), audience trade|catalog (+ audienceCatalogId), kind release|prebook. A pre-book needs depositBps (100-9900) and shipBy (YYYY-MM-DD), and takes balanceNetDays (0-90) for the balance invoice. listingIds are your listing ids, each on Crossly. A pre-book makes its listings pre-orders, so buyers pay the deposit at checkout. Schedule it with PATCH status "scheduled".

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `dropAt` | string | yes |  |
| `audience` | string | yes | One of: `catalog` \| `trade`. |
| `kind` | string | no | One of: `release` \| `prebook`. |
| `description` | string | no |  |
| `coverImageUrl` | string | no |  |
| `endsAt` | string | no |  |
| `audienceCatalogId` | string | no |  |
| `depositBps` | number | no |  |
| `shipBy` | string | no |  |
| `balanceNetDays` | number | no |  |
| `perCustomerLimit` | number | no |  |
| `listingIds` | string[] | no | Master listing ids (the seller's listings); each must be on Crossly. |
| `platformListingIds` | string[] | no | Or the Crossly listing rows (platform listing ids, as the Hub's inventory picker has them). |

```json
{
  "name": "string",
  "dropAt": "string",
  "audience": "catalog",
  "kind": "release",
  "description": "string",
  "coverImageUrl": "string",
  "endsAt": "string",
  "audienceCatalogId": "string",
  "depositBps": 0,
  "shipBy": "string",
  "balanceNetDays": 0,
  "perCustomerLimit": 0,
  "listingIds": [
    "string"
  ],
  "platformListingIds": [
    "string"
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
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

```json
{
  "data": {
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
    "catalogName": "string"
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
curl -X POST "https://crossly.net/api/v1/wholesale/drops" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","dropAt":"string","audience":"catalog","kind":"release","description":"string","coverImageUrl":"string","endsAt":"string","audienceCatalogId":"string","depositBps":0,"shipBy":"string","balanceNetDays":0,"perCustomerLimit":0,"listingIds":["string"],"platformListingIds":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/wholesale/drops', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","dropAt":"string","audience":"catalog","kind":"release","description":"string","coverImageUrl":"string","endsAt":"string","audienceCatalogId":"string","depositBps":0,"shipBy":"string","balanceNetDays":0,"perCustomerLimit":0,"listingIds":["string"],"platformListingIds":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/wholesale/drops",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "dropAt": "string", "audience": "catalog", "kind": "release", "description": "string", "coverImageUrl": "string", "endsAt": "string", "audienceCatalogId": "string", "depositBps": 0, "shipBy": "string", "balanceNetDays": 0, "perCustomerLimit": 0, "listingIds": ["string"], "platformListingIds": ["string"]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/wholesale/drops", strings.NewReader(`{"name":"string","dropAt":"string","audience":"catalog","kind":"release","description":"string","coverImageUrl":"string","endsAt":"string","audienceCatalogId":"string","depositBps":0,"shipBy":"string","balanceNetDays":0,"perCustomerLimit":0,"listingIds":["string"],"platformListingIds":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/wholesale/drops');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","dropAt":"string","audience":"catalog","kind":"release","description":"string","coverImageUrl":"string","endsAt":"string","audienceCatalogId":"string","depositBps":0,"shipBy":"string","balanceNetDays":0,"perCustomerLimit":0,"listingIds":["string"],"platformListingIds":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/wholesale/drops')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","dropAt":"string","audience":"catalog","kind":"release","description":"string","coverImageUrl":"string","endsAt":"string","audienceCatalogId":"string","depositBps":0,"shipBy":"string","balanceNetDays":0,"perCustomerLimit":0,"listingIds":["string"],"platformListingIds":["string"]}'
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
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"dropAt\":\"string\",\"audience\":\"catalog\",\"kind\":\"release\",\"description\":\"string\",\"coverImageUrl\":\"string\",\"endsAt\":\"string\",\"audienceCatalogId\":\"string\",\"depositBps\":0,\"shipBy\":\"string\",\"balanceNetDays\":0,\"perCustomerLimit\":0,\"listingIds\":[\"string\"],\"platformListingIds\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createwholesaledrop](https://crossly.net/docs/ref-createwholesaledrop). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
