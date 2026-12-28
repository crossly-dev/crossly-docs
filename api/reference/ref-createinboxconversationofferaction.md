<!-- Synced from https://crossly.net/docs/ref-createinboxconversationofferaction.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Accept / counter / decline an active offer on a conversation.

> Read this page on crossly.net: **[crossly.net/docs/ref-createinboxconversationofferaction](https://crossly.net/docs/ref-createinboxconversationofferaction)**, the always-current version.

## Accept / counter / decline an active offer on a conversation.

**`POST https://crossly.net/api/v1/inbox/conversations/{id}/offer-action`** — Accept / counter / decline an active offer on a conversation.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `action` | string | yes | One of: `accept` \| `decline` \| `counter`. |
| `counterAmount` |  | no |  |

```json
{
  "action": "accept",
  "counterAmount": {}
}
```

### Responses

**200** — OK

Fields: as for `200` of `PATCH /v1/inbox/conversations/{id}`.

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
curl -X POST "https://crossly.net/api/v1/inbox/conversations/{id}/offer-action" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"action":"accept","counterAmount":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/inbox/conversations/{id}/offer-action', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"action":"accept","counterAmount":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/inbox/conversations/{id}/offer-action",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"action": "accept", "counterAmount": {}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/inbox/conversations/{id}/offer-action", strings.NewReader(`{"action":"accept","counterAmount":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/inbox/conversations/{id}/offer-action');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"action":"accept","counterAmount":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/inbox/conversations/{id}/offer-action')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"action":"accept","counterAmount":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/inbox/conversations/{id}/offer-action"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"action\":\"accept\",\"counterAmount\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createinboxconversationofferaction](https://crossly.net/docs/ref-createinboxconversationofferaction). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
