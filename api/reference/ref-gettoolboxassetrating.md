<!-- Synced from https://crossly.net/docs/ref-gettoolboxassetrating.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Ratings of an asset: average stars, breakdown, recent reviews, yours, and whether you may rate it.

> Read this page on crossly.net: **[crossly.net/docs/ref-gettoolboxassetrating](https://crossly.net/docs/ref-gettoolboxassetrating)**, the always-current version.

## Ratings of an asset: average stars, breakdown, recent reviews, yours, and whether you may rate it.

**`GET https://crossly.net/api/v1/toolbox/assets/{assetId}/ratings`** — Ratings of an asset: average stars, breakdown, recent reviews, yours, and whether you may rate it.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `assetId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.average` | number | no |  |
| `data.count` | number | yes |  |
| `data.breakdown` | object | yes | stars → how many (1..5). |
| `data.breakdown.1` | number | yes |  |
| `data.breakdown.2` | number | yes |  |
| `data.breakdown.3` | number | yes |  |
| `data.breakdown.4` | number | yes |  |
| `data.breakdown.5` | number | yes |  |
| `data.mine` | object | no |  |
| `data.mine.id` | string | yes |  |
| `data.mine.stars` | number | yes |  |
| `data.mine.body` | string | yes |  |
| `data.mine.mine` | boolean | yes |  |
| `data.mine.createdAt` | string | yes |  |
| `data.mine.updatedAt` | string | yes |  |
| `data.canRate` | boolean | yes |  |
| `data.items` | GetToolboxAssetRatingResponseDataItems[] | yes |  |
| `data.items.id` | string | yes |  |
| `data.items.stars` | number | yes |  |
| `data.items.body` | string | yes |  |
| `data.items.mine` | boolean | yes |  |
| `data.items.createdAt` | string | yes |  |
| `data.items.updatedAt` | string | yes |  |

```json
{
  "data": {
    "average": 0,
    "count": 0,
    "breakdown": {
      "1": 0,
      "2": 0,
      "3": 0,
      "4": 0,
      "5": 0
    },
    "mine": {
      "id": "string",
      "stars": 0,
      "body": "string",
      "mine": true,
      "createdAt": "string",
      "updatedAt": "string"
    },
    "canRate": true,
    "items": [
      {
        "id": "string",
        "stars": 0,
        "body": "string",
        "mine": true,
        "createdAt": "string",
        "updatedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/toolbox/assets/{assetId}/ratings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/toolbox/assets/{assetId}/ratings', {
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
    "https://crossly.net/api/v1/toolbox/assets/{assetId}/ratings",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/toolbox/assets/{assetId}/ratings", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/toolbox/assets/{assetId}/ratings');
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

uri = URI('https://crossly.net/api/v1/toolbox/assets/{assetId}/ratings')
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
    .uri(URI.create("https://crossly.net/api/v1/toolbox/assets/{assetId}/ratings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-gettoolboxassetrating](https://crossly.net/docs/ref-gettoolboxassetrating). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
