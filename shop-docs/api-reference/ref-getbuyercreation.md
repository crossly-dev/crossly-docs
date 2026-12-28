<!-- Synced from https://crossly.net/shop/docs/ref-getbuyercreation.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A live creation's public page: its rating breakdown, recent reviews and whether you can review it.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyercreation](https://crossly.net/shop/docs/ref-getbuyercreation)**, the always-current version.

## A live creation's public page: its rating breakdown, recent reviews and whether you can review it.

**`GET https://crossly.net/api/v1/buyer/creations/{format}/{id}`** — A live creation's public page: its rating breakdown, recent reviews and whether you can review it.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `format` | path | string | yes | The creation format. |
| `id` | path | string | yes | The creation id (a card is <setId>.<slug>). |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.ref` | string | yes |  |
| `data.format` | string | yes |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.previewImageUrl` | string | no |  |
| `data.creatorName` | string | no |  |
| `data.buyHref` | string | yes |  |
| `data.summary` | object | yes |  |
| `data.summary.average` | number | no |  |
| `data.summary.count` | number | yes |  |
| `data.summary.breakdown` | number[] | yes |  |
| `data.reviews` | GetBuyerCreationResponseDataReviews[] | yes |  |
| `data.reviews.id` | string | yes |  |
| `data.reviews.rating` | number | yes |  |
| `data.reviews.body` | string | no |  |
| `data.reviews.buyerName` | string | no |  |
| `data.reviews.creatorReply` | string | no |  |
| `data.reviews.creatorRepliedAt` | string | no |  |
| `data.reviews.createdAt` | string | yes |  |
| `data.reviews.mine` | boolean | yes |  |
| `data.viewer` | object | yes |  |
| `data.viewer.signedIn` | boolean | yes |  |
| `data.viewer.purchaseRef` | string | no |  |
| `data.viewer.canReview` | boolean | yes |  |
| `data.viewer.review` | object | no |  |

```json
{
  "data": {
    "ref": "string",
    "format": "string",
    "id": "string",
    "name": "string",
    "previewImageUrl": "string",
    "creatorName": "string",
    "buyHref": "string",
    "summary": {
      "average": 0,
      "count": 0,
      "breakdown": [
        0
      ]
    },
    "reviews": [
      {
        "id": "string",
        "rating": 0,
        "body": "string",
        "buyerName": "string",
        "creatorReply": "string",
        "creatorRepliedAt": "string",
        "createdAt": "string",
        "mine": true
      }
    ],
    "viewer": {
      "signedIn": true,
      "purchaseRef": "string",
      "canReview": true,
      "review": {
        "id": "string",
        "rating": 0,
        "body": "string",
        "buyerName": "string",
        "creatorReply": "string",
        "creatorRepliedAt": "string",
        "createdAt": "string",
        "mine": true
      }
    }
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
curl -X GET "https://crossly.net/api/v1/buyer/creations/{format}/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/creations/{format}/{id}', {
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
    "https://crossly.net/api/v1/buyer/creations/{format}/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/creations/{format}/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/creations/{format}/{id}');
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

uri = URI('https://crossly.net/api/v1/buyer/creations/{format}/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/creations/{format}/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyercreation](https://crossly.net/shop/docs/ref-getbuyercreation). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
