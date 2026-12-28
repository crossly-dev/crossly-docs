<!-- Synced from https://crossly.net/docs/ref-getmarketproduct.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# GET /v1/market/products/{id}

> Read this page on crossly.net: **[crossly.net/docs/ref-getmarketproduct](https://crossly.net/docs/ref-getmarketproduct)**, the always-current version.

## GET /v1/market/products/{id}

**`GET https://crossly.net/api/v1/market/products/{id}`**

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.product` | object | yes |  |
| `data.product.images` | object | yes |  |
| `data.product.id` | string | yes |  |
| `data.product.categorySlug` | string | yes |  |
| `data.product.name` | string | yes |  |
| `data.product.brand` | string | no |  |
| `data.product.model` | string | no |  |
| `data.product.colorway` | string | no |  |
| `data.product.styleCode` | string | no |  |
| `data.product.retailCents` | number | no |  |
| `data.product.releaseDate` | string | no |  |
| `data.product.imageUrl` | string | no |  |
| `data.product.status` | string | yes |  |
| `data.product.submittedByUserId` | string | no |  |
| `data.product.approvedByUserId` | string | no |  |
| `data.product.approvedAt` | string | no |  |
| `data.product.rejectionReason` | string | no |  |
| `data.product.proposedVariants` | GetMarketProductResponseDataProductProposedVariants[] | yes | Variants the SUBMITTER proposed, e.g. the sizes a shoe comes in. This used to be smuggled through `rejectionReason` as a JSON blob, and the approve path then nulled that column and inserted variants from the admin's own request body — so the seller's proposal was collected and discarded. Its own column, so the round trip is real. |
| `data.product.verification` | object | yes | What the identifier lookup found at submission time — the evidence a reviewer needs, including a CONTRADICTION, which is the useful case. |
| `data.product.aiVerdict` | object | no | The screening verdict. Advisory: it never approves on its own. |
| `data.product.submissionSource` | string | no | Which surface it came from — listing_form \| bulk_market \| quick_list \| … |
| `data.product.duplicateOfSkuId` | string | no | Set when the submission turned out to duplicate an existing product. Closing it as a DUPLICATE rather than a rejection is what lets the UI offer "propose this as an edit instead", which is the more useful outcome and keeps the contributor contributing. |
| `data.product.preferredProviderSlug` | string | no |  |
| `data.product.allowPreBid` | boolean | yes |  |
| `data.product.preBidOpensAt` | string | no |  |
| `data.product.featured` | boolean | yes |  |
| `data.product.externalSource` | string | no | Identity for catalog rows imported from an outside source, e.g. ('discogs', '<master id>'). NULL for hand-created / seller-submitted rows. `UNIQUE(external_source, external_id) WHERE external_source IS NOT NULL` is what makes a scheduled re-import idempotent — the pre-existing `UNIQUE(style_code)` cannot do that job, because it is global across categories and a label's catalogue number is only unique within that label. See migration 0231. |
| `data.product.externalId` | string | no |  |
| `data.product.externalSyncedAt` | string | no |  |
| `data.product.gradedGradeKeys` | string[] | yes | Grade tiers this SKU has open asks in. Migration 0283. A ROLLUP for the same reason the price columns are: browse must answer "graded only" from one table. Joining variants back in is the 42-second query 0239 removed, and `market-browse-shape.test.ts` guards against it. |
| `data.product.lowestAskCents` | number | no |  |
| `data.product.highestBidCents` | number | no |  |
| `data.product.lastSaleCents` | number | no |  |
| `data.product.tradesCount` | number | yes |  |
| `data.product.popularity` | number | yes | The browse ranking. Higher is more prominent; 0 means unranked. Exists because the default sort had nothing to sort on: `trades_count` is 0 on all 14,380,403 approved rows, and the trades, asks, bids, variants and watches tables are all empty, so the "trending" order was heap order. Written by services/crossly-market/popularity.ts, which seeds it from a curated list and then adds real activity on top as it arrives — one column, so no second ordering path has to be built later. |
| `data.product.colorFamily` | string[] | yes | Colour families named in this row's name, e.g. `{black,white}`. DERIVED, not imported: the catalog has no colour, and `colorway` holds the model line rather than a colour. See packages/shared/src/constants/market-colors.ts for the measured coverage and why this is materialised instead of matched per request. |
| `data.product.metal` | string | no | 0441 — precious metal content (docs/PRECIOUS-METALS.md §2). All four NULL on a product that is not metal. `fineness_ppm` may be NULL with a `metal` set: the coin says "Silver" but not its purity, and no melt is shown for it rather than a guessed one. |
| `data.product.grossWeightMg` | number | no |  |
| `data.product.finenessPpm` | number | no |  |
| `data.product.metalForm` | string | no | bullion_coin \| bar \| round \| numismatic |
| `data.product.createdAt` | string | yes |  |
| `data.variants` | GetMarketProductResponseDataVariants[] | yes |  |
| `data.variants.id` | string | yes |  |
| `data.variants.label` | string | yes |  |
| `data.variants.skuId` | string | yes |  |
| `data.variants.externalId` | string | no |  |
| `data.variants.externalSource` | string | no |  |
| `data.variants.externalSyncedAt` | string | no |  |
| `data.variants.lastSaleCents` | number | no |  |
| `data.variants.tradesCount` | number | yes |  |
| `data.variants.sortKey` | number | yes |  |
| `data.variants.lastSaleAt` | string | no |  |
| `data.variants.bestBidCents` | number | no |  |
| `data.variants.bestAskCents` | number | no |  |
| `data.metal` | object | no |  |
| `data.metal.metal` | string | yes | One of: `gold` \| `silver` \| `platinum` \| `palladium`. |
| `data.metal.form` | string | no |  |
| `data.metal.grossWeightMg` | number | no |  |
| `data.metal.finenessPpm` | number | no |  |
| `data.metal.fineTroyOz` | number | no | Null when purity is unknown — no melt is shown, never a guessed one. |
| `data.metal.meltCents` | number | no |  |
| `data.metal.spotCentsPerOz` | number | no |  |
| `data.metal.spotAt` | string | no |  |
| `data.metal.spotStale` | boolean | yes |  |

```json
{
  "data": {
    "product": {
      "images": {
        "photos": [
          {}
        ],
        "spin": [
          "string"
        ]
      },
      "id": "string",
      "categorySlug": "string",
      "name": "string",
      "brand": "string",
      "model": "string",
      "colorway": "string",
      "styleCode": "string",
      "retailCents": 0,
      "releaseDate": "string",
      "imageUrl": "string",
      "status": "string",
      "submittedByUserId": "string",
      "approvedByUserId": "string",
      "approvedAt": "2024-01-01T00:00:00Z",
      "rejectionReason": "string",
      "proposedVariants": [
        {
          "label": "string",
          "sortKey": 0
        }
      ],
      "verification": {},
      "aiVerdict": {},
      "submissionSource": "string",
      "duplicateOfSkuId": "string",
      "preferredProviderSlug": "string",
      "allowPreBid": true,
      "preBidOpensAt": "2024-01-01T00:00:00Z",
      "featured": true,
      "externalSource": "string",
      "externalId": "string",
      "externalSyncedAt": "2024-01-01T00:00:00Z",
      "gradedGradeKeys": [
        "string"
      ],
      "lowestAskCents": 0,
      "highestBidCents": 0,
      "lastSaleCents": 0,
      "tradesCount": 0,
      "popularity": 0,
      "colorFamily": [
        "string"
      ],
      "metal": "string",
      "grossWeightMg": 0,
      "finenessPpm": 0,
      "metalForm": "string",
      "createdAt": "2024-01-01T00:00:00Z"
    },
    "variants": [
      {
        "id": "string",
        "label": "string",
        "skuId": "string",
        "externalId": "string",
        "externalSource": "string",
        "externalSyncedAt": "2024-01-01T00:00:00Z",
        "lastSaleCents": 0,
        "tradesCount": 0,
        "sortKey": 0,
        "lastSaleAt": "2024-01-01T00:00:00Z",
        "bestBidCents": 0,
        "bestAskCents": 0
      }
    ],
    "metal": {
      "metal": "gold",
      "form": "string",
      "grossWeightMg": 0,
      "finenessPpm": 0,
      "fineTroyOz": 0,
      "meltCents": 0,
      "spotCentsPerOz": 0,
      "spotAt": "string",
      "spotStale": true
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
curl -X GET "https://crossly.net/api/v1/market/products/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/market/products/{id}', {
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
    "https://crossly.net/api/v1/market/products/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/market/products/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/market/products/{id}');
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

uri = URI('https://crossly.net/api/v1/market/products/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/market/products/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getmarketproduct](https://crossly.net/docs/ref-getmarketproduct). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
