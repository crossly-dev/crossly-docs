<!-- Synced from https://crossly.net/docs/ref-getstorefrontreviewsummary.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The store’s rating across every source (average, count, per source) and, for eBay and Etsy, whether the store can import their feedback, how many reviews were copied and when.

> Read this page on crossly.net: **[crossly.net/docs/ref-getstorefrontreviewsummary](https://crossly.net/docs/ref-getstorefrontreviewsummary)**, the always-current version.

## The store’s rating across every source (average, count, per source) and, for eBay and Etsy, whether the store can import their feedback, how many reviews were copied and when.

**`GET https://crossly.net/api/v1/storefront/reviews/summary`** — The store’s rating across every source (average, count, per source) and, for eBay and Etsy, whether the store can import their feedback, how many reviews were copied and when.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.summary` | object | yes |  |
| `data.summary.average` | number | no | One decimal; null when nothing is counted yet. |
| `data.summary.count` | number | yes |  |
| `data.summary.sources` | GetStorefrontReviewSummaryResponseDataSummarySources[] | yes | Each source with at least one counted review, most reviews first. |
| `data.sources` | GetStorefrontReviewSummaryResponseDataSources[] | yes |  |
| `data.sources.platform` | string | yes | One of: `ebay` \| `etsy`. |
| `data.sources.connected` | boolean | yes | The store can use a live connection on this marketplace. |
| `data.sources.imported` | number | yes | Reviews copied so far. |
| `data.sources.lastImportedAt` | string | no |  |

```json
{
  "data": {
    "summary": {
      "average": 0,
      "count": 0,
      "sources": [
        {
          "source": "ebay",
          "count": 0
        }
      ]
    },
    "sources": [
      {
        "platform": "ebay",
        "connected": true,
        "imported": 0,
        "lastImportedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/storefront/reviews/summary" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefront/reviews/summary', {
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
    "https://crossly.net/api/v1/storefront/reviews/summary",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/storefront/reviews/summary", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefront/reviews/summary');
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

uri = URI('https://crossly.net/api/v1/storefront/reviews/summary')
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
    .uri(URI.create("https://crossly.net/api/v1/storefront/reviews/summary"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getstorefrontreviewsummary](https://crossly.net/docs/ref-getstorefrontreviewsummary). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
