<!-- Synced from https://crossly.net/docs/ref-listmarketingcampaigns.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The store’s email campaigns, newest first, each with its status and counts (sent, opened, clicked, unsubscribed). Filters: `q` (name), `status`, `page`, `pageSize` (≤ 100).

> Read this page on crossly.net: **[crossly.net/docs/ref-listmarketingcampaigns](https://crossly.net/docs/ref-listmarketingcampaigns)**, the always-current version.

## The store’s email campaigns, newest first, each with its status and counts (sent, opened, clicked, unsubscribed). Filters: `q` (name), `status`, `page`, `pageSize` (≤ 100).

**`GET https://crossly.net/api/v1/marketing/campaigns`** — The store’s email campaigns, newest first, each with its status and counts (sent, opened, clicked, unsubscribed). Filters: `q` (name), `status`, `page`, `pageSize` (≤ 100).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListMarketingCampaignsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.subject` | string | yes |  |
| `data.preheader` | string | no |  |
| `data.blocks` | ListMarketingCampaignsItemBlocksItem[] | yes |  |
| `data.blocks.type` | string | yes |  |
| `data.blocks.heading` | string | no |  |
| `data.blocks.body` | string | no |  |
| `data.blocks.imageUrl` | string | no |  |
| `data.blocks.buttonLabel` | string | no |  |
| `data.blocks.buttonUrl` | string | no |  |
| `data.blocks.title` | string | no |  |
| `data.blocks.code` | string | no |  |
| `data.blocks.headline` | string | no |  |
| `data.blocks.showId` | string | no |  |
| `data.blocks.dropId` | string | no |  |
| `data.blocks.label` | string | no |  |
| `data.blocks.url` | string | no |  |
| `data.audience` | object | no |  |
| `data.audience.kind` | string | yes |  |
| `data.audience.segmentId` | string | no |  |
| `data.footerAddress` | string | no |  |
| `data.credentialId` | string | no |  |
| `data.status` | string | yes | One of: `partial` \| `draft` \| `sending` \| `sent` \| `failed` \| `scheduled` \| `canceled`. |
| `data.scheduledAt` | string | no |  |
| `data.startedAt` | string | no |  |
| `data.finishedAt` | string | no |  |
| `data.error` | string | no |  |
| `data.counts` | object | yes |  |
| `data.counts.recipients` | number | yes |  |
| `data.counts.sent` | number | yes |  |
| `data.counts.failed` | number | yes |  |
| `data.counts.skipped` | number | yes |  |
| `data.counts.opened` | number | yes |  |
| `data.counts.clicked` | number | yes |  |
| `data.counts.unsubscribed` | number | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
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
      "name": "string",
      "subject": "string",
      "preheader": "string",
      "blocks": [
        {
          "type": "string",
          "heading": "string",
          "body": "string",
          "imageUrl": "string",
          "buttonLabel": "string",
          "buttonUrl": "string",
          "title": "string",
          "code": "string",
          "headline": "string",
          "showId": "string",
          "dropId": "string",
          "label": "string",
          "url": "string"
        }
      ],
      "audience": {
        "kind": "string",
        "segmentId": "string"
      },
      "footerAddress": "string",
      "credentialId": "string",
      "status": "partial",
      "scheduledAt": "string",
      "startedAt": "string",
      "finishedAt": "string",
      "error": "string",
      "counts": {
        "recipients": 0,
        "sent": 0,
        "failed": 0,
        "skipped": 0,
        "opened": 0,
        "clicked": 0,
        "unsubscribed": 0
      },
      "createdAt": "string",
      "updatedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/marketing/campaigns" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/marketing/campaigns', {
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
    "https://crossly.net/api/v1/marketing/campaigns",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/marketing/campaigns", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/marketing/campaigns');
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

uri = URI('https://crossly.net/api/v1/marketing/campaigns')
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
    .uri(URI.create("https://crossly.net/api/v1/marketing/campaigns"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listmarketingcampaigns](https://crossly.net/docs/ref-listmarketingcampaigns). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
