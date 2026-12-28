<!-- Synced from https://crossly.net/docs/ref-getstorefrontconsignmentconsignor.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One consignor: their agreements (newest = current), items (active, sold, ended, with share and due date) and payouts.

> Read this page on crossly.net: **[crossly.net/docs/ref-getstorefrontconsignmentconsignor](https://crossly.net/docs/ref-getstorefrontconsignmentconsignor)**, the always-current version.

## One consignor: their agreements (newest = current), items (active, sold, ended, with share and due date) and payouts.

**`GET https://crossly.net/api/v1/storefront/consignment/consignors/{id}`** — One consignor: their agreements (newest = current), items (active, sold, ended, with share and due date) and payouts.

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
| `data.consignor` | object | yes |  |
| `data.consignor.id` | string | yes |  |
| `data.consignor.name` | string | yes |  |
| `data.consignor.email` | string | no |  |
| `data.consignor.phone` | string | no |  |
| `data.consignor.payoutMethod` | string | yes | One of: `manual` \| `stripe_connect_transfer`. |
| `data.consignor.stripeAccountOnFile` | boolean | yes | A Stripe connected account id is on file (the id itself is never sent to a client). |
| `data.consignor.defaultSplitBps` | number | yes |  |
| `data.consignor.notes` | string | no |  |
| `data.consignor.archived` | boolean | yes |  |
| `data.consignor.createdAt` | string | yes |  |
| `data.consignor.items` | number | yes |  |
| `data.consignor.activeItems` | number | yes |  |
| `data.consignor.soldItems` | number | yes |  |
| `data.consignor.soldCents` | number | yes | Gross of the consignor's sold items, cents. |
| `data.consignor.owedCents` | number | yes | Shares earned (sales + buyouts) minus payouts, cents. Never below zero on screen. |
| `data.consignor.paidCents` | number | yes |  |
| `data.agreements` | CreateStorefrontConsignmentConsignorAgreementResponseData[] | yes |  |
| `data.agreements.id` | string | yes |  |
| `data.agreements.consignorId` | string | yes |  |
| `data.agreements.terms` | object | yes |  |
| `data.agreements.signedAt` | string | no |  |
| `data.agreements.signatureName` | string | no |  |
| `data.agreements.createdAt` | string | yes |  |
| `data.items` | GetStorefrontConsignmentConsignorResponseDataItems[] | yes |  |
| `data.items.itemId` | string | yes |  |
| `data.items.title` | string | yes |  |
| `data.items.image` | string | no |  |
| `data.items.state` | string | yes | One of: `active` \| `sold` \| `ended`. |
| `data.items.splitBps` | number | yes |  |
| `data.items.minPriceCents` | number | no |  |
| `data.items.dueAt` | string | no |  |
| `data.items.resolvedAt` | string | no |  |
| `data.items.resolution` | string | no | One of: `returned` \| `extended` \| `bought_out` \| `donated` \| `reduced`. |
| `data.items.soldAt` | string | no |  |
| `data.items.saleCents` | number | no |  |
| `data.items.shareCents` | number | no |  |
| `data.payouts` | CreateStorefrontConsignmentConsignorPayoutResponseData[] | yes |  |
| `data.payouts.id` | string | yes |  |
| `data.payouts.amountCents` | number | yes |  |
| `data.payouts.method` | string | yes | One of: `manual` \| `stripe_connect_transfer`. |
| `data.payouts.note` | string | no |  |
| `data.payouts.paidAt` | string | yes |  |
| `data.payouts.stripeTransferId` | string | no |  |

```json
{
  "data": {
    "consignor": {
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
    },
    "agreements": [
      {
        "id": "string",
        "consignorId": "string",
        "terms": {
          "splitBps": 0,
          "minPriceCents": 0,
          "durationDays": 0,
          "unsoldAction": "reduce"
        },
        "signedAt": "string",
        "signatureName": "string",
        "createdAt": "string"
      }
    ],
    "items": [
      {
        "itemId": "string",
        "title": "string",
        "image": "string",
        "state": "active",
        "splitBps": 0,
        "minPriceCents": 0,
        "dueAt": "string",
        "resolvedAt": "string",
        "resolution": "returned",
        "soldAt": "string",
        "saleCents": 0,
        "shareCents": 0
      }
    ],
    "payouts": [
      {
        "id": "string",
        "amountCents": 0,
        "method": "manual",
        "note": "string",
        "paidAt": "string",
        "stripeTransferId": "string"
      }
    ]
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
curl -X GET "https://crossly.net/api/v1/storefront/consignment/consignors/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefront/consignment/consignors/{id}', {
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
    "https://crossly.net/api/v1/storefront/consignment/consignors/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/storefront/consignment/consignors/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefront/consignment/consignors/{id}');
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

uri = URI('https://crossly.net/api/v1/storefront/consignment/consignors/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/storefront/consignment/consignors/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getstorefrontconsignmentconsignor](https://crossly.net/docs/ref-getstorefrontconsignmentconsignor). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
