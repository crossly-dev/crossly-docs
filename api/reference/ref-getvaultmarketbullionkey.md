<!-- Synced from https://crossly.net/docs/ref-getvaultmarketbullionkey.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One bullion key family: its catalogue products, every live book key with best bid, best ask, vault units and its mark (from the book only), live pegged quote counts, and spot as a labelled reference.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketbullionkey](https://crossly.net/docs/ref-getvaultmarketbullionkey)**, the always-current version.

## One bullion key family: its catalogue products, every live book key with best bid, best ask, vault units and its mark (from the book only), live pegged quote counts, and spot as a labelled reference.

**`GET https://crossly.net/api/v1/vault-markets/bullion/keys/{slug}`** — One bullion key family: its catalogue products, every live book key with best bid, best ask, vault units and its mark (from the book only), live pegged quote counts, and spot as a labelled reference.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `products` | GetVaultMarketBullionKeyResponseProducts[] | yes |  |
| `products.variantId` | string | yes |  |
| `products.skuId` | string | yes |  |
| `products.name` | string | yes |  |
| `products.label` | string | no |  |
| `products.imageUrl` | string | no |  |
| `products.brand` | string | no |  |
| `products.model` | string | no |  |
| `books` | GetVaultMarketBullionKeyResponseBooks[] | yes |  |
| `books.bookKey` | string | yes |  |
| `books.variantId` | string | yes |  |
| `books.condition` | string | yes |  |
| `books.gradeKey` | string | no |  |
| `books.name` | string | no |  |
| `books.label` | string | no |  |
| `books.vaultUnits` | number | yes |  |
| `books.bestBidCents` | number | no |  |
| `books.bestAskCents` | number | no |  |
| `books.markCents` | number | no | The book's mark: built from the order book only (spot never sets it). |
| `books.markQuality` | string | yes |  |
| `pegs` | object | yes |  |
| `pegs.liveBids` | number | yes |  |
| `pegs.liveAsks` | number | yes |  |
| `pegs.pulled` | number | yes |  |
| `slug` | string | yes |  |
| `label` | string | yes |  |
| `metal` | string | yes | One of: `gold` \| `silver` \| `platinum` \| `palladium`. |
| `form` | string | yes |  |
| `size` | string | yes |  |
| `sizeLabel` | string | yes |  |
| `mint` | string | no |  |
| `fineMg` | number | yes |  |
| `members` | number | yes |  |
| `vaultUnits` | number | yes | Units stored or listed in the vault across the family's books. |
| `bestBidCents` | number | no | Best resting prices across the family's books (a pegged order on stale spot is left out). |
| `bestAskCents` | number | no |  |
| `meltReferenceCents` | number | no | What one unit's metal is worth at spot: a reference, not a price. |
| `spot` | object | no | The metal reference for this book's own content (null when the product is not keyed bullion). |
| `spot.label` | string | yes |  |
| `spot.metal` | string | yes | One of: `gold` \| `silver` \| `platinum` \| `palladium`. |
| `spot.priceCents` | number | no | Cents per troy ounce of pure metal. |
| `spot.source` | string | no |  |
| `spot.fetchedAt` | string | no |  |
| `spot.state` | string | yes | fresh \| stale \| none: pegged quotes rest only on fresh spot. One of: `stale` \| `none` \| `fresh`. |
| `spot.staleAfterSeconds` | number | yes |  |

```json
{
  "products": [
    {
      "variantId": "string",
      "skuId": "string",
      "name": "string",
      "label": "string",
      "imageUrl": "string",
      "brand": "string",
      "model": "string"
    }
  ],
  "books": [
    {
      "bookKey": "string",
      "variantId": "string",
      "condition": "string",
      "gradeKey": "string",
      "name": "string",
      "label": "string",
      "vaultUnits": 0,
      "bestBidCents": 0,
      "bestAskCents": 0,
      "markCents": 0,
      "markQuality": "string"
    }
  ],
  "pegs": {
    "liveBids": 0,
    "liveAsks": 0,
    "pulled": 0
  },
  "slug": "string",
  "label": "string",
  "metal": "gold",
  "form": "string",
  "size": "string",
  "sizeLabel": "string",
  "mint": "string",
  "fineMg": 0,
  "members": 0,
  "vaultUnits": 0,
  "bestBidCents": 0,
  "bestAskCents": 0,
  "meltReferenceCents": 0,
  "spot": {
    "label": "string",
    "metal": "gold",
    "priceCents": 0,
    "source": "string",
    "fetchedAt": "string",
    "state": "stale",
    "staleAfterSeconds": 0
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
curl -X GET "https://crossly.net/api/v1/vault-markets/bullion/keys/{slug}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/bullion/keys/{slug}', {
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
    "https://crossly.net/api/v1/vault-markets/bullion/keys/{slug}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/bullion/keys/{slug}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/bullion/keys/{slug}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/bullion/keys/{slug}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/bullion/keys/{slug}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketbullionkey](https://crossly.net/docs/ref-getvaultmarketbullionkey). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
