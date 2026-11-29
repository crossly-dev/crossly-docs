<!-- Synced from https://crossly.net/docs/ref-magic.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Magic

> Read this page on crossly.net: **[crossly.net/docs/ref-magic](https://crossly.net/docs/ref-magic)**, the always-current version.

## Recent Magic List scans for this seller.

**`GET https://crossly.net/api/v1/magic/recent`** — Recent Magic List scans for this seller.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListMagicRecentItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.imageUrl` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.topMatchTitle` | string | yes |  |
| `data.matchCount` | number | yes |  |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "id": "string",
      "imageUrl": "string",
      "createdAt": "2024-01-01T00:00:00Z",
      "topMatchTitle": "string",
      "matchCount": 0
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
}
```

**400** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/magic/recent" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/magic/recent', {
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
    "https://crossly.net/api/v1/magic/recent",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/magic/recent", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/magic/recent');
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

uri = URI('https://crossly.net/api/v1/magic/recent')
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
    .uri(URI.create("https://crossly.net/api/v1/magic/recent"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Get a synthesized Magic List draft.

**`GET https://crossly.net/api/v1/magic/drafts/{draftId}`** — Get a synthesized Magic List draft.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `draftId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `draft` | object | yes |  |
| `draft.id` | string | yes |  |
| `draft.createdAt` | string | yes |  |
| `draft.userId` | string | yes |  |
| `draft.listingId` | string | no |  |
| `draft.runId` | string | yes |  |
| `draft.selectedMatchKeys` | string[] | no |  |
| `draft.chosenPriceCents` | number | no |  |
| `draft.chosenQuantity` | number | no |  |
| `draft.chosenCondition` | string | no |  |

```json
{
  "draft": {
    "id": "string",
    "createdAt": "2024-01-01T00:00:00Z",
    "userId": "string",
    "listingId": "string",
    "runId": "string",
    "selectedMatchKeys": [
      "string"
    ],
    "chosenPriceCents": 0,
    "chosenQuantity": 0,
    "chosenCondition": "string"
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/magic/drafts/{draftId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/magic/drafts/{draftId}', {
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
    "https://crossly.net/api/v1/magic/drafts/{draftId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/magic/drafts/{draftId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/magic/drafts/{draftId}');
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

uri = URI('https://crossly.net/api/v1/magic/drafts/{draftId}')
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
    .uri(URI.create("https://crossly.net/api/v1/magic/drafts/{draftId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Run a Magic List image scan.

**`POST https://crossly.net/api/v1/magic/scan`** — Run a Magic List image scan.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `runId` | string | yes |  |
| `photoIdentifier` | object | no | A checksummed identifier established from the photo itself, or null. ── WHY THIS OUTRANKS EVERYTHING ELSE IN THIS RESULT ───────────── The rest of a scan is RESEMBLANCE: eBay image search and CLIP ranking find listings that look like the seller's photo, which is the right tool when nothing better exists and is strictly worse than knowing what the thing IS. A GTIN read off a barcode, or matched against a retailer's own product shot, resolves to catalogue data, real comps and a price history for THAT product rather than for products that photograph like it. Null far more often than not, and deliberately so — see `identify-from-photo.ts` for why the floors are set where they are. A wrong identifier silently attaches a seller's listing to another product's identity, which is worse than no identifier at all. |
| `photoIdentifier.identifier` | object | yes |  |
| `photoIdentifier.identifier.namespace` | string | yes |  |
| `photoIdentifier.identifier.value` | string | yes |  |
| `photoIdentifier.source` | string | yes |  |
| `photoIdentifier.confidence` | number | yes | 0–1. What it is depends on `source`; see the rungs below. |
| `photoIdentifier.reason` | string | yes | Human-readable, for a UI that has to explain why it prefilled a field. |
| `ebayMatch` | object | no | Top eBay match (or null when eBay returned zero). Drives the synthesize step's title/brand/price seed. |
| `ebayMatch.itemId` | string | yes |  |
| `ebayMatch.legacyItemId` | string | no |  |
| `ebayMatch.title` | string | yes |  |
| `ebayMatch.brand` | string | no |  |
| `ebayMatch.priceCents` | number | no | Normalized cents. eBay returns string + currency on `price.value`. |
| `ebayMatch.currency` | string | no |  |
| `ebayMatch.condition` | string | no |  |
| `ebayMatch.categoryId` | string | no | Top-level category eBay assigned to the match (id + path). |
| `ebayMatch.categoryPath` | string | no |  |
| `ebayMatch.itemUrl` | string | yes |  |
| `ebayMatch.thumbnailUrl` | string | no |  |
| `ebayMatch.aspects` | object | no | Loosely-typed aspect bag — Brand, Color, Material, etc. when eBay inlines them. Always inspected defensively by the synthesizer. |
| `topHits` | CreateMagicScanResponseTopHits[] | yes | Unified top-10-globally list, ranked by CLIP visual similarity to the seller's source photo. Each hit carries its origin platform. |
| `topHits.platform` | string | yes |  |
| `topHits.title` | string | yes |  |
| `topHits.priceCents` | number | yes |  |
| `topHits.imageUrl` | string | no |  |
| `topHits.listingUrl` | string | no |  |
| `topHits.origin` | string | yes | Origin marker for the UI badge. |
| `topHits.visualSim` | number | no | CLIP cosine [0,1]; populated after the visual-rank pass. |
| `topHits.state` | string | yes | 'active' = currently for sale; 'sold' = historical comp. UI renders distinct badges so the seller can see both at a glance. |
| `ebayHits` | CreateMagicScanResponseEbayHits[] | yes | Legacy compat — UI's existing render. ebayHits now == visually- validated eBay subset; otherMatches is re-grouped from topHits. |
| `ebayHits.itemId` | string | yes |  |
| `ebayHits.legacyItemId` | string | no |  |
| `ebayHits.title` | string | yes |  |
| `ebayHits.brand` | string | no |  |
| `ebayHits.priceCents` | number | no | Normalized cents. eBay returns string + currency on `price.value`. |
| `ebayHits.currency` | string | no |  |
| `ebayHits.condition` | string | no |  |
| `ebayHits.categoryId` | string | no | Top-level category eBay assigned to the match (id + path). |
| `ebayHits.categoryPath` | string | no |  |
| `ebayHits.itemUrl` | string | yes |  |
| `ebayHits.thumbnailUrl` | string | no |  |
| `ebayHits.aspects` | object | no | Loosely-typed aspect bag — Brand, Color, Material, etc. when eBay inlines them. Always inspected defensively by the synthesizer. |
| `otherMatches` | object | yes |  |
| `imageUrls` | string[] | yes | Every photo the seller uploaded for this scan, primary first. |
| `visionAspects` | object | yes | Vision-LLM aspects extracted across all photos. Populated only when the seller has magic-list-vision-aspects enabled + a vision provider configured. Empty otherwise. |
| `possibleDuplicates` | CreateMagicScanResponsePossibleDuplicates[] | yes | The seller's OWN listings/inventory that this scan probably duplicates (image + fuzzy-title self-dedup). Empty when nothing matched. Drives the "you may already have this" prompt. |
| `possibleDuplicates.listingId` | string | no | The seller's existing listing this scan probably duplicates (null if the match landed only on an inventory item with no listing row). |
| `possibleDuplicates.inventoryItemId` | string | no | The inventory item behind that listing, when linked. Drives the "View inventory" button. |
| `possibleDuplicates.title` | string | yes |  |
| `possibleDuplicates.imageUrl` | string | no |  |
| `possibleDuplicates.matchType` | string | yes |  |
| `possibleDuplicates.score` | number | yes | 0–1 confidence. Image matches report 1; title matches the similarity. |
| `possibleDuplicates.variationGroupId` | string | no | The variation group the matched listing already belongs to, if any. This is what turns "you already have this" into something useful for a seller scanning a size run. Scan the Medium, scan the Large, and the second scan lands here — the honest answer is usually neither "it's the same one" nor "it's different", it's "it's another size of that". Which of the two offers to make depends entirely on this field: null      → offer to CREATE a group from the match and the new listing set       → offer to ADD the new listing to the group that exists Without it the UI would have to guess, and guessing wrong means either a second group beside the first or a silent no-op. |
| `cached` | boolean | yes |  |

