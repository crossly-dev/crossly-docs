<!-- Synced from https://crossly.net/docs/ref-listconnectionemailemails.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# An email connection's inbox: the marketplace emails Crossly picked up from it and what it did with each, newest first. Filter by platform, type, matched/unmatched and date; page with next_cursor.

> Read this page on crossly.net: **[crossly.net/docs/ref-listconnectionemailemails](https://crossly.net/docs/ref-listconnectionemailemails)**, the always-current version.

## An email connection's inbox: the marketplace emails Crossly picked up from it and what it did with each, newest first. Filter by platform, type, matched/unmatched and date; page with next_cursor.

**`GET https://crossly.net/api/v1/connections/email/{id}/emails`** — An email connection's inbox: the marketplace emails Crossly picked up from it and what it did with each, newest first. Filter by platform, type, matched/unmatched and date; page with next_cursor.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `q` | query | string | no |  |
| `platform` | query | string | no |  |
| `type` | query | string | no |  |
| `match` | query | string | no |  |
| `from` | query | string | no |  |
| `to` | query | string | no |  |
| `cursor` | query | string | no |  |
| `limit` | query | integer | no |  |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListConnectionEmailEmailsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.subject` | string | yes |  |
| `data.fromDomain` | string | no |  |
| `data.platform` | string | no |  |
| `data.event` | string | no |  |
| `data.type` | string | no | One of: `message` \| `label` \| `sale` \| `delist` \| `offer` \| `shipped` \| `notice` \| `payout` \| `cancel`. |
| `data.status` | string | yes |  |
| `data.matched` | boolean | yes |  |
| `data.outcome` | object | yes |  |
| `data.outcome.kind` | string | yes | One of: `failed` \| `matched` \| `acted` \| `ignored` \| `dismissed` \| `waiting` \| `told_you` \| `logged` \| `not_recognised` \| `processing`. |
| `data.outcome.label` | string | yes |  |
| `data.outcome.reason` | string | no |  |
| `data.outcome.ref` | object | no |  |
| `data.title` | string | no |  |
| `data.orderId` | string | no |  |
| `data.price` | object | no |  |
| `data.price.amount` | number | yes |  |
| `data.price.currency` | string | yes |  |
| `data.receivedAt` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.reprocessCount` | number | yes |  |
| `data.reprocessedAt` | string | no |  |
| `data.previewAvailable` | boolean | yes |  |
| `data.canReprocess` | boolean | yes |  |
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
      "id": "string",
      "subject": "string",
      "fromDomain": "string",
      "platform": "string",
      "event": "string",
      "type": "message",
      "status": "string",
      "matched": true,
      "outcome": {
        "kind": "failed",
        "label": "string",
        "reason": "string",
        "ref": {
          "type": "string",
          "id": "string"
        }
      },
      "title": "string",
      "orderId": "string",
      "price": {
        "amount": 0,
        "currency": "string"
      },
      "receivedAt": "string",
      "createdAt": "string",
      "reprocessCount": 0,
      "reprocessedAt": "string",
      "previewAvailable": true,
      "canReprocess": true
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
curl -X GET "https://crossly.net/api/v1/connections/email/{id}/emails" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/connections/email/{id}/emails', {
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
    "https://crossly.net/api/v1/connections/email/{id}/emails",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/connections/email/{id}/emails", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/connections/email/{id}/emails');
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

uri = URI('https://crossly.net/api/v1/connections/email/{id}/emails')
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
    .uri(URI.create("https://crossly.net/api/v1/connections/email/{id}/emails"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listconnectionemailemails](https://crossly.net/docs/ref-listconnectionemailemails). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
