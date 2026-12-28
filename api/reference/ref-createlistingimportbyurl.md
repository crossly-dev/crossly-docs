<!-- Synced from https://crossly.net/docs/ref-createlistingimportbyurl.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Attach a real platform listing to this listing by pasting its live URL.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingimportbyurl](https://crossly.net/docs/ref-createlistingimportbyurl)**, the always-current version.

## Attach a real platform listing to this listing by pasting its live URL.

**`POST https://crossly.net/api/v1/listings/{id}/import-by-url`** — Attach a real platform listing to this listing by pasting its live URL.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `platform` | string | yes |  |
| `url` | string | yes |  |
| `accountSlot` | number | no |  |

```json
{
  "platform": "string",
  "url": "string",
  "accountSlot": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `outcome` | string | yes |  |
| `listing` | object | no |  |
| `listing.platformListingId` | string | yes |  |
| `listing.title` | string | yes |  |
| `listing.description` | string | no |  |
| `listing.price` | number | no |  |
| `listing.currency` | string | no | ISO currency `price` is in, as the platform reported it (eBay UK → GBP). |
| `listing.marketplaceId` | string | no | The platform SITE this listing is on, for platforms that list one item per site (eBay: EBAY_GB, EBAY_US, …). Drives the import site filter and is stored on platform_listings.marketplace_id. |
| `listing.images` | string[] | no |  |
| `listing.brand` | string | no |  |
| `listing.condition` | string | no |  |
| `listing.size` | string | no |  |
| `listing.color` | string[] | no | Color(s) the platform's own response exposes (e.g. Poshmark's `colors` array). Only set when actually present in the scrape. |
| `listing.sku` | string | no |  |
| `listing.stockLocation` | string | no | Where the goods physically are, when the platform tells us. Only the consignment-aware marketplaces set it (Alias reports `consigned`; POIZON's consignment listings are created that way). Absent means 'seller', which is correct for every other platform. One of: `seller` \| `consigned`. |
| `listing.url` | string | no |  |
| `listing.category` | string[] | no | The platform's OWN category, as a top-down path (e.g. Poshmark's ["Kids", "Toys", "Dolls & Accessories"] from department → category → feature). Only set when the platform's list/scrape response actually carries this — never guessed. Mapped onto Crossly's category.main/ sub/sub2 (listings) or categoryMain/categorySub (inventory_items) at create/enrich time. |
| `listing.categoryId` | string | no | The platform's raw numeric category id, same space as overrides.<platform>.categoryId — distinct from `category`'s human-readable path. Only set by platforms whose id space is directly comparable to what we publish (currently eBay's drift-check second call — see platform-parsers/ebay/listing-detail.ts). eBay's own CategoryName wording/depth is a different vocabulary from Crossly's master taxonomy breadcrumb and will essentially never string-match it, so drift-detection compares ids instead of names. |
| `listing.tags` | string[] | no | Tag-like strings the platform's own response exposes (e.g. Poshmark's marketing "experience" tags). Distinct from a full search-tag generator — just whatever real tag data the scrape already carries. |
| `listing.material` | string | no | Structured item aspects — the same shape the listing form's Item Details section captures (and templates already persist), now sourced from the platform's own data instead of only manual entry. Only set when the platform's response genuinely carries a semantically-matching field (eBay item specifics, Facebook attributes, Poshmark catalog, Depop's detail-call ride-along) — never derived or guessed. |
| `listing.style` | string | no |  |
| `listing.pattern` | string | no |  |
| `listing.department` | string | no |  |
| `listing.gender` | string | no |  |
| `listing.itemType` | string | no |  |
| `listing.sizeSystem` | string | no |  |
| `listing.itemSpecifics` | object | no | Category-specific facets from a per-item DETAIL call (e.g. Facebook's Age Range/Character/Age Group), keyed the same way eBay item-specifics are: aspect name -> value array. Only set by platforms with a genuine per-item attribute source — costs one extra call per listing, so populated by a dedicated enrichment pass, not the main list mapper. Maps onto listings.itemSpecifics; inventory_items has no equivalent column. |
| `listing.listedAt` | string | no | When the listing was first published on the platform. Used by the Advanced filter's listedAfter / listedBefore knobs. Optional because not every platform returns it on the listing endpoint. |
| `listing.quantity` | number | no | Units this platform reports. Only meaningful for platforms `PLATFORM_QUANTITY_SYNC` marks 'native' — relist platforms show one item and say 1 forever, so they leave this undefined rather than voting with a number they cannot actually express. See `_quantity.ts`. |
| `listing.accountSlot` | number | no | Which of the user's connected accounts on this platform this listing was scraped from — stamped by fetchCookieListings as it loops each connected account (see listActiveForPlatform in user-platform-accounts/read.ts). Undefined for API-track platforms (single connection, no multi-account concept) and for any cookie path that hasn't been threaded yet; importOne treats undefined as slot 1, matching the historical single-account default. |
| `listing.weightOz` | number | no | Total item weight in ounces (already summed, not split lb+oz — the write path converts to the DB's weightLb+weightOz split). |
| `listing.dimensionLIn` | number | no |  |
| `listing.dimensionWIn` | number | no |  |
| `listing.dimensionHIn` | number | no |  |
| `listing.handlingTimeDays` | number | no | Max days the platform's own listing commits to ship within (eBay's DispatchTimeMax, Etsy's processing_max). |
| `listing.bestOfferEnabled` | boolean | no |  |
| `listing.bestOfferAutoAcceptCents` | number | no |  |
| `listing.bestOfferAutoDeclineCents` | number | no |  |
| `listing.itemLocation` | string | no | Free text as the platform itself expresses it (e.g. eBay's `Location` is a single seller-typed string like "Austin, TX", not a structured address) — never parsed into city/state. |
| `listing.itemLocationZip` | string | no |  |
| `listing.itemLocationCountry` | string | no |  |
| `listing.declaredShippingCost` | number | no | What the platform's OWN listing declares shipping costs — reference only, distinct from a realized post-sale shipping cost. |
| `listing.returnPolicyText` | string | no |  |
| `listing.ebayVariations` | object | no | eBay only: the item's variations when it is a multi-variation ("Multi-SKU") listing. The import turns such an item into a Crossly variation group (api-listings services/listings/ebay-variation-split.ts). |
| `listing.ebayVariations.axes` | object[] | yes | VariationSpecificsSet: every axis with all its values, in eBay's order. |
| `listing.ebayVariations.variations` | object[] | yes |  |

```json
{
  "outcome": "string",
  "listing": {
    "platformListingId": "string",
    "title": "string",
    "description": "string",
    "price": 0,
    "currency": "string",
    "marketplaceId": "string",
    "images": [
      "string"
    ],
    "brand": "string",
    "condition": "string",
    "size": "string",
    "color": [
      "string"
    ],
    "sku": "string",
    "stockLocation": "seller",
    "url": "string",
    "category": [
      "string"
    ],
    "categoryId": "string",
    "tags": [
      "string"
    ],
    "material": "string",
    "style": "string",
    "pattern": "string",
    "department": "string",
    "gender": "string",
    "itemType": "string",
    "sizeSystem": "string",
    "itemSpecifics": {},
    "listedAt": "2024-01-01T00:00:00Z",
    "quantity": 0,
    "accountSlot": 0,
    "weightOz": 0,
    "dimensionLIn": 0,
    "dimensionWIn": 0,
    "dimensionHIn": 0,
    "handlingTimeDays": 0,
    "bestOfferEnabled": true,
    "bestOfferAutoAcceptCents": 0,
    "bestOfferAutoDeclineCents": 0,
    "itemLocation": "string",
    "itemLocationZip": "string",
    "itemLocationCountry": "string",
    "declaredShippingCost": 0,
    "returnPolicyText": "string",
    "ebayVariations": {
      "axes": [
        {}
      ],
      "variations": [
        {}
      ]
    }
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
curl -X POST "https://crossly.net/api/v1/listings/{id}/import-by-url" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"platform":"string","url":"string","accountSlot":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/{id}/import-by-url', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"platform":"string","url":"string","accountSlot":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/{id}/import-by-url",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"platform": "string", "url": "string", "accountSlot": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/{id}/import-by-url", strings.NewReader(`{"platform":"string","url":"string","accountSlot":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/{id}/import-by-url');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"platform":"string","url":"string","accountSlot":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/{id}/import-by-url')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"platform":"string","url":"string","accountSlot":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/{id}/import-by-url"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"platform\":\"string\",\"url\":\"string\",\"accountSlot\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingimportbyurl](https://crossly.net/docs/ref-createlistingimportbyurl). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
