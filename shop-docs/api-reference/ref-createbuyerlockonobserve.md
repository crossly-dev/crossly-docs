<!-- Synced from https://crossly.net/shop/docs/ref-createbuyerlockonobserve.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Add what this frame revealed, and get the current best answer.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-createbuyerlockonobserve](https://crossly.net/shop/docs/ref-createbuyerlockonobserve)**, the always-current version.

## Add what this frame revealed, and get the current best answer.

**`POST https://crossly.net/api/v1/buyer/lockons/{id}/observe`** — Add what this frame revealed, and get the current best answer.

Send only what you LEARNED: a decoded barcode, newly-read OCR text, or a frame when neither settled it. Do not post every frame — tracking and decoding happen on-device for free, and this endpoint is for evidence, not video. Evidence is RANKED (confirmed > barcode > ocr > visual), so a late weak reading can never overwrite a strong early one. When text evidence finds several products, `candidates` comes back for the buyer to pick from — a vision label is words, and only a human confirmation turns it into an identity we will price against.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `barcode` | object | no | A barcode the client decoded on-device. The fast, free, exact path. |
| `barcode.ns` | string | yes | One of: `discogs` \| `tcgplayer` \| `gtin` \| `style_code` \| `lego_set` \| `asin`. |
| `barcode.value` | string | yes |  |
| `ocrText` | string | no | Raw text the device OCR'd this frame. A style code in here is identity. |
| `attributes` | object | no | Attributes the device is confident about. |
| `attributes.brand` | string | no |  |
| `attributes.model` | string | no |  |
| `attributes.size` | string | no |  |
| `attributes.colour` | string | no |  |
| `attributes.tokens` | string[] | no |  |
| `imageBase64` | string | no | A frame, sent only when the cheap evidence has not settled it. |
| `pagePriceCents` |  | no |  |
| `currency` | string | no |  |

