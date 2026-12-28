<!-- Synced from https://crossly.net/docs/ref-createcompwatchlist.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a sold-comp watchlist.

> Read this page on crossly.net: **[crossly.net/docs/ref-createcompwatchlist](https://crossly.net/docs/ref-createcompwatchlist)**, the always-current version.

## Create a sold-comp watchlist.

**`POST https://crossly.net/api/v1/comp-watchlists`** — Create a sold-comp watchlist.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `brand` |  | no |  |
| `categoryMain` |  | no |  |
| `platform` |  | no |  |
| `condition` |  | no |  |
| `minPrice` | number | no |  |
| `maxPrice` | number | no |  |

```json
{
  "name": "string",
  "brand": {},
  "categoryMain": {},
  "platform": {},
  "condition": {},
  "minPrice": 0,
  "maxPrice": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `condition` | string | no |  |
| `id` | string | yes |  |
| `platform` | string | no |  |
| `brand` | string | no |  |
| `name` | string | yes |  |
| `createdAt` | string | yes |  |
| `userId` | string | yes |  |
| `categoryMain` | string | no |  |
| `minPrice` | string | no |  |
| `maxPrice` | string | no |  |
| `lastMatchedAt` | string | no |  |
| `lastScrapedAt` | string | no |  |

```json
{
  "condition": "string",
  "id": "string",
  "platform": "string",
  "brand": "string",
  "name": "string",
  "createdAt": "2024-01-01T00:00:00Z",
  "userId": "string",
  "categoryMain": "string",
  "minPrice": "string",
  "maxPrice": "string",
  "lastMatchedAt": "2024-01-01T00:00:00Z",
  "lastScrapedAt": "2024-01-01T00:00:00Z"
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
curl -X POST "https://crossly.net/api/v1/comp-watchlists" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","brand":{},"categoryMain":{},"platform":{},"condition":{},"minPrice":0,"maxPrice":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/comp-watchlists', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","brand":{},"categoryMain":{},"platform":{},"condition":{},"minPrice":0,"maxPrice":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/comp-watchlists",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "brand": {}, "categoryMain": {}, "platform": {}, "condition": {}, "minPrice": 0, "maxPrice": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/comp-watchlists", strings.NewReader(`{"name":"string","brand":{},"categoryMain":{},"platform":{},"condition":{},"minPrice":0,"maxPrice":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/comp-watchlists');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","brand":{},"categoryMain":{},"platform":{},"condition":{},"minPrice":0,"maxPrice":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/comp-watchlists')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","brand":{},"categoryMain":{},"platform":{},"condition":{},"minPrice":0,"maxPrice":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/comp-watchlists"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"brand\":{},\"categoryMain\":{},\"platform\":{},\"condition\":{},\"minPrice\":0,\"maxPrice\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createcompwatchlist](https://crossly.net/docs/ref-createcompwatchlist). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
