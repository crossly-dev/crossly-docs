<!-- Synced from https://crossly.net/shop/docs/ref-getbuyerwholesalecart.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your cart grouped per seller: trade terms, the order-minimum progress, every rule the cart breaks (the messages checkout would refuse with), PO reference, quote-locked lines, and the checkout methods, deposit and freight threshold for each group.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyerwholesalecart](https://crossly.net/shop/docs/ref-getbuyerwholesalecart)**, the always-current version.

## Your cart grouped per seller: trade terms, the order-minimum progress, every rule the cart breaks (the messages checkout would refuse with), PO reference, quote-locked lines, and the checkout methods, deposit and freight threshold for each group.

**`GET https://crossly.net/api/v1/buyer/wholesale/cart`** — Your cart grouped per seller: trade terms, the order-minimum progress, every rule the cart breaks (the messages checkout would refuse with), PO reference, quote-locked lines, and the checkout methods, deposit and freight threshold for each group.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.groups` | GetBuyerWholesaleCartResponseDataGroups[] | yes |  |
| `data.groups.sellerUserId` | string | yes |  |
| `data.groups.sellerName` | string | no |  |
| `data.groups.trade` | boolean | yes | Any line here trades under a catalog (otherwise it is a retail group and nothing below applies). |
| `data.groups.lineIds` | string[] | yes |  |
| `data.groups.sheetLines` | object[] | yes | The group's lines as order-sheet lines ("Save as order sheet" posts these). |
| `data.groups.subtotalCents` | number | yes |  |
| `data.groups.minimum` | object | yes |  |
| `data.groups.violations` | object[] | yes |  |
| `data.groups.poReference` | string | no |  |
| `data.groups.quoteLockedLineIds` | string[] | yes |  |
| `data.groups.checkout` | object | yes |  |
| `data.violations` | GetBuyerWholesaleCartResponseDataViolations[] | yes | Cart-wide violations not tied to a seller group (a catalog the buyer lost access to). |
| `data.violations.code` | string | yes | One of: `trade_order_min` \| `trade_moq` \| `trade_case_pack` \| `trade_max_per_order` \| `trade_verified_only` \| `trade_not_approved` \| `trade_backorder`. |
| `data.violations.message` | string | yes |  |
| `data.violations.lineId` | string | no |  |
| `data.violations.sellerUserId` | string | no |  |
| `data.violations.required` | number | no | What would satisfy the rule: the quantity / amount the buyer needs. |
| `data.violations.actual` | number | no |  |
| `data.taxExempt` | object | yes |  |
| `data.taxExempt.approved` | boolean | yes |  |
| `data.taxExempt.status` | string | no |  |

```json
{
  "data": {
    "groups": [
      {
        "sellerUserId": "string",
        "sellerName": "string",
        "trade": true,
        "lineIds": [
          "string"
        ],
        "sheetLines": [
          {}
        ],
        "subtotalCents": 0,
        "minimum": {
          "requiredCents": 0,
          "subtotalCents": 0,
          "ratio": 0,
          "remainingCents": 0,
          "met": true,
          "kind": "none"
        },
        "violations": [
          {}
        ],
        "poReference": "string",
        "quoteLockedLineIds": [
          "string"
        ],
        "checkout": {
          "methods": [
            "card"
          ],
          "depositBps": 0,
          "depositCents": 0,
          "freight": {}
        }
      }
    ],
    "violations": [
      {
        "code": "trade_order_min",
        "message": "string",
        "lineId": "string",
        "sellerUserId": "string",
        "required": 0,
        "actual": 0
      }
    ],
    "taxExempt": {
      "approved": true,
      "status": "string"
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
curl -X GET "https://crossly.net/api/v1/buyer/wholesale/cart" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/wholesale/cart', {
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
    "https://crossly.net/api/v1/buyer/wholesale/cart",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/wholesale/cart", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/wholesale/cart');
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

uri = URI('https://crossly.net/api/v1/buyer/wholesale/cart')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/wholesale/cart"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyerwholesalecart](https://crossly.net/shop/docs/ref-getbuyerwholesalecart). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