```json
{
  "barcode": {
    "ns": "discogs",
    "value": "string"
  },
  "ocrText": "string",
  "attributes": {
    "brand": "string",
    "model": "string",
    "size": "string",
    "colour": "string",
    "tokens": [
      "string"
    ]
  },
  "imageBase64": "string",
  "pagePriceCents": {},
  "currency": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `lockonId` | string | yes |  |
| `status` | string | yes |  |
| `identifier` | object | no |  |
| `identifier.ns` | string | yes | One of: `discogs` \| `tcgplayer` \| `gtin` \| `style_code` \| `lego_set` \| `asin`. |
| `identifier.value` | string | yes |  |
| `identitySource` | string | no | How we know. `confirmed` means a human picked it. One of: `confirmed` \| `barcode` \| `visual` \| `ocr`. |
| `candidates` | CreateBuyerLockonConfirmResponseCandidates[] | yes | Present when we could not settle it alone. Show them; a pinch on one is the cheapest, strongest disambiguation available. |
| `candidates.identifierNs` | string | yes | Where it came from, so a confirmation can be validated. |
| `candidates.identifierValue` | string | yes |  |
| `candidates.title` | string | yes |  |
| `candidates.imageUrl` | string | no |  |
| `candidates.priceCents` | number | no |  |
| `candidates.storeName` | string | no |  |
| `observationCount` | number | yes |  |
| `visionCalls` | number | yes |  |
| `visionQuotaExhausted` | boolean | yes |  |
| `verdict` | string | yes | One of: `crossly_best` \| `offsite_cheaper` \| `offsite_only` \| `no_match`. |
| `crossly` | object | no |  |
| `crossly.slug` | string | yes |  |
| `crossly.title` | string | yes |  |
| `crossly.priceCents` | number | yes |  |
| `crossly.currency` | string | yes |  |
| `crossly.condition` | string | no |  |
| `crossly.imageUrl` | string | no |  |
| `crossly.url` | string | yes |  |
| `offsite` | object | no |  |
| `offsite.storeId` | string | yes |  |
| `offsite.host` | string | yes | The retailer's hostname, e.g. `rei.com`. |
| `offsite.storeName` | string | yes |  |
| `offsite.title` | string | yes |  |
| `offsite.priceCents` | number | yes |  |
| `offsite.shippingCents` | number | no | Null = UNKNOWN, never free. |
| `offsite.currency` | string | yes |  |
| `offsite.condition` | string | no |  |
| `offsite.url` | string | yes |  |
| `offsite.imageUrl` | string | no |  |
| `offsite.buyerCashbackCents` | number | yes | What the buyer gets back, in cents, if they buy through us. Shown because a cashback figure the buyer cannot see is a figure they have no reason to believe. Derived from the store's rate, never stored per offer — rates change and a copied one goes stale silently. |
| `offsite.deliveredCents` | number | yes | Item + shipping when known; item alone otherwise. See `shippingUnknown`. |
| `offsite.shippingUnknown` | boolean | yes |  |
| `alternates` | CreateBuyerLockonConfirmResponseAlternates[] | yes |  |
| `alternates.storeId` | string | yes |  |
| `alternates.host` | string | yes | The retailer's hostname, e.g. `rei.com`. |
| `alternates.storeName` | string | yes |  |
| `alternates.title` | string | yes |  |
| `alternates.priceCents` | number | yes |  |
| `alternates.shippingCents` | number | no | Null = UNKNOWN, never free. |
| `alternates.currency` | string | yes |  |
| `alternates.condition` | string | no |  |
| `alternates.url` | string | yes |  |
| `alternates.imageUrl` | string | no |  |
| `alternates.buyerCashbackCents` | number | yes | What the buyer gets back, in cents, if they buy through us. Shown because a cashback figure the buyer cannot see is a figure they have no reason to believe. Derived from the store's rate, never stored per offer — rates change and a copied one goes stale silently. |
| `alternates.deliveredCents` | number | yes | Item + shipping when known; item alone otherwise. See `shippingUnknown`. |
| `alternates.shippingUnknown` | boolean | yes |  |
| `savingCents` | number | no |  |
| `shippingUnknown` | boolean | yes |  |
| `coupon` | object | no | A code worth trying at the recommended retailer, with the cashback already on `offsite.buyerCashbackCents`. `hud.coupon.measured` says whether the saving figure rests on real outcomes. Render the two differently: an unmeasured code is worth offering and its saving is not a number we have. |
| `coupon.code` | string | yes |  |
| `coupon.title` | string | no |  |
| `coupon.estimatedSavingCents` | number | no | Median MEASURED saving across recent successes, in cents. Null when the code has never been measured — shown as "code available" rather than as a number, because an invented figure is the one thing that turns a helpful overlay into a liar. |
| `coupon.minSpendCents` | number | no |  |
| `coupon.recentSuccesses` | number | yes | So a claim is checkable rather than asserted. |
| `coupon.recentAttempts` | number | yes |  |
| `hud` | object | yes |  |
| `hud.headline` | string | yes |  |
| `hud.subline` | string | no |  |
| `hud.facts` | CreateBuyerLockonConfirmResponseHudFacts[] | yes |  |
| `hud.facts.label` | string | yes |  |
| `hud.facts.value` | string | yes |  |
| `hud.facts.tone` | string | no | `good` is a saving or a strong signal; `warn` is a reason to hesitate. One of: `neutral` \| `warn` \| `good`. |
| `hud.action` | object | yes |  |
| `hud.action.kind` | string | yes | One of: `none` \| `save` \| `buy_crossly` \| `buy_offsite` \| `confirm`. |
| `hud.action.label` | string | yes |  |
| `hud.action.url` | string | no | Where a pinch goes. Null for `save` and `confirm`, which navigate nowhere. |
| `hud.tone` | string | yes | `win` earned a saving, `info` found something, `none` found nothing. One of: `info` \| `none` \| `win`. |
| `hud.imageUrl` | string | no | Image for the lens card, when there is a match worth showing. |
| `hud.coupon` | object | no | A code to try at the retailer, when there is one worth trying. Separate from the fact chips because it is the one thing on this card the buyer has to CARRY somewhere — chips are read and forgotten, a code is copied. Null unless the recommendation is a retailer and a live code clears the offer's minimum spend. |
| `hud.coupon.code` | string | yes |  |
| `hud.coupon.savingLabel` | string | yes | "saves about $12" when measured, "code available" when not. Never a lie. |
| `hud.coupon.measured` | boolean | yes | True when `savingLabel` rests on real measured outcomes. |
| `hud.confirm` | object | no | The product a pinch would be confirming, when the action is `confirm`. Carried separately from the action because the client needs the IDENTIFIER to act on it — a confirm re-runs the price comparison against this identifier, and a label would only send it back through text search. Null for every other action, so a client cannot confirm something we never offered. |
| `hud.confirm.identifierNs` | string | yes | Where it came from, so a confirmation can be validated. |
| `hud.confirm.identifierValue` | string | yes |  |
| `hud.confirm.title` | string | yes |  |
| `hud.confirm.imageUrl` | string | no |  |
| `hud.confirm.priceCents` | number | no |  |
| `hud.confirm.storeName` | string | no |  |

```json
{
  "lockonId": "string",
  "status": "string",
  "identifier": {
    "ns": "discogs",
    "value": "string"
  },
  "identitySource": "confirmed",
  "candidates": [
    {
      "identifierNs": "string",
      "identifierValue": "string",
      "title": "string",
      "imageUrl": "string",
      "priceCents": 0,
      "storeName": "string"
    }
  ],
  "observationCount": 0,
  "visionCalls": 0,
  "visionQuotaExhausted": true,
  "verdict": "crossly_best",
  "crossly": {
    "slug": "string",
    "title": "string",
    "priceCents": 0,
    "currency": "string",
    "condition": "string",
    "imageUrl": "string",
    "url": "string"
  },
  "offsite": {
    "storeId": "string",
    "host": "string",
    "storeName": "string",
    "title": "string",
    "priceCents": 0,
    "shippingCents": 0,
    "currency": "string",
    "condition": "string",
    "url": "string",
    "imageUrl": "string",
    "buyerCashbackCents": 0,
    "deliveredCents": 0,
    "shippingUnknown": true
  },
  "alternates": [
    {
      "storeId": "string",
      "host": "string",
      "storeName": "string",
      "title": "string",
      "priceCents": 0,
      "shippingCents": 0,
      "currency": "string",
      "condition": "string",
      "url": "string",
      "imageUrl": "string",
      "buyerCashbackCents": 0,
      "deliveredCents": 0,
      "shippingUnknown": true
    }
  ],
  "savingCents": 0,
  "shippingUnknown": true,
  "coupon": {
    "code": "string",
    "title": "string",
    "estimatedSavingCents": 0,
    "minSpendCents": 0,
    "recentSuccesses": 0,
    "recentAttempts": 0
  },
  "hud": {
    "headline": "string",
    "subline": "string",
    "facts": [
      {
        "label": "string",
        "value": "string",
        "tone": "neutral"
      }
    ],
    "action": {
      "kind": "none",
      "label": "string",
      "url": "string"
    },
    "tone": "info",
    "imageUrl": "string",
    "coupon": {
      "code": "string",
      "savingLabel": "string",
      "measured": true
    },
    "confirm": {
      "identifierNs": "string",
      "identifierValue": "string",
      "title": "string",
      "imageUrl": "string",
      "priceCents": 0,
      "storeName": "string"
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
curl -X POST "https://crossly.net/api/v1/buyer/lockons/{id}/observe" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"barcode":{"ns":"discogs","value":"string"},"ocrText":"string","attributes":{"brand":"string","model":"string","size":"string","colour":"string","tokens":["string"]},"imageBase64":"string","pagePriceCents":{},"currency":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/lockons/{id}/observe', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"barcode":{"ns":"discogs","value":"string"},"ocrText":"string","attributes":{"brand":"string","model":"string","size":"string","colour":"string","tokens":["string"]},"imageBase64":"string","pagePriceCents":{},"currency":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/buyer/lockons/{id}/observe",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"barcode": {"ns": "discogs", "value": "string"}, "ocrText": "string", "attributes": {"brand": "string", "model": "string", "size": "string", "colour": "string", "tokens": ["string"]}, "imageBase64": "string", "pagePriceCents": {}, "currency": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/lockons/{id}/observe", strings.NewReader(`{"barcode":{"ns":"discogs","value":"string"},"ocrText":"string","attributes":{"brand":"string","model":"string","size":"string","colour":"string","tokens":["string"]},"imageBase64":"string","pagePriceCents":{},"currency":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/lockons/{id}/observe');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"barcode":{"ns":"discogs","value":"string"},"ocrText":"string","attributes":{"brand":"string","model":"string","size":"string","colour":"string","tokens":["string"]},"imageBase64":"string","pagePriceCents":{},"currency":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/buyer/lockons/{id}/observe')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"barcode":{"ns":"discogs","value":"string"},"ocrText":"string","attributes":{"brand":"string","model":"string","size":"string","colour":"string","tokens":["string"]},"imageBase64":"string","pagePriceCents":{},"currency":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/lockons/{id}/observe"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"barcode\":{\"ns\":\"discogs\",\"value\":\"string\"},\"ocrText\":\"string\",\"attributes\":{\"brand\":\"string\",\"model\":\"string\",\"size\":\"string\",\"colour\":\"string\",\"tokens\":[\"string\"]},\"imageBase64\":\"string\",\"pagePriceCents\":{},\"currency\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-createbuyerlockonobserve](https://crossly.net/shop/docs/ref-createbuyerlockonobserve). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
