<!-- Synced from https://crossly.net/docs/ref-createmagicscansynthesize.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Synthesize a draft from confirmed matches.

> Read this page on crossly.net: **[crossly.net/docs/ref-createmagicscansynthesize](https://crossly.net/docs/ref-createmagicscansynthesize)**, the always-current version.

## Synthesize a draft from confirmed matches.

**`POST https://crossly.net/api/v1/magic/scan/{runId}/synthesize`** — Synthesize a draft from confirmed matches.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `runId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `confirmedMatchKeys` | string[] | no |  |
| `chosenPriceCents` |  | no |  |
| `note` | string | no | Post-scan correction, applied to the write-up. Overrides the run's pre-scan hint when both exist — see synthesize/seller-note.ts. |

```json
{
  "confirmedMatchKeys": [
    "string"
  ],
  "chosenPriceCents": {},
  "note": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `draftId` | string | yes |  |
| `payload` | object | yes |  |
| `payload.title` | string | yes |  |
| `payload.description` | string | yes |  |
| `payload.brand` | string | no |  |
| `payload.condition` | string | no | Master form enum value — one of new/like_new/good/fair/poor. The heuristic synth maps eBay/Mercari/Poshmark condition strings into this canonical form so the UI's <Select> finds a match. One of: `new` \| `fair` \| `good` \| `refurbished` \| `like_new` \| `poor`. |
| `payload.grading` | object | no |  |
| `payload.grading.graderSlug` | string | yes |  |
| `payload.grading.grade` | string | yes | As the grader writes it: '10', '9.8', 'MS-65'. |
| `payload.grading.qualifier` | string | no |  |
| `payload.grading.sealGrade` | string | no | Second axis on a `dual` scale — WATA's seal grade. |
| `payload.grading.certNumber` | string | no |  |
| `payload.grading.gradeKey` | string | yes | Derived. Never assign by hand — call `gradeKey()`. |
| `payload.grading.verifiedAt` | string | no |  |
| `payload.color` | string | no |  |
| `payload.material` | string | no |  |
| `payload.size` | string | no |  |
| `payload.sizeSystem` | string | no | Poshmark/Vestiaire size system — "US", "EU", "UK", etc. |
| `payload.weightOz` | number | no |  |
| `payload.dimensions` | object | no |  |
| `payload.dimensions.lengthIn` | number | no |  |
| `payload.dimensions.widthIn` | number | no |  |
| `payload.dimensions.heightIn` | number | no |  |
| `payload.priceCents` | number | no | Echoed user-selected price (cents). Set on every synthesize call so the master form's defaultPrice input gets populated regardless of which path (AI or heuristic) generated the rest. |
| `payload.sellerNote` | string | no | The seller's own words about this item — the pre-scan hint, or the post-scan note that supersedes it (see synthesize/seller-note.ts). Carried on the payload so the TAXONOMY resolvers see it too: category and facet picking happen in their own LLM calls, which never saw the note even after the main synthesis prompt did. A seller correcting the variant was still getting the category of the wrong one. |
| `payload.priceLowCents` | number | no | Comp price band (cents), outlier-trimmed — low/median/high across the matched comps. The UI surfaces the range so the seller prices strategically instead of trusting one number; priceCents defaults to the median when the seller hasn't picked. |
| `payload.priceMedianCents` | number | no |  |
| `payload.priceHighCents` | number | no |  |
| `payload.quantity` | number | no | Echoed seller-supplied listable-unit count from Magic List. This is the listing's ADVERTISED stock (how many of this listing to sell). Hydrates the form's `quantity` field. Undefined = leave form default (1). |
| `payload.createInventoryItem` | boolean | no | Whether Magic List should turn this scan into a stock-tracked inventory item on first save (the "Create an inventory item" toggle on the results page). Undefined/true = create (historical default). |
| `payload.inventoryQuantity` | number | no | Physical units the seller actually has in stock — becomes the auto- created inventory item's quantity/quantityAvailable. Distinct from `quantity` (advertised stock) and `unitsPerListing` (composition). Undefined = fall back to `quantity`. |
| `payload.unitsPerListing` | number | no | How many physical units are bundled inside ONE listing (composition; e.g. a pack of 4). Becomes listing_inventory_items.quantity so the multi-channel fulfillable = floor(inventoryQuantity / unitsPerListing). Undefined = 1. |
| `payload.costBasisCents` | number | no | What the seller paid, per physical unit, in cents — the auto-created inventory item's `costBasisCents`. Nothing wrote that column from any create path, so every Magic List item had a NULL cost basis and every sale of one reported its full sale price as profit. Undefined = unknown, which stays NULL (0 would be a claim that the item was free). |
| `payload.chosenDimensions` | object | no |  |
| `payload.chosenDimensions.lengthIn` | number | no |  |
| `payload.chosenDimensions.widthIn` | number | no |  |
| `payload.chosenDimensions.heightIn` | number | no |  |
| `payload.imageUrls` | string[] | no | Every photo the seller uploaded for the source scan, primary first. The NewListingPage hydrator drops these straight into the form's images state so the seller doesn't have to re-upload. |
| `payload.category` | object | no | Category path — split into [main, sub, sub2] when present. eBay categoryPath is the cleanest source. |
| `payload.category.main` | string | no |  |
| `payload.category.sub` | string | no |  |
| `payload.category.sub2` | string | no |  |
| `payload.department` | string | no | eBay item-specifics: Department/Gender/Style/Pattern/Type. These drive the eBay-required aspects on the form's Item Details section. Mostly only eBay matches have them. |
| `payload.gender` | string | no |  |
| `payload.style` | string | no |  |
| `payload.pattern` | string | no |  |
| `payload.itemType` | string | no |  |
| `payload.upc` | string | no | Universal product code, when eBay's enriched detail surfaced it. Hydrates the master form's UPC/GTIN field. |
| `payload.retailPrice` | string | no | MSRP in dollars ("129.99"), for the form's retail price: the store's regular price when the scan came from a retail link (synthesize/retail-seed.ts). Never the listing price. |
| `payload.shippingPaidBy` | string | no | Seller-policy defaults. Reasonable picks based on category + averages. Leave seller free to override. One of: `seller` \| `buyer`. |
| `payload.handlingTimeDays` | string | no |  |
| `payload.returnsAccepted` | string | no | One of: `no` \| `yes`. |
| `payload.returnWindowDays` | string | no |  |
| `payload.tags` | string[] | no |  |
| `payload.itemSpecifics` | string | no | Master-level item specifics (JSON Record<string,string[]>). Item specifics are now master-owned + fanned to every aspect platform, so the form's shared Item-specifics editor prefills from this. Mirrored from the richest resolved per-platform specifics blob (eBay after full-aspect enrichment). Undefined = no specifics. |
| `payload.perPlatformOverrides` | object | yes | Per-platform required-fields map — slotted directly into platformOverrides when the form hydrates. |
| `payload.confidence` | number | yes | AI's confidence in the synthesis (0-1). Surfaced to the seller so they can decide whether to skim or trust + click. |
| `payload.notes` | string | no | AI's free-text rationale for the merge — what it pulled from where. Helps the seller spot a bad merge before listing. |
| `payload.sectionApplicability` | object | no | Deterministic (NO-AI) applicability hint for the heavyweight optional form sections (vehicle compatibility, EU EPR / energy label, hazmat). Computed from the resolved category + seller region via `applicableOptionalSections`; the form pre-checks each section's "this item needs …" toggle from it. Additive + best-effort. |
| `payload.sectionApplicability.vehicleCompat` | boolean | yes | eBay Motors / Parts vehicle-fitment (compatibilityList). |
| `payload.sectionApplicability.epr` | boolean | yes | EU/UK Extended Producer Responsibility (packaging/e-waste schemes). |
| `payload.sectionApplicability.energyLabel` | boolean | yes | EU energy-efficiency label (fridges, TVs, lighting, appliances). |
| `payload.sectionApplicability.hazmat` | boolean | yes | Hazmat classification (battery/aerosol/flammable/liquid/chemical). |

```json
{
  "draftId": "string",
  "payload": {
    "title": "string",
    "description": "string",
    "brand": "string",
    "condition": "new",
    "grading": {
      "graderSlug": "string",
      "grade": "string",
      "qualifier": "string",
      "sealGrade": "string",
      "certNumber": "string",
      "gradeKey": "string",
      "verifiedAt": "string"
    },
    "color": "string",
    "material": "string",
    "size": "string",
    "sizeSystem": "string",
    "weightOz": 0,
    "dimensions": {
      "lengthIn": 0,
      "widthIn": 0,
      "heightIn": 0
    },
    "priceCents": 0,
    "sellerNote": "string",
    "priceLowCents": 0,
    "priceMedianCents": 0,
    "priceHighCents": 0,
    "quantity": 0,
    "createInventoryItem": true,
    "inventoryQuantity": 0,
    "unitsPerListing": 0,
    "costBasisCents": 0,
    "chosenDimensions": {
      "lengthIn": 0,
      "widthIn": 0,
      "heightIn": 0
    },
    "imageUrls": [
      "string"
    ],
    "category": {
      "main": "string",
      "sub": "string",
      "sub2": "string"
    },
    "department": "string",
    "gender": "string",
    "style": "string",
    "pattern": "string",
    "itemType": "string",
    "upc": "string",
    "retailPrice": "string",
    "shippingPaidBy": "seller",
    "handlingTimeDays": "string",
    "returnsAccepted": "no",
    "returnWindowDays": "string",
    "tags": [
      "string"
    ],
    "itemSpecifics": "string",
    "perPlatformOverrides": {},
    "confidence": 0,
    "notes": "string",
    "sectionApplicability": {
      "vehicleCompat": true,
      "epr": true,
      "energyLabel": true,
      "hazmat": true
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
curl -X POST "https://crossly.net/api/v1/magic/scan/{runId}/synthesize" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"confirmedMatchKeys":["string"],"chosenPriceCents":{},"note":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/magic/scan/{runId}/synthesize', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"confirmedMatchKeys":["string"],"chosenPriceCents":{},"note":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/magic/scan/{runId}/synthesize",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"confirmedMatchKeys": ["string"], "chosenPriceCents": {}, "note": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/magic/scan/{runId}/synthesize", strings.NewReader(`{"confirmedMatchKeys":["string"],"chosenPriceCents":{},"note":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/magic/scan/{runId}/synthesize');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"confirmedMatchKeys":["string"],"chosenPriceCents":{},"note":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/magic/scan/{runId}/synthesize')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"confirmedMatchKeys":["string"],"chosenPriceCents":{},"note":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/magic/scan/{runId}/synthesize"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"confirmedMatchKeys\":[\"string\"],\"chosenPriceCents\":{},\"note\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createmagicscansynthesize](https://crossly.net/docs/ref-createmagicscansynthesize). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
