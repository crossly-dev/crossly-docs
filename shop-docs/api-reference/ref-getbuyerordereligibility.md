<!-- Synced from https://crossly.net/shop/docs/ref-getbuyerordereligibility.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What you can do with one order right now — cancel, confirm receipt, report not received, leave feedback.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyerordereligibility](https://crossly.net/shop/docs/ref-getbuyerordereligibility)**, the always-current version.

## What you can do with one order right now — cancel, confirm receipt, report not received, leave feedback.

**`GET https://crossly.net/api/v1/buyer/orders/{id}/eligibility`** — What you can do with one order right now — cancel, confirm receipt, report not received, leave feedback.

`inr.eligible` says whether an item-not-received case can be opened; when it cannot, `inr.reason` says why and `inr.opensAt` when it will. The same rules the order page and the action routes enforce.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes | The id. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.orderId` | string | yes |  |
| `data.status` | string | yes |  |
| `data.canCancel` | boolean | yes |  |
| `data.canMarkReceived` | boolean | yes |  |
| `data.canLeaveFeedback` | boolean | yes |  |
| `data.feedbackId` | string | no | Present when you already left feedback — revise it by this id. |
| `data.inr` | object | yes |  |
| `data.inr.eligible` | boolean | yes |  |
| `data.inr.reason` | string | no | Why not: not_paid, refunded, case_exists, delivered, received, too_early, window_closed. |
| `data.inr.opensAt` | string | no |  |
| `data.inr.closesAt` | string | no |  |
| `data.shippedAt` | string | no |  |
| `data.deliveredAt` | string | no |  |
| `data.estimatedDelivery` | string | no |  |
| `data.lateRefundBy` | string | no | Not delivered by this date → refunded automatically (no case needed). |
| `data.buyerReceivedAt` | string | no |  |
| `data.protectionEndsAt` | string | no |  |
| `data.refundedAt` | string | no |  |

```json
{
  "data": {
    "orderId": "string",
    "status": "string",
    "canCancel": true,
    "canMarkReceived": true,
    "canLeaveFeedback": true,
    "feedbackId": "string",
    "inr": {
      "eligible": true,
      "reason": "string",
      "opensAt": "string",
      "closesAt": "string"
    },
    "shippedAt": "string",
    "deliveredAt": "string",
    "estimatedDelivery": "string",
    "lateRefundBy": "string",
    "buyerReceivedAt": "string",
    "protectionEndsAt": "string",
    "refundedAt": "string"
  }
}
```

**400** — Error

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X GET "https://crossly.net/api/v1/buyer/orders/{id}/eligibility" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/orders/{id}/eligibility', {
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
    "https://crossly.net/api/v1/buyer/orders/{id}/eligibility",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/orders/{id}/eligibility", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/orders/{id}/eligibility');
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

uri = URI('https://crossly.net/api/v1/buyer/orders/{id}/eligibility')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/orders/{id}/eligibility"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyerordereligibility](https://crossly.net/shop/docs/ref-getbuyerordereligibility). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
