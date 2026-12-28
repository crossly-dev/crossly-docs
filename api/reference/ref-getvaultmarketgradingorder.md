<!-- Synced from https://crossly.net/docs/ref-getvaultmarketgradingorder.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One grading submission: its timeline, every card with its grade, cert number and photos, the costs and the tracking.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketgradingorder](https://crossly.net/docs/ref-getvaultmarketgradingorder)**, the always-current version.

## One grading submission: its timeline, every card with its grade, cert number and photos, the costs and the tracking.

**`GET https://crossly.net/api/v1/vault-markets/grading/orders/{id}`** — One grading submission: its timeline, every card with its grade, cert number and photos, the costs and the tracking.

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
| `order` | object | yes |  |
| `order.timeline` | GetVaultMarketGradingOrderResponseOrderTimeline[] | yes |  |
| `order.timeline.key` | string | yes | One of: `graded` \| `draft` \| `grading` \| `cancelled` \| `paid` \| `received` \| `returned` \| `shipped_to_grader` \| `cards_in`. |
| `order.timeline.label` | string | yes |  |
| `order.timeline.at` | string | no |  |
| `order.timeline.state` | string | yes | One of: `current` \| `done` \| `todo`. |
| `order.costs` | object | yes |  |
| `order.costs.gradingCents` | number | yes |  |
| `order.costs.handlingCents` | number | yes |  |
| `order.costs.addOnsCents` | number | yes |  |
| `order.costs.totalCents` | number | yes |  |
| `order.costs.paidCents` | number | yes |  |
| `order.costs.refundedCents` | number | yes |  |
| `order.costs.declaredValueCents` | number | yes |  |
| `order.addOns` | string[] | yes |  |
| `order.note` | string | no |  |
| `order.tracking` | object | yes |  |
| `order.tracking.sendIn` | object | no | The box that carries the order's inventory cards into the vault. |
| `order.tracking.graderOrderNumber` | string | no |  |
| `order.tracking.toGrader` | string | no |  |
| `order.tracking.backToVault` | string | no |  |
| `order.cards` | GetVaultMarketGradingOrderResponseOrderCards[] | yes |  |
| `order.cards.id` | string | yes |  |
| `order.cards.source` | string | yes | One of: `vault` \| `inventory`. |
| `order.cards.title` | string | yes |  |
| `order.cards.imageUrl` | string | no |  |
| `order.cards.inventoryItemId` | string | no |  |
| `order.cards.declaredValueCents` | number | yes |  |
| `order.cards.notes` | string | no |  |
| `order.cards.addOns` | string[] | yes |  |
| `order.cards.status` | string | yes | One of: `graded` \| `refunded` \| `received` \| `released` \| `reserved` \| `charged` \| `shipped_to_hub` \| `prescreen_failed` \| `at_grader` \| `returning` \| `returned` \| `vaulted`. |
| `order.cards.statusLabel` | string | yes |  |
| `order.cards.grade` | object | no |  |
| `order.cards.images` | string[] | yes | The slab once back (front, back), then the intake photos taken at the vault. |
| `order.cards.reviewNote` | string | no |  |
| `order.cards.costs` | object | yes |  |
| `order.canPay` | boolean | yes |  |
| `order.canCancel` | boolean | yes |  |
| `order.id` | string | yes |  |
| `order.number` | string | yes |  |
| `order.status` | string | yes | One of: `graded` \| `draft` \| `grading` \| `cancelled` \| `paid` \| `received` \| `returned` \| `shipped_to_grader`. |
| `order.statusLabel` | string | yes |  |
| `order.graderSlug` | string | yes |  |
| `order.graderName` | string | yes |  |
| `order.tierSlug` | string | yes |  |
| `order.tierName` | string | yes |  |
| `order.cardCount` | number | yes |  |
| `order.gradedCount` | number | yes |  |
| `order.totalCents` | number | yes |  |
| `order.paidCents` | number | yes |  |
| `order.thumbnails` | string[] | yes | Up to four card pictures, the contents at a glance. |
| `order.titles` | string[] | yes | Up to three card names. |
| `order.createdAt` | string | yes |  |
| `order.paidAt` | string | no |  |
| `order.updatedAt` | string | yes |  |

```json
{
  "order": {
    "timeline": [
      {
        "key": "graded",
        "label": "string",
        "at": "string",
        "state": "current"
      }
    ],
    "costs": {
      "gradingCents": 0,
      "handlingCents": 0,
      "addOnsCents": 0,
      "totalCents": 0,
      "paidCents": 0,
      "refundedCents": 0,
      "declaredValueCents": 0
    },
    "addOns": [
      "string"
    ],
    "note": "string",
    "tracking": {
      "sendIn": {
        "shipmentId": "string",
        "labelUrl": "string",
        "trackingCode": "string",
        "carrier": "string",
        "labelError": "string"
      },
      "graderOrderNumber": "string",
      "toGrader": "string",
      "backToVault": "string"
    },
    "cards": [
      {
        "id": "string",
        "source": "vault",
        "title": "string",
        "imageUrl": "string",
        "inventoryItemId": "string",
        "declaredValueCents": 0,
        "notes": "string",
        "addOns": [
          "string"
        ],
        "status": "graded",
        "statusLabel": "string",
        "grade": {},
        "images": [
          "string"
        ],
        "reviewNote": "string",
        "costs": {}
      }
    ],
    "canPay": true,
    "canCancel": true,
    "id": "string",
    "number": "string",
    "status": "graded",
    "statusLabel": "string",
    "graderSlug": "string",
    "graderName": "string",
    "tierSlug": "string",
    "tierName": "string",
    "cardCount": 0,
    "gradedCount": 0,
    "totalCents": 0,
    "paidCents": 0,
    "thumbnails": [
      "string"
    ],
    "titles": [
      "string"
    ],
    "createdAt": "string",
    "paidAt": "string",
    "updatedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/grading/orders/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/grading/orders/{id}', {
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
    "https://crossly.net/api/v1/vault-markets/grading/orders/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/grading/orders/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/grading/orders/{id}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/grading/orders/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/grading/orders/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketgradingorder](https://crossly.net/docs/ref-getvaultmarketgradingorder). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
