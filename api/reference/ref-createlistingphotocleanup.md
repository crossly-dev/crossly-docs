<!-- Synced from https://crossly.net/docs/ref-createlistingphotocleanup.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Clean up listing photos in bulk: remove the background, white or colour background, auto-crop, square, shadow. Each edited photo becomes a new photo; the one it replaced is kept and can be put back. Metered against the plan's monthly photo edits (failed photos are free). Returns a jobId to poll.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingphotocleanup](https://crossly.net/docs/ref-createlistingphotocleanup)**, the always-current version.

## Clean up listing photos in bulk: remove the background, white or colour background, auto-crop, square, shadow. Each edited photo becomes a new photo; the one it replaced is kept and can be put back. Metered against the plan's monthly photo edits (failed photos are free). Returns a jobId to poll.

**`POST https://crossly.net/api/v1/listings/photos/cleanup`** — Clean up listing photos in bulk: remove the background, white or colour background, auto-crop, square, shadow. Each edited photo becomes a new photo; the one it replaced is kept and can be put back. Metered against the plan's monthly photo edits (failed photos are free). Returns a jobId to poll.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `listingIds` | string[] | no |  |
| `bulkBatchId` | string | no |  |
| `batchItemIds` | string[] | no |  |
| `ops` | string[] | yes | remove_bg, white_bg, color_bg:#rrggbb, auto_crop, square_pad, shadow (one background at most). |
| `photoScope` | string | no | One of: `cover` \| `all`. |
| `pushToMarketplaces` | boolean | no |  |

```json
{
  "listingIds": [
    "string"
  ],
  "bulkBatchId": "string",
  "batchItemIds": [
    "string"
  ],
  "ops": [
    "string"
  ],
  "photoScope": "cover",
  "pushToMarketplaces": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `jobId` | string | yes |  |
| `targets` | number | yes | Listings or batch items queued. |
| `photos` | number | yes | Photos the job will try (the scope applied to each target's photos). |
| `ops` | string[] | yes |  |
| `remainingEdits` | number | no | This month's photo edits left on the plan after this job, at most; null = unlimited. |

```json
{
  "jobId": "string",
  "targets": 0,
  "photos": 0,
  "ops": [
    "string"
  ],
  "remainingEdits": 0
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
curl -X POST "https://crossly.net/api/v1/listings/photos/cleanup" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"listingIds":["string"],"bulkBatchId":"string","batchItemIds":["string"],"ops":["string"],"photoScope":"cover","pushToMarketplaces":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/photos/cleanup', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"listingIds":["string"],"bulkBatchId":"string","batchItemIds":["string"],"ops":["string"],"photoScope":"cover","pushToMarketplaces":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/photos/cleanup",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"listingIds": ["string"], "bulkBatchId": "string", "batchItemIds": ["string"], "ops": ["string"], "photoScope": "cover", "pushToMarketplaces": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/photos/cleanup", strings.NewReader(`{"listingIds":["string"],"bulkBatchId":"string","batchItemIds":["string"],"ops":["string"],"photoScope":"cover","pushToMarketplaces":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/photos/cleanup');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"listingIds":["string"],"bulkBatchId":"string","batchItemIds":["string"],"ops":["string"],"photoScope":"cover","pushToMarketplaces":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/photos/cleanup')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"listingIds":["string"],"bulkBatchId":"string","batchItemIds":["string"],"ops":["string"],"photoScope":"cover","pushToMarketplaces":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/photos/cleanup"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"listingIds\":[\"string\"],\"bulkBatchId\":\"string\",\"batchItemIds\":[\"string\"],\"ops\":[\"string\"],\"photoScope\":\"cover\",\"pushToMarketplaces\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingphotocleanup](https://crossly.net/docs/ref-createlistingphotocleanup). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
