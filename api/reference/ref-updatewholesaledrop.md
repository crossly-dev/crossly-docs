<!-- Synced from https://crossly.net/docs/ref-updatewholesaledrop.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Edit a trade drop (any create field but kind), schedule it (status "scheduled", with dropAt in the future) or cancel it. A live drop can only be cancelled or have endsAt / perCustomerLimit changed.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatewholesaledrop](https://crossly.net/docs/ref-updatewholesaledrop)**, the always-current version.

## Edit a trade drop (any create field but kind), schedule it (status "scheduled", with dropAt in the future) or cancel it. A live drop can only be cancelled or have endsAt / perCustomerLimit changed.

**`PATCH https://crossly.net/api/v1/wholesale/drops/{id}`** — Edit a trade drop (any create field but kind), schedule it (status "scheduled", with dropAt in the future) or cancel it. A live drop can only be cancelled or have endsAt / perCustomerLimit changed.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `status` | string | no | One of: `draft` \| `cancelled` \| `scheduled`. |
| `name` | string | no |  |
| `description` | string | no |  |
| `coverImageUrl` | string | no |  |
| `dropAt` | string | no |  |
| `endsAt` | string | no |  |
| `audience` | string | no | One of: `catalog` \| `trade`. |
| `audienceCatalogId` | string | no |  |
| `depositBps` | number | no |  |
| `shipBy` | string | no |  |
| `balanceNetDays` | number | no |  |
| `perCustomerLimit` | number | no |  |
| `listingIds` | string[] | no | Master listing ids (the seller's listings); each must be on Crossly. |
| `platformListingIds` | string[] | no | Or the Crossly listing rows (platform listing ids, as the Hub's inventory picker has them). |

```json
{
  "status": "draft",
  "name": "string",
  "description": "string",
  "coverImageUrl": "string",
  "dropAt": "string",
  "endsAt": "string",
  "audience": "catalog",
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

Fields: as for `200` of `POST /v1/wholesale/drops`.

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
curl -X PATCH "https://crossly.net/api/v1/wholesale/drops/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"status":"draft","name":"string","description":"string","coverImageUrl":"string","dropAt":"string","endsAt":"string","audience":"catalog","audienceCatalogId":"string","depositBps":0,"shipBy":"string","balanceNetDays":0,"perCustomerLimit":0,"listingIds":["string"],"platformListingIds":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/wholesale/drops/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"status":"draft","name":"string","description":"string","coverImageUrl":"string","dropAt":"string","endsAt":"string","audience":"catalog","audienceCatalogId":"string","depositBps":0,"shipBy":"string","balanceNetDays":0,"perCustomerLimit":0,"listingIds":["string"],"platformListingIds":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/wholesale/drops/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"status": "draft", "name": "string", "description": "string", "coverImageUrl": "string", "dropAt": "string", "endsAt": "string", "audience": "catalog", "audienceCatalogId": "string", "depositBps": 0, "shipBy": "string", "balanceNetDays": 0, "perCustomerLimit": 0, "listingIds": ["string"], "platformListingIds": ["string"]},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/wholesale/drops/{id}", strings.NewReader(`{"status":"draft","name":"string","description":"string","coverImageUrl":"string","dropAt":"string","endsAt":"string","audience":"catalog","audienceCatalogId":"string","depositBps":0,"shipBy":"string","balanceNetDays":0,"perCustomerLimit":0,"listingIds":["string"],"platformListingIds":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/wholesale/drops/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"status":"draft","name":"string","description":"string","coverImageUrl":"string","dropAt":"string","endsAt":"string","audience":"catalog","audienceCatalogId":"string","depositBps":0,"shipBy":"string","balanceNetDays":0,"perCustomerLimit":0,"listingIds":["string"],"platformListingIds":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/wholesale/drops/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"status":"draft","name":"string","description":"string","coverImageUrl":"string","dropAt":"string","endsAt":"string","audience":"catalog","audienceCatalogId":"string","depositBps":0,"shipBy":"string","balanceNetDays":0,"perCustomerLimit":0,"listingIds":["string"],"platformListingIds":["string"]}'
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
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"status\":\"draft\",\"name\":\"string\",\"description\":\"string\",\"coverImageUrl\":\"string\",\"dropAt\":\"string\",\"endsAt\":\"string\",\"audience\":\"catalog\",\"audienceCatalogId\":\"string\",\"depositBps\":0,\"shipBy\":\"string\",\"balanceNetDays\":0,\"perCustomerLimit\":0,\"listingIds\":[\"string\"],\"platformListingIds\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatewholesaledrop](https://crossly.net/docs/ref-updatewholesaledrop). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
