<!-- Synced from https://crossly.net/docs/ref-listvaultmarketopening.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Keys opening soon on the vault book (and just opened): units on the shelf, dealers quoting, the waitlist, the mark when the book has one, and your place.

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketopening](https://crossly.net/docs/ref-listvaultmarketopening)**, the always-current version.

## Keys opening soon on the vault book (and just opened): units on the shelf, dealers quoting, the waitlist, the mark when the book has one, and your place.

**`GET https://crossly.net/api/v1/vault-markets/opening`** — Keys opening soon on the vault book (and just opened): units on the shelf, dealers quoting, the waitlist, the mark when the book has one, and your place.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultMarketOpeningItem[] | yes | The rows. |
| `data.slug` | string | yes |  |
| `data.title` | string | yes |  |
| `data.blurb` | string | no |  |
| `data.status` | string | yes | One of: `live` \| `cancelled` \| `opening` \| `planned` \| `inviting`. |
| `data.bookKey` | string | yes |  |
| `data.key` | object | yes |  |
| `data.key.variantId` | string | yes |  |
| `data.key.condition` | string | yes |  |
| `data.key.gradeKey` | string | no |  |
| `data.name` | string | no |  |
| `data.variantLabel` | string | no |  |
| `data.imageUrl` | string | no |  |
| `data.opensAt` | string | no |  |
| `data.unitsOnShelf` | number | yes |  |
| `data.dealersQuoting` | number | yes |  |
| `data.waitlist` | number | yes |  |
| `data.mark` | object | yes |  |
| `data.mark.cents` | number | no |  |
| `data.mark.quality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `data.mark.asOf` | string | no |  |
| `data.marketHref` | string | yes |  |
| `data.me` | object | no |  |
| `data.me.refCode` | string | yes |  |
| `data.me.invites` | number | yes |  |
| `data.me.position` | number | yes |  |
| `data.me.of` | number | yes |  |
| `data.earlyAccess` | object | no | Just opened: Crossly One members trade first; when everyone (and you) can. Null outside that window. |
| `data.earlyAccess.openedAt` | string | yes |  |
| `data.earlyAccess.everyoneFrom` | string | no |  |
| `data.earlyAccess.you` | object | no |  |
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
      "blurb": "string",
      "status": "live",
      "bookKey": "string",
      "key": {
        "variantId": "string",
        "condition": "string",
        "gradeKey": "string"
      },
      "name": "string",
      "variantLabel": "string",
      "imageUrl": "string",
      "opensAt": "string",
      "unitsOnShelf": 0,
      "dealersQuoting": 0,
      "waitlist": 0,
      "mark": {
        "cents": 0,
        "quality": "none",
        "asOf": "string"
      },
      "marketHref": "string",
      "me": {
        "refCode": "string",
        "invites": 0,
        "position": 0,
        "of": 0
      },
      "earlyAccess": {
        "openedAt": "string",
        "everyoneFrom": "string",
        "you": {
          "allowed": true,
          "at": "string"
        }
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
curl -X GET "https://crossly.net/api/v1/vault-markets/opening" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/opening', {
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
    "https://crossly.net/api/v1/vault-markets/opening",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/opening", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/opening');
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

uri = URI('https://crossly.net/api/v1/vault-markets/opening')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/opening"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketopening](https://crossly.net/docs/ref-listvaultmarketopening). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
