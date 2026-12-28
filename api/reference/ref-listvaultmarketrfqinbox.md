<!-- Synced from https://crossly.net/docs/ref-listvaultmarketrfqinbox.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Open quote requests you were sent (as a dealer, DMM, LP or holder), with your live answer.

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketrfqinbox](https://crossly.net/docs/ref-listvaultmarketrfqinbox)**, the always-current version.

## Open quote requests you were sent (as a dealer, DMM, LP or holder), with your live answer.

**`GET https://crossly.net/api/v1/vault-markets/rfq/inbox`** — Open quote requests you were sent (as a dealer, DMM, LP or holder), with your live answer.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultMarketRfqInboxItem[] | yes | The rows. |
| `data.invitedAs` | string | yes |  |
| `data.myAnswer` | object | no |  |
| `data.myAnswer.mine` | boolean | no |  |
| `data.myAnswer.id` | string | yes |  |
| `data.myAnswer.priceCents` | number | yes |  |
| `data.myAnswer.quantity` | number | yes |  |
| `data.myAnswer.status` | string | yes |  |
| `data.myAnswer.expiresAt` | string | yes |  |
| `data.myAnswer.createdAt` | string | yes |  |
| `data.limitCents` | number | no |  |
| `data.funding` | string | no |  |
| `data.blockId` | string | no |  |
| `data.failReason` | string | no |  |
| `data.id` | string | yes |  |
| `data.bookKey` | string | yes |  |
| `data.key` | object | no |  |
| `data.key.variantId` | string | yes |  |
| `data.key.condition` | string | yes |  |
| `data.key.gradeKey` | string | no |  |
| `data.side` | string | yes | One of: `buy` \| `sell`. |
| `data.quantity` | number | yes |  |
| `data.status` | string | yes |  |
| `data.expiresAt` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.closedAt` | string | no |  |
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
      "invitedAs": "string",
      "myAnswer": {
        "mine": true,
        "id": "string",
        "priceCents": 0,
        "quantity": 0,
        "status": "string",
        "expiresAt": "string",
        "createdAt": "string"
      },
      "limitCents": 0,
      "funding": "string",
      "blockId": "string",
      "failReason": "string",
      "id": "string",
      "bookKey": "string",
      "key": {
        "variantId": "string",
        "condition": "string",
        "gradeKey": "string"
      },
      "side": "buy",
      "quantity": 0,
      "status": "string",
      "expiresAt": "string",
      "createdAt": "string",
      "closedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/rfq/inbox" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/rfq/inbox', {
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
    "https://crossly.net/api/v1/vault-markets/rfq/inbox",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/rfq/inbox", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/rfq/inbox');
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

uri = URI('https://crossly.net/api/v1/vault-markets/rfq/inbox')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/rfq/inbox"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketrfqinbox](https://crossly.net/docs/ref-listvaultmarketrfqinbox). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
