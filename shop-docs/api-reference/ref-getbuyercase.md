<!-- Synced from https://crossly.net/shop/docs/ref-getbuyercase.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One case — its state, the message thread, and the return parcel if there is one.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyercase](https://crossly.net/shop/docs/ref-getbuyercase)**, the always-current version.

## One case — its state, the message thread, and the return parcel if there is one.

**`GET https://crossly.net/api/v1/buyer/cases/{id}`** — One case — its state, the message thread, and the return parcel if there is one.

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
| `data.case` | object | yes |  |
| `data.case.id` | string | yes |  |
| `data.case.purchaseId` | string | yes |  |
| `data.case.sellerUserId` | string | yes |  |
| `data.case.reason` | string | yes |  |
| `data.case.state` | string | yes |  |
| `data.case.createdAt` | string | yes |  |
| `data.case.updatedAt` | string | yes |  |
| `data.case.buyerNote` | string | no |  |
| `data.case.photoUrls` | string[] | no |  |
| `data.case.awaitingParty` | string | no |  |
| `data.case.escalateAfter` | string | no |  |
| `data.case.offeredRefundCents` | number | no |  |
| `data.case.resolvedRefundCents` | number | no |  |
| `data.case.resolvedDecision` | string | no |  |
| `data.case.resolvedAt` | string | no |  |
| `data.messages` | GetBuyerCaseResponseDataMessages[] | yes |  |
| `data.messages.id` | string | yes |  |
| `data.messages.authorRole` | string | yes | buyer \| seller \| ops \| system. |
| `data.messages.body` | string | yes |  |
| `data.messages.kind` | string | yes | message \| offer \| decision \| state_change. |
| `data.messages.createdAt` | string | yes |  |
| `data.messages.attachmentUrls` | string[] | no |  |
| `data.purchase` | object | no |  |
| `data.purchase.id` | string | yes |  |
| `data.purchase.buyerPaidCents` | number | yes |  |
| `data.purchase.status` | string | yes |  |
| `data.purchase.refundStatus` | string | no |  |
| `data.purchase.refundAmountCents` | number | no |  |
| `data.returnShipment` | object | no |  |
| `data.returnShipment.trackingCode` | string | yes |  |
| `data.returnShipment.carrier` | string | no |  |
| `data.returnShipment.trackingUrl` | string | no |  |
| `data.returnShipment.labelUrl` | string | no |  |
| `data.returnShipment.status` | string | no |  |
| `data.returnShipment.statusDetail` | string | no |  |
| `data.returnShipment.updatedAt` | string | no |  |
| `data.returnShipment.deliveredAt` | string | no |  |

```json
{
  "data": {
    "case": {
      "id": "string",
      "purchaseId": "string",
      "sellerUserId": "string",
      "reason": "string",
      "state": "string",
      "createdAt": "string",
      "updatedAt": "string",
      "buyerNote": "string",
      "photoUrls": [
        "string"
      ],
      "awaitingParty": "string",
      "escalateAfter": "string",
      "offeredRefundCents": 0,
      "resolvedRefundCents": 0,
      "resolvedDecision": "string",
      "resolvedAt": "string"
    },
    "messages": [
      {
        "id": "string",
        "authorRole": "string",
        "body": "string",
        "kind": "string",
        "createdAt": "string",
        "attachmentUrls": [
          "string"
        ]
      }
    ],
    "purchase": {
      "id": "string",
      "buyerPaidCents": 0,
      "status": "string",
      "refundStatus": "string",
      "refundAmountCents": 0
    },
    "returnShipment": {
      "trackingCode": "string",
      "carrier": "string",
      "trackingUrl": "string",
      "labelUrl": "string",
      "status": "string",
      "statusDetail": "string",
      "updatedAt": "string",
      "deliveredAt": "string"
    }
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
curl -X GET "https://crossly.net/api/v1/buyer/cases/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/cases/{id}', {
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
    "https://crossly.net/api/v1/buyer/cases/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/cases/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/cases/{id}');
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

uri = URI('https://crossly.net/api/v1/buyer/cases/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/cases/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyercase](https://crossly.net/shop/docs/ref-getbuyercase). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
