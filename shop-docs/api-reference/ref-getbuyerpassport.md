<!-- Synced from https://crossly.net/shop/docs/ref-getbuyerpassport.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What a product passport tag opens: the item, whether it was authenticated, how many owners on Crossly and since when — never who or for how much.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyerpassport](https://crossly.net/shop/docs/ref-getbuyerpassport)**, the always-current version.

## What a product passport tag opens: the item, whether it was authenticated, how many owners on Crossly and since when — never who or for how much.

**`GET https://crossly.net/api/v1/buyer/passports/{code}`** — What a product passport tag opens: the item, whether it was authenticated, how many owners on Crossly and since when — never who or for how much.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `code` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.code` | string | yes |  |
| `data.url` | string | yes |  |
| `data.status` | string | yes |  |
| `data.item` | object | yes |  |
| `data.item.title` | string | no |  |
| `data.item.brand` | string | no |  |
| `data.item.imageUrl` | string | no |  |
| `data.authenticated` | object | no |  |
| `data.authenticated.certificateUrl` | string | no |  |
| `data.authenticated.at` | string | no |  |
| `data.owners` | number | yes |  |
| `data.history` | GetBuyerPassportResponseDataHistory[] | yes |  |
| `data.history.since` | string | yes |  |
| `data.inOwnersHands` | boolean | yes |  |
| `data.youOwnIt` | boolean | yes |  |
| `data.registeredAt` | string | yes |  |
| `data.hasNfcTag` | boolean | yes |  |

```json
{
  "data": {
    "code": "string",
    "url": "string",
    "status": "string",
    "item": {
      "title": "string",
      "brand": "string",
      "imageUrl": "string"
    },
    "authenticated": {
      "certificateUrl": "string",
      "at": "string"
    },
    "owners": 0,
    "history": [
      {
        "since": "string"
      }
    ],
    "inOwnersHands": true,
    "youOwnIt": true,
    "registeredAt": "string",
    "hasNfcTag": true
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/buyer/passports/{code}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/passports/{code}', {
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
    "https://crossly.net/api/v1/buyer/passports/{code}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/passports/{code}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/passports/{code}');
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

uri = URI('https://crossly.net/api/v1/buyer/passports/{code}')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/passports/{code}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyerpassport](https://crossly.net/shop/docs/ref-getbuyerpassport). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
