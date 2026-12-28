<!-- Synced from https://crossly.net/docs/ref-createinventorybulkdelete.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Bulk delete inventory items (delinks listings).

> Read this page on crossly.net: **[crossly.net/docs/ref-createinventorybulkdelete](https://crossly.net/docs/ref-createinventorybulkdelete)**, the always-current version.

## Bulk delete inventory items (delinks listings).

**`POST https://crossly.net/api/v1/inventory/bulk-delete`** — Bulk delete inventory items (delinks listings).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `ids` | string[] | yes |  |
| `force` | boolean | no |  |
| `deleteListings` | boolean | no |  |

```json
{
  "ids": [
    "string"
  ],
  "force": true,
  "deleteListings": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `deleted` | number | yes |  |
| `deletedIds` | string[] | yes |  |
| `refused` | CreateInventoryBulkDeleteResponseRefused[] | yes | Items NOT deleted: a live listing Crossly may not end (action authority). |
| `refused.inventoryItemId` | string | yes |  |
| `refused.platform` | string | yes |  |
| `refused.platformListingDbId` | string | yes |  |
| `refused.listingId` | string | yes |  |
| `refused.code` | string | yes |  |
| `refused.reason` | string | yes |  |
| `relayed` | number | yes | Live rows handed to their managing app as delist commands. |
| `bulkJobId` | string | yes |  |
| `success` | boolean | yes |  |

```json
{
  "deleted": 0,
  "deletedIds": [
    "string"
  ],
  "refused": [
    {
      "inventoryItemId": "string",
      "platform": "string",
      "platformListingDbId": "string",
      "listingId": "string",
      "code": "string",
      "reason": "string"
    }
  ],
  "relayed": 0,
  "bulkJobId": "string",
  "success": true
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
curl -X POST "https://crossly.net/api/v1/inventory/bulk-delete" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"ids":["string"],"force":true,"deleteListings":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/inventory/bulk-delete', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"ids":["string"],"force":true,"deleteListings":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/inventory/bulk-delete",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"ids": ["string"], "force": True, "deleteListings": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/inventory/bulk-delete", strings.NewReader(`{"ids":["string"],"force":true,"deleteListings":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/inventory/bulk-delete');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"ids":["string"],"force":true,"deleteListings":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/inventory/bulk-delete')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"ids":["string"],"force":true,"deleteListings":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/inventory/bulk-delete"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"ids\":[\"string\"],\"force\":true,\"deleteListings\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createinventorybulkdelete](https://crossly.net/docs/ref-createinventorybulkdelete). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
