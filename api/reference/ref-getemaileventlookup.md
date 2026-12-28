<!-- Synced from https://crossly.net/docs/ref-getemaileventlookup.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Which Crossly order, listing and offer thread one marketplace email is about, by its Message-ID header (and From, to name the marketplace when Crossly has not read the email). Identifier-first: never a title match.

> Read this page on crossly.net: **[crossly.net/docs/ref-getemaileventlookup](https://crossly.net/docs/ref-getemaileventlookup)**, the always-current version.

## Which Crossly order, listing and offer thread one marketplace email is about, by its Message-ID header (and From, to name the marketplace when Crossly has not read the email). Identifier-first: never a title match.

**`GET https://crossly.net/api/v1/email-events/lookup`** — Which Crossly order, listing and offer thread one marketplace email is about, by its Message-ID header (and From, to name the marketplace when Crossly has not read the email). Identifier-first: never a title match.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `messageId` | query | string | yes | The Message-ID header, with or without <>. |
| `from` | query | string | no | The From header (names the marketplace by its domain). |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.email` | object | no |  |
| `data.email.id` | string | yes |  |
| `data.email.platform` | string | no |  |
| `data.email.event` | string | no |  |
| `data.email.status` | string | yes |  |
| `data.email.subject` | string | yes |  |
| `data.email.receivedAt` | string | no |  |
| `data.email.orderId` | string | no |  |
| `data.email.listingId` | string | no |  |
| `data.email.title` | string | no |  |
| `data.email.price` | object | no |  |
| `data.email.offerAmount` | object | no |  |
| `data.email.trackingNumber` | string | no |  |
| `data.platform` | string | no |  |
| `data.order` | object | no |  |
| `data.order.id` | string | yes |  |
| `data.order.platform` | string | yes |  |
| `data.order.platformOrderId` | string | no |  |
| `data.order.orderNumber` | string | no |  |
| `data.order.status` | string | yes |  |
| `data.order.buyerUsername` | string | no |  |
| `data.order.trackingNumber` | string | no |  |
| `data.order.carrier` | string | no |  |
| `data.order.shippedAt` | string | no |  |
| `data.listing` | object | no |  |
| `data.listing.id` | string | yes |  |
| `data.listing.title` | string | no |  |
| `data.listing.price` | string | no |  |
| `data.listing.status` | string | no |  |
| `data.conversation` | object | no |  |
| `data.conversation.id` | string | yes |  |
| `data.conversation.offerAmount` | string | no |  |
| `data.conversation.offerStatus` | string | no |  |
| `data.conversation.buyerUsername` | string | no |  |

```json
{
  "data": {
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
      "price": {
        "amount": 0,
        "currency": "string"
      },
      "offerAmount": {
        "amount": 0,
        "currency": "string"
      },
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
curl -X GET "https://crossly.net/api/v1/email-events/lookup?messageId=<messageId>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/email-events/lookup?messageId=<messageId>', {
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
    "https://crossly.net/api/v1/email-events/lookup?messageId=<messageId>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/email-events/lookup?messageId=<messageId>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/email-events/lookup?messageId=<messageId>');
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

uri = URI('https://crossly.net/api/v1/email-events/lookup?messageId=<messageId>')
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
    .uri(URI.create("https://crossly.net/api/v1/email-events/lookup?messageId=<messageId>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getemaileventlookup](https://crossly.net/docs/ref-getemaileventlookup). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
