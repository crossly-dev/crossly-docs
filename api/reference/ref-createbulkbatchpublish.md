<!-- Synced from https://crossly.net/docs/ref-createbulkbatchpublish.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Publish reviewed items: drafts only (default) or live on destinations; adds quantity to an existing matching listing.

> Read this page on crossly.net: **[crossly.net/docs/ref-createbulkbatchpublish](https://crossly.net/docs/ref-createbulkbatchpublish)**, the always-current version.

## Publish reviewed items: drafts only (default) or live on destinations; adds quantity to an existing matching listing.

**`POST https://crossly.net/api/v1/bulk-batches/{id}/publish`** — Publish reviewed items: drafts only (default) or live on destinations; adds quantity to an existing matching listing.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `itemIds` | string[] | no | Omit = every publishable row (resolved + drafted). |
| `destinations` | string[] | no | 'crossly' (Market) and/or connected platform ids. Empty = drafts only. |
| `live` | boolean | no | false = drafts only (nothing goes live); true = publish to destinations now. |
| `mergeDuplicates` | boolean | no | Add quantity to an existing matching listing instead of making a twin. Default on. |

```json
{
  "itemIds": [
    "string"
  ],
  "destinations": [
    "string"
  ],
  "live": true,
  "mergeDuplicates": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `listingIds` | string[] | yes | Every listing the publish produced or added to. |
| `published` | number | yes | New listings created. |
| `merged` | CreateBulkBatchPublishResponseMerged[] | yes | Rows that added quantity to an existing listing instead of a twin. |
| `merged.itemId` | string | yes |  |
| `merged.listingId` | string | yes |  |
| `merged.addedQuantity` | number | yes |  |
| `skipped` | CreateBulkBatchPublishResponseSkipped[] | yes |  |
| `skipped.itemId` | string | yes |  |
| `skipped.reason` | string | yes |  |
| `mergedCount` | number | yes | merged.length, for clients that only show a count. |
| `bulkJobId` | string | no | The tracked crosspost (live only); null for drafts only. |
| `jobId` | string | no | = bulkJobId (the seller app's name). |
| `live` | boolean | yes |  |
| `destinations` | string[] | yes |  |

```json
{
  "listingIds": [
    "string"
  ],
  "published": 0,
  "merged": [
    {
      "itemId": "string",
      "listingId": "string",
      "addedQuantity": 0
    }
  ],
  "skipped": [
    {
      "itemId": "string",
      "reason": "string"
    }
  ],
  "mergedCount": 0,
  "bulkJobId": "string",
  "jobId": "string",
  "live": true,
  "destinations": [
    "string"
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
curl -X POST "https://crossly.net/api/v1/bulk-batches/{id}/publish" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"itemIds":["string"],"destinations":["string"],"live":true,"mergeDuplicates":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/bulk-batches/{id}/publish', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"itemIds":["string"],"destinations":["string"],"live":true,"mergeDuplicates":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/bulk-batches/{id}/publish",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"itemIds": ["string"], "destinations": ["string"], "live": True, "mergeDuplicates": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/bulk-batches/{id}/publish", strings.NewReader(`{"itemIds":["string"],"destinations":["string"],"live":true,"mergeDuplicates":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/bulk-batches/{id}/publish');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"itemIds":["string"],"destinations":["string"],"live":true,"mergeDuplicates":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/bulk-batches/{id}/publish')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"itemIds":["string"],"destinations":["string"],"live":true,"mergeDuplicates":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/bulk-batches/{id}/publish"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"itemIds\":[\"string\"],\"destinations\":[\"string\"],\"live\":true,\"mergeDuplicates\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createbulkbatchpublish](https://crossly.net/docs/ref-createbulkbatchpublish). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
