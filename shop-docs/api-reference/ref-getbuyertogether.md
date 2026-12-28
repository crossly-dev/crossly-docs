<!-- Synced from https://crossly.net/shop/docs/ref-getbuyertogether.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A shop-together room: members, the board with votes, and chat.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyertogether](https://crossly.net/shop/docs/ref-getbuyertogether)**, the always-current version.

## A shop-together room: members, the board with votes, and chat.

**`GET https://crossly.net/api/v1/buyer/together/{code}`** — A shop-together room: members, the board with votes, and chat.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `code` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | no |  |
| `data.id` | string | yes |  |
| `data.code` | string | yes |  |
| `data.name` | string | yes |  |
| `data.isHost` | boolean | yes |  |
| `data.endsAt` | string | yes |  |
| `data.members` | GetBuyerTogetherResponseDataMembers[] | yes |  |
| `data.members.name` | string | yes |  |
| `data.members.me` | boolean | yes |  |
| `data.items` | GetBuyerTogetherResponseDataItems[] | yes |  |
| `data.items.id` | string | yes |  |
| `data.items.slug` | string | yes |  |
| `data.items.title` | string | no |  |
| `data.items.priceCents` | number | yes |  |
| `data.items.image` | string | no |  |
| `data.items.available` | boolean | yes |  |
| `data.items.addedBy` | string | yes |  |
| `data.items.up` | number | yes |  |
| `data.items.down` | number | yes |  |
| `data.items.myVote` | number | yes |  |
| `data.messages` | GetBuyerTogetherResponseDataMessages[] | yes |  |
| `data.messages.id` | string | yes |  |
| `data.messages.name` | string | yes |  |
| `data.messages.me` | boolean | yes |  |
| `data.messages.body` | string | yes |  |
| `data.messages.createdAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "code": "string",
    "name": "string",
    "isHost": true,
    "endsAt": "string",
    "members": [
      {
        "name": "string",
        "me": true
      }
    ],
    "items": [
      {
        "id": "string",
        "slug": "string",
        "title": "string",
        "priceCents": 0,
        "image": "string",
        "available": true,
        "addedBy": "string",
        "up": 0,
        "down": 0,
        "myVote": 0
      }
    ],
    "messages": [
      {
        "id": "string",
        "name": "string",
        "me": true,
        "body": "string",
        "createdAt": "string"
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
curl -X GET "https://crossly.net/api/v1/buyer/together/{code}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/together/{code}', {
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
    "https://crossly.net/api/v1/buyer/together/{code}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/together/{code}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/together/{code}');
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

uri = URI('https://crossly.net/api/v1/buyer/together/{code}')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/together/{code}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyertogether](https://crossly.net/shop/docs/ref-getbuyertogether). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
