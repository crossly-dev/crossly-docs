<!-- Synced from https://crossly.net/shop/docs/ref-getbuyeranywhere.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Cheapest source for an item — Crossly first, then other retailers.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyeranywhere](https://crossly.net/shop/docs/ref-getbuyeranywhere)**, the always-current version.

## Cheapest source for an item — Crossly first, then other retailers.

**`GET https://crossly.net/api/v1/buyer/anywhere`** — Cheapest source for an item — Crossly first, then other retailers.

Answers with a VERDICT, not a list: crossly_best, offsite_cheaper, offsite_only or no_match. Offsite offers come from licensed affiliate product feeds, are ranked CHEAPEST-FIRST — commission only ever breaks a sub-$1 tie — and only appear when they beat the price you passed in. `shippingUnknown: true` means a compared price omitted postage, so present the result as "before postage" rather than as a delivered total. Crossly wins ties within $1; beyond that the honest answer wins.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `ns` | query | string | yes | An identifier the item actually carries. No free-text fallback, ever — see docs/IDENTIFIER-FIRST.md. A title-matched "cheaper elsewhere" is a claim about a different product. The ALLOW-LIST, not a free string. `compare.ts` explains why: the namespace goes straight into a query, and an open passthrough lets a caller enumerate every namespace we hold — a map of the catalogue's provenance. Reusing the same list here keeps the two from drifting. |
| `value` | query | string | yes |  |
| `pagePriceCents` | query | number | no | What the buyer is looking at, so "cheaper" means cheaper than THAT. |
| `currency` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `verdict` | string | yes | One of: `crossly_best` \| `offsite_cheaper` \| `offsite_only` \| `no_match`. |
| `recommended` | string | no | One of: `crossly` \| `offsite`. |
| `savingCents` | number | no |  |
| `shippingUnknown` | boolean | yes |  |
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

```json
{
  "verdict": "crossly_best",
  "recommended": "crossly",
  "savingCents": 0,
  "shippingUnknown": true,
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
curl -X GET "https://crossly.net/api/v1/buyer/anywhere?ns=discogs&value=<value>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/anywhere?ns=discogs&value=<value>', {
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
    "https://crossly.net/api/v1/buyer/anywhere?ns=discogs&value=<value>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/anywhere?ns=discogs&value=<value>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/anywhere?ns=discogs&value=<value>');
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

uri = URI('https://crossly.net/api/v1/buyer/anywhere?ns=discogs&value=<value>')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/anywhere?ns=discogs&value=<value>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyeranywhere](https://crossly.net/shop/docs/ref-getbuyeranywhere). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
