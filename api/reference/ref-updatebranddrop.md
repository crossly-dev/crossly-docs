<!-- Synced from https://crossly.net/docs/ref-updatebranddrop.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Edit a brand drop and/or change its status: draft (withdraw / unschedule), pending_review (submit for review), scheduled (only with canSelfPublish — 403 drop_review_required otherwise), cancelled. Editing name, time or description of a reviewed drop sends it back to review. Live and finished drops cannot be changed.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatebranddrop](https://crossly.net/docs/ref-updatebranddrop)**, the always-current version.

## Edit a brand drop and/or change its status: draft (withdraw / unschedule), pending_review (submit for review), scheduled (only with canSelfPublish — 403 drop_review_required otherwise), cancelled. Editing name, time or description of a reviewed drop sends it back to review. Live and finished drops cannot be changed.

**`PATCH https://crossly.net/api/v1/brand-drops/{id}`** — Edit a brand drop and/or change its status: draft (withdraw / unschedule), pending_review (submit for review), scheduled (only with canSelfPublish — 403 drop_review_required otherwise), cancelled. Editing name, time or description of a reviewed drop sends it back to review. Live and finished drops cannot be changed.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | no |  |
| `description` | string | no |  |
| `coverImageUrl` | string | no |  |
| `dropAt` | string | no |  |
| `buyerApiEnabled` | boolean | no |  |
| `perCustomerLimit` | number | no |  |
| `previewFrom` | string | no |  |
| `endsAt` | string | no |  |
| `status` | string | no | One of: `draft` \| `cancelled` \| `scheduled` \| `pending_review`. |

```json
{
  "name": "string",
  "description": "string",
  "coverImageUrl": "string",
  "dropAt": "string",
  "buyerApiEnabled": true,
  "perCustomerLimit": 0,
  "previewFrom": "string",
  "endsAt": "string",
  "status": "draft"
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/brand-drops`.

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
    "listingCount": 0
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
curl -X PATCH "https://crossly.net/api/v1/brand-drops/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","description":"string","coverImageUrl":"string","dropAt":"string","buyerApiEnabled":true,"perCustomerLimit":0,"previewFrom":"string","endsAt":"string","status":"draft"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/brand-drops/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","description":"string","coverImageUrl":"string","dropAt":"string","buyerApiEnabled":true,"perCustomerLimit":0,"previewFrom":"string","endsAt":"string","status":"draft"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/brand-drops/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "description": "string", "coverImageUrl": "string", "dropAt": "string", "buyerApiEnabled": True, "perCustomerLimit": 0, "previewFrom": "string", "endsAt": "string", "status": "draft"},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/brand-drops/{id}", strings.NewReader(`{"name":"string","description":"string","coverImageUrl":"string","dropAt":"string","buyerApiEnabled":true,"perCustomerLimit":0,"previewFrom":"string","endsAt":"string","status":"draft"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/brand-drops/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","description":"string","coverImageUrl":"string","dropAt":"string","buyerApiEnabled":true,"perCustomerLimit":0,"previewFrom":"string","endsAt":"string","status":"draft"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/brand-drops/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","description":"string","coverImageUrl":"string","dropAt":"string","buyerApiEnabled":true,"perCustomerLimit":0,"previewFrom":"string","endsAt":"string","status":"draft"}'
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
    .uri(URI.create("https://crossly.net/api/v1/brand-drops/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"name\":\"string\",\"description\":\"string\",\"coverImageUrl\":\"string\",\"dropAt\":\"string\",\"buyerApiEnabled\":true,\"perCustomerLimit\":0,\"previewFrom\":\"string\",\"endsAt\":\"string\",\"status\":\"draft\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatebranddrop](https://crossly.net/docs/ref-updatebranddrop). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
