<!-- Synced from https://crossly.net/docs/ref-updateinboxconversation.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Mark read / change status / close a conversation; assign it (assigneeUserId: the owner or an active teammate, null = unassign) or snooze it (snoozedUntil ISO, null = bring it back).

> Read this page on crossly.net: **[crossly.net/docs/ref-updateinboxconversation](https://crossly.net/docs/ref-updateinboxconversation)**, the always-current version.

## Mark read / change status / close a conversation; assign it (assigneeUserId: the owner or an active teammate, null = unassign) or snooze it (snoozedUntil ISO, null = bring it back).

**`PATCH https://crossly.net/api/v1/inbox/conversations/{id}`** — Mark read / change status / close a conversation; assign it (assigneeUserId: the owner or an active teammate, null = unassign) or snooze it (snoozedUntil ISO, null = bring it back).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `isRead` | boolean | no |  |
| `status` | string | no | One of: `open` \| `closed` \| `spam` \| `replied`. |
| `assigneeUserId` | string | no | Assign to the owner or an active teammate; null = unassign (team permission inbox.assign). |
| `snoozedUntil` | string | no | Snooze until then (at most SNOOZE_MAX_DAYS ahead); null = bring it back now. |

```json
{
  "isRead": true,
  "status": "open",
  "assigneeUserId": "string",
  "snoozedUntil": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `conversation` | object | yes |  |
| `conversation.status` | string | yes |  |
| `conversation.id` | string | yes |  |
| `conversation.platform` | string | yes |  |
| `conversation.createdAt` | string | yes |  |
| `conversation.userId` | string | yes |  |
| `conversation.accountSlot` | number | yes |  |
| `conversation.source` | string | no |  |
| `conversation.labels` | string[] | yes |  |
| `conversation.inventoryItemId` | string | no |  |
| `conversation.listingId` | string | no |  |
| `conversation.platformListingId` | string | no |  |
| `conversation.buyerUsername` | string | no |  |
| `conversation.orderId` | string | no |  |
| `conversation.platformConversationId` | string | yes |  |
| `conversation.buyerPlatformId` | string | no |  |
| `conversation.buyerAvatarUrl` | string | no |  |
| `conversation.buyerAvatarSourceUrl` | string | no |  |
| `conversation.subject` | string | no |  |
| `conversation.isRead` | boolean | yes |  |
| `conversation.isHidden` | boolean | yes |  |
| `conversation.hasOffer` | boolean | yes |  |
| `conversation.offerAmount` | string | no |  |
| `conversation.offerStatus` | string | no |  |
| `conversation.platformConversationUrl` | string | no |  |
| `conversation.lastMessageAt` | string | no |  |
| `conversation.supersededAt` | string | no |  |
| `conversation.isStarred` | boolean | yes |  |
| `conversation.assigneeUserId` | string | no |  |
| `conversation.snoozedUntil` | string | no |  |
| `conversation.firstUnansweredAt` | string | no |  |

```json
{
  "conversation": {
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
    "buyerAvatarSourceUrl": "string",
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
curl -X PATCH "https://crossly.net/api/v1/inbox/conversations/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"isRead":true,"status":"open","assigneeUserId":"string","snoozedUntil":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/inbox/conversations/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"isRead":true,"status":"open","assigneeUserId":"string","snoozedUntil":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/inbox/conversations/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"isRead": True, "status": "open", "assigneeUserId": "string", "snoozedUntil": "string"},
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
	"strings"
)

func main() {
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/inbox/conversations/{id}", strings.NewReader(`{"isRead":true,"status":"open","assigneeUserId":"string","snoozedUntil":"string"}`))
	req.Header.Set("Authorization", "Bearer $CROSSLY_API_KEY")
	req.Header.Set("Content-Type", "application/json")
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/inbox/conversations/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"isRead":true,"status":"open","assigneeUserId":"string","snoozedUntil":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/inbox/conversations/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"isRead":true,"status":"open","assigneeUserId":"string","snoozedUntil":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/inbox/conversations/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"isRead\":true,\"status\":\"open\",\"assigneeUserId\":\"string\",\"snoozedUntil\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateinboxconversation](https://crossly.net/docs/ref-updateinboxconversation). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
