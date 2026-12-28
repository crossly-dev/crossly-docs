<!-- Synced from https://crossly.net/docs/ref-getinbox.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Get one conversation with its messages and the item it is about (itemTitle, itemThumbnail, itemPrice, itemCurrency, itemUrl on the platform, listingId in Crossly, crosslyListingSlug, canSendOffer). An offer made in the thread is a message with offerAmount + offerStatus.

> Read this page on crossly.net: **[crossly.net/docs/ref-getinbox](https://crossly.net/docs/ref-getinbox)**, the always-current version.

## Get one conversation with its messages and the item it is about (itemTitle, itemThumbnail, itemPrice, itemCurrency, itemUrl on the platform, listingId in Crossly, crosslyListingSlug, canSendOffer). An offer made in the thread is a message with offerAmount + offerStatus.

**`GET https://crossly.net/api/v1/inbox/{id}`** — Get one conversation with its messages and the item it is about (itemTitle, itemThumbnail, itemPrice, itemCurrency, itemUrl on the platform, listingId in Crossly, crosslyListingSlug, canSendOffer). An offer made in the thread is a message with offerAmount + offerStatus.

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
| `messages` | CreateInboxSendOfferResponseMessage[] | yes |  |
| `messages.body` | string | no |  |
| `messages.id` | string | yes |  |
| `messages.videoUrl` | string | no |  |
| `messages.offerAmount` | string | no |  |
| `messages.offerStatus` | string | no | One of: `expired` \| `pending` \| `accepted` \| `declined` \| `voided`. |
| `messages.conversationId` | string | yes |  |
| `messages.platformMessageId` | string | no |  |
| `messages.sender` | string | yes |  |
| `messages.authorUserId` | string | no |  |
| `messages.attachments` | string[] | no |  |
| `messages.sentAt` | string | yes |  |
| `messages.syncedAt` | string | no |  |
| `messages.aiIntent` | string | no |  |
| `messages.aiUrgency` | string | no |  |
| `messages.aiScamScore` | number | no |  |
| `messages.aiSuggestedReply` | string | no |  |
| `messages.aiTriagedAt` | string | no |  |
| `messages.stickerId` | string | no |  |
| `messages.gifUrl` | string | no |  |
| `messages.videoThumbUrl` | string | no |  |
| `messages.voiceUrl` | string | no |  |
| `messages.voiceDurationSeconds` | number | no |  |
| `messages.readAt` | string | no |  |
| `messages.deliveryStatus` | string | no | One of: `sending` \| `sent` \| `failed`. |
| `messages.deliveryError` | string | no |  |
| `messages.automation` | string | no | One of: `hash_harvest`. |
| `messages.automationWorkflowId` | string | no |  |
| `messages.automationRunId` | string | no |  |
| `listingId` | string | no |  |
| `itemTitle` | string | no |  |
| `itemThumbnail` | string | no |  |
| `itemUrl` | string | no |  |
| `crosslyListingSlug` | string | no |  |
| `itemPrice` | number | no |  |
| `itemCurrency` | string | no |  |
| `canSendOffer` | boolean | yes |  |
| `status` | string | yes |  |
| `id` | string | yes |  |
| `platform` | string | yes |  |
| `createdAt` | string | yes |  |
| `userId` | string | yes |  |
| `accountSlot` | number | yes |  |
| `source` | string | no |  |
| `labels` | string[] | yes |  |
| `inventoryItemId` | string | no |  |
| `platformListingId` | string | no |  |
| `buyerUsername` | string | no |  |
| `orderId` | string | no |  |
| `platformConversationId` | string | yes |  |
| `buyerPlatformId` | string | no |  |
| `buyerAvatarUrl` | string | no |  |
| `subject` | string | no |  |
| `isRead` | boolean | yes |  |
| `isHidden` | boolean | yes |  |
| `hasOffer` | boolean | yes |  |
| `offerAmount` | string | no |  |
| `offerStatus` | string | no |  |
| `platformConversationUrl` | string | no |  |
| `lastMessageAt` | string | no |  |
| `supersededAt` | string | no |  |
| `isStarred` | boolean | yes |  |
| `assigneeUserId` | string | no |  |
| `snoozedUntil` | string | no |  |
| `firstUnansweredAt` | string | no |  |

```json
{
  "messages": [
    {
      "body": "string",
      "id": "string",
      "videoUrl": "string",
      "offerAmount": "string",
      "offerStatus": "expired",
      "conversationId": "string",
      "platformMessageId": "string",
      "sender": "string",
      "authorUserId": "string",
      "attachments": [
        "string"
      ],
      "sentAt": "2024-01-01T00:00:00Z",
      "syncedAt": "2024-01-01T00:00:00Z",
      "aiIntent": "string",
      "aiUrgency": "string",
      "aiScamScore": 0,
      "aiSuggestedReply": "string",
      "aiTriagedAt": "2024-01-01T00:00:00Z",
      "stickerId": "string",
      "gifUrl": "string",
      "videoThumbUrl": "string",
      "voiceUrl": "string",
      "voiceDurationSeconds": 0,
      "readAt": "2024-01-01T00:00:00Z",
      "deliveryStatus": "sending",
      "deliveryError": "string",
      "automation": "hash_harvest",
      "automationWorkflowId": "string",
      "automationRunId": "string"
    }
  ],
  "listingId": "string",
  "itemTitle": "string",
  "itemThumbnail": "string",
  "itemUrl": "string",
  "crosslyListingSlug": "string",
  "itemPrice": 0,
  "itemCurrency": "string",
  "canSendOffer": true,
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
curl -X GET "https://crossly.net/api/v1/inbox/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/inbox/{id}', {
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
    "https://crossly.net/api/v1/inbox/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/inbox/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/inbox/{id}');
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

uri = URI('https://crossly.net/api/v1/inbox/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/inbox/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getinbox](https://crossly.net/docs/ref-getinbox). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
