<!-- Synced from https://crossly.net/docs/ref-getstoryanalytic.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One story run’s numbers (the run the slide id belongs to, live or expired): views (distinct buyers on the first slide), completionPct (reached the last slide), stickerClicks / stickerClickers, addToCarts, attributedSales (Crossly purchases from you by a sticker tapper within 24 h of the tap: count, grossCents) and per slide viewers, reachedPct and dropOffPct. status: scheduled | live | expired.

> Read this page on crossly.net: **[crossly.net/docs/ref-getstoryanalytic](https://crossly.net/docs/ref-getstoryanalytic)**, the always-current version.

## One story run’s numbers (the run the slide id belongs to, live or expired): views (distinct buyers on the first slide), completionPct (reached the last slide), stickerClicks / stickerClickers, addToCarts, attributedSales (Crossly purchases from you by a sticker tapper within 24 h of the tap: count, grossCents) and per slide viewers, reachedPct and dropOffPct. status: scheduled | live | expired.

**`GET https://crossly.net/api/v1/stories/{id}/analytics`** — One story run’s numbers (the run the slide id belongs to, live or expired): views (distinct buyers on the first slide), completionPct (reached the last slide), stickerClicks / stickerClickers, addToCarts, attributedSales (Crossly purchases from you by a sticker tapper within 24 h of the tap: count, grossCents) and per slide viewers, reachedPct and dropOffPct. status: scheduled | live | expired.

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
| `data` | object | yes |  |
| `data.storyId` | string | yes |  |
| `data.batchId` | string | no |  |
| `data.status` | string | yes | One of: `expired` \| `live` \| `scheduled`. |
| `data.postedAt` | string | yes |  |
| `data.publishAt` | string | no |  |
| `data.expiresAt` | string | yes |  |
| `data.audience` | string | yes |  |
| `data.views` | number | yes |  |
| `data.completionPct` | number | no |  |
| `data.stickerClicks` | number | yes |  |
| `data.stickerClickers` | number | yes |  |
| `data.addToCarts` | number | yes |  |
| `data.attributedSales` | object | yes |  |
| `data.attributedSales.count` | number | yes |  |
| `data.attributedSales.grossCents` | number | yes |  |
| `data.slides` | GetStoryAnalyticResponseDataSlides[] | yes |  |
| `data.slides.storyId` | string | yes |  |
| `data.slides.position` | number | yes |  |
| `data.slides.mediaUrl` | string | yes |  |
| `data.slides.mediaKind` | string | yes |  |
| `data.slides.viewers` | number | yes | Distinct buyers who saw this slide. |
| `data.slides.reachedPct` | number | yes | Share of the run's viewers who reached this slide, 0..100. |
| `data.slides.dropOffPct` | number | no | Share of this slide's viewers who did not reach the next one, 0..100; null on the last slide. |
| `data.slides.exits` | number | yes |  |
| `data.slides.tapsForward` | number | yes |  |
| `data.slides.tapsBack` | number | yes |  |
| `data.slides.stickerClicks` | number | yes |  |

```json
{
  "data": {
    "storyId": "string",
    "batchId": "string",
    "status": "expired",
    "postedAt": "string",
    "publishAt": "string",
    "expiresAt": "string",
    "audience": "string",
    "views": 0,
    "completionPct": 0,
    "stickerClicks": 0,
    "stickerClickers": 0,
    "addToCarts": 0,
    "attributedSales": {
      "count": 0,
      "grossCents": 0
    },
    "slides": [
      {
        "storyId": "string",
        "position": 0,
        "mediaUrl": "string",
        "mediaKind": "string",
        "viewers": 0,
        "reachedPct": 0,
        "dropOffPct": 0,
        "exits": 0,
        "tapsForward": 0,
        "tapsBack": 0,
        "stickerClicks": 0
      }
    ]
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
curl -X GET "https://crossly.net/api/v1/stories/{id}/analytics" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/stories/{id}/analytics', {
  method: 'GET',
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
    "GET",
    "https://crossly.net/api/v1/stories/{id}/analytics",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/stories/{id}/analytics", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/stories/{id}/analytics');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'GET');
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

uri = URI('https://crossly.net/api/v1/stories/{id}/analytics')
req = Net::HTTP::Get.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/stories/{id}/analytics"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getstoryanalytic](https://crossly.net/docs/ref-getstoryanalytic). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
