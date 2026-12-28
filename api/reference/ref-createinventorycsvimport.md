<!-- Synced from https://crossly.net/docs/ref-createinventorycsvimport.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Import a CSV. Rows whose sku matches an existing item update it; others are added. Pass dryRun to preview.

> Read this page on crossly.net: **[crossly.net/docs/ref-createinventorycsvimport](https://crossly.net/docs/ref-createinventorycsvimport)**, the always-current version.

## Import a CSV. Rows whose sku matches an existing item update it; others are added. Pass dryRun to preview.

**`POST https://crossly.net/api/v1/inventory/csv/import`** — Import a CSV. Rows whose sku matches an existing item update it; others are added. Pass dryRun to preview.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `csv` | string | yes |  |
| `dryRun` | boolean | no |  |

```json
{
  "csv": "string",
  "dryRun": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `problems` | CreateInventoryCsvImportResponseProblems[] | yes |  |
| `problems.line` | number | yes | 1-based, and counting the header — so it matches what the seller sees in their spreadsheet. Off-by-one here makes every error unfindable. |
| `problems.message` | string | yes |  |
| `problemCount` | number | yes |  |
| `maxRows` | number | yes |  |
| `created` | number | yes | New items written — or, on a dry run, that WOULD be written. |
| `updated` | number | yes | Existing items updated by SKU — or, on a dry run, that would be. |
| `usable` | number | yes | Rows that can be imported: `created + updated + skippedOverLimit`. Zero means the file has nothing usable in it. |
| `totalRows` | number | yes |  |
| `listingsCreated` | number | yes |  |
| `skippedOverLimit` | number | yes | New rows left out because the monthly item limit was reached. |
| `capacity` | object | yes |  |
| `capacity.limit` | number | no | Items the plan allows per calendar month. `null` = unlimited. |
| `capacity.used` | number | yes | Items already created this month, before this import. |
| `capacity.remaining` | number | no | New items this import may still add. `null` = unlimited. |
| `capacity.tier` | string | yes |  |
| `dryRun` | boolean | yes | True when nothing was written — a preview pass. |
| `rows` | CreateInventoryCsvImportResponseRows[] | no | Per-row outcome, in file order — only when the caller asked (`withRows`). |
| `rows.line` | number | yes |  |
| `rows.action` | string | yes | One of: `update` \| `over` \| `create`. |
| `rows.itemId` | string | no | Set after a commit: the item written. On a dry run, only for an update of an item already on file. |
| `rows.listingId` | string | no | Set after a commit, on a create: the draft listing that holds the row's price. |

```json
{
  "problems": [
    {
      "line": 0,
      "message": "string"
    }
  ],
  "problemCount": 0,
  "maxRows": 0,
  "created": 0,
  "updated": 0,
  "usable": 0,
  "totalRows": 0,
  "listingsCreated": 0,
  "skippedOverLimit": 0,
  "capacity": {
    "limit": 0,
    "used": 0,
    "remaining": 0,
    "tier": "string"
  },
  "dryRun": true,
  "rows": [
    {
      "line": 0,
      "action": "update",
      "itemId": "string",
      "listingId": "string"
    }
  ]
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
curl -X POST "https://crossly.net/api/v1/inventory/csv/import" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"csv":"string","dryRun":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/inventory/csv/import', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"csv":"string","dryRun":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/inventory/csv/import",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"csv": "string", "dryRun": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/inventory/csv/import", strings.NewReader(`{"csv":"string","dryRun":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/inventory/csv/import');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"csv":"string","dryRun":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/inventory/csv/import')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"csv":"string","dryRun":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/inventory/csv/import"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"csv\":\"string\",\"dryRun\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createinventorycsvimport](https://crossly.net/docs/ref-createinventorycsvimport). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
