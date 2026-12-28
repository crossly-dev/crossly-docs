<!-- Synced from https://crossly.net/shop/docs/ref-createbuyerscan.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Identify a physical item and find the cheapest place to buy it.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-createbuyerscan](https://crossly.net/shop/docs/ref-createbuyerscan)**, the always-current version.

## Identify a physical item and find the cheapest place to buy it.

**`POST https://crossly.net/api/v1/buyer/scan`** — Identify a physical item and find the cheapest place to buy it.

Send a barcode identifier OR a photo. A BARCODE establishes identity, so the response carries a full price verdict across Crossly and other retailers. A PHOTO establishes resemblance only: you get visual matches from the Crossly catalogue, and a price verdict ONLY if the matched listing carries a real identifier. When it does not, `comparable` is false and there is no verdict — a price comparison built on a visual guess is a claim about a different product. Most second-hand items have no identifier by nature, so this is expected rather than a failure.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `identifier` | object | no | A barcode the client decoded on-device. The fast, free, exact path. |
| `identifier.ns` | string | yes | One of: `discogs` \| `tcgplayer` \| `gtin` \| `style_code` \| `lego_set` \| `asin`. |
| `identifier.value` | string | yes |  |
| `imageBase64` | string | no | A photo. Establishes resemblance only — see the file header. |
| `mimeType` | string | no |  |
| `pagePriceCents` |  | no | What the buyer is looking at, so "cheaper" means cheaper than that. |
| `currency` | string | no |  |
| `sessionId` | string | no | Live Shop trip this scan belongs to. Omit for a one-off lookup. |

```json
{
  "identifier": {
    "ns": "discogs",
    "value": "string"
  },
  "imageBase64": "string",
  "mimeType": "string",
  "pagePriceCents": {},
  "currency": "string",
  "sessionId": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `verdict` | string | yes | One of: `crossly_best` \| `offsite_cheaper` \| `offsite_only` \| `no_match`. |
| `recommended` | string | no | One of: `crossly` \| `offsite`. |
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
| `matchMethod` | string | yes |  |
| `comparable` | boolean | yes |  |
| `confidence` | number | yes |  |
| `identifier` | object | yes | A barcode the client decoded on-device. The fast, free, exact path. |
| `identifier.ns` | string | yes | One of: `discogs` \| `tcgplayer` \| `gtin` \| `style_code` \| `lego_set` \| `asin`. |
| `identifier.value` | string | yes |  |
| `visualMatches` | object[] | yes |  |

```json
{
  "verdict": "crossly_best",
  "recommended": "crossly",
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
  "matchMethod": "string",
  "comparable": true,
  "confidence": 0,
  "identifier": {
    "ns": "discogs",
    "value": "string"
  },
  "visualMatches": [
    {}
  ]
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
curl -X POST "https://crossly.net/api/v1/buyer/scan" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"identifier":{"ns":"discogs","value":"string"},"imageBase64":"string","mimeType":"string","pagePriceCents":{},"currency":"string","sessionId":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/scan', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"identifier":{"ns":"discogs","value":"string"},"imageBase64":"string","mimeType":"string","pagePriceCents":{},"currency":"string","sessionId":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/buyer/scan",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"identifier": {"ns": "discogs", "value": "string"}, "imageBase64": "string", "mimeType": "string", "pagePriceCents": {}, "currency": "string", "sessionId": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/scan", strings.NewReader(`{"identifier":{"ns":"discogs","value":"string"},"imageBase64":"string","mimeType":"string","pagePriceCents":{},"currency":"string","sessionId":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/scan');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"identifier":{"ns":"discogs","value":"string"},"imageBase64":"string","mimeType":"string","pagePriceCents":{},"currency":"string","sessionId":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/buyer/scan')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"identifier":{"ns":"discogs","value":"string"},"imageBase64":"string","mimeType":"string","pagePriceCents":{},"currency":"string","sessionId":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/scan"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"identifier\":{\"ns\":\"discogs\",\"value\":\"string\"},\"imageBase64\":\"string\",\"mimeType\":\"string\",\"pagePriceCents\":{},\"currency\":\"string\",\"sessionId\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-createbuyerscan](https://crossly.net/shop/docs/ref-createbuyerscan). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
