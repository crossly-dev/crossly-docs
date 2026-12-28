<!-- Synced from https://crossly.net/docs/ref-createlistingpublishtaskdiscard.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Discard a failed publish task.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingpublishtaskdiscard](https://crossly.net/docs/ref-createlistingpublishtaskdiscard)**, the always-current version.

## Discard a failed publish task.

**`POST https://crossly.net/api/v1/listings/publish-tasks/{id}/discard`** — Discard a failed publish task.

Moves a failed task to `done` as `discarded`; nothing is sent to the marketplace. 404 for a task that is not yours; 409 for one that is not failed or was already retried or discarded.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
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

```json
{
  "data": {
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
curl -X POST "https://crossly.net/api/v1/listings/publish-tasks/{id}/discard" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/publish-tasks/{id}/discard', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/listings/publish-tasks/{id}/discard",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/publish-tasks/{id}/discard", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/publish-tasks/{id}/discard');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/listings/publish-tasks/{id}/discard')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/listings/publish-tasks/{id}/discard"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingpublishtaskdiscard](https://crossly.net/docs/ref-createlistingpublishtaskdiscard). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
