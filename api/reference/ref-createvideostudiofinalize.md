<!-- Synced from https://crossly.net/docs/ref-createvideostudiofinalize.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Check an uploaded listing video (exists, MP4, size) and, with listingId, set it as that listing's video.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvideostudiofinalize](https://crossly.net/docs/ref-createvideostudiofinalize)**, the always-current version.

## Check an uploaded listing video (exists, MP4, size) and, with listingId, set it as that listing's video.

**`POST https://crossly.net/api/v1/video-studio/finalize`** — Check an uploaded listing video (exists, MP4, size) and, with listingId, set it as that listing's video.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `objectKey` | string | yes |  |
| `listingId` | string | no |  |
| `width` | number | no |  |
| `height` | number | no |  |
| `jobId` | string | no |  |
| `credits` | number | no |  |

```json
{
  "objectKey": "string",
  "listingId": "string",
  "width": 0,
  "height": 0,
  "jobId": "string",
  "credits": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `videoUrl` | string | yes |  |
| `objectKey` | string | yes |  |
| `bytes` | number | yes |  |
| `contentType` | string | yes |  |
| `width` | number | no |  |
| `height` | number | no |  |
| `listingId` | string | no |  |

```json
{
  "videoUrl": "string",
  "objectKey": "string",
  "bytes": 0,
  "contentType": "string",
  "width": 0,
  "height": 0,
  "listingId": "string"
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
curl -X POST "https://crossly.net/api/v1/video-studio/finalize" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"objectKey":"string","listingId":"string","width":0,"height":0,"jobId":"string","credits":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/video-studio/finalize', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"objectKey":"string","listingId":"string","width":0,"height":0,"jobId":"string","credits":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/video-studio/finalize",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"objectKey": "string", "listingId": "string", "width": 0, "height": 0, "jobId": "string", "credits": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/video-studio/finalize", strings.NewReader(`{"objectKey":"string","listingId":"string","width":0,"height":0,"jobId":"string","credits":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/video-studio/finalize');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"objectKey":"string","listingId":"string","width":0,"height":0,"jobId":"string","credits":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/video-studio/finalize')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"objectKey":"string","listingId":"string","width":0,"height":0,"jobId":"string","credits":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/video-studio/finalize"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"objectKey\":\"string\",\"listingId\":\"string\",\"width\":0,\"height\":0,\"jobId\":\"string\",\"credits\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvideostudiofinalize](https://crossly.net/docs/ref-createvideostudiofinalize). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
