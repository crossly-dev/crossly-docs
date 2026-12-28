<!-- Synced from https://crossly.net/docs/ref-listconversations.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# List buyer conversations, newest activity first. orderId: the conversation(s) about that order (same platform, its listing, its buyer). listingId: about that listing. updatedSince (ISO 8601): only threads with activity at or after it, for polling. search: contains-match on the buyer username or the subject (case-insensitive). Pair with the message.received webhook.

> Read this page on crossly.net: **[crossly.net/docs/ref-listconversations](https://crossly.net/docs/ref-listconversations)**, the always-current version.

## List buyer conversations, newest activity first. orderId: the conversation(s) about that order (same platform, its listing, its buyer). listingId: about that listing. updatedSince (ISO 8601): only threads with activity at or after it, for polling. search: contains-match on the buyer username or the subject (case-insensitive). Pair with the message.received webhook.

**`GET https://crossly.net/api/v1/conversations`** — List buyer conversations, newest activity first. orderId: the conversation(s) about that order (same platform, its listing, its buyer). listingId: about that listing. updatedSince (ISO 8601): only threads with activity at or after it, for polling. search: contains-match on the buyer username or the subject (case-insensitive). Pair with the message.received webhook.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `page` | query | integer | no |  |
| `limit` | query | integer | no |  |
| `orderId` | query | string | no |  |
| `listingId` | query | string | no |  |
| `platform` | query | string | no |  |
| `updatedSince` | query | string | no |  |
| `search` | query | string | no | Contains-match (case-insensitive) on the buyer username or the thread subject. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListConversationsItem[] | yes | The rows. |
| `data.status` | string | yes |  |
| `data.id` | string | yes |  |
| `data.platform` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.userId` | string | yes |  |
| `data.accountSlot` | number | yes |  |
| `data.source` | string | no |  |
| `data.labels` | string[] | yes |  |
| `data.inventoryItemId` | string | no |  |
| `data.listingId` | string | no |  |
| `data.platformListingId` | string | no |  |
| `data.buyerUsername` | string | no |  |
| `data.orderId` | string | no |  |
| `data.platformConversationId` | string | yes |  |
| `data.buyerPlatformId` | string | no |  |
| `data.buyerAvatarUrl` | string | no |  |
| `data.subject` | string | no |  |
| `data.isRead` | boolean | yes |  |
| `data.isHidden` | boolean | yes |  |
| `data.hasOffer` | boolean | yes |  |
| `data.offerAmount` | string | no |  |
| `data.offerStatus` | string | no |  |
| `data.platformConversationUrl` | string | no |  |
| `data.lastMessageAt` | string | no |  |
| `data.supersededAt` | string | no |  |
| `data.isStarred` | boolean | yes |  |
| `data.assigneeUserId` | string | no |  |
| `data.snoozedUntil` | string | no |  |
| `data.firstUnansweredAt` | string | no |  |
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
      "status": "string",
      "id": "string",
      "platform": "string",
      "createdAt": "2024-01-01T00:00:00Z",
      "userId": "string",
      "accountSlot": 0,
      "source": "string",
      "labels": [
        "string"
      ],
      "inventoryItemId": "string",
      "listingId": "string",
      "platformListingId": "string",
      "buyerUsername": "string",
      "orderId": "string",
      "platformConversationId": "string",
      "buyerPlatformId": "string",
      "buyerAvatarUrl": "string",
      "subject": "string",
      "isRead": true,
      "isHidden": true,
      "hasOffer": true,
      "offerAmount": "string",
      "offerStatus": "string",
      "platformConversationUrl": "string",
      "lastMessageAt": "2024-01-01T00:00:00Z",
      "supersededAt": "2024-01-01T00:00:00Z",
      "isStarred": true,
      "assigneeUserId": "string",
      "snoozedUntil": "2024-01-01T00:00:00Z",
      "firstUnansweredAt": "2024-01-01T00:00:00Z"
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
curl -X GET "https://crossly.net/api/v1/conversations" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/conversations', {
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
    "https://crossly.net/api/v1/conversations",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/conversations", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/conversations');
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

uri = URI('https://crossly.net/api/v1/conversations')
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
    .uri(URI.create("https://crossly.net/api/v1/conversations"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listconversations](https://crossly.net/docs/ref-listconversations). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
