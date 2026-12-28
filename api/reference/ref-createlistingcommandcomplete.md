<!-- Synced from https://crossly.net/docs/ref-createlistingcommandcomplete.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Report a command done on the marketplace. relist: newExternalId when a new id was issued; refund_order: platformRefundId + amount (required); submit_tracking: trackingNumber/carrier as the marketplace holds them; message_buyer: platformMessageId.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingcommandcomplete](https://crossly.net/docs/ref-createlistingcommandcomplete)**, the always-current version.

## Report a command done on the marketplace. relist: newExternalId when a new id was issued; refund_order: platformRefundId + amount (required); submit_tracking: trackingNumber/carrier as the marketplace holds them; message_buyer: platformMessageId.

**`POST https://crossly.net/api/v1/listing-commands/{id}/complete`** — Report a command done on the marketplace. relist: newExternalId when a new id was issued; refund_order: platformRefundId + amount (required); submit_tracking: trackingNumber/carrier as the marketplace holds them; message_buyer: platformMessageId.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `newExternalId` | string | no |  |
| `platformRefundId` | string | no |  |
| `amount` | number | no |  |
| `trackingNumber` | string | no |  |
| `carrier` | string | no |  |
| `platformMessageId` | string | no |  |

```json
{
  "newExternalId": "string",
  "platformRefundId": "string",
  "amount": 0,
  "trackingNumber": "string",
  "carrier": "string",
  "platformMessageId": "string"
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/listing-commands/{id}/ack`.

```json
{
  "id": "string",
  "type": "relist",
  "state": "expired",
  "listingId": "string",
  "platform": "string",
  "externalId": "string",
  "orderId": "string",
  "platformOrderId": "string",
  "payload": {},
  "reason": "string",
  "createdAt": "string",
  "ackedAt": "string",
  "completedAt": "string",
  "expiresAt": "string"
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
curl -X POST "https://crossly.net/api/v1/listing-commands/{id}/complete" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"newExternalId":"string","platformRefundId":"string","amount":0,"trackingNumber":"string","carrier":"string","platformMessageId":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listing-commands/{id}/complete', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"newExternalId":"string","platformRefundId":"string","amount":0,"trackingNumber":"string","carrier":"string","platformMessageId":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listing-commands/{id}/complete",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"newExternalId": "string", "platformRefundId": "string", "amount": 0, "trackingNumber": "string", "carrier": "string", "platformMessageId": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listing-commands/{id}/complete", strings.NewReader(`{"newExternalId":"string","platformRefundId":"string","amount":0,"trackingNumber":"string","carrier":"string","platformMessageId":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listing-commands/{id}/complete');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"newExternalId":"string","platformRefundId":"string","amount":0,"trackingNumber":"string","carrier":"string","platformMessageId":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listing-commands/{id}/complete')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"newExternalId":"string","platformRefundId":"string","amount":0,"trackingNumber":"string","carrier":"string","platformMessageId":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/listing-commands/{id}/complete"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"newExternalId\":\"string\",\"platformRefundId\":\"string\",\"amount\":0,\"trackingNumber\":\"string\",\"carrier\":\"string\",\"platformMessageId\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingcommandcomplete](https://crossly.net/docs/ref-createlistingcommandcomplete). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
