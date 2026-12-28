<!-- Synced from https://crossly.net/docs/ref-createlistingmarketplacefit.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Rank your marketplaces for an item: est. net after fees and price rules, days to sell, sell-through.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingmarketplacefit](https://crossly.net/docs/ref-createlistingmarketplacefit)**, the always-current version.

## Rank your marketplaces for an item: est. net after fees and price rules, days to sell, sell-through.

**`POST https://crossly.net/api/v1/listings/marketplace-fit`** — Rank your marketplaces for an item: est. net after fees and price rules, days to sell, sell-through.

Pass `listingIds` (up to 200), or describe the item with `categoryId` (master category), `brand` and `price` (major units); `platforms` narrows the marketplaces (default: every one you are connected to). Each row: `listPriceCents` (per-platform override, else your price rules), `feeCents` and `feeSource` (schedule | history | flat), `estNetCents`, your `medianDaysToSell` and 30-day `sellThrough` there over the last 365 days for that category/brand, `sampleSize`, `estimated` (the segment had fewer than 5 sales there, so your overall figures were used), `score`, `recommended` (top 3) and a plain-words `reason`. Best first. A listingIds set with none of yours is a 404.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `listingIds` | string[] | no |  |
| `categoryId` | string | no |  |
| `brand` | string | no |  |
| `price` | number | no |  |
| `platforms` | string[] | no |  |

```json
{
  "listingIds": [
    "string"
  ],
  "categoryId": "string",
  "brand": "string",
  "price": 0,
  "platforms": [
    "string"
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `segment` | object | yes | The segment the figures are for. `priceCents` is the median of the scored prices. |
| `segment.category` | string | no |  |
| `segment.brand` | string | no |  |
| `segment.priceCents` | number | no |  |
| `segment.listings` | number | yes |  |
| `lookbackDays` | number | yes |  |
| `rows` | CreateListingMarketplaceFitResponseRows[] | yes | Best first. |
| `rows.platform` | string | yes |  |
| `rows.listPriceCents` | number | no | What the item would list at there, in cents: its per-platform override, else the price rules' result. |
| `rows.feeCents` | number | no | The marketplace's cut of that price, in cents. |
| `rows.estNetCents` | number | no | listPrice − fee, in cents (the shipping charge is assumed to cover the label). |
| `rows.feeSource` | string | no | Where the fee came from: the marketplace's published fee table, the seller's own take rate there, or the flat rate. One of: `flat` \| `schedule` \| `history`. |
| `rows.medianDaysToSell` | number | no | The seller's median days from listing to sale there (segment figures, else overall). |
| `rows.sellThrough` | number | no | Share of items listed there that sold within 30 days (segment, else overall). 0–1. |
| `rows.sampleSize` | number | yes | Completed sales behind the days-to-sell figure. |
| `rows.estimated` | boolean | yes | True when the segment was too thin there and the store's overall figures (or none) were used. |
| `rows.score` | number | no | 0–1, higher is better; null when there is nothing to score. |
| `rows.recommended` | boolean | yes |  |
| `rows.reason` | string | yes | Why it ranks where it does, in the seller's words. |
| `recommended` | string[] | yes | The top MARKETPLACE_FIT_RECOMMENDED platform ids, best first. |

```json
{
  "segment": {
    "category": "string",
    "brand": "string",
    "priceCents": 0,
    "listings": 0
  },
  "lookbackDays": 0,
  "rows": [
    {
      "platform": "string",
      "listPriceCents": 0,
      "feeCents": 0,
      "estNetCents": 0,
      "feeSource": "flat",
      "medianDaysToSell": 0,
      "sellThrough": 0,
      "sampleSize": 0,
      "estimated": true,
      "score": 0,
      "recommended": true,
      "reason": "string"
    }
  ],
  "recommended": [
    "string"
  ]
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
curl -X POST "https://crossly.net/api/v1/listings/marketplace-fit" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"listingIds":["string"],"categoryId":"string","brand":"string","price":0,"platforms":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/marketplace-fit', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"listingIds":["string"],"categoryId":"string","brand":"string","price":0,"platforms":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/marketplace-fit",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"listingIds": ["string"], "categoryId": "string", "brand": "string", "price": 0, "platforms": ["string"]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/marketplace-fit", strings.NewReader(`{"listingIds":["string"],"categoryId":"string","brand":"string","price":0,"platforms":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/marketplace-fit');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"listingIds":["string"],"categoryId":"string","brand":"string","price":0,"platforms":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/marketplace-fit')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"listingIds":["string"],"categoryId":"string","brand":"string","price":0,"platforms":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/marketplace-fit"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"listingIds\":[\"string\"],\"categoryId\":\"string\",\"brand\":\"string\",\"price\":0,\"platforms\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingmarketplacefit](https://crossly.net/docs/ref-createlistingmarketplacefit). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
