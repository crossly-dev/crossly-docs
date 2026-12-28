<!-- Synced from https://crossly.net/shop/docs/ref-createbuyeridentify.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Identify a held object and return a HUD-ready answer.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-createbuyeridentify](https://crossly.net/shop/docs/ref-createbuyeridentify)**, the always-current version.

## Identify a held object and return a HUD-ready answer.

**`POST https://crossly.net/api/v1/buyer/identify`** — Identify a held object and return a HUD-ready answer.

The gesture endpoint for Live Shop. Runs a cost ladder: a decoded BARCODE resolves in ~50ms for nothing; failing that, self-hosted CLIP matches the catalogue; failing that, a vision model names it (the only rung that costs anything, capped per buyer per day). `hud` is pre-formatted for a 600×600 lens — one headline, one subline, up to three fact chips and exactly ONE action, because a pinch cannot choose between buttons. A vision label is WORDS, never an identity: it names the thing so the buyer can search, and never drives a price comparison.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `identifier` | object | no | A barcode the client decoded on-device. The fast, free, exact path. |
| `identifier.ns` | string | yes | One of: `discogs` \| `tcgplayer` \| `gtin` \| `style_code` \| `lego_set` \| `asin`. |
| `identifier.value` | string | yes |  |
| `imageBase64` | string | no | The locked-on frame. JPEG, already cropped to the reticle by the client. |
| `pagePriceCents` |  | no | A price the buyer can see on a shelf label, so "cheaper" means cheaper. |
| `currency` | string | no |  |
| `sessionId` | string | no | The Live Shop trip this belongs to. |
| `allowVision` | boolean | no | Opt out of the one rung that costs money. For a client on a metered connection, or a buyer who would rather have a fast miss than a slow hit. |

```json
{
  "identifier": {
    "ns": "discogs",
    "value": "string"
  },
  "imageBase64": "string",
  "pagePriceCents": {},
  "currency": "string",
  "sessionId": "string",
  "allowVision": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `tier` | string | yes | One of: `vision` \| `none` \| `identifier` \| `visual`. |
| `confidence` | number | yes |  |
| `identifier` | object | no |  |
| `identifier.ns` | string | yes | One of: `discogs` \| `tcgplayer` \| `gtin` \| `style_code` \| `lego_set` \| `asin`. |
| `identifier.value` | string | yes |  |
| `visionLabel` | string | no |  |
| `visionQuotaExhausted` | boolean | yes | Surfaced rather than hidden: "we could not look harder" and "we looked and found nothing" are different answers, and a client that cannot tell them apart shows the wrong message on both. |
| `visualMatches` | CreateBuyerIdentifyResponseVisualMatches[] | yes |  |
| `visualMatches.slug` | string | yes |  |
| `visualMatches.title` | string | yes |  |
| `visualMatches.priceCents` | number | yes |  |
| `visualMatches.imageUrl` | string | no |  |
| `visualMatches.score` | number | yes | Cosine similarity. Higher is closer. |
| `candidates` | CreateBuyerLockonConfirmResponseCandidates[] | yes | Retailer products whose PHOTO matches the buyer's, for an object that showed us no barcode and no tag — which is most objects. Returned as candidates rather than folded into `identifier` because a visual match is a resemblance, and `docs/IDENTIFIER-FIRST.md` permits that only where it is never asserted as an identity. Confirm one (`hud.confirm`) and re-run the comparison through `POST /v1/buyer/anywhere` with its identifier to get a price verdict that is actually about the item in their hand. |
| `candidates.identifierNs` | string | yes | Where it came from, so a confirmation can be validated. |
| `candidates.identifierValue` | string | yes |  |
| `candidates.title` | string | yes |  |
| `candidates.imageUrl` | string | no |  |
| `candidates.priceCents` | number | no |  |
| `candidates.storeName` | string | no |  |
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
  "tier": "vision",
  "confidence": 0,
  "identifier": {
    "ns": "discogs",
    "value": "string"
  },
  "visionLabel": "string",
  "visionQuotaExhausted": true,
  "visualMatches": [
    {
      "slug": "string",
      "title": "string",
      "priceCents": 0,
      "imageUrl": "string",
      "score": 0
    }
  ],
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
curl -X POST "https://crossly.net/api/v1/buyer/identify" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"identifier":{"ns":"discogs","value":"string"},"imageBase64":"string","pagePriceCents":{},"currency":"string","sessionId":"string","allowVision":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/identify', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"identifier":{"ns":"discogs","value":"string"},"imageBase64":"string","pagePriceCents":{},"currency":"string","sessionId":"string","allowVision":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/buyer/identify",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"identifier": {"ns": "discogs", "value": "string"}, "imageBase64": "string", "pagePriceCents": {}, "currency": "string", "sessionId": "string", "allowVision": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/identify", strings.NewReader(`{"identifier":{"ns":"discogs","value":"string"},"imageBase64":"string","pagePriceCents":{},"currency":"string","sessionId":"string","allowVision":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/identify');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"identifier":{"ns":"discogs","value":"string"},"imageBase64":"string","pagePriceCents":{},"currency":"string","sessionId":"string","allowVision":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/buyer/identify')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"identifier":{"ns":"discogs","value":"string"},"imageBase64":"string","pagePriceCents":{},"currency":"string","sessionId":"string","allowVision":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/identify"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"identifier\":{\"ns\":\"discogs\",\"value\":\"string\"},\"imageBase64\":\"string\",\"pagePriceCents\":{},\"currency\":\"string\",\"sessionId\":\"string\",\"allowVision\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-createbuyeridentify](https://crossly.net/shop/docs/ref-createbuyeridentify). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
