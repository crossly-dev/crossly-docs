<!-- Synced from https://crossly.net/docs/ref-listlistingpublishtasks.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# List publish tasks (the Publishing queue).

> Read this page on crossly.net: **[crossly.net/docs/ref-listlistingpublishtasks](https://crossly.net/docs/ref-listlistingpublishtasks)**, the always-current version.

## List publish tasks (the Publishing queue).

**`GET https://crossly.net/api/v1/listings/publish-tasks`** — List publish tasks (the Publishing queue).

One row per listing × marketplace of a crosspost, update, delist or relist job in the last 30 days, newest first. `state`: `active` (default), `failed` or `done`. Optional `platform`, `listingId`. Keyset paging: pass `meta.nextCursor` back as `cursor`. `meta.counts` holds the total per state. Retry failed tasks with POST /v1/listings/publish-tasks/retry.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `state` | query | string | no |  |
| `limit` | query | number | no |  |
| `cursor` | query | string | no |  |
| `platform` | query | string | no |  |
| `listingId` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListListingPublishTasksItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.bulkJobId` | string | yes |  |
| `data.verb` | string | yes | One of: `relist` \| `crosspost` \| `delist` \| `update`. |
| `data.state` | string | yes | One of: `active` \| `failed` \| `done`. |
| `data.result` | string | yes | One of: `pending` \| `completed` \| `failed` \| `retried` \| `discarded` \| `resolved`. |
| `data.platform` | string | no |  |
| `data.listingId` | string | no |  |
| `data.platformListingId` | string | no |  |
| `data.title` | string | no | The listing's title now, else the label captured when the task was planned. |
| `data.thumbnailUrl` | string | no | The listing's first photo, when it still has one. |
| `data.startedAt` | string | yes | When the job started (or was created). |
| `data.sent` | object | no | What was sent; null when the path did not record it. |
| `data.sent.title` | string | no |  |
| `data.sent.price` | string | no |  |
| `data.sent.condition` | string | no |  |
| `data.sent.brand` | string | no |  |
| `data.sent.size` | string | no |  |
| `data.sent.category` | string | no |  |
| `data.sent.photos` | number | no |  |
| `data.sent.accountSlot` | number | no |  |
| `data.sent.fields` | string[] | no | An update: which fields it pushed. |
| `data.failure` | object | no |  |
| `data.failure.headline` | string | yes | The marketplace's error in plain words (shared activity-log explainFailure). |
| `data.failure.advice` | string | no |  |
| `data.failure.message` | string | yes | The stored, already-sanitized error text. |
| `data.retryBulkJobId` | string | no | The bulk job a retry queued, when this task was retried. |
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
      "bulkJobId": "string",
      "verb": "relist",
      "state": "active",
      "result": "pending",
      "platform": "string",
      "listingId": "string",
      "platformListingId": "string",
      "title": "string",
      "thumbnailUrl": "string",
      "startedAt": "string",
      "sent": {
        "title": "string",
        "price": "string",
        "condition": "string",
        "brand": "string",
        "size": "string",
        "category": "string",
        "photos": 0,
        "accountSlot": 0,
        "fields": [
          "string"
        ]
      },
      "failure": {
        "headline": "string",
        "advice": "string",
        "message": "string"
      },
      "retryBulkJobId": "string"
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
curl -X GET "https://crossly.net/api/v1/listings/publish-tasks" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/publish-tasks', {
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
    "https://crossly.net/api/v1/listings/publish-tasks",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/listings/publish-tasks", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/publish-tasks');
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

uri = URI('https://crossly.net/api/v1/listings/publish-tasks')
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
    .uri(URI.create("https://crossly.net/api/v1/listings/publish-tasks"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listlistingpublishtasks](https://crossly.net/docs/ref-listlistingpublishtasks). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
