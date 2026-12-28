<!-- Synced from https://crossly.net/docs/ref-getstorefrontmerch.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your store's live listings by tag, category, condition and brand, with the price range: what product sources can select.

> Read this page on crossly.net: **[crossly.net/docs/ref-getstorefrontmerch](https://crossly.net/docs/ref-getstorefrontmerch)**, the always-current version.

## Your store's live listings by tag, category, condition and brand, with the price range: what product sources can select.

**`GET https://crossly.net/api/v1/storefront/merch`** — Your store's live listings by tag, category, condition and brand, with the price range: what product sources can select.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.tags` | ListListingTagsItem[] | yes |  |
| `data.tags.tag` | string | yes |  |
| `data.tags.count` | number | yes |  |
| `data.categories` | GetStorefrontMerchResponseDataCategories[] | yes |  |
| `data.categories.main` | string | yes |  |
| `data.categories.sub` | string | no |  |
| `data.categories.count` | number | yes |  |
| `data.conditions` | GetStorefrontMerchResponseDataConditions[] | yes |  |
| `data.conditions.condition` | string | yes |  |
| `data.conditions.count` | number | yes |  |
| `data.brands` | GetStorefrontMerchResponseDataBrands[] | yes |  |
| `data.brands.brand` | string | yes |  |
| `data.brands.count` | number | yes |  |
| `data.priceRangeCents` | object | no |  |
| `data.priceRangeCents.min` | number | yes |  |
| `data.priceRangeCents.max` | number | yes |  |
| `data.listingCount` | number | yes |  |

```json
{
  "data": {
    "tags": [
      {
        "tag": "string",
        "count": 0
      }
    ],
    "categories": [
      {
        "main": "string",
        "sub": "string",
        "count": 0
      }
    ],
    "conditions": [
      {
        "condition": "string",
        "count": 0
      }
    ],
    "brands": [
      {
        "brand": "string",
        "count": 0
      }
    ],
    "priceRangeCents": {
      "min": 0,
      "max": 0
    },
    "listingCount": 0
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
curl -X GET "https://crossly.net/api/v1/storefront/merch" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefront/merch', {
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
    "https://crossly.net/api/v1/storefront/merch",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/storefront/merch", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefront/merch');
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

uri = URI('https://crossly.net/api/v1/storefront/merch')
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
    .uri(URI.create("https://crossly.net/api/v1/storefront/merch"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getstorefrontmerch](https://crossly.net/docs/ref-getstorefrontmerch). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
