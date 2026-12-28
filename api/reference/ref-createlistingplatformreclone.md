<!-- Synced from https://crossly.net/docs/ref-createlistingplatformreclone.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# End this marketplace item and relist it under Crossly. Requires consent: true.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingplatformreclone](https://crossly.net/docs/ref-createlistingplatformreclone)**, the always-current version.

## End this marketplace item and relist it under Crossly. Requires consent: true.

**`POST https://crossly.net/api/v1/listings/{id}/platforms/{platform}/reclone`** — End this marketplace item and relist it under Crossly. Requires consent: true.

Loses the item's watchers, sold count, sales history, Promoted Listings and open offers; the item number changes. Refused while an order awaits fulfilment or an auction has bids. The new listing is published only after the old one is confirmed ended.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |
| `platform` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `consent` | boolean | yes |  |
| `acceptPendingOffers` | boolean | no |  |
| `returnTo` | string | no |  |

```json
{
  "consent": true,
  "acceptPendingOffers": true,
  "returnTo": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `listingId` | string | yes |  |
| `platform` | string | yes |  |
| `oldExternalId` | string | yes |  |
| `newExternalId` | string | no |  |
| `state` | string | yes | One of: `completed` \| `cancelled` \| `failed` \| `ending` \| `awaiting_seller` \| `confirming_end` \| `publishing`. |
| `endMethod` | string | yes | One of: `seller` \| `direct` \| `relay`. |
| `message` | string | no | Seller-facing line for awaiting_seller / failed. |
| `createdAt` | string | yes |  |
| `updatedAt` | string | yes |  |

```json
{
  "id": "string",
  "listingId": "string",
  "platform": "string",
  "oldExternalId": "string",
  "newExternalId": "string",
  "state": "completed",
  "endMethod": "seller",
  "message": "string",
  "createdAt": "string",
  "updatedAt": "string"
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
curl -X POST "https://crossly.net/api/v1/listings/{id}/platforms/{platform}/reclone" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"consent":true,"acceptPendingOffers":true,"returnTo":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/{id}/platforms/{platform}/reclone', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"consent":true,"acceptPendingOffers":true,"returnTo":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/{id}/platforms/{platform}/reclone",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"consent": True, "acceptPendingOffers": True, "returnTo": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/{id}/platforms/{platform}/reclone", strings.NewReader(`{"consent":true,"acceptPendingOffers":true,"returnTo":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/{id}/platforms/{platform}/reclone');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"consent":true,"acceptPendingOffers":true,"returnTo":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/{id}/platforms/{platform}/reclone')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"consent":true,"acceptPendingOffers":true,"returnTo":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/{id}/platforms/{platform}/reclone"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"consent\":true,\"acceptPendingOffers\":true,\"returnTo\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingplatformreclone](https://crossly.net/docs/ref-createlistingplatformreclone). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
