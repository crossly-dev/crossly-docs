<!-- Synced from https://crossly.net/shop/docs/ref-createbuyeragentsessionturn.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Say something to the agent: what you want, a critique of the options ("cheaper", "more like #2"), or send a photo (imageBase64) to find things like it. Returns its reply and the new numbered options.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-createbuyeragentsessionturn](https://crossly.net/shop/docs/ref-createbuyeragentsessionturn)**, the always-current version.

## Say something to the agent: what you want, a critique of the options ("cheaper", "more like #2"), or send a photo (imageBase64) to find things like it. Returns its reply and the new numbered options.

**`POST https://crossly.net/api/v1/buyer/agent/sessions/{id}/turns`** — Say something to the agent: what you want, a critique of the options ("cheaper", "more like #2"), or send a photo (imageBase64) to find things like it. Returns its reply and the new numbered options.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `text` | string | no |  |
| `imageBase64` | string | no | "Find me this": a photo, base64 (a data: prefix is fine). Clients downscale to ~1024px first. |

```json
{
  "text": "string",
  "imageBase64": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `reply` | string | yes |  |
| `options` | CreateBuyerAgentSessionTurnResponseOptions[] | yes |  |
| `options.n` | number | yes |  |
| `options.slug` | string | yes |  |
| `options.title` | string | yes |  |
| `options.priceCents` | number | yes |  |
| `options.salePriceCents` | number | no |  |
| `options.compareAtCents` | number | no |  |
| `options.thumbnail` | string | no |  |
| `options.brand` | string | no |  |
| `options.condition` | string | no |  |
| `options.size` | string | no |  |
| `options.sellerDisplayName` | string | no |  |
| `options.facts` | string[] | yes |  |
| `options.reason` | string | yes |  |
| `options.priceCheck` | object | no |  |
| `options.priceCheck.verdict` | string | yes | One of: `good` \| `fair` \| `high` \| `great`. |
| `options.priceCheck.medianCents` | number | yes |  |
| `options.priceCheck.lowCents` | number | yes |  |
| `options.priceCheck.highCents` | number | yes |  |
| `options.priceCheck.sales` | number | yes |  |
| `options.priceCheck.days` | number | yes |  |
| `options.model` | string | no | The world object it stands as, and the seller's public shop room (world-picks.ts). |
| `options.shopSlug` | string | no |  |
| `action` | object | no |  |
| `action.completeWith` | string | no |  |
| `action.ok` | boolean | yes |  |
| `action.message` | string | yes |  |
| `action.quote` | object | no |  |
| `action.quote.kind` | string | yes | One of: `offer` \| `buy`. |
| `action.quote.slug` | string | yes |  |
| `action.quote.title` | string | yes |  |
| `action.quote.thumbnail` | string | no |  |
| `action.quote.totalCents` | number | yes | Buy: the quoted delivered total; offer: the amount offered. |
| `action.quote.itemsCents` | number | no |  |
| `action.quote.shippingCents` | number | no |  |
| `action.quote.taxCents` | number | no |  |
| `action.quote.cardLabel` | string | no | "Visa •••• 4242" — the saved card that will be charged. |
| `action.quote.paymentMethodId` | string | no |  |
| `action.quote.shipTo` | string | no | "Jane Doe, Austin TX" — where it ships. |
| `action.quote.checkoutPath` | string | no | No saved card / address: finish at the normal checkout instead. |
| `action.quote.bucksCents` | number | no | Crossly Bucks this purchase earns (base rate plus the buyer's boosts; card-paid cents only). |
| `action.quote.priceProtectionDays` | number | no | Price protection: a drop within this many days comes back as Bucks, automatically. |
| `action.quote.protectionPlans` | object[] | no | Optional protection plans the insurer offers for this item (pick one at confirm). |
| `action.quote.layaway` | object | no | Pay over time instead (layaway at the normal checkout): deposit + installments. |
| `action.quote.gift` | object | no | The brief is a gift: the card offers "send as a gift" (recipient's name and email). |
| `action.quote.suggested` | boolean | no | Offer: the amount was suggested from real sales, not typed by the buyer. |
| `action.quote.priceCheck` | object | no |  |
| `action.type` | string | yes |  |
| `action.option` | number | no |  |
| `action.amountDollars` | number | no |  |
| `brief` | object | no |  |
| `brief.want` | string | no | What the item is, in a few words: "chunky cream knit sweater". |
| `brief.category` | string | no |  |
| `brief.brands` | string[] | no |  |
| `brief.avoidBrands` | string[] | no |  |
| `brief.minPrice` | number | no | Dollars. |
| `brief.maxPrice` | number | no |  |
| `brief.sizes` | string[] | no |  |
| `brief.colors` | string[] | no |  |
| `brief.conditions` | string[] | no | Allowed conditions (new \| like_new \| good \| fair). |
| `brief.include` | string[] | no | Words a match should have ("waterproof", "leather"). |
| `brief.exclude` | string[] | no | Words to stay away from ("logo", "cropped"). |
| `brief.freeShipping` | boolean | no |  |
| `brief.anchors` | string[] | no | Liked listings (slugs): "more like these". |
| `brief.rejected` | string[] | no | Rejected listings (slugs): never again this session, and less like them. |
| `brief.photo` | boolean | no | The buyer sent a photo ("find me this"): search near it. The vector is on the session (photo_vec). |
| `brief.gift` | object | no | The brief is a gift: the card offers "send as a gift" (recipient's name and email). |
| `brief.gift.for` | string | no |  |
| `brief.gift.occasion` | string | no |  |
| `brief.parts` | string[] | no | Several things bought together ("a jacket and boots"): each is searched on its own (outfit.ts). |
| `brief.totalMax` | number | no | Dollars for ALL the parts together ("under $200 total"). |
| `brief.pending` | object | no | An action waiting on the buyer's "yes" (a return, a dispute, a cancel request) — orders.ts. |
| `brief.pending.kind` | string | yes | One of: `cancel` \| `return` \| `dispute`. |
| `brief.pending.purchaseId` | string | yes |  |
| `brief.pending.title` | string | yes |  |
| `brief.pending.reason` | string | yes |  |
| `brief.pending.note` | string | yes |  |
| `brief.pending.sellerHandle` | string | no |  |
| `brief.digest` | boolean | no | "Send me new picks every day" — sweep.ts posts new matches here once a day. |
| `brief.digestAt` | string | no | ISO time of the last daily picks / price-drop check (the sweep's claim). |
| `brief.dropsSeen` | object | no | slug -> the price (cents) a drop was last reported at, so one drop is told once. |
| `summary` | string | yes |  |

```json
{
  "reply": "string",
  "options": [
    {
      "n": 0,
      "slug": "string",
      "title": "string",
      "priceCents": 0,
      "salePriceCents": 0,
      "compareAtCents": 0,
      "thumbnail": "string",
      "brand": "string",
      "condition": "string",
      "size": "string",
      "sellerDisplayName": "string",
      "facts": [
        "string"
      ],
      "reason": "string",
      "priceCheck": {
        "verdict": "good",
        "medianCents": 0,
        "lowCents": 0,
        "highCents": 0,
        "sales": 0,
        "days": 0
      },
      "model": "string",
      "shopSlug": "string"
    }
  ],
  "action": {
    "completeWith": "string",
    "ok": true,
    "message": "string",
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
        {}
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
    "type": "string",
    "option": 0,
    "amountDollars": 0
  },
  "brief": {
    "want": "string",
    "category": "string",
    "brands": [
      "string"
    ],
    "avoidBrands": [
      "string"
    ],
    "minPrice": 0,
    "maxPrice": 0,
    "sizes": [
      "string"
    ],
    "colors": [
      "string"
    ],
    "conditions": [
      "string"
    ],
    "include": [
      "string"
    ],
    "exclude": [
      "string"
    ],
    "freeShipping": true,
    "anchors": [
      "string"
    ],
    "rejected": [
      "string"
    ],
    "photo": true,
    "gift": {
      "for": "string",
      "occasion": "string"
    },
    "parts": [
      "string"
    ],
    "totalMax": 0,
    "pending": {
      "kind": "cancel",
      "purchaseId": "string",
      "title": "string",
      "reason": "string",
      "note": "string",
      "sellerHandle": "string"
    },
    "digest": true,
    "digestAt": "string",
    "dropsSeen": {}
  },
  "summary": "string"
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
curl -X POST "https://crossly.net/api/v1/buyer/agent/sessions/{id}/turns" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"text":"string","imageBase64":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/agent/sessions/{id}/turns', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"text":"string","imageBase64":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/buyer/agent/sessions/{id}/turns",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"text": "string", "imageBase64": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/agent/sessions/{id}/turns", strings.NewReader(`{"text":"string","imageBase64":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/agent/sessions/{id}/turns');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"text":"string","imageBase64":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/buyer/agent/sessions/{id}/turns')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"text":"string","imageBase64":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/agent/sessions/{id}/turns"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"text\":\"string\",\"imageBase64\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-createbuyeragentsessionturn](https://crossly.net/shop/docs/ref-createbuyeragentsessionturn). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
