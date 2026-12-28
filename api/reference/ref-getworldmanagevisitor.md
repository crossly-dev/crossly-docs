<!-- Synced from https://crossly.net/docs/ref-getworldmanagevisitor.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Who came to your world shop over 7, 30 or 90 days: the funnel, attention by day, most-looked and most-wanted items.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldmanagevisitor](https://crossly.net/docs/ref-getworldmanagevisitor)**, the always-current version.

## Who came to your world shop over 7, 30 or 90 days: the funnel, attention by day, most-looked and most-wanted items.

**`GET https://crossly.net/api/v1/world/manage/visitors`** — Who came to your world shop over 7, 30 or 90 days: the funnel, attention by day, most-looked and most-wanted items.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.days` | number | yes |  |
| `data.shop` | object | no |  |
| `data.shop.sceneId` | string | yes |  |
| `data.shop.name` | string | yes |  |
| `data.shop.visibility` | string | yes |  |
| `data.shop.publicSlug` | string | no |  |
| `data.funnel` | object | no |  |
| `data.funnel.days` | number | yes |  |
| `data.funnel.viewers` | number | yes |  |
| `data.funnel.looks` | number | yes |  |
| `data.funnel.inspects` | number | yes |  |
| `data.funnel.checkouts` | number | yes |  |
| `data.funnel.sales` | number | yes |  |
| `data.funnel.revenueCents` | number | yes |  |
| `data.daily` | GetWorldManageVisitorResponseDataDaily[] | yes |  |
| `data.daily.day` | string | yes |  |
| `data.daily.viewers` | number | yes |  |
| `data.daily.looks` | number | yes |  |
| `data.daily.inspects` | number | yes |  |
| `data.topItems` | GetWorldManageVisitorResponseDataTopItems[] | yes |  |
| `data.topItems.itemId` | string | yes |  |
| `data.topItems.title` | string | no |  |
| `data.topItems.viewers` | number | yes |  |
| `data.topItems.looks` | number | yes |  |
| `data.topItems.inspects` | number | yes |  |
| `data.wants` | GetWorldManageVisitorResponseDataWants[] | yes |  |
| `data.wants.itemId` | string | yes |  |
| `data.wants.title` | string | no |  |
| `data.wants.wants` | number | yes |  |

```json
{
  "data": {
    "days": 0,
    "shop": {
      "sceneId": "string",
      "name": "string",
      "visibility": "string",
      "publicSlug": "string"
    },
    "funnel": {
      "days": 0,
      "viewers": 0,
      "looks": 0,
      "inspects": 0,
      "checkouts": 0,
      "sales": 0,
      "revenueCents": 0
    },
    "daily": [
      {
        "day": "string",
        "viewers": 0,
        "looks": 0,
        "inspects": 0
      }
    ],
    "topItems": [
      {
        "itemId": "string",
        "title": "string",
        "viewers": 0,
        "looks": 0,
        "inspects": 0
      }
    ],
    "wants": [
      {
        "itemId": "string",
        "title": "string",
        "wants": 0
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
curl -X GET "https://crossly.net/api/v1/world/manage/visitors" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/manage/visitors', {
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
    "https://crossly.net/api/v1/world/manage/visitors",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/manage/visitors", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/manage/visitors');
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

uri = URI('https://crossly.net/api/v1/world/manage/visitors')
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
    .uri(URI.create("https://crossly.net/api/v1/world/manage/visitors"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldmanagevisitor](https://crossly.net/docs/ref-getworldmanagevisitor). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
