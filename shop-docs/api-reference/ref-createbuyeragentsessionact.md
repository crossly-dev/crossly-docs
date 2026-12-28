<!-- Synced from https://crossly.net/shop/docs/ref-createbuyeragentsessionact.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Act on an option: save, cart, alert, registry, price (real-sales check), offer (prepare / confirm), or buy (quote — complete with POST /api/v1/buyer/checkout). Needs the action’s own scope too.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-createbuyeragentsessionact](https://crossly.net/shop/docs/ref-createbuyeragentsessionact)**, the always-current version.

## Act on an option: save, cart, alert, registry, price (real-sales check), offer (prepare / confirm), or buy (quote — complete with POST /api/v1/buyer/checkout). Needs the action’s own scope too.

**`POST https://crossly.net/api/v1/buyer/agent/sessions/{id}/act`** — Act on an option: save, cart, alert, registry, price (real-sales check), offer (prepare / confirm), or buy (quote — complete with POST /api/v1/buyer/checkout). Needs the action’s own scope too.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `type` | string | yes | One of: `price` \| `offer` \| `cart` \| `buy` \| `save` \| `alert` \| `registry` \| `offer_confirm`. |
| `slug` | string | no |  |
| `amountCents` | number | no |  |

```json
{
  "type": "price",
  "slug": "string",
  "amountCents": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `quote` | object | no |  |
| `quote.kind` | string | yes | One of: `offer` \| `buy`. |
| `quote.slug` | string | yes |  |
| `quote.title` | string | yes |  |
| `quote.thumbnail` | string | no |  |
| `quote.totalCents` | number | yes | Buy: the quoted delivered total; offer: the amount offered. |
| `quote.itemsCents` | number | no |  |
| `quote.shippingCents` | number | no |  |
| `quote.taxCents` | number | no |  |
| `quote.cardLabel` | string | no | "Visa •••• 4242" — the saved card that will be charged. |
| `quote.paymentMethodId` | string | no |  |
| `quote.shipTo` | string | no | "Jane Doe, Austin TX" — where it ships. |
| `quote.checkoutPath` | string | no | No saved card / address: finish at the normal checkout instead. |
| `quote.bucksCents` | number | no | Crossly Bucks this purchase earns (base rate plus the buyer's boosts; card-paid cents only). |
| `quote.priceProtectionDays` | number | no | Price protection: a drop within this many days comes back as Bucks, automatically. |
| `quote.protectionPlans` | CreateBuyerAgentSessionActResponseQuoteProtectionPlans[] | no | Optional protection plans the insurer offers for this item (pick one at confirm). |
| `quote.protectionPlans.planId` | string | yes |  |
| `quote.protectionPlans.title` | string | yes |  |
| `quote.protectionPlans.priceCents` | number | yes |  |
| `quote.protectionPlans.termMonths` | number | no |  |
| `quote.layaway` | object | no | Pay over time instead (layaway at the normal checkout): deposit + installments. |
| `quote.layaway.depositCents` | number | yes |  |
| `quote.layaway.installmentCents` | number | yes |  |
| `quote.layaway.installments` | number | yes |  |
| `quote.layaway.days` | number | yes |  |
| `quote.gift` | object | no | The brief is a gift: the card offers "send as a gift" (recipient's name and email). |
| `quote.gift.for` | string | no |  |
| `quote.gift.occasion` | string | no |  |
| `quote.suggested` | boolean | no | Offer: the amount was suggested from real sales, not typed by the buyer. |
| `quote.priceCheck` | object | no |  |
| `quote.priceCheck.verdict` | string | yes | One of: `good` \| `fair` \| `high` \| `great`. |
| `quote.priceCheck.medianCents` | number | yes |  |
| `quote.priceCheck.lowCents` | number | yes |  |
| `quote.priceCheck.highCents` | number | yes |  |
| `quote.priceCheck.sales` | number | yes |  |
| `quote.priceCheck.days` | number | yes |  |
| `completeWith` | string | no |  |
| `ok` | boolean | yes |  |
| `message` | string | yes |  |
| `card` | object | no |  |
| `card.kind` | string | yes | One of: `offer` \| `buy`. |
| `card.slug` | string | yes |  |
| `card.title` | string | yes |  |
| `card.thumbnail` | string | no |  |
| `card.totalCents` | number | yes | Buy: the quoted delivered total; offer: the amount offered. |
| `card.itemsCents` | number | no |  |
| `card.shippingCents` | number | no |  |
| `card.taxCents` | number | no |  |
| `card.cardLabel` | string | no | "Visa •••• 4242" — the saved card that will be charged. |
| `card.paymentMethodId` | string | no |  |
| `card.shipTo` | string | no | "Jane Doe, Austin TX" — where it ships. |
| `card.checkoutPath` | string | no | No saved card / address: finish at the normal checkout instead. |
| `card.bucksCents` | number | no | Crossly Bucks this purchase earns (base rate plus the buyer's boosts; card-paid cents only). |
| `card.priceProtectionDays` | number | no | Price protection: a drop within this many days comes back as Bucks, automatically. |
| `card.protectionPlans` | CreateBuyerAgentSessionActResponseQuoteProtectionPlans[] | no | Optional protection plans the insurer offers for this item (pick one at confirm). |
| `card.protectionPlans.planId` | string | yes |  |
| `card.protectionPlans.title` | string | yes |  |
| `card.protectionPlans.priceCents` | number | yes |  |
| `card.protectionPlans.termMonths` | number | no |  |
| `card.layaway` | object | no | Pay over time instead (layaway at the normal checkout): deposit + installments. |
| `card.layaway.depositCents` | number | yes |  |
| `card.layaway.installmentCents` | number | yes |  |
| `card.layaway.installments` | number | yes |  |
| `card.layaway.days` | number | yes |  |
| `card.gift` | object | no | The brief is a gift: the card offers "send as a gift" (recipient's name and email). |
| `card.gift.for` | string | no |  |
| `card.gift.occasion` | string | no |  |
| `card.suggested` | boolean | no | Offer: the amount was suggested from real sales, not typed by the buyer. |
| `card.priceCheck` | object | no |  |
| `card.priceCheck.verdict` | string | yes | One of: `good` \| `fair` \| `high` \| `great`. |
| `card.priceCheck.medianCents` | number | yes |  |
| `card.priceCheck.lowCents` | number | yes |  |
| `card.priceCheck.highCents` | number | yes |  |
| `card.priceCheck.sales` | number | yes |  |
| `card.priceCheck.days` | number | yes |  |
| `payment` | object | no |  |
| `payment.status` | string | yes |  |
| `payment.clientSecret` | string | no |  |
| `payment.paymentIntentId` | string | no |  |
| `links` | CreateBuyerAgentSessionActResponseLinks[] | no | Buttons to shop pages (an order, the cart, a seller's shop) — paths inside /shop only. |
| `links.label` | string | yes |  |
| `links.href` | string | yes |  |
| `navigate` | object | no | "Take me to …": the page the client opens now. |
| `navigate.href` | string | yes |  |
| `navigate.label` | string | yes |  |

```json
{
  "quote": {
    "kind": "offer",
    "slug": "string",
    "title": "string",
    "thumbnail": "string",
    "totalCents": 0,
    "itemsCents": 0,
    "shippingCents": 0,
    "taxCents": 0,
    "cardLabel": "string",
    "paymentMethodId": "string",
    "shipTo": "string",
    "checkoutPath": "string",
    "bucksCents": 0,
    "priceProtectionDays": 0,
    "protectionPlans": [
      {
        "planId": "string",
        "title": "string",
        "priceCents": 0,
        "termMonths": 0
      }
    ],
    "layaway": {
      "depositCents": 0,
      "installmentCents": 0,
      "installments": 0,
      "days": 0
    },
    "gift": {
      "for": "string",
      "occasion": "string"
    },
    "suggested": true,
    "priceCheck": {
      "verdict": "good",
      "medianCents": 0,
      "lowCents": 0,
      "highCents": 0,
      "sales": 0,
      "days": 0
    }
  },
  "completeWith": "string",
  "ok": true,
  "message": "string",
  "card": {
    "kind": "offer",
    "slug": "string",
    "title": "string",
    "thumbnail": "string",
    "totalCents": 0,
    "itemsCents": 0,
    "shippingCents": 0,
    "taxCents": 0,
    "cardLabel": "string",
    "paymentMethodId": "string",
    "shipTo": "string",
    "checkoutPath": "string",
    "bucksCents": 0,
    "priceProtectionDays": 0,
    "protectionPlans": [
      {
        "planId": "string",
        "title": "string",
        "priceCents": 0,
        "termMonths": 0
      }
    ],
    "layaway": {
      "depositCents": 0,
      "installmentCents": 0,
      "installments": 0,
      "days": 0
    },
    "gift": {
      "for": "string",
      "occasion": "string"
    },
    "suggested": true,
    "priceCheck": {
      "verdict": "good",
      "medianCents": 0,
      "lowCents": 0,
      "highCents": 0,
      "sales": 0,
      "days": 0
    }
  },
  "payment": {
    "status": "string",
    "clientSecret": "string",
    "paymentIntentId": "string"
  },
  "links": [
    {
      "label": "string",
      "href": "string"
    }
  ],
  "navigate": {
    "href": "string",
    "label": "string"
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
curl -X POST "https://crossly.net/api/v1/buyer/agent/sessions/{id}/act" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"type":"price","slug":"string","amountCents":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/agent/sessions/{id}/act', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"type":"price","slug":"string","amountCents":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/buyer/agent/sessions/{id}/act",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"type": "price", "slug": "string", "amountCents": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/agent/sessions/{id}/act", strings.NewReader(`{"type":"price","slug":"string","amountCents":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/agent/sessions/{id}/act');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"type":"price","slug":"string","amountCents":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/buyer/agent/sessions/{id}/act')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"type":"price","slug":"string","amountCents":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/agent/sessions/{id}/act"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"type\":\"price\",\"slug\":\"string\",\"amountCents\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-createbuyeragentsessionact](https://crossly.net/shop/docs/ref-createbuyeragentsessionact). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