```json
{
  "runId": "string",
  "photoIdentifier": {
    "identifier": {
      "namespace": "gtin",
      "value": "string"
    },
    "source": "ocr",
    "confidence": 0,
    "reason": "string"
  },
  "ebayMatch": {
    "itemId": "string",
    "legacyItemId": "string",
    "title": "string",
    "brand": "string",
    "priceCents": 0,
    "currency": "string",
    "condition": "string",
    "categoryId": "string",
    "categoryPath": "string",
    "itemUrl": "string",
    "thumbnailUrl": "string",
    "aspects": {}
  },
  "topHits": [
    {
      "platform": "string",
      "title": "string",
      "priceCents": 0,
      "imageUrl": "string",
      "listingUrl": "string",
      "origin": "string",
      "visualSim": 0,
      "state": "active"
    }
  ],
  "ebayHits": [
    {
      "itemId": "string",
      "legacyItemId": "string",
      "title": "string",
      "brand": "string",
      "priceCents": 0,
      "currency": "string",
      "condition": "string",
      "categoryId": "string",
      "categoryPath": "string",
      "itemUrl": "string",
      "thumbnailUrl": "string",
      "aspects": {}
    }
  ],
  "otherMatches": {},
  "imageUrls": [
    "string"
  ],
  "visionAspects": {},
  "possibleDuplicates": [
    {
      "listingId": "string",
      "inventoryItemId": "string",
      "title": "string",
      "imageUrl": "string",
      "matchType": "title",
      "score": 0,
      "variationGroupId": "string"
    }
  ],
  "cached": true
}
```

**400** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X POST "https://crossly.net/api/v1/magic/scan" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/magic/scan', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/magic/scan",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/magic/scan", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/magic/scan');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/magic/scan')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/magic/scan"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Synthesize a draft from confirmed matches.

**`POST https://crossly.net/api/v1/magic/scan/{runId}/synthesize`** — Synthesize a draft from confirmed matches.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `runId` | path | string | yes |  |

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
| `payload.condition` | string | no | Master form enum value — one of new/like_new/good/fair/poor. The heuristic synth maps eBay/Mercari/Poshmark condition strings into this canonical form so the UI's <Select> finds a match. |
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
| `payload.shippingPaidBy` | string | no | Seller-policy defaults. Reasonable picks based on category + averages. Leave seller free to override. |
| `payload.handlingTimeDays` | string | no |  |
| `payload.returnsAccepted` | string | no |  |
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
    "condition": "good",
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X POST "https://crossly.net/api/v1/magic/scan/{runId}/synthesize" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/magic/scan/{runId}/synthesize', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/magic/scan/{runId}/synthesize",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/magic/scan/{runId}/synthesize", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/magic/scan/{runId}/synthesize');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/magic/scan/{runId}/synthesize')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/magic/scan/{runId}/synthesize"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-magic](https://crossly.net/docs/ref-magic). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
