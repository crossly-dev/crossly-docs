<!-- Synced from https://crossly.net/docs/ref-createemaileventpush.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Send one marketplace email to Crossly: its raw RFC822 source (base64 or base64url, up to 12 MB) runs through the same pipeline as a forwarded email. Idempotent on its Message-ID (a second send is a duplicate). Answers what Crossly did and the order, listing and offer thread it matched.

> Read this page on crossly.net: **[crossly.net/docs/ref-createemaileventpush](https://crossly.net/docs/ref-createemaileventpush)**, the always-current version.

## Send one marketplace email to Crossly: its raw RFC822 source (base64 or base64url, up to 12 MB) runs through the same pipeline as a forwarded email. Idempotent on its Message-ID (a second send is a duplicate). Answers what Crossly did and the order, listing and offer thread it matched.

**`POST https://crossly.net/api/v1/email-events/push`** — Send one marketplace email to Crossly: its raw RFC822 source (base64 or base64url, up to 12 MB) runs through the same pipeline as a forwarded email. Idempotent on its Message-ID (a second send is a duplicate). Answers what Crossly did and the order, listing and offer thread it matched.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `raw` | string | yes | The raw RFC822 message, base64 or base64url. |

```json
{
  "raw": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.ledgerId` | string | no | The ledger row (null when the sender is no marketplace: nothing kept). |
| `data.status` | string | yes | What the pipeline did: actioned / notified / logged / needs_review / unmatched / ignored / … One of: `failed` \| `rejected` \| `ignored` \| `dismissed` \| `logged` \| `ambiguous` \| `duplicate` \| `notified` \| `unmatched` \| `needs_review` \| `actioned`. |
| `data.duplicate` | boolean | yes | Crossly had this email already (pressed twice, or a mailbox / forward got it first). |
| `data.messageId` | string | yes |  |
| `data.lookup` | object | yes |  |
| `data.lookup.email` | object | no |  |
| `data.lookup.platform` | string | no |  |
| `data.lookup.order` | object | no |  |
| `data.lookup.listing` | object | no |  |
| `data.lookup.conversation` | object | no |  |

```json
{
  "data": {
    "ledgerId": "string",
    "status": "failed",
    "duplicate": true,
    "messageId": "string",
    "lookup": {
      "email": {
        "id": "string",
        "platform": "string",
        "event": "string",
        "status": "string",
        "subject": "string",
        "receivedAt": "string",
        "orderId": "string",
        "listingId": "string",
        "title": "string",
        "price": {},
        "offerAmount": {},
        "trackingNumber": "string"
      },
      "platform": "string",
      "order": {
        "id": "string",
        "platform": "string",
        "platformOrderId": "string",
        "orderNumber": "string",
        "status": "string",
        "buyerUsername": "string",
        "trackingNumber": "string",
        "carrier": "string",
        "shippedAt": "string"
      },
      "listing": {
        "id": "string",
        "title": "string",
        "price": "string",
        "status": "string"
      },
      "conversation": {
        "id": "string",
        "offerAmount": "string",
        "offerStatus": "string",
        "buyerUsername": "string"
      }
    }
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
curl -X POST "https://crossly.net/api/v1/email-events/push" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"raw":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/email-events/push', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"raw":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/email-events/push",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"raw": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/email-events/push", strings.NewReader(`{"raw":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/email-events/push');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"raw":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/email-events/push')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"raw":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/email-events/push"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"raw\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createemaileventpush](https://crossly.net/docs/ref-createemaileventpush). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
