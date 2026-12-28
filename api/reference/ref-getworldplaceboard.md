<!-- Synced from https://crossly.net/docs/ref-getworldplaceboard.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The Trade Floor's wall of wants, its authentication desk and its Vault Markets ticker (vaultMovers: bookKey, name, label, units, markCents, change24hBps; only the trade-floor place has them).

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldplaceboard](https://crossly.net/docs/ref-getworldplaceboard)**, the always-current version.

## The Trade Floor's wall of wants, its authentication desk and its Vault Markets ticker (vaultMovers: bookKey, name, label, units, markCents, change24hBps; only the trade-floor place has them).

**`GET https://crossly.net/api/v1/world/places/{slug}/boards`** — The Trade Floor's wall of wants, its authentication desk and its Vault Markets ticker (vaultMovers: bookKey, name, label, units, markCents, change24hBps; only the trade-floor place has them).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.wants` | GetWorldPlaceBoardResponseDataWants[] | yes |  |
| `data.wants.name` | string | yes |  |
| `data.wants.bidders` | number | yes |  |
| `data.wants.bestBidCents` | number | yes |  |
| `data.vaultMovers` | GetWorldPlaceBoardResponseDataVaultMovers[] | yes |  |
| `data.vaultMovers.bookKey` | string | yes |  |
| `data.vaultMovers.name` | string | no |  |
| `data.vaultMovers.label` | string | no |  |
| `data.vaultMovers.imageUrl` | string | no |  |
| `data.vaultMovers.units` | number | yes |  |
| `data.vaultMovers.markCents` | number | yes |  |
| `data.vaultMovers.change24hBps` | number | no |  |
| `data.desk` | object | no |  |
| `data.desk.atAuthentication` | number | yes |  |
| `data.desk.passedThisWeek` | number | yes |  |
| `data.desk.passRate30d` | number | no |  |
| `data.indexes` | GetWorldPlaceBoardResponseDataIndexes[] | no |  |
| `data.indexes.slug` | string | yes |  |
| `data.indexes.name` | string | yes |  |
| `data.indexes.value` | number | yes |  |
| `data.indexes.changeBps` | number | no |  |
| `data.indexes.keys` | number | yes |  |

```json
{
  "data": {
    "wants": [
      {
        "name": "string",
        "bidders": 0,
        "bestBidCents": 0
      }
    ],
    "vaultMovers": [
      {
        "bookKey": "string",
        "name": "string",
        "label": "string",
        "imageUrl": "string",
        "units": 0,
        "markCents": 0,
        "change24hBps": 0
      }
    ],
    "desk": {
      "atAuthentication": 0,
      "passedThisWeek": 0,
      "passRate30d": 0
    },
    "indexes": [
      {
        "slug": "string",
        "name": "string",
        "value": 0,
        "changeBps": 0,
        "keys": 0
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
curl -X GET "https://crossly.net/api/v1/world/places/{slug}/boards" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/places/{slug}/boards', {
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
    "https://crossly.net/api/v1/world/places/{slug}/boards",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/places/{slug}/boards", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/places/{slug}/boards');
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

uri = URI('https://crossly.net/api/v1/world/places/{slug}/boards')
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
    .uri(URI.create("https://crossly.net/api/v1/world/places/{slug}/boards"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldplaceboard](https://crossly.net/docs/ref-getworldplaceboard). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
