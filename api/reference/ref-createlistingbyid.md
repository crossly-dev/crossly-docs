<!-- Synced from https://crossly.net/docs/ref-createlistingbyid.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Fetch hydrated listings by ID

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingbyid](https://crossly.net/docs/ref-createlistingbyid)**, the always-current version.

## Fetch hydrated listings by ID

**`POST https://crossly.net/api/v1/listings/by-ids`** — Fetch hydrated listings by ID

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `ids` | string[] | yes |  |

```json
{
  "ids": [
    "string"
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `items` | CreateListingByIdResponseItems[] | yes |  |
| `items.dashboardUrl` | string | yes |  |
| `items.effectiveTitle` | string | yes |  |
| `items.effectivePrice` | string | no |  |
| `items.effectiveDescription` | string | no |  |
| `items.effectiveImages` | string[] | yes |  |
| `items.effectiveBrand` | string | no |  |
| `items.effectiveCondition` | string | no |  |
| `items.effectiveSize` | string | no |  |
| `items.effectiveSku` | string | no |  |
| `items.effectiveColor` | string[] | yes |  |
| `items.effectiveTags` | string[] | yes |  |
| `items.platformListings` | object[] | yes |  |
| `items.condition` | string | no |  |
| `items.tags` | string[] | yes |  |
| `items.description` | string | no |  |
| `items.status` | string | yes |  |
| `items.pattern` | string | no |  |
| `items.id` | string | yes |  |
| `items.brand` | string | no |  |
| `items.name` | string | no |  |
| `items.createdAt` | string | yes |  |
| `items.updatedAt` | string | yes |  |
| `items.userId` | string | yes |  |
| `items.currency` | string | no | ISO display currency for `price` (GBP for a UK-eBay store). NULL = USD. |
| `items.storefrontId` | string | no | The store this listing belongs to (STORE-SCOPE-PLAN D7, migration 1342): stamped at write time from the request store, the connection's home store or the default store. NULL = not stamped yet, which belongs to the owner's DEFAULT store (services/storefronts/scope.ts inStore) until backfill-store-usage.ts stamps it. Hot table: nullable, no default; the index is built CONCURRENTLY in 1343. |
| `items.source` | string | yes | Mirrors inventory_items.source. 'manual' for every seller-created listing; external-stub.ts sets 'external_sale' on the synthetic listing it fabricates for a sale detected on a platform id Crossly never listed — those rows have no real photos/description of their own (everything is lifted from the platform's sale payload) and are otherwise indistinguishable from a real listing in the UI. |
| `items.images` | string[] | no |  |
| `items.title` | string | no |  |
| `items.price` | string | no |  |
| `items.size` | string | no |  |
| `items.department` | string | no |  |
| `items.sku` | string | no |  |
| `items.quantity` | number | yes |  |
| `items.quantityAvailable` | number | yes |  |
| `items.material` | string | no | Migration 0179 — see the matching fields on inventory_items above. |
| `items.style` | string | no |  |
| `items.gender` | string | no |  |
| `items.itemType` | string | no |  |
| `items.sizeSystem` | string | no |  |
| `items.color` | string[] | yes |  |
| `items.videoUrl` | string | no | Optional single product video (R2/CDN URL). Shown on the Crossly buyer page. |
| `items.gradeKey` | string | no | Third-party grading, when the item is slabbed. Migration 0277. Separate from `condition` on purpose and never derived from it: a grade is a claim about what a GRADING COMPANY certified, and inferring "PSA 10" from a coarse condition would be a false authenticity claim. It is also never filled from our own AI estimate (`bulk_market_items.grade`), which carries an explicit "not a professional grade" disclaimer. `gradeKey` is the canonical form from `gradeKey()` in shared/constants/graders.ts; `grading` holds the full GradingInfo including the cert number and whether a cert lookup verified it. |
| `items.grading` | object | no |  |
| `items.grading.graderSlug` | string | yes |  |
| `items.grading.grade` | string | yes | As the grader writes it: '10', '9.8', 'MS-65'. |
| `items.grading.qualifier` | string | no |  |
| `items.grading.sealGrade` | string | no | Second axis on a `dual` scale — WATA's seal grade. |
| `items.grading.certNumber` | string | no |  |
| `items.grading.gradeKey` | string | yes | Derived. Never assign by hand — call `gradeKey()`. |
| `items.grading.verifiedAt` | string | no |  |
| `items.firstListedAt` | string | no | When the listing first went live (migration 1696): stamped by the listings_age_quality_stamp trigger on the first write that leaves it 'active', never cleared (a relist keeps the age). NULL = never listed. Days listed (GET /listings sortBy=days_listed, listedDaysMin/Max, the stale badge) counts from here. |
| `items.priceFloorCents` | number | no | Never let a repricing rule go below this. On the ITEM because it is a fact about the thing owned, not about any one rule — "this jacket never goes below $45" should apply to every rule, and before this it was expressible only as one rule per jacket. Listings inherit when null. |
| `items.floorIsNet` | boolean | yes | When true the floor is a TAKE-HOME target, converted to a per-platform gross at reprice time. A gross floor is four different promises across four platforms; this is the one number a seller actually cares about. |
| `items.weightLb` | string | no |  |
| `items.weightOz` | string | no |  |
| `items.dimensionLIn` | string | no |  |
| `items.dimensionWIn` | string | no |  |
| `items.dimensionHIn` | string | no |  |
| `items.assigneeMemberId` | string | no | The teammate this listing (or draft) is assigned to (team_members.id, migration 1613); NULL = unassigned. Written only through the work-assignment service (api-orders services/work-assignment). Hot table: nullable, no default; the partial index is built CONCURRENTLY in 1613. |
| `items.inventoryItemId` | string | no |  |
| `items.descriptionHtml` | string | no |  |
| `items.aiMediaUrls` | string[] | yes | URLs among images/videoUrl that a generative model made (0495). The shop's AI tag fires while any of them is still on the listing. |
| `items.aiMediaDeclared` | boolean | yes | Seller's own declaration that the listing uses AI images/video (0495). |
| `items.aiMediaDetectedUrls` | string[] | yes | Images Crossly's AI-image detector flagged (0507; ai_media_detections, kept in step by services/ai-images/detected.ts). Never client-written. |
| `items.isDigital` | boolean | yes | Physical good (false, the default) or digital one. Migration 0314. The discriminator the whole physical/digital boundary is evaluated against: physical items are CBX/cash only and NEVER reach the COSM auction house, digital items may use either rail. Before this the rule existed only as prose — nothing in schema/ could ask whether an item was physical, so `docs/METAVERSE-ECONOMY-PLAN.md` §1 was unenforceable by construction. Why it is a fact about the LISTING: a listing is what gets sold (`crossly_auctions` keys on a platform listing, the shop cart sells listings), while inventory is what is owned, and the two are M:N — so an inventory-side flag could not answer "is this sale digital" for a multi-item listing, nor at all for the listings that have no inventory row (external-sale stubs, bundle parents). Why the default is false: fail closed. A row nobody classified is barred from the auction house rather than admitted to it. `scripts/check-auction-physical.mjs` (in `pnpm typecheck`) fails the build on any code path that can carry a listing into COSM's cosmetics/auction tables without gating on this column. Migration 0314 also adds UNIQUE (id, is_digital) so a future COSM-side table can make the refusal a composite FK rather than a convention. |
| `items.publishAt` | string | no | Scheduled go-live time. When set on a draft, the listing-scheduler worker waits until this passes then dispatches the crosspost to scheduledPlatforms and flips status from 'draft' to 'active'. |
| `items.scheduledPlatforms` | string[] | no | Which platforms to publish to when publishAt fires. JSON array of platform ids. Null/empty = scheduler skips (listing won't auto- publish, even after publishAt — gives the seller an escape hatch). |
| `items.parentListingId` | string | no | Parent listing when this row is a CHILD in a listing chain. Null = standalone. What being a child means depends on the parent's `groupKind` — see it. |
| `items.groupKind` | string | no | What kind of chain this listing is the PARENT of. Null = not a parent. `parentListingId` alone models "N listings chained under one" and that shape is not bundle-specific — three features want it, differing only in what happens when something sells: 'bundle'     buy the whole thing as one unit. Children never publish on their own; the parent is what goes to marketplaces; selling the parent marks every child sold. 'variation'  buy one of N (sizes, card conditions, vinyl pressings). Children DO publish — individually on single-axis platforms like Depop/Poshmark, as one group on eBay/Shopify/Etsy. Selling one child must NOT touch its siblings. 'group'      buy N of these together under a purchase rule ("three $1 cards, or pair it with something") so shipping does not eat the margin. A boolean could not express three, and the dangerous direction is specific: `sale/detect/bundle-cascade.ts` reading `isBundle` on a variation parent would mark every other size sold when one size sold. That is why the cascade gates on this column, not on isBundle. Chains are depth-1, enforced by a DB trigger (migration 0238) — every consumer assumes two levels and discovering otherwise inside the sale cascade costs a wrongly-delisted inventory. One of: `bundle` \| `variation` \| `group`. |
| `items.isBundle` | boolean | yes |  |
| `items.automationAssignedRuleIds` | string[] | yes | Per-listing automation overrides. See migration 0098. automationAssignedRuleIds  — force-include for these rules automationBlockedRuleIds   — exempt from these rules automationAssignedChainIds — force-include for these workflow chains automationBlockedChainIds  — exempt from these workflow chains |
| `items.automationBlockedRuleIds` | string[] | yes |  |
| `items.automationAssignedChainIds` | string[] | yes |  |
| `items.automationBlockedChainIds` | string[] | yes |  |
| `items.workflowBlockedIds` | string[] | yes | Per-listing workflow overrides (migration 1099, docs/WORKFLOWS.md §10): the automation_* rule/chain ids above map here on conversion; `find.listings` and listing action nodes honour them. workflowBlockedIds  — workflows (workflows.id) this listing is exempt from workflowAssignedIds — workflows this listing is force-included in |
| `items.workflowAssignedIds` | string[] | yes |  |
| `items.hsCode` | string | no | Harmonised System customs code — international shipping declarations. |
| `items.countryOfOrigin` | string | no | Customs country of origin. Distinct from the seller's location. |
| `items.delistedAt` | string | no |  |
| `items.soldAt` | string | no |  |
| `items.ebayAttributesEnrichedAt` | string | no | When the eBay per-item attribute back-fill (GetItem → condition/ category/item-specifics/…) last RAN for this listing — set whether or not it found anything, so the background enrichment pass (services/import-listings/ebay-attribute-enrich.ts) terminates and resumes cleanly: it only picks up eBay listings where this is null. The bulk import leaves it null (it only reads GetMyeBaySelling, which carries none of those fields); null on a non-eBay listing is just "n/a". See quota.ts for why this is decoupled from the import. |
| `items.ebaySpecificsReadAt` | string | no | When that back-fill actually READ the item specifics from eBay (Inventory API record or the Browse gap-fill), found or not. A listing with empty specifics and no read stays pending even once attempted (migration 1789). |
| `items.duplicateOfListingId` | string | no | Set when import's bin-packing (see _import-one.ts) created THIS listing to hold a same-platform straggler it couldn't fit onto an existing candidate listing for the same physical item — points at the primary/first candidate. Purely informational: this listing is a real, independently listable/delistable row, not a shadow. Null for every ordinarily-created listing. |
| `items.duplicatedFromId` | string | no | The listing this draft was copied from (Duplicate / List similar, migration 1700; api-listings services/listings/duplicate.ts). Informational, not FK'd: the copy is a fully independent listing and the original may be deleted. Null for every listing that was not made as a copy. |
| `items.attributedOauthAppId` | string | no | The third-party OAuth app that created this listing (via its access token), if any — the anchor for developer revenue-share: the app that created the item earns a cut of its sales. Stamped once at create time (first writer wins, never overwritten); null for the web app, a PAT, or anything first-party. `attributedGrantId` pins the specific install whose agreed terms apply. See services/developer-earnings/. |
| `items.attributedGrantId` | string | no |  |
| `items.quotaBucket` | string | no | Which quota this listing is counted in (migration 1064): 'app_allowance' = the attributed app's per-seller allowance (services/app-allowance/), 'plan' = the seller's plan, null = created before allowances / by no app (plan rules). Stays 'app_allowance' after an unlink (grandfathered, no longer counted). |
| `items.lastPriceChangeAt` | string | no | When `price` last changed (1696, same trigger). NULL = never changed: readers fall back to firstListedAt. |
| `items.qualityScore` | number | no | scoreListing() stored (1696) so the health sort is an ORDER BY. NULL = not scored yet: the trigger nulls it when a field the score reads changes; api-commerce-core services/listing-quality/stored-score.ts fills it. |
| `items.clientReferenceId` | string | no |  |

```json
{
  "items": [
    {
      "dashboardUrl": "string",
      "effectiveTitle": "string",
      "effectivePrice": "string",
      "effectiveDescription": "string",
      "effectiveImages": [
        "string"
      ],
      "effectiveBrand": "string",
      "effectiveCondition": "string",
      "effectiveSize": "string",
      "effectiveSku": "string",
      "effectiveColor": [
        "string"
      ],
      "effectiveTags": [
        "string"
      ],
      "platformListings": [
        {}
      ],
      "condition": "string",
      "tags": [
        "string"
      ],
      "description": "string",
      "status": "string",
      "pattern": "string",
      "id": "string",
      "brand": "string",
      "name": "string",
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z",
      "userId": "string",
      "currency": "string",
      "storefrontId": "string",
      "source": "string",
      "images": [
        "string"
      ],
      "title": "string",
      "price": "string",
      "size": "string",
      "department": "string",
      "sku": "string",
      "quantity": 0,
      "quantityAvailable": 0,
      "material": "string",
      "style": "string",
      "gender": "string",
      "itemType": "string",
      "sizeSystem": "string",
      "color": [
        "string"
      ],
      "videoUrl": "string",
      "gradeKey": "string",
      "grading": {
        "graderSlug": "string",
        "grade": "string",
        "qualifier": "string",
        "sealGrade": "string",
        "certNumber": "string",
        "gradeKey": "string",
        "verifiedAt": "string"
      },
      "firstListedAt": "2024-01-01T00:00:00Z",
      "priceFloorCents": 0,
      "floorIsNet": true,
      "weightLb": "string",
      "weightOz": "string",
      "dimensionLIn": "string",
      "dimensionWIn": "string",
      "dimensionHIn": "string",
      "assigneeMemberId": "string",
      "inventoryItemId": "string",
      "descriptionHtml": "string",
      "aiMediaUrls": [
        "string"
      ],
      "aiMediaDeclared": true,
      "aiMediaDetectedUrls": [
        "string"
      ],
      "isDigital": true,
      "publishAt": "2024-01-01T00:00:00Z",
      "scheduledPlatforms": [
        "string"
      ],
      "parentListingId": "string",
      "groupKind": "bundle",
      "isBundle": true,
      "automationAssignedRuleIds": [
        "string"
      ],
      "automationBlockedRuleIds": [
        "string"
      ],
      "automationAssignedChainIds": [
        "string"
      ],
      "automationBlockedChainIds": [
        "string"
      ],
      "workflowBlockedIds": [
        "string"
      ],
      "workflowAssignedIds": [
        "string"
      ],
      "hsCode": "string",
      "countryOfOrigin": "string",
      "delistedAt": "2024-01-01T00:00:00Z",
      "soldAt": "2024-01-01T00:00:00Z",
      "ebayAttributesEnrichedAt": "2024-01-01T00:00:00Z",
      "ebaySpecificsReadAt": "2024-01-01T00:00:00Z",
      "duplicateOfListingId": "string",
      "duplicatedFromId": "string",
      "attributedOauthAppId": "string",
      "attributedGrantId": "string",
      "quotaBucket": "string",
      "lastPriceChangeAt": "2024-01-01T00:00:00Z",
      "qualityScore": 0,
      "clientReferenceId": "string"
    }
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
curl -X POST "https://crossly.net/api/v1/listings/by-ids" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"ids":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/by-ids', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"ids":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/by-ids",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"ids": ["string"]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/by-ids", strings.NewReader(`{"ids":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/by-ids');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"ids":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/by-ids')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"ids":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/by-ids"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"ids\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingbyid](https://crossly.net/docs/ref-createlistingbyid). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
