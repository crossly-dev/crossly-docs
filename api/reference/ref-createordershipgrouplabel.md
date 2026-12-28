<!-- Synced from https://crossly.net/docs/ref-createordershipgrouplabel.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Buy ONE label for a ship-together group (rateId from POST /v1/orders/{leadOrderId}/rates) and put its tracking on every member, telling each member's marketplace. refundShipping refunds Crossly buyers the shipping the combined label did not use (needs orders:refund).

> Read this page on crossly.net: **[crossly.net/docs/ref-createordershipgrouplabel](https://crossly.net/docs/ref-createordershipgrouplabel)**, the always-current version.

## Buy ONE label for a ship-together group (rateId from POST /v1/orders/{leadOrderId}/rates) and put its tracking on every member, telling each member's marketplace. refundShipping refunds Crossly buyers the shipping the combined label did not use (needs orders:refund).

**`POST https://crossly.net/api/v1/orders/ship-groups/{key}/label`** — Buy ONE label for a ship-together group (rateId from POST /v1/orders/{leadOrderId}/rates) and put its tracking on every member, telling each member's marketplace. refundShipping refunds Crossly buyers the shipping the combined label did not use (needs orders:refund).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `key` | path | string | yes | The group key from GET /v1/orders/ship-groups (a-… or b-…). |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `rateId` | string | yes | A rate from POST /orders/:leadOrderId/rates, quoted for the combined parcel. |
| `labelSize` | string | no | One of: `4x6` \| `letter`. |
| `leadOrderId` | string | no | The lead the rate was quoted on: refused (409 ship_group_lead_changed) when the group's lead moved since. |
| `refundShipping` | boolean | no | Refund Crossly buyers the shipping the combined label did not use. Off unless the seller asks. |

```json
{
  "rateId": "string",
  "labelSize": "4x6",
  "leadOrderId": "string",
  "refundShipping": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `key` | string | yes |  |
| `leadOrderId` | string | yes |  |
| `trackingNumber` | string | no |  |
| `labelUrl` | string | no |  |
| `carrier` | string | no |  |
| `service` | string | no |  |
| `members` | CreateOrderShipGroupLabelResponseMembers[] | yes |  |
| `members.orderId` | string | yes |  |
| `members.ok` | boolean | yes |  |
| `members.trackingSubmitted` | boolean | no | The marketplace was told (else it is flagged for follow-up, as a single label's would be). |
| `members.error` | string | no |  |
| `refunds` | CreateOrderShipGroupLabelResponseRefunds[] | yes | refundShipping: each Crossly buyer's refund (dollars), or why it did not go through. |
| `refunds.orderId` | string | yes |  |
| `refunds.ok` | boolean | yes |  |
| `refunds.amount` | number | yes |  |
| `refunds.error` | string | no |  |

```json
{
  "key": "string",
  "leadOrderId": "string",
  "trackingNumber": "string",
  "labelUrl": "string",
  "carrier": "string",
  "service": "string",
  "members": [
    {
      "orderId": "string",
      "ok": true,
      "trackingSubmitted": true,
      "error": "string"
    }
  ],
  "refunds": [
    {
      "orderId": "string",
      "ok": true,
      "amount": 0,
      "error": "string"
    }
  ]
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
curl -X POST "https://crossly.net/api/v1/orders/ship-groups/{key}/label" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"rateId":"string","labelSize":"4x6","leadOrderId":"string","refundShipping":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/orders/ship-groups/{key}/label', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"rateId":"string","labelSize":"4x6","leadOrderId":"string","refundShipping":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/orders/ship-groups/{key}/label",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"rateId": "string", "labelSize": "4x6", "leadOrderId": "string", "refundShipping": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/orders/ship-groups/{key}/label", strings.NewReader(`{"rateId":"string","labelSize":"4x6","leadOrderId":"string","refundShipping":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/orders/ship-groups/{key}/label');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"rateId":"string","labelSize":"4x6","leadOrderId":"string","refundShipping":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/orders/ship-groups/{key}/label')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"rateId":"string","labelSize":"4x6","leadOrderId":"string","refundShipping":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/orders/ship-groups/{key}/label"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"rateId\":\"string\",\"labelSize\":\"4x6\",\"leadOrderId\":\"string\",\"refundShipping\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createordershipgrouplabel](https://crossly.net/docs/ref-createordershipgrouplabel). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
