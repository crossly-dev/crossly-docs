<!-- Synced from https://crossly.net/docs/ref-getlisting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Get one listing with its platform rows.

> Read this page on crossly.net: **[crossly.net/docs/ref-getlisting](https://crossly.net/docs/ref-getlisting)**, the always-current version.

## Get one listing with its platform rows.

**`GET https://crossly.net/api/v1/listings/{id}`** — Get one listing with its platform rows.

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
| `aiMedia` | boolean | yes |  |
| `aiMediaDetected` | boolean | yes |  |
| `dashboardUrl` | string | yes |  |
| `platformListings` | GetListingResponsePlatformListings[] | yes |  |
| `platformListings.origin` | string | yes | One of: `unknown` \| `published` \| `imported` \| `external_stub` \| `app_linked`. |
| `platformListings.status` | string | yes |  |
| `platformListings.id` | string | yes |  |
| `platformListings.platform` | string | yes |  |
| `platformListings.userId` | string | yes |  |
| `platformListings.accountSlot` | number | yes |  |
| `platformListings.marketplaceId` | string | no |  |
| `platformListings.currency` | string | no |  |
| `platformListings.storefrontId` | string | no |  |
| `platformListings.platformConnectionId` | string | no |  |
| `platformListings.views` | number | yes |  |
| `platformListings.favorites` | number | yes |  |
| `platformListings.quantity` | number | yes |  |
| `platformListings.inventoryItemId` | string | no |  |
| `platformListings.delistedAt` | string | no |  |
| `platformListings.soldAt` | string | no |  |
| `platformListings.listingId` | string | yes |  |
| `platformListings.platformListingId` | string | yes |  |
| `platformListings.platformListingUrl` | string | no |  |
| `platformListings.stockLocation` | string | yes |  |
| `platformListings.listedAt` | string | no |  |
| `platformListings.sharedAt` | string | no |  |
| `platformListings.delistReason` | string | no |  |
| `platformListings.lastCheckedAt` | string | no |  |
| `platformListings.commentsCount` | number | yes |  |
| `platformListings.impressions` | number | no |  |
| `platformListings.ctrBps` | number | no |  |
| `platformListings.viewsSemantics` | string | no | One of: `lifetime` \| `rolling7d` \| `rolling30d` \| `clicks`. |
| `platformListings.lastStatsSyncedAt` | string | no |  |
| `platformListings.errorMessage` | string | no |  |
| `platformListings.delistRequestedAt` | string | no |  |
| `platformListings.delistRequestedReason` | string | no |  |
| `platformListings.delistFailedAt` | string | no |  |
| `platformListings.delistError` | string | no |  |
| `platformListings.delistErrorCode` | string | no |  |
| `platformListings.listedPrice` | string | no |  |
| `platformListings.crosslyPriceUsdCents` | number | no |  |
| `platformListings.crosslyPriceFxAsOf` | string | no |  |
| `platformListings.bundlePromo` | object | no |  |
| `platformListings.bundlePromo.itemsRequired` | number | yes |  |
| `platformListings.bundlePromo.percentOff` | number | yes |  |
| `platformListings.bundlePromo.mode` | string | yes | One of: `native` \| `synthetic`. |
| `platformListings.bundlePromo.basePriceCents` | number | no |  |
| `platformListings.bundlePromo.promoPriceCents` | number | no |  |
| `platformListings.bundlePromo.workflowId` | string | no |  |
| `platformListings.bundlePromo.workflowRunId` | string | no |  |
| `platformListings.bundlePromo.appliedAt` | string | yes |  |
| `platformListings.hashtags` | string[] | no |  |
| `platformListings.isDraft` | boolean | yes |  |
| `platformListings.scheduledPublishAt` | string | no |  |
| `platformListings.isDutchAuction` | boolean | yes |  |
| `platformListings.dutchStartCents` | number | no |  |
| `platformListings.dutchFloorCents` | number | no |  |
| `platformListings.dutchEndsAt` | string | no |  |
| `platformListings.isPreOrder` | boolean | yes |  |
| `platformListings.expectedShipBy` | string | no |  |
| `platformListings.preorderDepositPercentBps` | number | no |  |
| `platformListings.boostedAt` | string | no |  |
| `platformListings.imageCaption` | string | no |  |
| `platformListings.durationDays` | number | no |  |
| `platformListings.endsAt` | string | no |  |
| `platformListings.bestOfferEnabled` | boolean | yes |  |
| `platformListings.bestOfferAutoAcceptCents` | number | no |  |
| `platformListings.bestOfferAutoDeclineCents` | number | no |  |
| `platformListings.aestheticTags` | string[] | no |  |
| `platformListings.personalization` | object | no |  |
| `platformListings.personalization.enabled` | boolean | yes |  |
| `platformListings.personalization.prompt` | string | yes |  |
| `platformListings.personalization.required` | boolean | yes |  |
| `platformListings.personalization.maxLength` | number | yes |  |
| `platformListings.tryDays` | number | no |  |
| `platformListings.tryFeeCents` | number | no |  |
| `platformListings.subscribeDiscountBps` | number | no |  |
| `platformListings.measurements` | object | no |  |
| `platformListings.measurements.kind` | string | yes |  |
| `platformListings.measurements.values` | object | yes |  |
| `platformListings.allowsLocalPickup` | boolean | yes |  |
| `platformListings.pickupRadiusMiles` | number | no |  |
| `platformListings.pickupLat` | string | no |  |
| `platformListings.pickupLng` | string | no |  |
| `platformListings.refurbishedTier` | string | no |  |
| `platformListings.refurbWarrantyMonths` | number | no |  |
| `platformListings.refurbBatteryPct` | number | no |  |
| `platformListings.charitySlug` | string | no |  |
| `platformListings.charityPercentBps` | number | no |  |
| `platformListings.crosslyReturnPolicyId` | string | no |  |
| `platformListings.crosslyShippingPolicyId` | string | no |  |
| `platformListings.crosslyPaymentPolicyId` | string | no |  |
| `platformListings.retailPriceCents` | number | no |  |
| `platformListings.restrictedCountries` | string[] | no |  |
| `platformListings.auctionExtendSeconds` | number | no |  |
| `platformListings.authenticationProviderSlug` | string | no |  |
| `platformListings.authenticationRequired` | boolean | yes |  |
| `platformListings.hasVariants` | boolean | yes |  |
| `platformListings.charityId` | string | no |  |
| `platformListings.minOrderQuantity` | number | yes |  |
| `platformListings.wholesaleUnitPriceCents` | number | no |  |
| `platformListings.wholesaleMinQuantity` | number | no |  |
| `platformListings.auctionReserveCents` | number | no |  |
| `platformListings.isGtc` | boolean | yes |  |
| `platformListings.handlingTimeDays` | number | yes |  |
| `platformListings.itemLocation` | string | no |  |
| `platformListings.itemLocationZip` | string | no |  |
| `platformListings.itemLocationCountry` | string | no |  |
| `platformListings.declaredShippingCost` | string | no |  |
| `platformListings.returnPolicyText` | string | no |  |
| `platformListings.lastDriftCheckedAt` | string | no |  |
| `platformListings.web3OrderId` | string | no |  |
| `platformListings.verificationFailed` | boolean | yes |  |
| `platformListings.detailsPending` | boolean | yes |  |
| `platformListings.publishedOverrides` | object | no |  |
| `platformListings.delistState` | string | no | One of: `pending` \| `failed`. |
| `platformListings.unmatchedSale` | object | no |  |
| `platformListings.unmatchedSale.reason` | string | yes | One of: `unknown_listing` \| `no_identifier_match` \| `ambiguous`. |
| `platformListings.unmatchedSale.at` | string | yes |  |
| `platformListings.unmatchedSale.platformOrderId` | string | no |  |
| `platformListings.unmatchedSale.candidateCount` | number | no | How many of the seller's listings matched equally (ambiguous only). |
| `condition` | string | no |  |
| `tags` | string[] | yes |  |
| `description` | string | no |  |
| `status` | string | yes |  |
| `pattern` | string | no |  |
| `id` | string | yes |  |
| `brand` | string | no |  |
| `name` | string | no |  |
| `createdAt` | string | yes |  |
| `updatedAt` | string | yes |  |
| `userId` | string | yes |  |
| `currency` | string | no |  |
| `storefrontId` | string | no |  |
| `source` | string | yes |  |
| `images` | string[] | no |  |
| `title` | string | no |  |
| `price` | string | no |  |
| `size` | string | no |  |
| `department` | string | no |  |
| `sku` | string | no |  |
| `quantity` | number | yes |  |
| `quantityAvailable` | number | yes |  |
| `material` | string | no |  |
| `style` | string | no |  |
| `gender` | string | no |  |
| `itemType` | string | no |  |
| `sizeSystem` | string | no |  |
| `color` | string[] | yes |  |
| `videoUrl` | string | no |  |
| `gradeKey` | string | no |  |
| `grading` | object | no |  |
| `grading.graderSlug` | string | yes |  |
| `grading.grade` | string | yes | As the grader writes it: '10', '9.8', 'MS-65'. |
| `grading.qualifier` | string | no |  |
| `grading.sealGrade` | string | no | Second axis on a `dual` scale — WATA's seal grade. |
| `grading.certNumber` | string | no |  |
| `grading.gradeKey` | string | yes | Derived. Never assign by hand — call `gradeKey()`. |
| `grading.verifiedAt` | string | no |  |
| `firstListedAt` | string | no |  |
| `priceFloorCents` | number | no |  |
| `floorIsNet` | boolean | yes |  |
| `weightLb` | string | no |  |
| `weightOz` | string | no |  |
| `dimensionLIn` | string | no |  |
| `dimensionWIn` | string | no |  |
| `dimensionHIn` | string | no |  |
| `assigneeMemberId` | string | no |  |
| `descriptionHtml` | string | no |  |
| `aiMediaUrls` | string[] | yes |  |
| `aiMediaDeclared` | boolean | yes |  |
| `aiMediaDetectedUrls` | string[] | yes |  |
| `isDigital` | boolean | yes |  |
| `publishAt` | string | no |  |
| `scheduledPlatforms` | string[] | no |  |
| `parentListingId` | string | no |  |
| `groupKind` | string | no | One of: `bundle` \| `variation` \| `group`. |
| `isBundle` | boolean | yes |  |
| `automationAssignedRuleIds` | string[] | yes |  |
| `automationBlockedRuleIds` | string[] | yes |  |
| `automationAssignedChainIds` | string[] | yes |  |
| `automationBlockedChainIds` | string[] | yes |  |
| `workflowBlockedIds` | string[] | yes |  |
| `workflowAssignedIds` | string[] | yes |  |
| `hsCode` | string | no |  |
| `countryOfOrigin` | string | no |  |
| `delistedAt` | string | no |  |
| `soldAt` | string | no |  |
| `ebayAttributesEnrichedAt` | string | no |  |
| `ebaySpecificsReadAt` | string | no |  |
| `duplicateOfListingId` | string | no |  |
| `duplicatedFromId` | string | no |  |
| `attributedOauthAppId` | string | no |  |
| `attributedGrantId` | string | no |  |
| `quotaBucket` | string | no |  |
| `lastPriceChangeAt` | string | no |  |
| `qualityScore` | number | no |  |
| `clientReferenceId` | string | no |  |

```json
{
  "aiMedia": true,
  "aiMediaDetected": true,
  "dashboardUrl": "string",
  "platformListings": [
    {
      "origin": "unknown",
      "status": "string",
      "id": "string",
      "platform": "string",
      "userId": "string",
      "accountSlot": 0,
      "marketplaceId": "string",
      "currency": "string",
      "storefrontId": "string",
      "platformConnectionId": "string",
      "views": 0,
      "favorites": 0,
      "quantity": 0,
      "inventoryItemId": "string",
      "delistedAt": "2024-01-01T00:00:00Z",
      "soldAt": "2024-01-01T00:00:00Z",
      "listingId": "string",
      "platformListingId": "string",
      "platformListingUrl": "string",
      "stockLocation": "string",
      "listedAt": "2024-01-01T00:00:00Z",
      "sharedAt": "2024-01-01T00:00:00Z",
      "delistReason": "string",
      "lastCheckedAt": "2024-01-01T00:00:00Z",
      "commentsCount": 0,
      "impressions": 0,
      "ctrBps": 0,
      "viewsSemantics": "lifetime",
      "lastStatsSyncedAt": "2024-01-01T00:00:00Z",
      "errorMessage": "string",
      "delistRequestedAt": "2024-01-01T00:00:00Z",
      "delistRequestedReason": "string",
      "delistFailedAt": "2024-01-01T00:00:00Z",
      "delistError": "string",
      "delistErrorCode": "string",
      "listedPrice": "string",
      "crosslyPriceUsdCents": 0,
      "crosslyPriceFxAsOf": "string",
      "bundlePromo": {
        "itemsRequired": 0,
        "percentOff": 0,
        "mode": "native",
        "basePriceCents": 0,
        "promoPriceCents": 0,
        "workflowId": "string",
        "workflowRunId": "string",
        "appliedAt": "string"
      },
      "hashtags": [
        "string"
      ],
      "isDraft": true,
      "scheduledPublishAt": "2024-01-01T00:00:00Z",
      "isDutchAuction": true,
      "dutchStartCents": 0,
      "dutchFloorCents": 0,
      "dutchEndsAt": "2024-01-01T00:00:00Z",
      "isPreOrder": true,
      "expectedShipBy": "string",
      "preorderDepositPercentBps": 0,
      "boostedAt": "2024-01-01T00:00:00Z",
      "imageCaption": "string",
      "durationDays": 0,
      "endsAt": "2024-01-01T00:00:00Z",
      "bestOfferEnabled": true,
      "bestOfferAutoAcceptCents": 0,
      "bestOfferAutoDeclineCents": 0,
      "aestheticTags": [
        "string"
      ],
      "personalization": {
        "enabled": true,
        "prompt": "string",
        "required": true,
        "maxLength": 0
      },
      "tryDays": 0,
      "tryFeeCents": 0,
      "subscribeDiscountBps": 0,
      "measurements": {
        "kind": "string",
        "values": {}
      },
      "allowsLocalPickup": true,
      "pickupRadiusMiles": 0,
      "pickupLat": "string",
      "pickupLng": "string",
      "refurbishedTier": "string",
      "refurbWarrantyMonths": 0,
      "refurbBatteryPct": 0,
      "charitySlug": "string",
      "charityPercentBps": 0,
      "crosslyReturnPolicyId": "string",
      "crosslyShippingPolicyId": "string",
      "crosslyPaymentPolicyId": "string",
      "retailPriceCents": 0,
      "restrictedCountries": [
        "string"
      ],
      "auctionExtendSeconds": 0,
      "authenticationProviderSlug": "string",
      "authenticationRequired": true,
      "hasVariants": true,
      "charityId": "string",
      "minOrderQuantity": 0,
      "wholesaleUnitPriceCents": 0,
      "wholesaleMinQuantity": 0,
      "auctionReserveCents": 0,
      "isGtc": true,
      "handlingTimeDays": 0,
      "itemLocation": "string",
      "itemLocationZip": "string",
      "itemLocationCountry": "string",
      "declaredShippingCost": "string",
      "returnPolicyText": "string",
      "lastDriftCheckedAt": "2024-01-01T00:00:00Z",
      "web3OrderId": "string",
      "verificationFailed": true,
      "detailsPending": true,
      "publishedOverrides": {},
      "delistState": "pending",
      "unmatchedSale": {
        "reason": "unknown_listing",
        "at": "string",
        "platformOrderId": "string",
        "candidateCount": 0
      }
    }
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
```

**400** — Error

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `error` | object | yes |  |
| `error.code` | string | yes | Stable across versions — branch on this, not on the message. |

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
curl -X GET "https://crossly.net/api/v1/listings/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/{id}', {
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
    "https://crossly.net/api/v1/listings/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/listings/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/{id}');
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

uri = URI('https://crossly.net/api/v1/listings/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/listings/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getlisting](https://crossly.net/docs/ref-getlisting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
