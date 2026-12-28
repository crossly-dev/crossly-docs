<!-- Synced from https://crossly.net/docs/ref-updateproductfeeditem.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Set one listing’s override in this feed (the listing itself is unchanged). All fields empty removes it.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateproductfeeditem](https://crossly.net/docs/ref-updateproductfeeditem)**, the always-current version.

## Set one listing’s override in this feed (the listing itself is unchanged). All fields empty removes it.

**`PUT https://crossly.net/api/v1/product-feeds/{id}/items/{listingId}`** — Set one listing’s override in this feed (the listing itself is unchanged). All fields empty removes it.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |
| `listingId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | string | no |  |
| `description` | string | no |  |
| `brand` | string | no |  |
| `gtin` | string | no |  |
| `mpn` | string | no |  |
| `googleProductCategory` | string | no |  |
| `condition` | string | no | One of: `new` \| `used` \| `refurbished`. |
| `customLabel0` | string | no |  |
| `customLabel1` | string | no |  |
| `customLabel2` | string | no |  |
| `customLabel3` | string | no |  |
| `customLabel4` | string | no |  |

```json
{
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
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `override` | object | no |  |
| `override.listingId` | string | yes |  |
| `override.title` | string | no |  |
| `override.fields` | object | yes |  |
| `override.fields.title` | string | no |  |
| `override.fields.description` | string | no |  |
| `override.fields.brand` | string | no |  |
| `override.fields.gtin` | string | no |  |
| `override.fields.mpn` | string | no |  |
| `override.fields.googleProductCategory` | string | no |  |
| `override.fields.condition` | string | no | One of: `new` \| `used` \| `refurbished`. |
| `override.fields.customLabel0` | string | no |  |
| `override.fields.customLabel1` | string | no |  |
| `override.fields.customLabel2` | string | no |  |
| `override.fields.customLabel3` | string | no |  |
| `override.fields.customLabel4` | string | no |  |
| `override.updatedAt` | string | yes |  |

```json
{
  "override": {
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
curl -X PUT "https://crossly.net/api/v1/product-feeds/{id}/items/{listingId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"title":"string","description":"string","brand":"string","gtin":"string","mpn":"string","googleProductCategory":"string","condition":"new","customLabel0":"string","customLabel1":"string","customLabel2":"string","customLabel3":"string","customLabel4":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/product-feeds/{id}/items/{listingId}', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"title":"string","description":"string","brand":"string","gtin":"string","mpn":"string","googleProductCategory":"string","condition":"new","customLabel0":"string","customLabel1":"string","customLabel2":"string","customLabel3":"string","customLabel4":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/product-feeds/{id}/items/{listingId}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"title": "string", "description": "string", "brand": "string", "gtin": "string", "mpn": "string", "googleProductCategory": "string", "condition": "new", "customLabel0": "string", "customLabel1": "string", "customLabel2": "string", "customLabel3": "string", "customLabel4": "string"},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/product-feeds/{id}/items/{listingId}", strings.NewReader(`{"title":"string","description":"string","brand":"string","gtin":"string","mpn":"string","googleProductCategory":"string","condition":"new","customLabel0":"string","customLabel1":"string","customLabel2":"string","customLabel3":"string","customLabel4":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/product-feeds/{id}/items/{listingId}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"title":"string","description":"string","brand":"string","gtin":"string","mpn":"string","googleProductCategory":"string","condition":"new","customLabel0":"string","customLabel1":"string","customLabel2":"string","customLabel3":"string","customLabel4":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/product-feeds/{id}/items/{listingId}')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"title":"string","description":"string","brand":"string","gtin":"string","mpn":"string","googleProductCategory":"string","condition":"new","customLabel0":"string","customLabel1":"string","customLabel2":"string","customLabel3":"string","customLabel4":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/product-feeds/{id}/items/{listingId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"title\":\"string\",\"description\":\"string\",\"brand\":\"string\",\"gtin\":\"string\",\"mpn\":\"string\",\"googleProductCategory\":\"string\",\"condition\":\"new\",\"customLabel0\":\"string\",\"customLabel1\":\"string\",\"customLabel2\":\"string\",\"customLabel3\":\"string\",\"customLabel4\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateproductfeeditem](https://crossly.net/docs/ref-updateproductfeeditem). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
