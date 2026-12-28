<!-- Synced from https://crossly.net/docs/ref-createstorefrontconsignmentconsignor.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Add a consignor and their first agreement (the store’s default terms unless `agreement` is sent). A Stripe Connect payout method needs their `stripeAccountId`.

> Read this page on crossly.net: **[crossly.net/docs/ref-createstorefrontconsignmentconsignor](https://crossly.net/docs/ref-createstorefrontconsignmentconsignor)**, the always-current version.

## Add a consignor and their first agreement (the store’s default terms unless `agreement` is sent). A Stripe Connect payout method needs their `stripeAccountId`.

**`POST https://crossly.net/api/v1/storefront/consignment/consignors`** — Add a consignor and their first agreement (the store’s default terms unless `agreement` is sent). A Stripe Connect payout method needs their `stripeAccountId`.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `email` | string | no |  |
| `phone` | string | no |  |
| `payoutMethod` | string | no | One of: `manual` \| `stripe_connect_transfer`. |
| `stripeAccountId` | string | no |  |
| `notes` | string | no |  |
| `agreement` | object | no |  |
| `agreement.terms` | object | yes |  |
| `agreement.terms.splitBps` | number | yes |  |
| `agreement.terms.minPriceCents` | number | yes |  |
| `agreement.terms.durationDays` | number | yes |  |
| `agreement.terms.unsoldAction` | string | yes | One of: `reduce` \| `return` \| `buyout` \| `donate`. |
| `agreement.signatureName` | string | no | The consignor's typed name; with `signed` it is their signature. |
| `agreement.signed` | boolean | no |  |

```json
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "payoutMethod": "manual",
  "stripeAccountId": "string",
  "notes": "string",
  "agreement": {
    "terms": {
      "splitBps": 0,
      "minPriceCents": 0,
      "durationDays": 0,
      "unsoldAction": "reduce"
    },
    "signatureName": "string",
    "signed": true
  }
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.email` | string | no |  |
| `data.phone` | string | no |  |
| `data.payoutMethod` | string | yes | One of: `manual` \| `stripe_connect_transfer`. |
| `data.stripeAccountOnFile` | boolean | yes | A Stripe connected account id is on file (the id itself is never sent to a client). |
| `data.defaultSplitBps` | number | yes |  |
| `data.notes` | string | no |  |
| `data.archived` | boolean | yes |  |
| `data.createdAt` | string | yes |  |
| `data.items` | number | yes |  |
| `data.activeItems` | number | yes |  |
| `data.soldItems` | number | yes |  |
| `data.soldCents` | number | yes | Gross of the consignor's sold items, cents. |
| `data.owedCents` | number | yes | Shares earned (sales + buyouts) minus payouts, cents. Never below zero on screen. |
| `data.paidCents` | number | yes |  |

```json
{
  "data": {
    "id": "string",
    "name": "string",
    "email": "string",
    "phone": "string",
    "payoutMethod": "manual",
    "stripeAccountOnFile": true,
    "defaultSplitBps": 0,
    "notes": "string",
    "archived": true,
    "createdAt": "string",
    "items": 0,
    "activeItems": 0,
    "soldItems": 0,
    "soldCents": 0,
    "owedCents": 0,
    "paidCents": 0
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
curl -X POST "https://crossly.net/api/v1/storefront/consignment/consignors" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","email":"string","phone":"string","payoutMethod":"manual","stripeAccountId":"string","notes":"string","agreement":{"terms":{"splitBps":0,"minPriceCents":0,"durationDays":0,"unsoldAction":"reduce"},"signatureName":"string","signed":true}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefront/consignment/consignors', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","email":"string","phone":"string","payoutMethod":"manual","stripeAccountId":"string","notes":"string","agreement":{"terms":{"splitBps":0,"minPriceCents":0,"durationDays":0,"unsoldAction":"reduce"},"signatureName":"string","signed":true}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/storefront/consignment/consignors",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "email": "string", "phone": "string", "payoutMethod": "manual", "stripeAccountId": "string", "notes": "string", "agreement": {"terms": {"splitBps": 0, "minPriceCents": 0, "durationDays": 0, "unsoldAction": "reduce"}, "signatureName": "string", "signed": True}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/storefront/consignment/consignors", strings.NewReader(`{"name":"string","email":"string","phone":"string","payoutMethod":"manual","stripeAccountId":"string","notes":"string","agreement":{"terms":{"splitBps":0,"minPriceCents":0,"durationDays":0,"unsoldAction":"reduce"},"signatureName":"string","signed":true}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefront/consignment/consignors');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","email":"string","phone":"string","payoutMethod":"manual","stripeAccountId":"string","notes":"string","agreement":{"terms":{"splitBps":0,"minPriceCents":0,"durationDays":0,"unsoldAction":"reduce"},"signatureName":"string","signed":true}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/storefront/consignment/consignors')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","email":"string","phone":"string","payoutMethod":"manual","stripeAccountId":"string","notes":"string","agreement":{"terms":{"splitBps":0,"minPriceCents":0,"durationDays":0,"unsoldAction":"reduce"},"signatureName":"string","signed":true}}'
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
    .uri(URI.create("https://crossly.net/api/v1/storefront/consignment/consignors"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"email\":\"string\",\"phone\":\"string\",\"payoutMethod\":\"manual\",\"stripeAccountId\":\"string\",\"notes\":\"string\",\"agreement\":{\"terms\":{\"splitBps\":0,\"minPriceCents\":0,\"durationDays\":0,\"unsoldAction\":\"reduce\"},\"signatureName\":\"string\",\"signed\":true}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createstorefrontconsignmentconsignor](https://crossly.net/docs/ref-createstorefrontconsignmentconsignor). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
