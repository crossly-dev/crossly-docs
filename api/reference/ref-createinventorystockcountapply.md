<!-- Synced from https://crossly.net/docs/ref-createinventorystockcountapply.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Apply a stock count as a recount.

> Read this page on crossly.net: **[crossly.net/docs/ref-createinventorystockcountapply](https://crossly.net/docs/ref-createinventorystockcountapply)**, the always-current version.

## Apply a stock count as a recount.

**`POST https://crossly.net/api/v1/inventory/stock-counts/{id}/apply`** — Apply a stock count as a recount.

Moves each counted item by counted minus expected and closes the count (`applied`). `summary` says how many items moved, units added and removed, and units marked lost. 404 for a count that is not yours; 409 `stock_count_closed` for one already applied or cancelled.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `markMissingLost` | boolean | no | Mark identified units expected in the scope and never scanned as lost. Default false. |
| `onlyCounted` | boolean | no | Leave items nobody counted alone (a partial count). Default false: an uncounted item counts as 0. |
| `syncMarketplaces` | boolean | no | Push the new quantities to the marketplaces. Default true. |

```json
{
  "markMissingLost": true,
  "onlyCounted": true,
  "syncMarketplaces": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.count` | object | yes |  |
| `data.count.id` | string | yes |  |
| `data.count.storeId` | string | no |  |
| `data.count.scope` | string | yes | One of: `location` \| `all` \| `label`. |
| `data.count.scopeValue` | string | no | The location or label; null for `all`. |
| `data.count.name` | string | yes |  |
| `data.count.status` | string | yes | One of: `open` \| `cancelled` \| `applied` \| `reviewing`. |
| `data.count.note` | string | no |  |
| `data.count.itemLines` | number | yes | Item lines (unit lines are not counted here). |
| `data.count.countedLines` | number | yes | Item lines counted at least once (scanned or typed). |
| `data.count.createdAt` | string | yes |  |
| `data.count.updatedAt` | string | yes |  |
| `data.count.appliedAt` | string | no |  |
| `data.count.cancelledAt` | string | no |  |
| `data.count.applySummary` | object | no |  |
| `data.summary` | object | yes |  |
| `data.summary.itemsAdjusted` | number | yes |  |
| `data.summary.unitsAdded` | number | yes |  |
| `data.summary.unitsRemoved` | number | yes |  |
| `data.summary.unitsMarkedLost` | number | yes |  |
| `data.summary.onlyCounted` | boolean | yes |  |
| `data.bulkJobId` | string | no | The bulk job the marketplace cascade reports to; null when nothing moved or sync was off. |

```json
{
  "data": {
    "count": {
      "id": "string",
      "storeId": "string",
      "scope": "location",
      "scopeValue": "string",
      "name": "string",
      "status": "open",
      "note": "string",
      "itemLines": 0,
      "countedLines": 0,
      "createdAt": "string",
      "updatedAt": "string",
      "appliedAt": "string",
      "cancelledAt": "string",
      "applySummary": {
        "itemsAdjusted": 0,
        "unitsAdded": 0,
        "unitsRemoved": 0,
        "unitsMarkedLost": 0,
        "onlyCounted": true
      }
    },
    "summary": {
      "itemsAdjusted": 0,
      "unitsAdded": 0,
      "unitsRemoved": 0,
      "unitsMarkedLost": 0,
      "onlyCounted": true
    },
    "bulkJobId": "string"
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
curl -X POST "https://crossly.net/api/v1/inventory/stock-counts/{id}/apply" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"markMissingLost":true,"onlyCounted":true,"syncMarketplaces":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/inventory/stock-counts/{id}/apply', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"markMissingLost":true,"onlyCounted":true,"syncMarketplaces":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/inventory/stock-counts/{id}/apply",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"markMissingLost": True, "onlyCounted": True, "syncMarketplaces": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/inventory/stock-counts/{id}/apply", strings.NewReader(`{"markMissingLost":true,"onlyCounted":true,"syncMarketplaces":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/inventory/stock-counts/{id}/apply');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"markMissingLost":true,"onlyCounted":true,"syncMarketplaces":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/inventory/stock-counts/{id}/apply')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"markMissingLost":true,"onlyCounted":true,"syncMarketplaces":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/inventory/stock-counts/{id}/apply"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"markMissingLost\":true,\"onlyCounted\":true,\"syncMarketplaces\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createinventorystockcountapply](https://crossly.net/docs/ref-createinventorystockcountapply). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
