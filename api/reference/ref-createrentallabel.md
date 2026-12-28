<!-- Synced from https://crossly.net/docs/ref-createrentallabel.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Buy both labels for a booked rental: outbound to the renter, and the return label they use.

> Read this page on crossly.net: **[crossly.net/docs/ref-createrentallabel](https://crossly.net/docs/ref-createrentallabel)**, the always-current version.

## Buy both labels for a booked rental: outbound to the renter, and the return label they use.

**`POST https://crossly.net/api/v1/rentals/{id}/labels`** — Buy both labels for a booked rental: outbound to the renter, and the return label they use.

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
| `data` | object | yes |  |
| `data.status` | string | yes |  |
| `data.id` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.storefrontId` | string | no |  |
| `data.days` | number | yes |  |
| `data.platformListingId` | string | yes |  |
| `data.shippedAt` | string | no |  |
| `data.deliveredAt` | string | no |  |
| `data.cancelledAt` | string | no |  |
| `data.orderId` | string | no |  |
| `data.inspectedAt` | string | no |  |
| `data.returnLabelUrl` | string | no |  |
| `data.sellerUserId` | string | yes |  |
| `data.stripePaymentIntentId` | string | no |  |
| `data.payoutAccountId` | string | no |  |
| `data.crosslyFeeCents` | number | yes |  |
| `data.shippingCents` | number | yes |  |
| `data.closedAt` | string | no |  |
| `data.approvedAt` | string | no |  |
| `data.terms` | object | yes |  |
| `data.depositCents` | number | yes |  |
| `data.outboundLabelUrl` | string | no |  |
| `data.claimedAt` | string | no |  |
| `data.fulfilment` | string | yes |  |
| `data.shipTo` | object | yes |  |
| `data.renterUserId` | string | yes |  |
| `data.startDate` | string | yes |  |
| `data.endDate` | string | yes |  |
| `data.rentCents` | number | yes |  |
| `data.shipFrom` | object | no |  |
| `data.outboundTracking` | string | no |  |
| `data.returnTracking` | string | no |  |
| `data.returnedAt` | string | no |  |
| `data.claimCents` | number | yes |  |
| `data.claimNote` | string | no |  |
| `data.claimPhotos` | string[] | yes |  |
| `data.claimDisputed` | boolean | yes |  |
| `data.depositRefundedCents` | number | yes |  |
| `data.approvalDueAt` | string | no |  |
| `data.conditionPhotosOut` | string[] | yes |  |
| `data.conditionPhotosIn` | string[] | yes |  |
| `data.unitIndex` | number | yes |  |
| `data.charges` | object | yes |  |
| `data.damageWaiver` | boolean | yes |  |
| `data.cleaningFeeCents` | number | yes |  |
| `data.damageWaiverCents` | number | yes |  |
| `data.lateFeeCents` | number | yes |  |
| `data.rentRefundedCents` | number | yes |  |
| `data.payoutTiming` | string | yes |  |
| `data.payoutReleasedAt` | string | no |  |
| `data.returnShippedAt` | string | no |  |
| `data.conditionPhotosReturn` | string[] | yes |  |
| `data.inspection` | ItemOk[] | yes |  |
| `data.inspection.item` | string | yes |  |
| `data.inspection.ok` | boolean | yes |  |
| `data.boughtOutAt` | string | no |  |
| `data.buyoutCents` | number | no |  |
| `data.notReturnedAt` | string | no |  |

```json
{
  "data": {
    "status": "string",
    "id": "string",
    "createdAt": "2024-01-01T00:00:00Z",
    "storefrontId": "string",
    "days": 0,
    "platformListingId": "string",
    "shippedAt": "2024-01-01T00:00:00Z",
    "deliveredAt": "2024-01-01T00:00:00Z",
    "cancelledAt": "2024-01-01T00:00:00Z",
    "orderId": "string",
    "inspectedAt": "2024-01-01T00:00:00Z",
    "returnLabelUrl": "string",
    "sellerUserId": "string",
    "stripePaymentIntentId": "string",
    "payoutAccountId": "string",
    "crosslyFeeCents": 0,
    "shippingCents": 0,
    "closedAt": "2024-01-01T00:00:00Z",
    "approvedAt": "2024-01-01T00:00:00Z",
    "terms": {},
    "depositCents": 0,
    "outboundLabelUrl": "string",
    "claimedAt": "2024-01-01T00:00:00Z",
    "fulfilment": "string",
    "shipTo": {},
    "renterUserId": "string",
    "startDate": "string",
    "endDate": "string",
    "rentCents": 0,
    "shipFrom": {},
    "outboundTracking": "string",
    "returnTracking": "string",
    "returnedAt": "2024-01-01T00:00:00Z",
    "claimCents": 0,
    "claimNote": "string",
    "claimPhotos": [
      "string"
    ],
    "claimDisputed": true,
    "depositRefundedCents": 0,
    "approvalDueAt": "2024-01-01T00:00:00Z",
    "conditionPhotosOut": [
      "string"
    ],
    "conditionPhotosIn": [
      "string"
    ],
    "unitIndex": 0,
    "charges": {},
    "damageWaiver": true,
    "cleaningFeeCents": 0,
    "damageWaiverCents": 0,
    "lateFeeCents": 0,
    "rentRefundedCents": 0,
    "payoutTiming": "string",
    "payoutReleasedAt": "2024-01-01T00:00:00Z",
    "returnShippedAt": "2024-01-01T00:00:00Z",
    "conditionPhotosReturn": [
      "string"
    ],
    "inspection": [
      {
        "item": "string",
        "ok": true
      }
    ],
    "boughtOutAt": "2024-01-01T00:00:00Z",
    "buyoutCents": 0,
    "notReturnedAt": "2024-01-01T00:00:00Z"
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
curl -X POST "https://crossly.net/api/v1/rentals/{id}/labels" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/rentals/{id}/labels', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/rentals/{id}/labels",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/rentals/{id}/labels", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/rentals/{id}/labels');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/rentals/{id}/labels')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/rentals/{id}/labels"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createrentallabel](https://crossly.net/docs/ref-createrentallabel). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
