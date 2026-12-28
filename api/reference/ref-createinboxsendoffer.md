<!-- Synced from https://crossly.net/docs/ref-createinboxsendoffer.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Make the buyer an offer inside a conversation (seller → buyer). Only where the conversation's canSendOffer is true (Grailed today). `amount` is in the listing's currency, above 0 and below the listing price (whole dollars on Grailed). The offer is in the thread at once as a message with offerAmount + offerStatus, deliveryStatus 'sending' until the platform confirms.

> Read this page on crossly.net: **[crossly.net/docs/ref-createinboxsendoffer](https://crossly.net/docs/ref-createinboxsendoffer)**, the always-current version.

## Make the buyer an offer inside a conversation (seller → buyer). Only where the conversation's canSendOffer is true (Grailed today). `amount` is in the listing's currency, above 0 and below the listing price (whole dollars on Grailed). The offer is in the thread at once as a message with offerAmount + offerStatus, deliveryStatus 'sending' until the platform confirms.

**`POST https://crossly.net/api/v1/inbox/{id}/send-offer`** — Make the buyer an offer inside a conversation (seller → buyer). Only where the conversation's canSendOffer is true (Grailed today). `amount` is in the listing's currency, above 0 and below the listing price (whole dollars on Grailed). The offer is in the thread at once as a message with offerAmount + offerStatus, deliveryStatus 'sending' until the platform confirms.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `amount` | number | yes |  |
| `note` | string | no | Optional text sent with the offer; the marketplace shows it as a message of its own. |

```json
{
  "amount": 0,
  "note": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `jobId` | string | yes |  |
| `messageId` | string | yes |  |
| `deliveryStatus` | string | no | One of: `sending` \| `sent` \| `failed`. |
| `message` | object | yes |  |
| `message.body` | string | no |  |
| `message.id` | string | yes |  |
| `message.videoUrl` | string | no |  |
| `message.offerAmount` | string | no |  |
| `message.offerStatus` | string | no | One of: `expired` \| `pending` \| `accepted` \| `declined` \| `voided`. |
| `message.conversationId` | string | yes |  |
| `message.platformMessageId` | string | no |  |
| `message.sender` | string | yes |  |
| `message.authorUserId` | string | no |  |
| `message.attachments` | string[] | no |  |
| `message.sentAt` | string | yes |  |
| `message.syncedAt` | string | no |  |
| `message.aiIntent` | string | no |  |
| `message.aiUrgency` | string | no |  |
| `message.aiScamScore` | number | no |  |
| `message.aiSuggestedReply` | string | no |  |
| `message.aiTriagedAt` | string | no |  |
| `message.stickerId` | string | no |  |
| `message.gifUrl` | string | no |  |
| `message.videoThumbUrl` | string | no |  |
| `message.voiceUrl` | string | no |  |
| `message.voiceDurationSeconds` | number | no |  |
| `message.readAt` | string | no |  |
| `message.deliveryStatus` | string | no | One of: `sending` \| `sent` \| `failed`. |
| `message.deliveryError` | string | no |  |
| `message.automation` | string | no | One of: `hash_harvest`. |
| `message.automationWorkflowId` | string | no |  |
| `message.automationRunId` | string | no |  |

```json
{
  "jobId": "string",
  "messageId": "string",
  "deliveryStatus": "sending",
  "message": {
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
curl -X POST "https://crossly.net/api/v1/inbox/{id}/send-offer" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"amount":0,"note":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/inbox/{id}/send-offer', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"amount":0,"note":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/inbox/{id}/send-offer",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"amount": 0, "note": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/inbox/{id}/send-offer", strings.NewReader(`{"amount":0,"note":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/inbox/{id}/send-offer');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"amount":0,"note":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/inbox/{id}/send-offer')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"amount":0,"note":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/inbox/{id}/send-offer"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"amount\":0,\"note\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createinboxsendoffer](https://crossly.net/docs/ref-createinboxsendoffer). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
