<!-- Synced from https://crossly.net/shop/docs/ref-createbuyeractivity.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Report an item your user is looking at, and get our answer.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-createbuyeractivity](https://crossly.net/shop/docs/ref-createbuyeractivity)**, the always-current version.

## Report an item your user is looking at, and get our answer.

**`POST https://crossly.net/api/v1/buyer/activity`** — Report an item your user is looking at, and get our answer.

Records the look and returns whether Crossly has the item and at what price. Send an identifier and a store DOMAIN — a full URL is refused. Nothing about the page itself is stored.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `namespace` | string | yes | One of: `gtin` \| `style_code` \| `lego_set` \| `tcgplayer` \| `discogs` \| `asin`. |
| `value` | string | yes |  |
| `retailHost` | string | no |  |
| `pagePriceCents` | integer | no |  |
| `pageCurrency` | string | no |  |

```json
{
  "namespace": "gtin",
  "value": "string",
  "retailHost": "string",
  "pagePriceCents": 0,
  "pageCurrency": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.observationId` | string | no |  |
| `data.match` | object | no |  |
| `data.match.verdict` | string | yes | One of: `cheaper` \| `not_cheaper` \| `no_page_price` \| `currency_mismatch`. |
| `data.match.offer` | object | yes |  |
| `data.match.savingCents` | number | no | Positive when cheaper. Null when no page price was supplied. |
| `data.match.conditionComparable` | boolean | yes | TRUE means the offer's condition and the page's are comparable. False means we matched the item but not its state — a used Crossly copy against a retailer's new one — and the UI must say so rather than claim a saving. |
| `data.match.shippingKnown` | boolean | yes | Always false today. Crossly shipping is computed at checkout from the buyer's address, which Scout does not have and should not send. Present so the surface that renders "before shipping" is reading a fact rather than hard-coding an assumption that stops being true when we add it. |
| `data.match.catalog` | object | no |  |
| `data.match.alternates` | CreateBuyerActivityResponseDataMatchOffer[] | yes | Other buyable offers for the SAME item, cheapest first, best excluded. Deliberately not "you might also like". We have no behavioural data to build that from, and inventing it would put unrelated items under a badge whose entire value is that it only ever appears when we have the thing the buyer is actually looking at. What these ARE is the same product from other sellers, in other conditions, at other prices — which is the choice a buyer on a product page genuinely wants, and the one a single "cheapest" result hides. |

```json
{
  "data": {
    "observationId": "string",
    "match": {
      "verdict": "cheaper",
      "offer": {
        "kind": "listing",
        "priceCents": 0,
        "condition": "string",
        "title": "string",
        "imageUrl": "string",
        "url": "string",
        "slug": "string",
        "available": 0
      },
      "savingCents": 0,
      "conditionComparable": true,
      "shippingKnown": true,
      "catalog": {
        "skuId": "string",
        "name": "string",
        "brand": "string"
      },
      "alternates": [
        {
          "kind": "listing",
          "priceCents": 0,
          "condition": "string",
          "title": "string",
          "imageUrl": "string",
          "url": "string",
          "slug": "string",
          "available": 0
        }
      ]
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
curl -X POST "https://crossly.net/api/v1/buyer/activity" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"namespace":"gtin","value":"string","retailHost":"string","pagePriceCents":0,"pageCurrency":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/activity', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"namespace":"gtin","value":"string","retailHost":"string","pagePriceCents":0,"pageCurrency":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/buyer/activity",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"namespace": "gtin", "value": "string", "retailHost": "string", "pagePriceCents": 0, "pageCurrency": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/activity", strings.NewReader(`{"namespace":"gtin","value":"string","retailHost":"string","pagePriceCents":0,"pageCurrency":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/activity');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"namespace":"gtin","value":"string","retailHost":"string","pagePriceCents":0,"pageCurrency":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/buyer/activity')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"namespace":"gtin","value":"string","retailHost":"string","pagePriceCents":0,"pageCurrency":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/activity"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"namespace\":\"gtin\",\"value\":\"string\",\"retailHost\":\"string\",\"pagePriceCents\":0,\"pageCurrency\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-createbuyeractivity](https://crossly.net/shop/docs/ref-createbuyeractivity). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
