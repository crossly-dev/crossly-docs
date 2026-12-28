<!-- Synced from https://crossly.net/docs/ref-getproductfeeditem.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The feed’s per-item overrides (title, GTIN, category, custom labels… for this feed only).

> Read this page on crossly.net: **[crossly.net/docs/ref-getproductfeeditem](https://crossly.net/docs/ref-getproductfeeditem)**, the always-current version.

## The feed’s per-item overrides (title, GTIN, category, custom labels… for this feed only).

**`GET https://crossly.net/api/v1/product-feeds/{id}/items`** — The feed’s per-item overrides (title, GTIN, category, custom labels… for this feed only).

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
| `overrides` | GetProductFeedItemResponseOverrides[] | yes |  |
| `overrides.listingId` | string | yes |  |
| `overrides.title` | string | no |  |
| `overrides.fields` | object | yes |  |
| `overrides.fields.title` | string | no |  |
| `overrides.fields.description` | string | no |  |
| `overrides.fields.brand` | string | no |  |
| `overrides.fields.gtin` | string | no |  |
| `overrides.fields.mpn` | string | no |  |
| `overrides.fields.googleProductCategory` | string | no |  |
| `overrides.fields.condition` | string | no | One of: `new` \| `used` \| `refurbished`. |
| `overrides.fields.customLabel0` | string | no |  |
| `overrides.fields.customLabel1` | string | no |  |
| `overrides.fields.customLabel2` | string | no |  |
| `overrides.fields.customLabel3` | string | no |  |
| `overrides.fields.customLabel4` | string | no |  |
| `overrides.updatedAt` | string | yes |  |

```json
{
  "overrides": [
    {
      "listingId": "string",
      "title": "string",
      "fields": {
        "title": "string",
        "description": "string",
        "brand": "string",
        "gtin": "string",
        "mpn": "string",
        "googleProductCategory": "string",
        "condition": "new",
        "customLabel0": "string",
        "customLabel1": "string",
        "customLabel2": "string",
        "customLabel3": "string",
        "customLabel4": "string"
      },
      "updatedAt": "string"
    }
  ]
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
curl -X GET "https://crossly.net/api/v1/product-feeds/{id}/items" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/product-feeds/{id}/items', {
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
    "https://crossly.net/api/v1/product-feeds/{id}/items",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/product-feeds/{id}/items", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/product-feeds/{id}/items');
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

uri = URI('https://crossly.net/api/v1/product-feeds/{id}/items')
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
    .uri(URI.create("https://crossly.net/api/v1/product-feeds/{id}/items"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getproductfeeditem](https://crossly.net/docs/ref-getproductfeeditem). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
