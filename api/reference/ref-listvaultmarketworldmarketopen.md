<!-- Synced from https://crossly.net/docs/ref-listvaultmarketworldmarketopen.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Market Open events in the Crossly World Commons: keys opening soon and those that opened in the last few hours, live first then soonest, each with its board line, units on the shelf, dealers quoting and the launch show when there is one. Never a prompt to trade.

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketworldmarketopen](https://crossly.net/docs/ref-listvaultmarketworldmarketopen)**, the always-current version.

## Market Open events in the Crossly World Commons: keys opening soon and those that opened in the last few hours, live first then soonest, each with its board line, units on the shelf, dealers quoting and the launch show when there is one. Never a prompt to trade.

**`GET https://crossly.net/api/v1/vault-markets/world/market-open`** — Market Open events in the Crossly World Commons: keys opening soon and those that opened in the last few hours, live first then soonest, each with its board line, units on the shelf, dealers quoting and the launch show when there is one. Never a prompt to trade.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultMarketWorldMarketOpenItem[] | yes | The rows. |
| `data.slug` | string | yes |  |
| `data.title` | string | yes |  |
| `data.bookKey` | string | yes |  |
| `data.phase` | string | yes | One of: `live` \| `scheduled` \| `soon`. |
| `data.opensAt` | string | no |  |
| `data.liveAt` | string | no |  |
| `data.line` | string | yes | The board line (ASCII, fits the world boards). |
| `data.imageUrl` | string | no |  |
| `data.unitsOnShelf` | number | yes |  |
| `data.dealersQuoting` | number | yes |  |
| `data.show` | object | no |  |
| `data.show.id` | string | yes |  |
| `data.show.status` | string | yes |  |
| `data.show.scheduledAt` | string | no |  |
| `data.show.href` | string | yes |  |
| `data.openingHref` | string | yes |  |
| `data.marketHref` | string | yes |  |
| `data.cohost` | object | no | A verified creator co-hosting the launch show (creator-cohosts.ts), with the disclosure when they may earn from it. |
| `data.cohost.creator` | object | yes |  |
| `data.cohost.line` | string | yes | "Co-hosted by <creator>" (ASCII, fits the world boards). |
| `data.cohost.roomTitle` | string | yes |  |
| `data.cohost.roomPresenceSlug` | string | yes |  |
| `data.cohost.roomWorldHref` | string | yes |  |
| `data.cohost.disclosure` | string | no | Present when the creator is in the creator programme (may earn a share of the fee Crossly keeps). |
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
      "slug": "string",
      "title": "string",
      "bookKey": "string",
      "phase": "live",
      "opensAt": "string",
      "liveAt": "string",
      "line": "string",
      "imageUrl": "string",
      "unitsOnShelf": 0,
      "dealersQuoting": 0,
      "show": {
        "id": "string",
        "status": "string",
        "scheduledAt": "string",
        "href": "string"
      },
      "openingHref": "string",
      "marketHref": "string",
      "cohost": {
        "creator": {
          "handle": "string",
          "displayName": "string",
          "avatarUrl": "string",
          "profileUrl": "string"
        },
        "line": "string",
        "roomTitle": "string",
        "roomPresenceSlug": "string",
        "roomWorldHref": "string",
        "disclosure": "string"
      }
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
curl -X GET "https://crossly.net/api/v1/vault-markets/world/market-open" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/world/market-open', {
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
    "https://crossly.net/api/v1/vault-markets/world/market-open",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/world/market-open", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/world/market-open');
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

uri = URI('https://crossly.net/api/v1/vault-markets/world/market-open')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/world/market-open"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketworldmarketopen](https://crossly.net/docs/ref-listvaultmarketworldmarketopen). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
