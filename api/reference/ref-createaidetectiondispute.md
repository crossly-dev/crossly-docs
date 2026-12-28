<!-- Synced from https://crossly.net/docs/ref-createaidetectiondispute.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Dispute an AI-image detection on your photo (sends it to Crossly review).

> Read this page on crossly.net: **[crossly.net/docs/ref-createaidetectiondispute](https://crossly.net/docs/ref-createaidetectiondispute)**, the always-current version.

## Dispute an AI-image detection on your photo (sends it to Crossly review).

**`POST https://crossly.net/api/v1/ai-detections/{id}/dispute`** — Dispute an AI-image detection on your photo (sends it to Crossly review).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `detection` | object | yes |  |
| `detection.id` | string | yes |  |
| `detection.url` | string | yes |  |
| `detection.verdict` | string | yes | One of: `review` \| `ai` \| `clear`. |
| `detection.flagged` | boolean | yes | coalesce(resolution, verdict) = 'ai' — what the shop tag uses. |
| `detection.status` | string | yes | 'flagged' \| 'review' \| 'disputed' \| 'cleared' \| 'clear' — one word for a UI chip. One of: `review` \| `clear` \| `flagged` \| `disputed` \| `cleared`. |
| `detection.source` | string | yes |  |
| `detection.score` | number | no |  |
| `detection.generator` | string | no |  |
| `detection.evidence` | string[] | yes |  |
| `detection.disputedAt` | string | no |  |
| `detection.resolvedAt` | string | no |  |
| `detection.resolution` | string | no | One of: `ai` \| `clear`. |
| `detection.createdAt` | string | yes |  |

```json
{
  "detection": {
    "id": "string",
    "url": "string",
    "verdict": "review",
    "flagged": true,
    "status": "review",
    "source": "string",
    "score": 0,
    "generator": "string",
    "evidence": [
      "string"
    ],
    "disputedAt": "string",
    "resolvedAt": "string",
    "resolution": "ai",
    "createdAt": "string"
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
curl -X POST "https://crossly.net/api/v1/ai-detections/{id}/dispute" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/ai-detections/{id}/dispute', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
  },
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/ai-detections/{id}/dispute",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    },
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
)

func main() {
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/ai-detections/{id}/dispute", nil)
	req.Header.Set("Authorization", "Bearer $CROSSLY_API_KEY")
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/ai-detections/{id}/dispute');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY']);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/ai-detections/{id}/dispute')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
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
    .uri(URI.create("https://crossly.net/api/v1/ai-detections/{id}/dispute"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createaidetectiondispute](https://crossly.net/docs/ref-createaidetectiondispute). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
