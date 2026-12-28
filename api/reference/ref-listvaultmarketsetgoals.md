<!-- Synced from https://crossly.net/docs/ref-listvaultmarketsetgoals.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your set goals: the set, the target a piece must meet, pieces held of the total (from your vault), and the working basket bid.

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketsetgoals](https://crossly.net/docs/ref-listvaultmarketsetgoals)**, the always-current version.

## Your set goals: the set, the target a piece must meet, pieces held of the total (from your vault), and the working basket bid.

**`GET https://crossly.net/api/v1/vault-markets/set-goals`** — Your set goals: the set, the target a piece must meet, pieces held of the total (from your vault), and the working basket bid.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultMarketSetGoalsItem[] | yes | The rows. |
| `data.status` | string | yes | One of: `active` \| `archived` \| `complete`. |
| `data.id` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.category` | string | yes |  |
| `data.title` | string | yes |  |
| `data.target` | object | yes |  |
| `data.target.text` | string | yes |  |
| `data.target.condition` | string | no |  |
| `data.target.gradeMode` | string | yes | One of: `any` \| `exact` \| `ungraded`. |
| `data.target.gradeKey` | string | no |  |
| `data.completedAt` | string | no |  |
| `data.total` | number | yes |  |
| `data.href` | string | yes |  |
| `data.brandSlug` | string | yes |  |
| `data.progress` | string | yes |  |
| `data.held` | number | yes |  |
| `data.modelSlug` | string | yes |  |
| `data.basket` | object | no |  |
| `data.basket.id` | string | yes |  |
| `data.basket.status` | string | yes | One of: `completed` \| `cancelled` \| `ended` \| `working`. |
| `data.basket.budgetCents` | number | yes |  |
| `data.basket.committedCents` | number | yes |  |
| `data.basket.spentCents` | number | yes |  |
| `data.basket.working` | number | yes |  |
| `data.basket.filled` | number | yes |  |
| `data.complete` | boolean | yes |  |
| `data.setFound` | boolean | yes |  |
| `data.cardSetHref` | string | yes |  |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "status": "active",
      "id": "string",
      "createdAt": "string",
      "category": "string",
      "title": "string",
      "target": {
        "text": "string",
        "condition": "string",
        "gradeMode": "any",
        "gradeKey": "string"
      },
      "completedAt": "string",
      "total": 0,
      "href": "string",
      "brandSlug": "string",
      "progress": "string",
      "held": 0,
      "modelSlug": "string",
      "basket": {
        "id": "string",
        "status": "completed",
        "budgetCents": 0,
        "committedCents": 0,
        "spentCents": 0,
        "working": 0,
        "filled": 0
      },
      "complete": true,
      "setFound": true,
      "cardSetHref": "string"
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/vault-markets/set-goals" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/set-goals', {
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
    "https://crossly.net/api/v1/vault-markets/set-goals",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/set-goals", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/set-goals');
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

uri = URI('https://crossly.net/api/v1/vault-markets/set-goals')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/set-goals"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketsetgoals](https://crossly.net/docs/ref-listvaultmarketsetgoals). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
