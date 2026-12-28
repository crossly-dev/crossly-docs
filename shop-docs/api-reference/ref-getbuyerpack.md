<!-- Synced from https://crossly.net/shop/docs/ref-getbuyerpack.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One pack: tiers and odds, items left, expected value, the chase items still in it.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyerpack](https://crossly.net/shop/docs/ref-getbuyerpack)**, the always-current version.

## One pack: tiers and odds, items left, expected value, the chase items still in it.

**`GET https://crossly.net/api/v1/buyer/packs/{slug}`** — One pack: tiers and odds, items left, expected value, the chase items still in it.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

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
| `data.id` | string | yes |  |
| `data.slug` | string | yes |  |
| `data.title` | string | yes |  |
| `data.description` | string | no |  |
| `data.imageUrl` | string | no |  |
| `data.priceCents` | number | yes |  |
| `data.status` | string | yes |  |
| `data.buybackBps` | number | yes |  |
| `data.buybackDays` | number | yes |  |
| `data.tiers` | ListBuyerPacksItemTiers[] | yes |  |
| `data.tiers.id` | string | yes |  |
| `data.tiers.name` | string | yes |  |
| `data.tiers.weight` | number | yes |  |
| `data.tiers.oddsPct` | number | yes |  |
| `data.tiers.available` | number | yes |  |
| `data.tiers.minValueCents` | number | no |  |
| `data.tiers.maxValueCents` | number | no |  |
| `data.tiers.avgValueCents` | number | yes |  |
| `data.expectedValueCents` | number | yes |  |
| `data.openable` | boolean | yes |  |
| `data.chase` | ListBuyerPacksItemChase[] | yes |  |
| `data.chase.title` | string | no |  |
| `data.chase.imageUrl` | string | no |  |
| `data.chase.valueCents` | number | yes |  |
| `data.chase.tierId` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "slug": "string",
    "title": "string",
    "description": "string",
    "imageUrl": "string",
    "priceCents": 0,
    "status": "string",
    "buybackBps": 0,
    "buybackDays": 0,
    "tiers": [
      {
        "id": "string",
        "name": "string",
        "weight": 0,
        "oddsPct": 0,
        "available": 0,
        "minValueCents": 0,
        "maxValueCents": 0,
        "avgValueCents": 0
      }
    ],
    "expectedValueCents": 0,
    "openable": true,
    "chase": [
      {
        "title": "string",
        "imageUrl": "string",
        "valueCents": 0,
        "tierId": "string"
      }
    ]
  }
}
```

**400** — Error

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X GET "https://crossly.net/api/v1/buyer/packs/{slug}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/packs/{slug}', {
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
    "https://crossly.net/api/v1/buyer/packs/{slug}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/packs/{slug}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/packs/{slug}');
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

uri = URI('https://crossly.net/api/v1/buyer/packs/{slug}')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/packs/{slug}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyerpack](https://crossly.net/shop/docs/ref-getbuyerpack). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
